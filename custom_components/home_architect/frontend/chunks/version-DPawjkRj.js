const jo=(function(){const t=typeof document<"u"&&document.createElement("link").relList;return t&&t.supports&&t.supports("modulepreload")?"modulepreload":"preload"})(),zo=function(n,t){return new URL(n,t).href},Hn={},Wo=function(t,e,r){let i=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const s=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");i=l(e.map(h=>{if(h=zo(h,r),h in Hn)return;Hn[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(r)for(let d=s.length-1;d>=0;d--){const m=s[d];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const g=document.createElement("link");if(g.rel=u?"stylesheet":jo,u||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),u)return new Promise((d,m)=>{g.addEventListener("load",d),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(s){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=s,window.dispatchEvent(a),!a.defaultPrevented)throw s}return i.then(s=>{for(const a of s||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})};const Te=globalThis,yn=Te.ShadowRoot&&(Te.ShadyCSS===void 0||Te.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,xn=Symbol(),Yn=new WeakMap;let xi=class{constructor(t,e,r){if(this._$cssResult$=!0,r!==xn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(yn&&t===void 0){const r=e!==void 0&&e.length===1;r&&(t=Yn.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&Yn.set(e,t))}return t}toString(){return this.cssText}};const hn=n=>new xi(typeof n=="string"?n:n+"",void 0,xn),bn=(n,...t)=>{const e=n.length===1?n[0]:t.reduce((r,i,o)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[o+1],n[0]);return new xi(e,n,xn)},Uo=(n,t)=>{if(yn)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const e of t){const r=document.createElement("style"),i=Te.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=e.cssText,n.appendChild(r)}},Bn=yn?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(const r of t.cssRules)e+=r.cssText;return hn(e)})(n):n;const{is:Ho,defineProperty:Yo,getOwnPropertyDescriptor:Bo,getOwnPropertyNames:Xo,getOwnPropertySymbols:qo,getPrototypeOf:Go}=Object,Ne=globalThis,Xn=Ne.trustedTypes,Vo=Xn?Xn.emptyScript:"",Ko=Ne.reactiveElementPolyfillSupport,he=(n,t)=>n,Ce={toAttribute(n,t){switch(t){case Boolean:n=n?Vo:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},vn=(n,t)=>!Ho(n,t),qn={attribute:!0,type:String,converter:Ce,reflect:!1,useDefault:!1,hasChanged:vn};Symbol.metadata??=Symbol("metadata"),Ne.litPropertyMetadata??=new WeakMap;let Ft=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=qn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const r=Symbol(),i=this.getPropertyDescriptor(t,r,e);i!==void 0&&Yo(this.prototype,t,i)}}static getPropertyDescriptor(t,e,r){const{get:i,set:o}=Bo(this.prototype,t)??{get(){return this[e]},set(s){this[e]=s}};return{get:i,set(s){const a=i?.call(this);o?.call(this,s),this.requestUpdate(t,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??qn}static _$Ei(){if(this.hasOwnProperty(he("elementProperties")))return;const t=Go(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(he("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(he("properties"))){const e=this.properties,r=[...Xo(e),...qo(e)];for(const i of r)this.createProperty(i,e[i])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[r,i]of e)this.elementProperties.set(r,i)}this._$Eh=new Map;for(const[e,r]of this.elementProperties){const i=this._$Eu(e,r);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const r=new Set(t.flat(1/0).reverse());for(const i of r)e.unshift(Bn(i))}else t!==void 0&&e.push(Bn(t));return e}static _$Eu(t,e){const r=e.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Uo(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){const r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(i!==void 0&&r.reflect===!0){const o=(r.converter?.toAttribute!==void 0?r.converter:Ce).toAttribute(e,r.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){const r=this.constructor,i=r._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const o=r.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:Ce;this._$Em=i;const a=s.fromAttribute(e,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,r,i=!1,o){if(t!==void 0){const s=this.constructor;if(i===!1&&(o=this[t]),r??=s.getPropertyOptions(t),!((r.hasChanged??vn)(o,e)||r.useDefault&&r.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,r))))return;this.C(t,e,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:i,wrapped:o},s){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),o!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[i,o]of r){const{wrapped:s}=o,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(e)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Ft.elementStyles=[],Ft.shadowRootOptions={mode:"open"},Ft[he("elementProperties")]=new Map,Ft[he("finalized")]=new Map,Ko?.({ReactiveElement:Ft}),(Ne.reactiveElementVersions??=[]).push("2.1.2");const wn=globalThis,Gn=n=>n,Re=wn.trustedTypes,Vn=Re?Re.createPolicy("lit-html",{createHTML:n=>n}):void 0,bi="$lit$",$t=`lit$${Math.random().toFixed(9).slice(2)}$`,vi="?"+$t,Zo=`<${vi}>`,Rt=document,pe=()=>Rt.createComment(""),me=n=>n===null||typeof n!="object"&&typeof n!="function",$n=Array.isArray,Jo=n=>$n(n)||typeof n?.[Symbol.iterator]=="function",Ve=`[ 	
\f\r]`,ee=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Kn=/-->/g,Zn=/>/g,It=RegExp(`>|${Ve}(?:([^\\s"'>=/]+)(${Ve}*=${Ve}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Jn=/'/g,Qn=/"/g,wi=/^(?:script|style|textarea|title)$/i,$i=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),et=$i(1),w=$i(2),at=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),tr=new WeakMap,At=Rt.createTreeWalker(Rt,129);function _i(n,t){if(!$n(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Vn!==void 0?Vn.createHTML(t):t}const Qo=(n,t)=>{const e=n.length-1,r=[];let i,o=t===2?"<svg>":t===3?"<math>":"",s=ee;for(let a=0;a<e;a++){const c=n[a];let l,h,u=-1,f=0;for(;f<c.length&&(s.lastIndex=f,h=s.exec(c),h!==null);)f=s.lastIndex,s===ee?h[1]==="!--"?s=Kn:h[1]!==void 0?s=Zn:h[2]!==void 0?(wi.test(h[2])&&(i=RegExp("</"+h[2],"g")),s=It):h[3]!==void 0&&(s=It):s===It?h[0]===">"?(s=i??ee,u=-1):h[1]===void 0?u=-2:(u=s.lastIndex-h[2].length,l=h[1],s=h[3]===void 0?It:h[3]==='"'?Qn:Jn):s===Qn||s===Jn?s=It:s===Kn||s===Zn?s=ee:(s=It,i=void 0);const g=s===It&&n[a+1].startsWith("/>")?" ":"";o+=s===ee?c+Zo:u>=0?(r.push(l),c.slice(0,u)+bi+c.slice(u)+$t+g):c+$t+(u===-2?a:g)}return[_i(n,o+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]};class ge{constructor({strings:t,_$litType$:e},r){let i;this.parts=[];let o=0,s=0;const a=t.length-1,c=this.parts,[l,h]=Qo(t,e);if(this.el=ge.createElement(l,r),At.currentNode=this.el.content,e===2||e===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=At.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(const u of i.getAttributeNames())if(u.endsWith(bi)){const f=h[s++],g=i.getAttribute(u).split($t),d=/([.?@])?(.*)/.exec(f);c.push({type:1,index:o,name:d[2],strings:g,ctor:d[1]==="."?es:d[1]==="?"?ns:d[1]==="@"?rs:Fe}),i.removeAttribute(u)}else u.startsWith($t)&&(c.push({type:6,index:o}),i.removeAttribute(u));if(wi.test(i.tagName)){const u=i.textContent.split($t),f=u.length-1;if(f>0){i.textContent=Re?Re.emptyScript:"";for(let g=0;g<f;g++)i.append(u[g],pe()),At.nextNode(),c.push({type:2,index:++o});i.append(u[f],pe())}}}else if(i.nodeType===8)if(i.data===vi)c.push({type:2,index:o});else{let u=-1;for(;(u=i.data.indexOf($t,u+1))!==-1;)c.push({type:7,index:o}),u+=$t.length-1}o++}}static createElement(t,e){const r=Rt.createElement("template");return r.innerHTML=t,r}}function Bt(n,t,e=n,r){if(t===at)return t;let i=r!==void 0?e._$Co?.[r]:e._$Cl;const o=me(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(n),i._$AT(n,e,r)),r!==void 0?(e._$Co??=[])[r]=i:e._$Cl=i),i!==void 0&&(t=Bt(n,i._$AS(n,t.values),i,r)),t}class ts{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:r}=this._$AD,i=(t?.creationScope??Rt).importNode(e,!0);At.currentNode=i;let o=At.nextNode(),s=0,a=0,c=r[0];for(;c!==void 0;){if(s===c.index){let l;c.type===2?l=new Zt(o,o.nextSibling,this,t):c.type===1?l=new c.ctor(o,c.name,c.strings,this,t):c.type===6&&(l=new is(o,this,t)),this._$AV.push(l),c=r[++a]}s!==c?.index&&(o=At.nextNode(),s++)}return At.currentNode=Rt,i}p(t){let e=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}}class Zt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,i){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Bt(this,t,e),me(t)?t===$||t==null||t===""?(this._$AH!==$&&this._$AR(),this._$AH=$):t!==this._$AH&&t!==at&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Jo(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==$&&me(this._$AH)?this._$AA.nextSibling.data=t:this.T(Rt.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:r}=t,i=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=ge.createElement(_i(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{const o=new ts(i,this),s=o.u(this.options);o.p(e),this.T(s),this._$AH=o}}_$AC(t){let e=tr.get(t.strings);return e===void 0&&tr.set(t.strings,e=new ge(t)),e}k(t){$n(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let r,i=0;for(const o of t)i===e.length?e.push(r=new Zt(this.O(pe()),this.O(pe()),this,this.options)):r=e[i],r._$AI(o),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const r=Gn(t).nextSibling;Gn(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class Fe{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,i,o){this.type=1,this._$AH=$,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=$}_$AI(t,e=this,r,i){const o=this.strings;let s=!1;if(o===void 0)t=Bt(this,t,e,0),s=!me(t)||t!==this._$AH&&t!==at,s&&(this._$AH=t);else{const a=t;let c,l;for(t=o[0],c=0;c<o.length-1;c++)l=Bt(this,a[r+c],e,c),l===at&&(l=this._$AH[c]),s||=!me(l)||l!==this._$AH[c],l===$?t=$:t!==$&&(t+=(l??"")+o[c+1]),this._$AH[c]=l}s&&!i&&this.j(t)}j(t){t===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class es extends Fe{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===$?void 0:t}}class ns extends Fe{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==$)}}class rs extends Fe{constructor(t,e,r,i,o){super(t,e,r,i,o),this.type=5}_$AI(t,e=this){if((t=Bt(this,t,e,0)??$)===at)return;const r=this._$AH,i=t===$&&r!==$||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,o=t!==$&&(r===$||i);i&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class is{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){Bt(this,t)}}const jh={I:Zt},os=wn.litHtmlPolyfillSupport;os?.(ge,Zt),(wn.litHtmlVersions??=[]).push("3.3.3");const ss=(n,t,e)=>{const r=e?.renderBefore??t;let i=r._$litPart$;if(i===void 0){const o=e?.renderBefore??null;r._$litPart$=i=new Zt(t.insertBefore(pe(),o),o,void 0,e??{})}return i._$AI(n),i};const _n=globalThis;let ue=class extends Ft{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ss(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return at}};ue._$litElement$=!0,ue.finalized=!0,_n.litElementHydrateSupport?.({LitElement:ue});const as=_n.litElementPolyfillSupport;as?.({LitElement:ue});(_n.litElementVersions??=[]).push("4.2.2");const cs={attribute:!0,type:String,converter:Ce,reflect:!1,hasChanged:vn},ls=(n=cs,t,e)=>{const{kind:r,metadata:i}=e;let o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),r==="setter"&&((n=Object.create(n)).wrapped=!0),o.set(e.name,n),r==="accessor"){const{name:s}=e;return{set(a){const c=t.get.call(this);t.set.call(this,a),this.requestUpdate(s,c,n,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,n,a),a}}}if(r==="setter"){const{name:s}=e;return function(a){const c=this[s];t.call(this,a),this.requestUpdate(s,c,n,!0,a)}}throw Error("Unsupported decorator location: "+r)};function H(n){return(t,e)=>typeof e=="object"?ls(n,t,e):((r,i,o)=>{const s=i.hasOwnProperty(o);return i.constructor.createProperty(o,r),s?Object.getOwnPropertyDescriptor(i,o):void 0})(n,t,e)}function U(n){return H({...n,state:!0,attribute:!1})}const ki={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},kn=n=>(...t)=>({_$litDirective$:n,values:t});let Mn=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,r){this._$Ct=t,this._$AM=e,this._$Ci=r}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const er=kn(class extends Mn{constructor(n){if(super(n),n.type!==ki.ATTRIBUTE||n.name!=="class"||n.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(n){return" "+Object.keys(n).filter(t=>n[t]).join(" ")+" "}update(n,[t]){if(this.st===void 0){this.st=new Set,n.strings!==void 0&&(this.nt=new Set(n.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(const r in t)t[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(t)}const e=n.element.classList;for(const r of this.st)r in t||(e.remove(r),this.st.delete(r));for(const r in t){const i=!!t[r];i===this.st.has(r)||this.nt?.has(r)||(i?(e.add(r),this.st.add(r)):(e.remove(r),this.st.delete(r)))}return at}});const hs={},ht=kn(class extends Mn{constructor(){super(...arguments),this.ot=hs}render(n,t){return t()}update(n,[t,e]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((r,i)=>r===this.ot[i]))return at}else if(this.ot===t)return at;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,e)}});const Mi="important",us=" !"+Mi,nr=kn(class extends Mn{constructor(n){if(super(n),n.type!==ki.ATTRIBUTE||n.name!=="style"||n.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(n){return Object.keys(n).reduce((t,e)=>{const r=n[e];return r==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(n,[t]){const{style:e}=n.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const r of this.ft)t[r]==null&&(this.ft.delete(r),r.includes("-")?e.removeProperty(r):e[r]=null);for(const r in t){const i=t[r];if(i!=null){this.ft.add(r);const o=typeof i=="string"&&i.endsWith(us);r.includes("-")||o?e.setProperty(r,o?i.slice(0,-11):i,o?Mi:""):e[r]=i}}return at}}),ds=bn`
  :host {
    /* Palette sombre (défaut) */
    --arch-bg-default: #0f172a;
    --arch-text-default: #f8fafc;
    --arch-text-muted-default: #94a3b8;
    --arch-bg: var(--ha-arch-bg, var(--arch-bg-default));
    --arch-text: var(--ha-arch-text, var(--arch-text-default));
    --arch-text-muted: var(--ha-arch-text-muted, var(--arch-text-muted-default));
    --arch-halo: var(--ha-arch-halo, rgba(15, 23, 42, 0.85));
    --arch-grid: var(--ha-arch-grid, rgba(255, 255, 255, 0.06));
    --arch-grid-major: var(--ha-arch-grid-major, rgba(255, 255, 255, 0.14));
    --arch-grid-dot: var(--ha-arch-grid-dot, rgba(255, 255, 255, 0.08));
    --arch-ground-shadow: var(--ha-arch-ground-shadow, rgba(0, 0, 0, 0.45));
    --arch-accent: var(--ha-arch-accent, #38bdf8);
    --arch-accent-strong: var(--ha-arch-accent-strong, #06b6d4);
    --arch-accent-soft: var(--ha-arch-accent-soft, rgba(56, 189, 248, 0.4));
    --arch-accent-faint: var(--ha-arch-accent-faint, rgba(56, 189, 248, 0.12));
    --arch-accent-text: var(--ha-arch-accent-text, #a5f3fc);
    --arch-selection-fill: var(--ha-arch-selection-fill, rgba(6, 182, 212, 0.45));
    --arch-selection-glow: var(--ha-arch-selection-glow, rgba(6, 182, 212, 0.8));
    --arch-selection-line: var(--ha-arch-selection-line, #22d3ee);
    --arch-marquee-fill: var(--ha-arch-marquee-fill, rgba(6, 182, 212, 0.15));
    --arch-invalid: var(--ha-arch-invalid, #ef4444);
    --arch-invalid-fill: var(--ha-arch-invalid-fill, rgba(239, 68, 68, 0.3));
    --arch-room-fill: var(--ha-arch-room-fill, rgba(56, 189, 248, 0.12));
    --arch-room-stroke: var(--ha-arch-room-stroke, rgba(56, 189, 248, 0.4));
    --arch-wall-fill: var(--ha-arch-wall-fill, #334155);
    --arch-wall-hover: var(--ha-arch-wall-hover, #475569);
    --arch-wall-stroke: var(--ha-arch-wall-stroke, #64748b);
    --arch-wall-centerline: var(--ha-arch-wall-centerline, #94a3b8);
    --arch-wall-cap: var(--ha-arch-wall-cap, #f1f5f9);
    --arch-wall-cap-stroke: var(--ha-arch-wall-cap-stroke, #94a3b8);
    --arch-frame: var(--ha-arch-frame, #94a3b8);
    --arch-door-3d: var(--ha-arch-door-3d, rgba(120, 83, 51, 0.92));
    --arch-glass-3d: var(--ha-arch-glass-3d, rgba(125, 211, 252, 0.55));
    --arch-surface: var(--ha-arch-surface, rgba(15, 23, 42, 0.85));
    --arch-surface-text: var(--ha-arch-surface-text, #f8fafc);
    --arch-surface-muted: var(--ha-arch-surface-muted, #cbd5e1);
    --arch-surface-border: var(--ha-arch-surface-border, rgba(148, 163, 184, 0.35));
    --arch-hud-bg: var(--ha-arch-hud-bg, rgba(30, 41, 59, 0.85));
    --arch-hud-border: var(--ha-arch-hud-border, rgba(255, 255, 255, 0.15));
    --arch-hud-btn: var(--ha-arch-hud-btn, rgba(51, 65, 85, 0.7));
    --arch-hud-btn-border: var(--ha-arch-hud-btn-border, rgba(255, 255, 255, 0.1));
    --arch-hud-text: var(--ha-arch-hud-text, #f1f5f9);
    --arch-hud-active: var(--ha-arch-hud-active, #0284c7);
    --arch-hud-active-text: var(--ha-arch-hud-active-text, #ffffff);
    --arch-pin-bg: var(--ha-arch-pin-bg, rgba(30, 41, 59, 0.9));
    --arch-pin-border: var(--ha-arch-pin-border, rgba(255, 255, 255, 0.2));
    --arch-pin-light-bg: var(--ha-arch-pin-light-bg, #0284c7);
    --arch-media: var(--ha-arch-media, #a855f7);
    --arch-on: var(--ha-arch-on, #34d399);
    --arch-off: var(--ha-arch-off, #94a3b8);
    --arch-alert: var(--ha-arch-alert, #f87171);
    --arch-alert-ring: var(--ha-arch-alert-ring, #ef4444);
    --arch-info: var(--ha-arch-info, #38bdf8);
    --arch-warning: var(--ha-arch-warning, #fbbf24);
    --arch-light: var(--ha-arch-light, #facc15);
    --arch-light-glow: var(--ha-arch-light-glow, rgba(250, 204, 21, 0.28));
    --arch-temperature: var(--ha-arch-temperature, #facc15);
    --arch-measure: var(--ha-arch-measure, #f59e0b);
    --arch-guide: var(--ha-arch-guide, #d946ef);
    --arch-ghost: var(--ha-arch-ghost, rgba(148, 163, 184, 0.42));
    --arch-hint-bg: var(--ha-arch-hint-bg, rgba(15, 23, 42, 0.92));
    --arch-hint-border: var(--ha-arch-hint-border, rgba(250, 204, 21, 0.5));
    --arch-hint-text: var(--ha-arch-hint-text, #fde68a);
    --arch-handle-border: var(--ha-arch-handle-border, #ffffff);
    /* Poignées des meubles (v1.0.22 / v1.0.26) : mêmes couleurs dans les deux palettes */
    --arch-handle: var(--ha-arch-handle, #38bdf8);
    --arch-handle-hover: var(--ha-arch-handle-hover, #06b6d4);
    --arch-handle-grip: var(--ha-arch-handle-grip, #0f172a);
    --arch-handle-badge-bg: var(--ha-arch-handle-badge-bg, rgba(15, 23, 42, 0.85));
    --arch-handle-badge-border: var(--ha-arch-handle-badge-border, rgba(56, 189, 248, 0.4));

    display: block;
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    /* Le HUD s'adapte à la largeur du canevas (requêtes de conteneur), pas à celle de la fenêtre */
    container: architect-canvas / inline-size;
    user-select: none;
    touch-action: none;
    background-color: var(--arch-bg);
    font-family: var(--ha-font-family-body, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif);
  }

  /* Palette claire (thème clair de Home Assistant, ou theme='light') */
  :host([scheme='light']) {
    --arch-bg-default: #f8fafc;
    --arch-text-default: #0f172a;
    --arch-text-muted-default: #475569;
    --arch-halo: var(--ha-arch-halo, rgba(255, 255, 255, 0.9));
    --arch-grid: var(--ha-arch-grid, rgba(15, 23, 42, 0.07));
    --arch-grid-major: var(--ha-arch-grid-major, rgba(15, 23, 42, 0.16));
    --arch-grid-dot: var(--ha-arch-grid-dot, rgba(15, 23, 42, 0.16));
    --arch-ground-shadow: var(--ha-arch-ground-shadow, rgba(15, 23, 42, 0.18));
    --arch-accent: var(--ha-arch-accent, #0284c7);
    --arch-accent-strong: var(--ha-arch-accent-strong, #0891b2);
    --arch-accent-soft: var(--ha-arch-accent-soft, rgba(2, 132, 199, 0.45));
    --arch-accent-faint: var(--ha-arch-accent-faint, rgba(2, 132, 199, 0.1));
    --arch-accent-text: var(--ha-arch-accent-text, #0e7490);
    --arch-selection-fill: var(--ha-arch-selection-fill, rgba(8, 145, 178, 0.35));
    --arch-selection-glow: var(--ha-arch-selection-glow, rgba(8, 145, 178, 0.55));
    --arch-selection-line: var(--ha-arch-selection-line, #0891b2);
    --arch-marquee-fill: var(--ha-arch-marquee-fill, rgba(8, 145, 178, 0.12));
    --arch-invalid: var(--ha-arch-invalid, #dc2626);
    --arch-invalid-fill: var(--ha-arch-invalid-fill, rgba(220, 38, 38, 0.22));
    --arch-room-fill: var(--ha-arch-room-fill, rgba(2, 132, 199, 0.08));
    --arch-room-stroke: var(--ha-arch-room-stroke, rgba(2, 132, 199, 0.45));
    --arch-wall-fill: var(--ha-arch-wall-fill, #64748b);
    --arch-wall-hover: var(--ha-arch-wall-hover, #475569);
    --arch-wall-stroke: var(--ha-arch-wall-stroke, #334155);
    --arch-wall-centerline: var(--ha-arch-wall-centerline, #e2e8f0);
    --arch-wall-cap: var(--ha-arch-wall-cap, #e2e8f0);
    --arch-wall-cap-stroke: var(--ha-arch-wall-cap-stroke, #64748b);
    --arch-frame: var(--ha-arch-frame, #475569);
    --arch-door-3d: var(--ha-arch-door-3d, rgba(146, 101, 63, 0.9));
    --arch-glass-3d: var(--ha-arch-glass-3d, rgba(56, 189, 248, 0.45));
    --arch-surface: var(--ha-arch-surface, rgba(255, 255, 255, 0.92));
    --arch-surface-text: var(--ha-arch-surface-text, #0f172a);
    --arch-surface-muted: var(--ha-arch-surface-muted, #334155);
    --arch-surface-border: var(--ha-arch-surface-border, rgba(71, 85, 105, 0.35));
    --arch-hud-bg: var(--ha-arch-hud-bg, rgba(255, 255, 255, 0.9));
    --arch-hud-border: var(--ha-arch-hud-border, rgba(15, 23, 42, 0.12));
    --arch-hud-btn: var(--ha-arch-hud-btn, rgba(241, 245, 249, 0.95));
    --arch-hud-btn-border: var(--ha-arch-hud-btn-border, rgba(15, 23, 42, 0.12));
    --arch-hud-text: var(--ha-arch-hud-text, #0f172a);
    --arch-pin-bg: var(--ha-arch-pin-bg, rgba(255, 255, 255, 0.95));
    --arch-pin-border: var(--ha-arch-pin-border, rgba(15, 23, 42, 0.25));
    --arch-media: var(--ha-arch-media, #9333ea);
    --arch-on: var(--ha-arch-on, #059669);
    --arch-off: var(--ha-arch-off, #64748b);
    --arch-alert: var(--ha-arch-alert, #dc2626);
    --arch-alert-ring: var(--ha-arch-alert-ring, #dc2626);
    --arch-info: var(--ha-arch-info, #0284c7);
    --arch-warning: var(--ha-arch-warning, #b45309);
    --arch-light: var(--ha-arch-light, #ca8a04);
    --arch-light-glow: var(--ha-arch-light-glow, rgba(250, 204, 21, 0.35));
    --arch-temperature: var(--ha-arch-temperature, #b45309);
    --arch-measure: var(--ha-arch-measure, #d97706);
    --arch-guide: var(--ha-arch-guide, #c026d3);
    --arch-ghost: var(--ha-arch-ghost, rgba(71, 85, 105, 0.45));
    --arch-hint-bg: var(--ha-arch-hint-bg, rgba(255, 255, 255, 0.95));
    --arch-hint-border: var(--ha-arch-hint-border, rgba(202, 138, 4, 0.6));
    --arch-hint-text: var(--ha-arch-hint-text, #92400e);
  }

  /* Thème 'auto' : fond et textes suivent le thème de Home Assistant */
  :host([follow-theme]) {
    --arch-bg: var(--ha-arch-bg, var(--primary-background-color, var(--arch-bg-default)));
    --arch-text: var(--ha-arch-text, var(--primary-text-color, var(--arch-text-default)));
    --arch-text-muted: var(--ha-arch-text-muted, var(--secondary-text-color, var(--arch-text-muted-default)));
  }

  /* Carte : un balayage vertical fait défiler le tableau de bord ; le plan se déplace et se zoome à deux doigts */
  :host([dashboard]) {
    touch-action: pan-y;
  }

  /* Focusable au clic (raccourcis clavier du canevas) : pas de contour */
  :host(:focus) {
    outline: none;
  }

  .canvas-container {
    width: 100%;
    height: 100%;
    position: relative;
    cursor: crosshair;
  }

  .canvas-container.is-panning {
    cursor: grabbing;
  }

  .canvas-container.is-orbiting {
    cursor: grab;
  }

  .canvas-container.is-orbiting:active {
    cursor: grabbing;
  }

  .canvas-container.dashboard-mode {
    cursor: default;
  }

  .canvas-container.placing {
    cursor: copy;
  }

  /* Carte : seules les épingles sont interactives */
  .canvas-container.dashboard-mode .room-polygon,
  .canvas-container.dashboard-mode .wall-rect,
  .canvas-container.dashboard-mode .furniture-group,
  .canvas-container.dashboard-mode .opening-element:not(.has-entity) {
    cursor: inherit;
  }

  .canvas-container.dashboard-mode .opening-element.has-entity {
    cursor: pointer;
  }

  .canvas-container.dashboard-mode .entity-pin {
    cursor: pointer;
  }

  /* 3D et lecture seule : sélection possible, aucun glisser */
  .canvas-container.mode-3d .furniture-group,
  .canvas-container.mode-3d .entity-pin,
  .canvas-container.read-only:not(.dashboard-mode) .furniture-group,
  .canvas-container.read-only:not(.dashboard-mode) .entity-pin {
    cursor: pointer;
  }

  /* Conteneur de la vue : aucune transformation (la rotation 2D est portée par le groupe SVG, la 3D est projetée en JS) */
  .viewport-3d-wrapper {
    width: 100%;
    height: 100%;
  }

  svg.main-viewport {
    width: 100%;
    height: 100%;
    display: block;
    shape-rendering: geometricPrecision;
  }

  /* Rotation de vue 2D (v1.0.29) : quart de tour animé ; origine (centre du canevas) posée par le canevas */
  .viewport-2d-rotator {
    transform-box: view-box;
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  /* En 3D la caméra (projetée en JS) reprend l'orientation : le groupe quitte sa rotation sans transition */
  .viewport-3d-wrapper.mode-3d .viewport-2d-rotator {
    transition: none;
  }

  /* Grille 2D et sol 3D */
  .grid-line {
    stroke: var(--arch-grid);
    stroke-width: 0.5;
  }

  .grid-line-major {
    stroke: var(--arch-grid-major);
    stroke-width: 1;
  }

  .grid-dot {
    fill: var(--arch-grid-dot);
  }

  .ground-shadow-core {
    stop-color: var(--arch-ground-shadow);
    stop-opacity: 1;
  }

  .ground-shadow-mid {
    stop-color: var(--arch-ground-shadow);
    stop-opacity: 0.33;
  }

  .ground-shadow-edge {
    stop-color: var(--arch-ground-shadow);
    stop-opacity: 0;
  }

  /* Image de fond */
  .background-image-layer {
    pointer-events: none;
    transition: opacity 0.2s ease;
  }

  /* Sols des pièces : couleur de la pièce, teinte de la lumière ou heatmap via --room-fill */
  .room-polygon {
    fill: var(--room-fill, var(--arch-room-fill));
    stroke: var(--arch-room-stroke);
    stroke-width: 1.5;
    transition: fill 0.3s ease, stroke 0.3s ease;
    cursor: pointer;
  }

  /* Pièce éclairée : contour et halo seulement, la teinte calculée reste visible (constat F59) */
  .room-polygon.illuminated {
    stroke: var(--arch-light);
    stroke-opacity: 0.8;
  }

  .room-glow {
    fill: none;
    stroke: var(--arch-light-glow);
    stroke-width: 12;
    stroke-linejoin: round;
    pointer-events: none;
  }

  .room-polygon:hover {
    stroke: var(--arch-accent);
  }

  .room-label-group {
    pointer-events: none;
  }

  /* Textes posés sur le plan : contour de la couleur du fond plutôt qu'un filtre (pas de flou à chaque pan) */
  .room-label-name,
  .room-label-area,
  .room-label-temp,
  .entity-pin-label,
  .entity-pin-state {
    paint-order: stroke;
    stroke: var(--arch-halo);
    stroke-width: 3px;
    stroke-linejoin: round;
  }

  .room-label-name {
    fill: var(--arch-text);
    font-size: 13px;
    font-weight: 700;
    text-anchor: middle;
  }

  .room-label-area {
    fill: var(--arch-accent);
    font-size: 11px;
    font-weight: 600;
    text-anchor: middle;
    font-family: ui-monospace, SFMono-Regular, monospace;
  }

  .room-label-temp {
    fill: var(--arch-temperature);
    font-size: 9.5px;
    font-weight: 700;
    text-anchor: middle;
    font-family: ui-monospace, SFMono-Regular, monospace;
  }

  /* Étiquettes des pièces en 3D (toujours face à l'écran) */
  .room-3d-badge-group {
    cursor: pointer;
  }

  .room-badge-bg {
    fill: var(--arch-surface);
    stroke: var(--arch-accent-soft);
    stroke-width: 1;
  }

  .room-3d-badge-group.selected .room-badge-bg {
    stroke: var(--arch-accent);
    stroke-width: 2;
  }

  .room-3d-badge-group .room-label-name {
    fill: var(--arch-surface-text);
    font-size: 12px;
    stroke: none;
  }

  .room-3d-badge-group .room-label-area {
    font-size: 11px;
    font-weight: 700;
    stroke: none;
  }

  .room-label-height {
    fill: var(--arch-accent-text);
    font-size: 9.5px;
    font-weight: 600;
    text-anchor: middle;
    font-family: ui-monospace, SFMono-Regular, monospace;
  }

  /* Murs 2D : contours de tous les murs, puis remplissages qui masquent les arêtes des jonctions */
  .wall-outline {
    fill: var(--arch-wall-stroke);
    stroke: var(--arch-wall-stroke);
    stroke-width: 2;
    stroke-linejoin: round;
    pointer-events: none;
  }

  .wall-rect {
    fill: var(--arch-wall-fill);
    stroke: none;
    transition: fill 0.15s ease;
  }

  .wall-element:hover .wall-rect {
    fill: var(--arch-wall-hover);
    stroke: var(--arch-accent);
    stroke-width: 1;
    cursor: pointer;
  }

  .wall-centerline {
    stroke: var(--arch-wall-centerline);
    stroke-width: 1;
    stroke-dasharray: 4, 4;
    opacity: 0.5;
  }

  /* Murs 3D : faces (couleur calculée selon l'éclairage), chapeaux, portes et fenêtres reprojetées */
  .wall-face-3d {
    stroke-width: 0.8;
    stroke-linejoin: round;
  }

  .wall-cap-3d {
    fill: var(--arch-wall-cap);
    stroke: var(--arch-wall-cap-stroke);
    stroke-width: 1.2;
    stroke-linejoin: round;
  }

  .wall-cap-3d.selected {
    fill: var(--arch-accent-strong);
    stroke: var(--arch-accent);
    filter: drop-shadow(0 0 10px var(--arch-selection-glow));
  }

  .opening-3d {
    stroke: var(--arch-frame);
    stroke-width: 1;
    stroke-linejoin: round;
    fill: var(--arch-door-3d);
  }

  .opening-3d.window,
  .opening-3d.french_window,
  .opening-3d.sliding_door {
    fill: var(--arch-glass-3d);
  }

  .opening-3d.selected {
    stroke: var(--arch-accent-strong);
    stroke-width: 2;
  }

  /* Ouvertures (même géométrie que le plan publié) */
  .opening-cutout {
    fill: var(--arch-bg);
    stroke: none;
  }

  .opening-jamb {
    fill: var(--arch-frame);
  }

  .opening-frame {
    fill: none;
    stroke: var(--arch-frame);
    stroke-width: 2.5;
  }

  .opening-leaf {
    stroke: var(--arch-accent);
    stroke-width: 2;
    stroke-linecap: round;
  }

  .opening-swing {
    fill: var(--arch-accent-faint);
    stroke: var(--arch-accent);
    stroke-width: 1.2;
    stroke-dasharray: 3, 3;
  }

  .opening-glass {
    stroke: var(--arch-accent);
    stroke-width: 1.5;
  }

  .opening-sash {
    stroke: var(--arch-accent-soft);
    stroke-width: 1;
  }

  .opening-mullion {
    stroke: var(--arch-accent);
    stroke-width: 2.5;
  }

  .opening-panel {
    fill: var(--arch-accent);
  }

  /* États des ouvrants liés à une entité */
  .opening-element.state-open .opening-leaf,
  .opening-element.state-open .opening-swing,
  .opening-element.state-open .opening-glass,
  .opening-element.state-open .opening-panel,
  .opening-element.state-open .opening-frame {
    stroke: var(--arch-warning, #f59e0b);
  }

  .opening-element.state-open .opening-swing {
    fill: rgba(245, 158, 11, 0.22);
    stroke-width: 1.8;
  }

  .opening-element.state-open .opening-leaf {
    stroke-width: 2.8;
  }

  .opening-element.state-closed .opening-leaf {
    stroke: var(--arch-opening-closed, #10b981);
    stroke-width: 2.5;
  }

  .opening-element.state-unavailable .opening-leaf,
  .opening-element.state-unavailable .opening-frame {
    opacity: 0.5;
    stroke-dasharray: 2, 2;
  }

  /* Volet roulant / store lié à une ouverture */
  .opening-element .opening-shutter {
    stroke: var(--arch-ui-border, #64748b);
    stroke-width: 3.5;
    stroke-linecap: round;
    transition: stroke 0.2s, stroke-width 0.2s;
  }

  .opening-element.cover-closed .opening-shutter {
    stroke: #2563eb;
    stroke-width: 4.5;
  }

  .opening-element.cover-partial .opening-shutter {
    stroke: #3b82f6;
    stroke-width: 3.5;
    stroke-dasharray: 4, 3;
  }

  .opening-element.cover-open .opening-shutter {
    stroke: rgba(148, 163, 184, 0.45);
    stroke-width: 2.5;
    stroke-dasharray: 2, 4;
  }

  .opening-element.cover-unavailable .opening-shutter {
    stroke: var(--arch-ui-muted, #94a3b8);
    opacity: 0.4;
    stroke-dasharray: 2, 2;
  }

  .opening-element .opening-shutter-guide {
    stroke: var(--arch-ui-border, #94a3b8);
    stroke-width: 1.5;
    opacity: 0.7;
  }

  .opening-preview {
    opacity: 0.85;
    filter: drop-shadow(0 0 6px var(--arch-accent));
    pointer-events: none;
  }

  .opening-preview-body {
    fill: var(--arch-accent-soft);
    stroke: var(--arch-accent);
  }

  /* Ouverture refusée : mur trop court ou chevauchement d'une ouverture existante */
  .opening-preview.invalid {
    filter: drop-shadow(0 0 6px var(--arch-invalid));
  }

  .opening-preview.invalid .opening-preview-body {
    fill: var(--arch-invalid-fill);
    stroke: var(--arch-invalid);
  }

  /* Pièce en cours de tracé (polygone ou rectangle) */
  .room-draft-fill {
    fill: var(--arch-accent-faint);
    stroke: none;
  }

  .room-draft-line {
    fill: none;
    stroke: var(--arch-accent);
    stroke-width: 2;
    stroke-dasharray: 6, 4;
  }

  .room-draft-closing {
    stroke: var(--arch-accent);
    stroke-width: 1.2;
    stroke-dasharray: 2, 4;
    opacity: 0.7;
  }

  .room-draft-vertex {
    fill: var(--arch-bg);
    stroke: var(--arch-accent);
    stroke-width: 2;
  }

  .room-draft-vertex.first {
    fill: var(--arch-accent);
    stroke: var(--arch-handle-border);
  }

  /* Poignées d'extrémité de mur et de sommet de pièce */
  .wall-endpoint-handle,
  .room-vertex-handle {
    cursor: move;
  }

  .selection-handles .handle-dot {
    fill: var(--arch-accent);
    stroke: var(--arch-handle-border);
    stroke-width: 2;
    transition: fill 0.15s ease;
  }

  .wall-endpoint-handle:hover .handle-dot,
  .room-vertex-handle:hover .handle-dot {
    fill: var(--arch-accent-strong);
    filter: drop-shadow(0 0 8px var(--arch-accent-strong));
  }

  /* Aperçu du mur en cours de tracé */
  .preview-wall-rect {
    fill: var(--arch-accent-soft);
    stroke: var(--arch-accent);
    stroke-width: 2;
    stroke-dasharray: 6, 4;
  }

  .preview-wall-line {
    stroke: var(--arch-accent);
    stroke-width: 2;
  }

  /* Segment d'étalonnage */
  .calibration-line {
    stroke: var(--arch-measure);
    stroke-width: 2.5;
    stroke-dasharray: 5, 4;
  }

  .calibration-endpoint {
    fill: var(--arch-measure);
    stroke: var(--arch-handle-border);
    stroke-width: 1.5;
  }

  /* Mise à l'échelle */
  .rescale-line {
    stroke: var(--arch-accent);
    stroke-width: 3;
    stroke-dasharray: 6, 4;
  }

  .rescale-start {
    fill: var(--arch-accent);
    stroke: var(--arch-handle-border);
    stroke-width: 2;
  }

  .rescale-end {
    fill: var(--arch-hud-active);
    stroke: var(--arch-accent);
    stroke-width: 2;
  }

  /* Accrochage et guides */
  .snap-indicator {
    fill: none;
    stroke: var(--arch-accent);
    stroke-width: 2;
    transform-box: fill-box;
    transform-origin: center;
    animation: pulseSnap 1.5s infinite alternate ease-in-out;
  }

  .snap-indicator-dot {
    fill: var(--arch-accent);
  }

  @keyframes pulseSnap {
    0% { transform: scale(0.85); opacity: 0.7; }
    100% { transform: scale(1.15); opacity: 1; }
  }

  .angle-guide-line {
    stroke: var(--arch-accent-strong);
    stroke-width: 1.5;
    stroke-dasharray: 4, 4;
    opacity: 0.8;
  }

  /* Guides d'alignement orthogonaux */
  .smart-guide-line {
    stroke: var(--arch-guide);
    stroke-width: 1.5;
    stroke-dasharray: 4, 3;
    opacity: 0.85;
    pointer-events: none;
  }

  /* Cotation automatique des murs */
  .wall-dim-badge {
    pointer-events: none;
    user-select: none;
  }

  .wall-dim-badge rect {
    fill: var(--arch-surface);
    stroke: var(--arch-surface-border);
    stroke-width: 0.8;
    rx: 3;
  }

  .wall-dim-badge text {
    fill: var(--arch-surface-muted);
    font-size: 9.5px;
    font-weight: 700;
    text-anchor: middle;
    dominant-baseline: central;
    font-family: ui-monospace, SFMono-Regular, monospace;
  }

  /* Meubles */
  .furniture-group {
    cursor: grab;
  }

  .furniture-group:active {
    cursor: grabbing;
  }

  .furniture-group.selected .furniture-symbol {
    filter: drop-shadow(0 0 12px var(--arch-selection-glow));
  }

  /* Poignées des meubles : taille constante à l'écran, au-dessus du plan */
  .handle-hit {
    fill: transparent;
  }

  .handle-guide {
    stroke: var(--arch-handle);
    stroke-width: 1.5;
    stroke-dasharray: 3, 2;
  }

  .handle-knob {
    fill: var(--arch-handle);
    stroke: var(--arch-handle-border);
  }

  .handle-grip {
    stroke: var(--arch-handle-grip);
    stroke-width: 1.2;
    stroke-linecap: round;
  }

  .handle-angle,
  .handle-size-text {
    fill: var(--arch-handle);
    font-weight: 700;
    user-select: none;
    pointer-events: none;
  }

  .handle-angle {
    font-size: 10px;
    text-anchor: middle;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
  }

  .handle-size-badge {
    user-select: none;
    pointer-events: none;
  }

  .handle-size-badge rect {
    fill: var(--arch-handle-badge-bg);
    stroke: var(--arch-handle-badge-border);
    stroke-width: 0.8;
  }

  .handle-size-text {
    font-size: 9px;
    font-family: ui-monospace, SFMono-Regular, monospace;
  }

  .furniture-rotate-handle {
    cursor: grab;
    transition: transform 0.15s ease, filter 0.15s ease;
  }

  .furniture-rotate-handle:hover circle {
    fill: var(--arch-handle-hover) !important;
    stroke: var(--arch-handle-border) !important;
    filter: drop-shadow(0 0 8px var(--arch-handle-hover));
  }

  .furniture-rotate-handle:active {
    cursor: grabbing;
  }

  .furniture-resize-handle {
    cursor: nwse-resize;
    transition: transform 0.15s ease, filter 0.15s ease;
  }

  .furniture-resize-handle:hover rect {
    fill: var(--arch-handle-hover) !important;
    stroke: var(--arch-handle-border) !important;
    filter: drop-shadow(0 0 8px var(--arch-handle-hover));
  }

  .furniture-resize-handle:active {
    cursor: nwse-resize;
  }

  /* Calque fantôme du niveau inférieur */
  .ghost-wall {
    stroke: var(--arch-ghost);
    stroke-width: 2;
    stroke-dasharray: 5, 4;
    fill: none;
    pointer-events: none;
  }

  /* Cotes des aperçus (tracé, étalonnage, mise à l'échelle) */
  .dimension-badge {
    pointer-events: none;
  }

  .dimension-badge rect {
    fill: var(--arch-surface);
    stroke: var(--arch-accent-soft);
    stroke-width: 1;
    rx: 4;
    ry: 4;
  }

  .dimension-badge text {
    fill: var(--arch-surface-text);
    font-size: 11px;
    font-weight: 600;
    text-anchor: middle;
    dominant-baseline: central;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }

  .dimension-badge.calibration rect {
    stroke: var(--arch-measure);
  }

  .dimension-badge.calibration text {
    fill: var(--arch-measure);
  }

  .dimension-badge.rescale rect {
    stroke: var(--arch-accent);
    stroke-width: 1.8;
    rx: 6;
    ry: 6;
  }

  .dimension-badge.rescale text {
    fill: var(--arch-accent);
    font-size: 12px;
    font-weight: 800;
  }

  /* ======================================= */
  /* ÉLÉMENTS SÉLECTIONNÉS & MULTI-SÉLECTION */
  /* (seuls éléments à filtre d'ombre permanent, constat F35) */
  /* ======================================= */

  .wall-element.selected .wall-rect {
    stroke: var(--arch-accent-strong);
    stroke-width: 2.5px;
    fill: var(--arch-selection-fill);
    filter: drop-shadow(0 0 10px var(--arch-selection-glow));
  }

  .wall-element.selected .wall-centerline {
    stroke: var(--arch-selection-line);
    stroke-width: 2px;
    stroke-dasharray: none;
  }

  .opening-element.selected .opening-leaf,
  .opening-element.selected .opening-frame,
  .opening-element.selected .opening-glass {
    stroke: var(--arch-accent-strong);
    stroke-width: 3px;
    filter: drop-shadow(0 0 10px var(--arch-selection-glow));
  }

  .opening-element.selected .opening-cutout {
    stroke: var(--arch-accent-strong);
    stroke-width: 2px;
  }

  .room-group.selected .room-polygon {
    stroke: var(--arch-accent-strong);
    stroke-width: 3px;
    stroke-dasharray: 6, 4;
    filter: drop-shadow(0 0 14px var(--arch-selection-glow));
  }

  .entity-pin.selected .entity-pin-bg {
    stroke: var(--arch-accent-strong);
    stroke-width: 3px;
    filter: drop-shadow(0 0 14px var(--arch-selection-glow));
  }

  .marquee-selection-box {
    fill: var(--arch-marquee-fill);
    stroke: var(--arch-accent-strong);
    stroke-width: 1.5;
    stroke-dasharray: 4, 3;
    pointer-events: none;
  }

  /* ======================================= */
  /* ÉPINGLES D'ENTITÉS ET ÉTATS EN DIRECT   */
  /* ======================================= */

  .entity-pin {
    cursor: grab;
    outline: none;
  }

  .entity-pin:active {
    cursor: grabbing;
  }

  .entity-pin:hover .entity-pin-bg {
    stroke: var(--arch-accent);
    r: 18px;
  }

  /* Focus clavier (constat F103) */
  .entity-pin:focus-visible .entity-pin-bg {
    stroke: var(--arch-accent);
    stroke-width: 3px;
    r: 18px;
  }

  .entity-pin-bg {
    fill: var(--arch-pin-bg);
    stroke: var(--arch-pin-border);
    stroke-width: 2;
    transition: r 0.18s ease, stroke 0.18s ease;
  }

  .entity-pin.active-light .entity-pin-bg {
    fill: var(--arch-pin-light-bg);
    stroke: var(--arch-light);
  }

  .pin-glow {
    fill: var(--arch-light-glow);
    pointer-events: none;
  }

  .entity-pin.active-radar .entity-pin-bg {
    stroke: var(--arch-alert-ring);
  }

  /* Entité introuvable dans Home Assistant (supprimée ou renommée, constat F132) */
  .entity-pin.orphan .entity-pin-bg {
    stroke: var(--arch-warning);
    stroke-dasharray: 4, 3;
  }

  /* Animations composées (transform et opacity uniquement, constat F133) */
  .radar-pulse-ring {
    fill: none;
    stroke: var(--arch-alert-ring);
    stroke-width: 2;
    vector-effect: non-scaling-stroke;
    transform-box: fill-box;
    transform-origin: center;
    animation: radarPulse 1.8s infinite ease-out;
    pointer-events: none;
  }

  @keyframes radarPulse {
    0% { transform: scale(0.75); opacity: 1; }
    100% { transform: scale(2.375); opacity: 0; }
  }

  /* Cône de détection radar sur le plan 2D */
  .radar-cone-sweep {
    fill: var(--arch-accent-faint, rgba(56, 189, 248, 0.12));
    stroke: var(--arch-accent, #38bdf8);
    stroke-width: 1.5;
    stroke-dasharray: 5, 4;
    opacity: 0.65;
  }

  /* Cibles radar suivies en temps réel */
  .radar-live-target {
    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .radar-target-halo {
    fill: none;
    stroke-width: 2;
    animation: radarTargetPulse 1.8s infinite ease-out;
  }

  @keyframes radarTargetPulse {
    0% { transform: scale(0.6); opacity: 0.9; }
    100% { transform: scale(1.6); opacity: 0; }
  }

  .radar-target-dot {
    stroke: #ffffff;
    stroke-width: 2;
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.45));
  }

  .radar-target-icon {
    font-size: 11px;
    text-anchor: middle;
    dominant-baseline: central;
    pointer-events: none;
  }

  .radar-target-pill rect {
    fill: var(--arch-surface, #1e293b);
    stroke: var(--arch-surface-border, rgba(255, 255, 255, 0.15));
    stroke-width: 1;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
  }

  .radar-target-pill text {
    fill: var(--arch-surface-text, #ffffff);
    font-size: 8.5px;
    font-weight: 700;
    text-anchor: middle;
    dominant-baseline: central;
    font-family: ui-monospace, SFMono-Regular, monospace;
  }

  .soundwave-pulse {
    fill: none;
    stroke: var(--arch-media);
    stroke-width: 1.8;
    vector-effect: non-scaling-stroke;
    transform-box: fill-box;
    transform-origin: center;
    animation: soundWave 1.4s infinite ease-out;
    pointer-events: none;
  }

  @keyframes soundWave {
    0% { transform: scale(0.875); opacity: 0.9; }
    100% { transform: scale(2.125); opacity: 0; }
  }

  .fan-spin {
    animation: spinFan 1.2s infinite linear;
    transform-origin: center;
    transform-box: fill-box;
  }

  @keyframes spinFan {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @media (prefers-reduced-motion: reduce) {
    .radar-pulse-ring,
    .soundwave-pulse,
    .fan-spin,
    .snap-indicator {
      animation: none;
    }

    /* Quart de tour de la vue 2D appliqué sans animation */
    .viewport-2d-rotator {
      transition: none;
    }
  }

  :host([no-animations]) .radar-pulse-ring,
  :host([no-animations]) .soundwave-pulse,
  :host([no-animations]) .fan-spin,
  :host([no-animations]) .snap-indicator {
    animation: none;
  }

  /* Animations coupées (option de la carte) : quart de tour immédiat, comme la caméra 3D */
  :host([no-animations]) .viewport-2d-rotator {
    transition: none;
  }

  /* Hors écran : aucune image calculée pour les animations */
  :host([offscreen]) .radar-pulse-ring,
  :host([offscreen]) .soundwave-pulse,
  :host([offscreen]) .fan-spin,
  :host([offscreen]) .snap-indicator {
    animation-play-state: paused;
  }

  .entity-pin-icon {
    font-size: 15px;
    text-anchor: middle;
    dominant-baseline: central;
    user-select: none;
  }

  .entity-pin-label {
    fill: var(--arch-text);
    font-size: 10px;
    font-weight: 700;
    text-anchor: middle;
    pointer-events: none;
  }

  .entity-pin-state {
    font-size: 8.5px;
    font-weight: 600;
    text-anchor: middle;
    pointer-events: none;
    letter-spacing: 0.2px;
  }

  .entity-pin-state.state-on {
    fill: var(--arch-on);
  }

  .entity-pin-state.state-off {
    fill: var(--arch-off);
  }

  .entity-pin-state.state-alert {
    fill: var(--arch-alert);
  }

  .entity-pin-state.state-info {
    fill: var(--arch-info);
  }

  .entity-pin-state.state-missing {
    fill: var(--arch-warning);
  }

  .entity-pin-value-badge rect {
    fill: var(--arch-surface);
    stroke: var(--arch-accent);
    stroke-width: 1;
    rx: 4;
  }

  .entity-pin-value-badge text {
    fill: var(--arch-accent);
    font-size: 9px;
    font-weight: 700;
    text-anchor: middle;
    dominant-baseline: central;
    font-family: ui-monospace, SFMono-Regular, monospace;
  }

  /* ======================================= */
  /* HUD                                     */
  /* ======================================= */

  .canvas-hud {
    position: absolute;
    bottom: 20px;
    right: 20px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    max-width: calc(100% - 32px);
    background: var(--arch-hud-bg);
    backdrop-filter: blur(12px);
    border: 1px solid var(--arch-hud-border);
    border-radius: 12px;
    padding: 6px 10px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    z-index: 50;
    touch-action: none;
  }

  .hud-drag-handle {
    background: transparent;
    border: none;
    color: var(--arch-hud-text, var(--arch-ui-text-muted, #94a3b8));
    cursor: grab;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
    height: 32px;
    border-radius: 6px;
    user-select: none;
    touch-action: none;
    font-size: 13px;
    line-height: 1;
    opacity: 0.65;
    transition: opacity 0.15s ease, background-color 0.15s ease, color 0.15s ease;
  }

  .hud-drag-handle:hover,
  .hud-drag-handle.dragging {
    opacity: 1;
    color: var(--arch-accent, #3b82f6);
    background: rgba(255, 255, 255, 0.08);
  }

  .hud-drag-handle.dragging {
    cursor: grabbing;
  }

  .hud-drag-handle:focus-visible {
    outline: 2px solid var(--arch-accent, #3b82f6);
    outline-offset: 1px;
    opacity: 1;
  }

  .grip-dots {
    letter-spacing: -1.5px;
    font-weight: bold;
    user-select: none;
  }

  .hud-btn {
    background: var(--arch-hud-btn);
    color: var(--arch-hud-text);
    border: 1px solid var(--arch-hud-btn-border);
    border-radius: 8px;
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 16px;
    font-weight: bold;
    transition: all 0.2s ease;
  }

  .hud-btn:hover {
    background: var(--arch-hud-active);
    border-color: var(--arch-accent);
    color: var(--arch-hud-active-text);
    transform: translateY(-1px);
  }

  .hud-btn.active {
    background: var(--arch-hud-active);
    border-color: var(--arch-accent);
    color: var(--arch-hud-active-text);
  }

  .hud-btn:focus-visible,
  .hud-preset-btn:focus-visible {
    outline: 2px solid var(--arch-accent);
    outline-offset: 2px;
  }

  .hud-zoom-label {
    display: flex;
    align-items: center;
    padding: 0 8px;
    font-size: 12px;
    font-weight: 600;
    color: var(--arch-text-muted);
    min-width: 48px;
    justify-content: center;
    font-family: ui-monospace, SFMono-Regular, monospace;
  }

  .hud-preset-group {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    padding-left: 6px;
    border-left: 1px solid var(--arch-hud-border);
  }

  .hud-preset-btn {
    background: var(--arch-hud-btn);
    color: var(--arch-hud-text);
    border: 1px solid var(--arch-hud-btn-border);
    border-radius: 6px;
    padding: 4px 7px;
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .hud-preset-btn:hover {
    background: var(--arch-hud-active);
    border-color: var(--arch-accent);
    color: var(--arch-hud-active-text);
  }

  .hud-angle-badge {
    font-size: 10px;
    color: var(--arch-accent);
    font-family: ui-monospace, SFMono-Regular, monospace;
    padding: 0 4px;
    white-space: nowrap;
  }

  .coords-hud {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    box-sizing: border-box;
    max-width: calc(100% - 32px);
    overflow: hidden;
    background: var(--arch-surface);
    backdrop-filter: blur(14px);
    border: 1px solid var(--arch-accent-soft);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
    border-radius: 10px;
    padding: 6px 16px;
    font-size: 11.5px;
    font-weight: 600;
    color: var(--arch-surface-muted);
    font-family: ui-monospace, SFMono-Regular, monospace;
    z-index: 50;
    pointer-events: auto;
    touch-action: none;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: bottom 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .coords-hud.selection-active {
    bottom: 90px;
  }

  /*
   * Largeur insuffisante pour placer les coordonnées (centrées) à côté du HUD (à droite) : elles passent
   * au-dessus du HUD au lieu de le chevaucher ; le HUD 3D, avec ses préréglages et la coupe des murs, est
   * plus large (≈ 690 px, constat F126).
   */
  @container architect-canvas (max-width: 1400px) {
    .coords-hud {
      bottom: 76px;
    }
  }

  @container architect-canvas (max-width: 1740px) {
    .canvas-container.mode-3d ~ .coords-hud {
      display: none;
    }
  }

  .coords-key {
    color: var(--arch-accent);
  }

  .coords-sep {
    opacity: 0.35;
  }

  .coords-tool-key {
    color: var(--arch-text-muted);
  }

  .coords-tool {
    color: var(--arch-surface-text);
    font-weight: 700;
  }

  /* Message bref (accrochage refusé, aide à la molette sur la carte, action impossible) */
  .canvas-hint {
    position: absolute;
    top: 64px;
    left: 50%;
    transform: translateX(-50%);
    max-width: calc(100% - 32px);
    box-sizing: border-box;
    background: var(--arch-hint-bg);
    border: 1px solid var(--arch-hint-border);
    border-radius: 10px;
    padding: 6px 14px;
    font-size: 12px;
    font-weight: 600;
    color: var(--arch-hint-text);
    text-align: center;
    z-index: 60;
    pointer-events: none;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  }

  .canvas-hint[hidden] {
    display: none;
  }

  .help-hud {
    position: absolute;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: max-content;
    max-width: calc(100% - 32px);
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--arch-hud-bg);
    backdrop-filter: blur(12px);
    border: 1px solid var(--arch-accent-soft);
    border-radius: 20px;
    padding: 4px 14px 4px 8px;
    font-size: 12px;
    font-weight: 500;
    color: var(--arch-hud-text);
    z-index: 50;
    pointer-events: auto;
    touch-action: none;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
  }

  /* Boussole / Rose des vents interactive (Nord géographique) */
  .compass-hud {
    position: absolute;
    top: 20px;
    right: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    background: var(--arch-hud-bg);
    backdrop-filter: blur(12px);
    border: 1px solid var(--arch-hud-border);
    border-radius: 24px;
    padding: 6px 8px;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
    z-index: 45;
    user-select: none;
    touch-action: none;
    transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
  }

  .compass-hud:hover {
    transform: scale(1.05);
    border-color: var(--arch-primary);
    box-shadow: 0 6px 24px rgba(59, 130, 246, 0.3);
  }

  .compass-hud:active {
    transform: scale(0.96);
  }

  .compass-hud-dial {
    position: relative;
    width: 38px;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .compass-hud-svg {
    width: 100%;
    height: 100%;
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .compass-hud-bg {
    fill: var(--arch-surface-card, rgba(30, 41, 59, 0.7));
    stroke: var(--arch-border, rgba(255, 255, 255, 0.1));
    stroke-width: 1.5;
  }

  .compass-hud-n-fixed {
    position: absolute;
    top: -2px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 8px;
    font-weight: 900;
    color: #ef4444;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
    pointer-events: none;
  }

  .compass-hud-badge {
    font-size: 10px;
    font-weight: 700;
    color: var(--arch-surface-text);
    font-family: var(--arch-font-mono, monospace);
    letter-spacing: -0.02em;
  }

  /* HUD compact : téléphone, carte étroite (constat F126) */
  :host([compact]) .compass-hud {
    top: 12px;
    right: 12px;
    padding: 4px 6px;
  }
  :host([compact]) .canvas-hud {
    bottom: 12px;
    right: 12px;
    gap: 6px;
    padding: 5px 8px;
    max-width: calc(100% - 24px);
  }

  :host([compact]) .hud-btn {
    width: 32px;
    height: 32px;
    font-size: 15px;
  }

  :host([compact]) .hud-zoom-label {
    min-width: 40px;
    padding: 0 4px;
    font-size: 11px;
  }

  :host([compact]) .hud-preset-group,
  :host([compact]) .coords-hud {
    display: none;
  }

  /* HUD 3D compact (bouton de coupe des murs en plus) : le pourcentage de zoom cède sa place, + et − restent */
  :host([compact]) .canvas-container.mode-3d ~ .canvas-hud .hud-zoom-label {
    display: none;
  }

  :host([compact]) .help-hud {
    top: 12px;
    max-width: calc(100% - 24px);
    padding: 5px 12px;
    font-size: 11px;
    border-radius: 14px;
  }

  :host([compact]) .canvas-hint {
    top: 52px;
    max-width: calc(100% - 24px);
  }

  /* Quand un toast du studio est affiché, masquer l'aide pour éviter toute superposition */
  :host([has-toast]) .help-hud,
  :host([has-toast]) .canvas-hint {
    display: none !important;
  }
`,Uh=[.01,.02,.05,.1,.25,.5,1],de={vertex:12,guide:8,wall:10},rr={vertex:.25,guide:.18,wall:.25},fs=45,ps=6,De=3,ir=.3,ms=.05,gs=.02,ys=.26;function fe(n,t){const e=Math.pow(10,t),r=Math.round(n*e)/e;return r===0?0:r}function ne(n,t=De){return{x:fe(n.x,t),y:fe(n.y,t)}}function or(n,t){return Math.abs(n.x-t.x)<.001&&Math.abs(n.y-t.y)<.001}function sr(n,t){const e=(n.x-t.origin.x)*t.dir.x+(n.y-t.origin.y)*t.dir.y;return{x:t.origin.x+e*t.dir.x,y:t.origin.y+e*t.dir.y}}function ar(n,t){if(t.kind!=="wall"||!t.wall)return!0;const e=t.wall,r=(n.x-e.start.x)*t.dir.x+(n.y-e.start.y)*t.dir.y;return r>=-1e-9&&r<=Math.hypot(e.end.x-e.start.x,e.end.y-e.start.y)+1e-9}function xs(n,t){const e=n.dir.x*t.dir.y-n.dir.y*t.dir.x;if(Math.abs(e)<1e-9)return null;const r=t.origin.x-n.origin.x,i=t.origin.y-n.origin.y,o=(r*t.dir.y-i*t.dir.x)/e,s={x:n.origin.x+o*n.dir.x,y:n.origin.y+o*n.dir.y};for(const a of[n,t])if(a.kind==="angle"&&(s.x-a.origin.x)*a.dir.x+(s.y-a.origin.y)*a.dir.y<0)return null;return s}class A{static snapPoint(t,e,r=[],i,o={}){const s=typeof o=="number"?{}:o,a=this.resolveTolerances(o),c=new Set(s.excludeWallIds??[]),l=r.filter(b=>!c.has(b.id)),h=[...i?[i]:[],...s.excludePoints??[]],u=b=>h.some(k=>or(k,b)),f=e.size>0?e.size:.5,g=[];if(e.snapToElements&&l.length>0){let b=null,k=a.vertex;for(const B of l)for(const j of[B.start,B.end]){if(u(j))continue;const Q=this.distance(t,j);Q<k&&(k=Q,b=j)}if(b)return{point:{x:b.x,y:b.y},snappedTo:"vertex",constraints:["vertex"]};const _=this.findWallLine(t,l,a,i);if(_){const B=_.wall,j={x:(B.start.x+B.end.x)/2,y:(B.start.y+B.end.y)/2};if(this.distance(sr(t,_),j)<=a.vertex&&!u(j))return{point:ne(j),snappedTo:"midpoint",constraints:["midpoint"],wallId:B.id};g.push(_)}let v,M,S=a.guide,L=a.guide;for(const B of l)for(const j of[B.start,B.end]){if(u(j))continue;const Q=Math.abs(t.x-j.x),we=Math.abs(t.y-j.y);Q<S&&!(i&&Math.abs(j.x-i.x)<.001)&&(S=Q,v=j.x),we<L&&!(i&&Math.abs(j.y-i.y)<.001)&&(L=we,M=j.y)}const q=[];v!==void 0&&q.push({kind:"smart_guide",axis:"x",value:v,origin:{x:v,y:0},dir:{x:0,y:1},offset:S}),M!==void 0&&q.push({kind:"smart_guide",axis:"y",value:M,origin:{x:0,y:M},dir:{x:1,y:0},offset:L}),q.sort((B,j)=>B.offset-j.offset),g.push(...q)}if(e.snapToAngles&&i){const b=this.findAngleLine(t,i,s);if(b){for(let k=g.length-1;k>=0;k--){const _=g[k];_.kind==="smart_guide"&&Math.abs(_.dir.x*b.dir.y-_.dir.y*b.dir.x)<1e-9&&g.splice(k,1)}g.push(b)}}if(g.length===0)return e.snapToGrid?{point:ne({x:this.quantize(t.x,f),y:this.quantize(t.y,f)}),snappedTo:"grid",constraints:["grid"]}:{point:ne(t),snappedTo:"none",constraints:[]};const d=g[0];let m,p=null;for(const b of g.slice(1)){const k=xs(d,b);if(!(!k||i&&or(k,i))&&!(!ar(k,d)||!ar(k,b))&&this.distance(k,t)<=2*(d.offset+b.offset)+1e-9){m=b,p=k;break}}const x=[d.kind];m?x.push(m.kind):(p=sr(t,d),e.snapToGrid&&(p=this.quantizeAlongLine(p,d,f),x.push("grid")));const y={point:ne(p),snappedTo:d.kind,constraints:x};for(const b of m?[d,m]:[d])b.kind==="angle"&&(y.guideAngle=b.angle),b.kind==="wall"&&(y.wallId=b.wall?.id),b.kind==="smart_guide"&&(b.axis==="x"?y.smartGuideX=b.value:y.smartGuideY=b.value);return y}static snapPointToWall(t,e,r=.6,i={}){let o=null,s=1/0;for(const a of e){const c=a.end.x-a.start.x,l=a.end.y-a.start.y,h=Math.sqrt(c*c+l*l);if(h===0)continue;const u=Math.max(0,Math.min(1,((t.x-a.start.x)*c+(t.y-a.start.y)*l)/(h*h))),f=a.start.x+u*c,g=a.start.y+u*l,d=Math.sqrt((t.x-f)**2+(t.y-g)**2),m=i.measureFromFace?r+(a.thickness||0)/2:r;d<=m&&d<s&&(s=d,o={wall:a,projectionPoint:{x:f,y:g},offset:u*h,distance:d,angleRad:Math.atan2(l,c)})}return o}static fitOpening(t,e,r,i={}){const o=this.wallLength(t),s=i.endMargin??ms,a=o>0?(t.end.x-t.start.x)/o:0,c=o>0?(t.end.y-t.start.y)/o:0,l=S=>{const L=this.wallLength(S);return L>0&&Math.abs(a*(S.end.y-S.start.y)-c*(S.end.x-S.start.x))/L>=ys},h=(i.walls??[]).filter(S=>S.id!==t.id&&l(S)),u=S=>h.reduce((L,q)=>this.distanceToSegment(S,q.start,q.end)<=gs?Math.max(L,(q.thickness||0)/2):L,0),f=Math.min(o,u(t.start)+s),g=Math.max(f,o-u(t.end)-s),d=g-f,m=Number.isFinite(r)&&r>0?r:ir,p=Number.isFinite(e)?e:o/2,x=d+1e-9>=ir,y=Math.min(m,Math.max(0,d)),b=y/2,k=x?Math.min(g-b,Math.max(f+b,p)):(f+g)/2,_=(i.openings??[]).filter(S=>S.wallId===t.id&&S.id!==i.ignoreOpeningId).filter(S=>Math.abs(S.offset-k)<(S.width+y)/2-.001).map(S=>S.id),v=fe(k,De),M=fe(y,De);return{offset:v,width:M,fits:x,adjusted:Math.abs(v-p)>.001||Math.abs(M-m)>.001,overlaps:_,usableStart:f,usableEnd:g}}static metersFromPixels(t,e){return t/Math.max(e,1e-6)}static quantize(t,e){return e>0?fe(Math.round(t/e)*e,6):t}static roundPoint(t,e=De){return ne(t,e)}static wallLength(t){return this.distance(t.start,t.end)}static distance(t,e){const r=t.x-e.x,i=t.y-e.y;return Math.sqrt(r*r+i*i)}static roundMeters(t,e=2){const r=Math.pow(10,e);return Math.round(t*r)/r}static resolveTolerances(t){if(typeof t=="number")return{...rr,vertex:t};const e=t.screenPixelsPerMeter;return e!==void 0&&Number.isFinite(e)&&e>0?{vertex:this.metersFromPixels(t.vertexTolerancePx??de.vertex,e),guide:this.metersFromPixels(t.guideTolerancePx??de.guide,e),wall:this.metersFromPixels(t.wallTolerancePx??de.wall,e)}:{...rr}}static findWallLine(t,e,r,i){let o=null,s=1/0;for(const a of e){const c=a.end.x-a.start.x,l=a.end.y-a.start.y,h=Math.hypot(c,l);if(h<1e-9||i&&this.distanceToSegment(i,a.start,a.end)<.001)continue;const u=c/h,f=l/h,g=(t.x-a.start.x)*u+(t.y-a.start.y)*f;if(g<=0||g>=h)continue;const d=Math.abs((t.x-a.start.x)*f-(t.y-a.start.y)*u),m=Math.max(0,d-(a.thickness||0)/2);m>r.wall||(m<s||m===s&&o&&d<o.offset)&&(s=m,o={kind:"wall",origin:a.start,dir:{x:u,y:f},offset:d,wall:a})}return o}static findAngleLine(t,e,r){const i=t.x-e.x,o=t.y-e.y;if(Math.hypot(i,o)<1e-6)return null;const a=r.angleStepDeg&&r.angleStepDeg>0?r.angleStepDeg:fs,c=r.angleToleranceDeg??ps;let l=Math.atan2(o,i)*180/Math.PI;l<0&&(l+=360);const h=Math.round(l/a)*a;if(Math.abs(l-h)>c)return null;const u=h*Math.PI/180,f={x:Math.cos(u),y:Math.sin(u)};Math.abs(f.x)<1e-12&&(f.x=0),Math.abs(f.y)<1e-12&&(f.y=0);const g=Math.abs(i*f.y-o*f.x);return{kind:"angle",angle:(h%360+360)%360,origin:e,dir:f,offset:g}}static quantizeAlongLine(t,e,r){if(e.kind==="smart_guide")return e.axis==="x"?{x:t.x,y:this.quantize(t.y,r)}:{x:this.quantize(t.x,r),y:t.y};if(e.kind==="angle"){const s=(t.x-e.origin.x)*e.dir.x+(t.y-e.origin.y)*e.dir.y,a=this.quantize(s,r),c=a>0?a:s;return{x:e.origin.x+c*e.dir.x,y:e.origin.y+c*e.dir.y}}const i=e.wall;let o;return Math.abs(e.dir.y)<1e-9?o=(this.quantize(t.x,r)-i.start.x)/e.dir.x:Math.abs(e.dir.x)<1e-9?o=(this.quantize(t.y,r)-i.start.y)/e.dir.y:o=this.quantize((t.x-i.start.x)*e.dir.x+(t.y-i.start.y)*e.dir.y,r),o=Math.max(0,Math.min(this.wallLength(i),o)),{x:i.start.x+o*e.dir.x,y:i.start.y+o*e.dir.y}}static distanceToSegment(t,e,r){const i=r.x-e.x,o=r.y-e.y,s=i*i+o*o;if(s===0)return this.distance(t,e);const a=Math.max(0,Math.min(1,((t.x-e.x)*i+(t.y-e.y)*o)/s));return this.distance(t,{x:e.x+a*i,y:e.y+a*o})}}const cr=1e-4,Ke=.02,lr=.01,bs=.5,vs=5e3,ws=256,$e=new Map,$s=512;class _s{constructor(){this.items=[]}get length(){return this.items.length}push(t){const e=this.items;e.push(t);let r=e.length-1;for(;r>0;){const i=r-1>>1;if(e[i].max>=e[r].max)break;[e[i],e[r]]=[e[r],e[i]],r=i}}pop(){const t=this.items,e=t[0],r=t.pop();if(t.length>0&&r){t[0]=r;let i=0;for(;;){const o=2*i+1,s=o+1;let a=i;if(o<t.length&&t[o].max>t[a].max&&(a=o),s<t.length&&t[s].max>t[a].max&&(a=s),a===i)break;[t[a],t[i]]=[t[i],t[a]],i=a}}return e}}function ft(n,t,e,r){return n*r-t*e}function hr(n,t,e){const r=e.x-t.x,i=e.y-t.y,o=r*r+i*i;if(o===0)return Math.hypot(n.x-t.x,n.y-t.y);const s=Math.max(0,Math.min(1,((n.x-t.x)*r+(n.y-t.y)*i)/o));return Math.hypot(n.x-(t.x+s*r),n.y-(t.y+s*i))}function ur(n){const t=[];for(const e of n){const r=t[t.length-1];(!r||Math.hypot(e.x-r.x,e.y-r.y)>1e-9)&&t.push(e)}for(;t.length>1&&Math.hypot(t[0].x-t[t.length-1].x,t[0].y-t[t.length-1].y)<=1e-9;)t.pop();return t}function ks(n,t,e,r){const i=t.x-n.x,o=t.y-n.y,s=r.x-e.x,a=r.y-e.y,c=ft(i,o,s,a),l=e.x-n.x,h=e.y-n.y;if(Math.abs(c)<1e-12){if(Math.abs(ft(l,h,i,o))>1e-9)return null;const d=i*i+o*o;if(d===0)return null;const m=(l*i+h*o)/d,p=m+(s*i+a*o)/d,x=Math.max(0,Math.min(m,p)),y=Math.min(1,Math.max(m,p));return x>y+1e-9?null:{x:n.x+x*i,y:n.y+x*o}}const f=ft(l,h,s,a)/c,g=ft(l,h,i,o)/c;return f<-1e-9||f>1+1e-9||g<-1e-9||g>1+1e-9?null:{x:n.x+f*i,y:n.y+f*o}}function Ms(n){return Math.round(n*100)/100}class V{static isPointInPolygon(t,e){if(!e||e.length<3)return!1;let r=!1;for(let i=0,o=e.length-1;i<e.length;o=i++){const s=e[i].x,a=e[i].y,c=e[o].x,l=e[o].y;a>t.y!=l>t.y&&t.x<(c-s)*(t.y-a)/(l-a)+s&&(r=!r)}return r}static isPointOnBoundary(t,e,r=cr){if(!e||e.length<2)return!1;for(let i=0;i<e.length;i++)if(hr(t,e[i],e[(i+1)%e.length])<=r)return!0;return!1}static containsPoint(t,e,r=cr){return!e||e.length<3?!1:this.isPointOnBoundary(t,e,r)||this.isPointInPolygon(t,e)}static findRoomContainingPoint(t,e){let r=null,i=1/0;for(const o of e){if(!this.containsPoint(t,o.polygon))continue;const s=Math.abs(this.signedArea(o.polygon));s<i-1e-9&&(r=o,i=s)}return r}static signedArea(t){if(!t||t.length<3)return 0;let e=0;for(let r=0;r<t.length;r++){const i=t[r],o=t[(r+1)%t.length];e+=i.x*o.y-o.x*i.y}return e/2}static calculateCentroid(t){if(!t||t.length===0)return{x:0,y:0};let e=0,r=0;for(const h of t)e+=h.x,r+=h.y;const i={x:e/t.length,y:r/t.length};if(t.length<3)return i;const o=t[0].x,s=t[0].y;let a=0,c=0,l=0;for(let h=0;h<t.length;h++){const u=t[h].x-o,f=t[h].y-s,g=t[(h+1)%t.length],d=g.x-o,m=g.y-s,p=u*m-d*f;a+=p,c+=(u+d)*p,l+=(f+m)*p}return Math.abs(a)<1e-12?i:{x:o+c/(3*a),y:s+l/(3*a)}}static distanceToBoundary(t,e){if(!e||e.length===0)return 1/0;if(e.length===1)return Math.hypot(t.x-e[0].x,t.y-e[0].y);let r=1/0;for(let i=0;i<e.length;i++)r=Math.min(r,hr(t,e[i],e[(i+1)%e.length]));return r}static poleOfInaccessibility(t,e=lr){return this.searchInteriorPoint(t,e,0)}static searchInteriorPoint(t,e,r){const i=ur(t||[]);if(i.length<3)return{point:this.calculateCentroid(i),distance:0};let o=1/0,s=1/0,a=-1/0,c=-1/0;for(const v of i)o=Math.min(o,v.x),s=Math.min(s,v.y),a=Math.max(a,v.x),c=Math.max(c,v.y);const l=a-o,h=c-s;if(!(l>0&&h>0)||Math.abs(this.signedArea(i))<1e-12)return{point:this.calculateCentroid(i),distance:0};const u=Math.max(Math.min(l,h),e,Math.max(l,h)/ws),f=Math.max(e,u*1e-6),g=this.calculateCentroid(i),d=(v,M,S)=>{const L={x:v,y:M},q=this.distanceToBoundary(L,i),B=this.isPointInPolygon(L,i)?q:-q,j=B-r*Math.hypot(v-g.x,M-g.y);return{x:v,y:M,h:S,d:B,score:j,max:j+S*Math.SQRT2*(1+r)}},m=new _s,p=u/2,x=Math.ceil(l/u),y=Math.ceil(h/u);for(let v=0;v<x;v++)for(let M=0;M<y;M++)m.push(d(o+v*u+p,s+M*u+p,p));let b=d(g.x,g.y,0);const k=d(o+l/2,s+h/2,0);k.score>b.score&&(b=k);let _=0;for(;m.length>0&&_<vs;){const v=m.pop();if(_++,v.score>b.score&&(b=v),v.max-b.score<=f)continue;const M=v.h/2;m.push(d(v.x-M,v.y-M,M)),m.push(d(v.x+M,v.y-M,M)),m.push(d(v.x-M,v.y+M,M)),m.push(d(v.x+M,v.y+M,M))}return{point:{x:b.x,y:b.y},distance:Math.max(0,b.d)}}static labelPoint(t){if(!t||t.length<3)return this.calculateCentroid(t);const e=t.map(c=>`${c.x},${c.y}`).join(";"),r=$e.get(e);if(r)return{...r};const i=this.calculateCentroid(t),o=this.poleOfInaccessibility(t);let a=(this.isPointInPolygon(i,t)?this.distanceToBoundary(i,t):-1)>=o.distance*.5?i:this.searchInteriorPoint(t,lr,bs).point;return!this.isPointInPolygon(a,t)&&this.isPointInPolygon(o.point,t)&&(a=o.point),$e.size>=$s&&$e.clear(),$e.set(e,a),{...a}}static computeArea(t){return Ms(Math.abs(this.signedArea(t)))}static findSelfIntersections(t){const e=ur(t||[]),r=e.length,i=[];if(r<3)return i;for(let o=0;o<r;o++){const s=e[o],a=e[(o+1)%r];for(let c=o+1;c<r;c++){const l=e[c],h=e[(c+1)%r];if(c===o+1||o===0&&c===r-1){const g=c===o+1?a:s,d=c===o+1?{x:s.x-g.x,y:s.y-g.y}:{x:a.x-g.x,y:a.y-g.y},m=c===o+1?{x:h.x-g.x,y:h.y-g.y}:{x:l.x-g.x,y:l.y-g.y},p=Math.hypot(d.x,d.y),x=Math.hypot(m.x,m.y);p>0&&x>0&&Math.abs(ft(d.x,d.y,m.x,m.y))/(p*x)<1e-9&&d.x*m.x+d.y*m.y>0&&i.push({edgeA:o,edgeB:c,point:{...g}});continue}const f=ks(s,a,l,h);f&&i.push({edgeA:o,edgeB:c,point:f})}}return i}static isSelfIntersecting(t){return this.findSelfIntersections(t).length>0}static offsetPolygon(t,e){if(!t||t.length<3)return null;const r=[],i=[],o=t.length;for(let d=0;d<o;d++){const m=t[d],p=t[(d+1)%o];if(Math.hypot(p.x-m.x,p.y-m.y)<=1e-9)continue;const x=Array.isArray(e)?e[d]:e;if(!Number.isFinite(x))return null;r.push(m),i.push(x)}const s=r.length;if(s<3)return null;const a=this.signedArea(r);if(Math.abs(a)<1e-12)return null;const c=a>0?1:-1,l=r.map((d,m)=>{const p=r[(m+1)%s],x=Math.hypot(p.x-d.x,p.y-d.y),y=(p.x-d.x)/x,b=(p.y-d.y)/x,k=-b*c,_=y*c;return{px:d.x+k*i[m],py:d.y+_*i[m],ux:y,uy:b,nx:k,ny:_}}),h=[];for(let d=0;d<s;d++){const m=l[(d-1+s)%s],p=l[d],x=ft(m.ux,m.uy,p.ux,p.uy);if(Math.abs(x)<1e-9){const b=r[d],k=i[(d-1+s)%s],_=[{x:b.x+m.nx*k,y:b.y+m.ny*k}];Math.abs(k-i[d])>1e-9&&_.push({x:b.x+p.nx*i[d],y:b.y+p.ny*i[d]}),h.push(_);continue}const y=ft(p.px-m.px,p.py-m.py,p.ux,p.uy)/x;h.push([{x:m.px+y*m.ux,y:m.py+y*m.uy}])}for(let d=0;d<s;d++){const m=h[d][h[d].length-1],p=h[(d+1)%s][0];if((p.x-m.x)*l[d].ux+(p.y-m.y)*l[d].uy<-1e-9)return null}const u=h.flat(),f=this.signedArea(u),g=i.every(d=>d>=0);return Math.sign(f)!==c||Math.abs(f)<1e-9||g&&Math.abs(f)>Math.abs(a)+1e-9||this.isSelfIntersecting(u)?null:u}static computeInteriorArea(t,e){const r=this.computeArea(t),i={areaM2:r,axisAreaM2:r,matchedEdges:0};if(!t||t.length<3||!e||e.length===0)return i;const o=t.length,s=[];let a=0;for(let l=0;l<o;l++){const h=t[l],u=t[(l+1)%o],f=Math.hypot(u.x-h.x,u.y-h.y);let g=0,d=0;if(f>1e-9)for(const p of e){const x=p.end.x-p.start.x,y=p.end.y-p.start.y,b=Math.hypot(x,y);if(b<1e-9)continue;const k=x/b,_=y/b,v=Math.abs(ft(k,_,h.x-p.start.x,h.y-p.start.y)),M=Math.abs(ft(k,_,u.x-p.start.x,u.y-p.start.y));if(v>Ke||M>Ke)continue;const S=k*(h.x-p.start.x)+_*(h.y-p.start.y),L=k*(u.x-p.start.x)+_*(u.y-p.start.y),q=Math.min(Math.max(S,L),b)-Math.max(Math.min(S,L),0);q<=Ke||(g+=q,d=Math.max(d,(p.thickness||0)/2))}const m=g>=f*.5&&d>0;m&&a++,s.push(m?d:0)}if(a===0)return i;const c=this.offsetPolygon(t,s);return c?{areaM2:this.computeArea(c),axisAreaM2:r,matchedEdges:a}:i}}const un={fr:{},en:{}};let Xt="fr";const dn=new Set;function Hh(n){const t=typeof n=="string"&&n.toLowerCase().startsWith("fr")?"fr":"en";if(t!==Xt){Xt=t;for(const e of[...dn])try{e(t)}catch(r){console.error("[home-architect] i18n listener failed",r)}}}function Yh(){return Xt}function R(n,t){const e=Xt==="fr"?"en":"fr",r=un[Xt][n]??un[e][n]??n;return t?r.replace(/\{(\w+)\}/g,(i,o)=>Object.prototype.hasOwnProperty.call(t,o)?String(t[o]):i):r}function je(n,t){Object.assign(un[n],t)}function Es(n){return dn.add(n),()=>dn.delete(n)}function Ei(n,t){if(!Number.isFinite(n))return"—";try{return new Intl.NumberFormat(Xt==="fr"?"fr-FR":"en-US",t).format(n)}catch{return String(n)}}const Ss="__i18nLanguage";class Bh{constructor(t){this.host=t,this.unsubscribe=null,t.addController(this)}hostConnected(){this.unsubscribe=Es(t=>{const e=t==="fr"?"en":"fr";this.host.requestUpdate(Ss,e)})}hostDisconnected(){this.unsubscribe?.(),this.unsubscribe=null}}const Si={"geometry.close":"Fermer","geometry.cancel":"Annuler","geometry.meters":"mètres","geometry.value_m":"{value} m","geometry.value_m2":"{value} m²","geometry.value_m3":"{value} m³","geometry.room.title":"Propriétés de la pièce","geometry.room.default_name":"Pièce","geometry.room.name_label":"Nom de la pièce :","geometry.room.area_label":"Zone Home Assistant :","geometry.room.area_none":"Aucune zone liée","geometry.room.area_missing":"Zone introuvable ({id})","geometry.room.area_hint":"Associe la pièce du plan à une zone de Home Assistant.","geometry.room.height_label":"Hauteur sous plafond (Rendu 3D) :","geometry.room.height_inherit":"Hauteur par défaut du projet ({height} m)","geometry.room.height_invalid":"Hauteur invalide : saisissez une valeur entre {min} et {max} m.","geometry.room.height_presets":"Hauteurs courantes","geometry.room.height_preset":"{height} m ({name})","geometry.room.preset.basement":"Sous-sol","geometry.room.preset.attic":"Combles","geometry.room.preset.standard":"Standard","geometry.room.preset.high":"Élevé","geometry.room.preset.haussmann":"Haussmann","geometry.room.preset.cathedral":"Cathédrale","geometry.room.surface_interior":"Surface intérieure","geometry.room.surface_axis":"Surface à l'axe des murs","geometry.room.surface_axis_detail":"À l'axe des murs : {area} m²","geometry.room.surface_not_deducted":"Épaisseur des murs non déduite","geometry.room.volume":"Volume 3D calculé","geometry.room.color_label":"Couleur d'ambiance du sol :","geometry.room.color.sky":"Bleu ciel","geometry.room.color.violet":"Violet moderne","geometry.room.color.amber":"Ambre chaleureux","geometry.room.color.emerald":"Émeraude nature","geometry.room.color.indigo":"Indigo profond","geometry.room.color.rose":"Rose pastel","geometry.room.color.slate":"Gris ardoise","geometry.room.delete":"Supprimer","geometry.room.delete_confirm":'Voulez-vous supprimer la pièce "{name}" ?',"geometry.room.save":"Enregistrer","geometry.rescale.title":"Mettre à l'échelle le plan","geometry.rescale.subtitle":"Recalcule automatiquement toutes les dimensions et cotes","geometry.rescale.measured":"Cote mesurée actuelle","geometry.rescale.target":"Nouvelle cote cible","geometry.rescale.input_label":"Quelle est la taille réelle de ce segment en mètres ?","geometry.rescale.factor_label":"Facteur d'ajustement global :","geometry.rescale.factor_value":"× {ratio} ({percent})","geometry.rescale.error_measured":"La cote mesurée est invalide : refaites la mesure sur le plan.","geometry.rescale.error_number":"Saisissez un nombre (ex. {example}).","geometry.rescale.error_positive":"La longueur doit être strictement positive.","geometry.rescale.error_range":"Facteur ×{factor} hors limites (×{min} à ×{max}) : la longueur est-elle bien en mètres ?","geometry.rescale.unusual":"Facteur inhabituel (×{ratio}) : toutes les dimensions seront multipliées par ce facteur. Vérifiez l'unité saisie.","geometry.rescale.confirm_unusual":"Je confirme ce facteur","geometry.rescale.adjust_background":"Ajuster aussi le calque de fond (conserve la superposition avec le plan)","geometry.rescale.scale_elements":"Mettre aussi à l'échelle les épaisseurs de murs, ouvertures et meubles","geometry.rescale.background_layer":"Calque de fond","geometry.rescale.impact.walls":"{subject} : toutes les longueurs et cotes seront recalculées","geometry.rescale.impact.openings":"{subject} : positions et largeurs ajustées proportionnellement","geometry.rescale.impact.rooms":"{subject} : toutes les surfaces en m² seront actualisées","geometry.rescale.impact.furniture":"{subject} : positions et dimensions ajustées","geometry.rescale.impact.bindings.one":"{subject} : position ajustée","geometry.rescale.impact.bindings.other":"{subject} : positions ajustées","geometry.rescale.impact.background_synced":"{subject} : échelle synchronisée pour conserver la superposition","geometry.rescale.impact.background_unchanged":"{subject} : inchangé (il ne sera plus superposé au plan)","geometry.rescale.submit":"Recalculer toutes les cotes","geometry.count.walls.one":"{count} mur","geometry.count.walls.other":"{count} murs","geometry.count.openings.one":"{count} ouverture","geometry.count.openings.other":"{count} ouvertures","geometry.count.rooms.one":"{count} pièce","geometry.count.rooms.other":"{count} pièces","geometry.count.furniture.one":"{count} meuble","geometry.count.furniture.other":"{count} meubles","geometry.count.bindings.one":"{count} entité","geometry.count.bindings.other":"{count} entités","geometry.furniture_category.seating":"Salon","geometry.furniture_category.bed":"Chambre","geometry.furniture_category.table":"Tables","geometry.furniture_category.storage":"Rangements","geometry.furniture_category.bathroom":"Bains","geometry.furniture_category.kitchen":"Cuisine","geometry.furniture_category.other":"Autres","geometry.furniture.sofa_3p":"Canapé 3 places","geometry.furniture.sofa_2p":"Canapé 2 places","geometry.furniture.divan":"Divan / Méridienne (Tête Gauche)","geometry.furniture.divan_right":"Divan / Méridienne (Tête Droite)","geometry.furniture.armchair":"Fauteuil club","geometry.furniture.coffee_table":"Table basse","geometry.furniture.bed_double":"Lit double (Queen)","geometry.furniture.bed_single":"Lit simple","geometry.furniture.nightstand":"Table de chevet","geometry.furniture.wardrobe":"Armoire dressing","geometry.furniture.open_wardrobe":"Dressing ouvert (sans portes)","geometry.furniture.dining_table_6":"Table repas (6 chaises)","geometry.furniture.desk":"Bureau avec fauteuil","geometry.furniture.chair_starck":"Chaise médaillon transparente","geometry.furniture.console":"Console murale","geometry.furniture.toilet":"WC / Toilettes","geometry.furniture.shower":"Douche italienne","geometry.furniture.bathtub":"Baignoire droite","geometry.furniture.sink_vanity":"Meuble vasque","geometry.furniture.kitchen_sink":"Évier cuisine double","geometry.furniture.cooktop":"Plaque de cuisson","geometry.furniture.fridge":"Réfrigérateur","geometry.furniture.fridge_us":"Réfrigérateur américain","geometry.furniture.dishwasher":"Lave-vaisselle","geometry.furniture.washing_machine":"Lave-linge","geometry.furniture.double_vanity":"Meuble double vasque","geometry.furniture.towel_dryer":"Sèche-serviettes","geometry.furniture.mirror":"Miroir mural","geometry.furniture.wall_art":"Tableau / Poster","geometry.furniture.straight_stairs":"Escalier droit"},Pi={"geometry.close":"Close","geometry.cancel":"Cancel","geometry.meters":"meters","geometry.value_m":"{value} m","geometry.value_m2":"{value} m²","geometry.value_m3":"{value} m³","geometry.room.title":"Room properties","geometry.room.default_name":"Room","geometry.room.name_label":"Room name","geometry.room.area_label":"Home Assistant area","geometry.room.area_none":"No linked area","geometry.room.area_missing":"Area not found ({id})","geometry.room.area_hint":"Links this room of the plan to a Home Assistant area.","geometry.room.height_label":"Ceiling height (3D view)","geometry.room.height_inherit":"Project default height ({height} m)","geometry.room.height_invalid":"Invalid height: enter a value between {min} and {max} m.","geometry.room.height_presets":"Common heights","geometry.room.height_preset":"{height} m ({name})","geometry.room.preset.basement":"Basement","geometry.room.preset.attic":"Attic","geometry.room.preset.standard":"Standard","geometry.room.preset.high":"High","geometry.room.preset.haussmann":"Haussmann-style","geometry.room.preset.cathedral":"Cathedral","geometry.room.surface_interior":"Interior area","geometry.room.surface_axis":"Area to wall centerlines","geometry.room.surface_axis_detail":"To wall centerlines: {area} m²","geometry.room.surface_not_deducted":"Wall thickness not deducted","geometry.room.volume":"Calculated 3D volume","geometry.room.color_label":"Room fill color","geometry.room.color.sky":"Sky blue","geometry.room.color.violet":"Modern violet","geometry.room.color.amber":"Warm amber","geometry.room.color.emerald":"Natural emerald","geometry.room.color.indigo":"Deep indigo","geometry.room.color.rose":"Pastel pink","geometry.room.color.slate":"Slate gray","geometry.room.delete":"Delete","geometry.room.delete_confirm":'Delete the room "{name}"?',"geometry.room.save":"Save","geometry.rescale.title":"Rescale the plan","geometry.rescale.subtitle":"Automatically recalculates every dimension and measurement","geometry.rescale.measured":"Current measured length","geometry.rescale.target":"New target length","geometry.rescale.input_label":"What is the real length of this segment, in meters?","geometry.rescale.factor_label":"Overall scale factor","geometry.rescale.factor_value":"× {ratio} ({percent})","geometry.rescale.error_measured":"The measured length is invalid: measure it again on the plan.","geometry.rescale.error_number":"Enter a number (e.g. {example}).","geometry.rescale.error_positive":"The length must be greater than zero.","geometry.rescale.error_range":"Factor ×{factor} is out of range (×{min} to ×{max}): is the length really in meters?","geometry.rescale.unusual":"Unusual factor (×{ratio}): every dimension will be multiplied by this factor. Check the unit you entered.","geometry.rescale.confirm_unusual":"I confirm this factor","geometry.rescale.adjust_background":"Also adjust the background layer (keeps it lined up with the plan)","geometry.rescale.scale_elements":"Also scale wall thicknesses, opening widths and furniture dimensions","geometry.rescale.background_layer":"Background layer","geometry.rescale.impact.walls":"{subject}: every length and dimension will be recalculated","geometry.rescale.impact.openings":"{subject}: positions and widths adjusted proportionally","geometry.rescale.impact.rooms":"{subject}: every area in m² will be updated","geometry.rescale.impact.furniture":"{subject}: positions and sizes adjusted","geometry.rescale.impact.bindings.one":"{subject}: position adjusted","geometry.rescale.impact.bindings.other":"{subject}: positions adjusted","geometry.rescale.impact.background_synced":"{subject}: scale synchronized so it stays lined up","geometry.rescale.impact.background_unchanged":"{subject}: unchanged (it will no longer line up with the plan)","geometry.rescale.submit":"Recalculate all dimensions","geometry.count.walls.one":"{count} wall","geometry.count.walls.other":"{count} walls","geometry.count.openings.one":"{count} opening","geometry.count.openings.other":"{count} openings","geometry.count.rooms.one":"{count} room","geometry.count.rooms.other":"{count} rooms","geometry.count.furniture.one":"{count} furniture item","geometry.count.furniture.other":"{count} furniture items","geometry.count.bindings.one":"{count} entity","geometry.count.bindings.other":"{count} entities","geometry.furniture_category.seating":"Living room","geometry.furniture_category.bed":"Bedroom","geometry.furniture_category.table":"Tables","geometry.furniture_category.storage":"Storage","geometry.furniture_category.bathroom":"Bathroom","geometry.furniture_category.kitchen":"Kitchen","geometry.furniture_category.other":"Other","geometry.furniture.sofa_3p":"3-seat sofa","geometry.furniture.sofa_2p":"2-seat sofa","geometry.furniture.divan":"Daybed / chaise longue (head left)","geometry.furniture.divan_right":"Daybed / chaise longue (head right)","geometry.furniture.armchair":"Club armchair","geometry.furniture.coffee_table":"Coffee table","geometry.furniture.bed_double":"Double bed (queen)","geometry.furniture.bed_single":"Single bed","geometry.furniture.nightstand":"Nightstand","geometry.furniture.wardrobe":"Wardrobe","geometry.furniture.open_wardrobe":"Open wardrobe (no doors)","geometry.furniture.dining_table_6":"Dining table (6 chairs)","geometry.furniture.desk":"Desk with chair","geometry.furniture.chair_starck":"Clear medallion chair","geometry.furniture.console":"Wall console table","geometry.furniture.toilet":"Toilet","geometry.furniture.shower":"Walk-in shower","geometry.furniture.bathtub":"Rectangular bathtub","geometry.furniture.sink_vanity":"Bathroom vanity","geometry.furniture.kitchen_sink":"Double kitchen sink","geometry.furniture.cooktop":"Cooktop","geometry.furniture.fridge":"Refrigerator","geometry.furniture.fridge_us":"American refrigerator","geometry.furniture.dishwasher":"Dishwasher","geometry.furniture.washing_machine":"Washing machine","geometry.furniture.double_vanity":"Double vanity","geometry.furniture.towel_dryer":"Towel dryer","geometry.furniture.mirror":"Wall mirror","geometry.furniture.wall_art":"Wall poster / Artwork","geometry.furniture.straight_stairs":"Straight staircase"},Ps={fr:Si,en:Pi};je("fr",Si);je("en",Pi);function Is(n){return Object.values(Ps).map(t=>t[n]).filter(t=>typeof t=="string")}const fn=2,Ts=["standard","partition","loadbearing","exterior"],Ds=["paint","brick","stone","wood_cladding","concrete","plaster"],As=["door","double_door","sliding_door","garage_door","window","french_window"],Cs=["none","parquet_oak","parquet_herringbone","tiles_light","tiles_slate","terracotta","marble","concrete","carpet","grass","decking"],Rs=["toggle","more-info","navigate","none"],Ii=["seating","bed","table","kitchen","bathroom","storage","other"],Ls=["default","oak","walnut","fabric","leather","metal","glass","ceramic"],dr=12,Ti=["seating","bed","table","storage","bathroom","kitchen","other"],Xh=Object.freeze(Object.defineProperties({},Object.fromEntries([...new Set([...Ti,...Ii])].map(n=>[n,{enumerable:!0,get:()=>R(`geometry.furniture_category.${n}`)}])))),Di=1.5,Os="📦",Ai=[["stroke","#94a3b8","#475569"],["selected","#38bdf8","#0284c7"],["fill","rgba(30, 41, 59, 0.85)","rgba(226, 232, 240, 0.9)"],["selected-fill","rgba(56, 189, 248, 0.25)","rgba(2, 132, 199, 0.16)"],["accent","rgba(51, 65, 85, 0.9)","rgba(203, 213, 225, 0.95)"],["soft","rgba(241, 245, 249, 0.2)","rgba(255, 255, 255, 0.85)"],["water","rgba(2, 132, 199, 0.25)","rgba(2, 132, 199, 0.18)"],["heat","rgba(239, 68, 68, 0.2)","rgba(220, 38, 38, 0.16)"],["glass","rgba(56, 189, 248, 0.15)","rgba(2, 132, 199, 0.12)"],["highlight","#cbd5e1","#334155"],["frost","#38bdf8","#0284c7"],["brass","#f59e0b","#b45309"],["drain","#0284c7","#0369a1"]],Lt=Object.fromEntries(Ai.map(([n,t])=>[n,{token:n,value:t}]));function fr(n){return Ai.map(([t,e,r])=>`--arch-furniture-${t}: var(--ha-arch-furniture-${t}, ${n==="dark"?e:r});`).join(`
`)}bn`
  :host {
    ${hn(fr("dark"))}
  }

  :host([scheme='light']) {
    ${hn(fr("light"))}
  }
`;const Ns=/^[#a-zA-Z0-9(),.%\s+-]{1,64}$/,Fs=/url\s*\(|expression|image-set/i;function kt(n,t,e){return Math.min(Math.max(n,t),e)}function W(n,t,e,r,i,o=0,s={}){const a=Math.max(0,e),c=Math.max(0,r);return{kind:"rect",x:n,y:t,w:a,h:c,r:kt(o,0,Math.min(a,c)/2),paint:i,...s}}function Y(n,t,e,r,i,o={}){return{kind:"ellipse",cx:n,cy:t,rx:Math.max(0,e),ry:Math.max(0,r),paint:i,...o}}function D(n,t,e,r,i,o={}){return{kind:"line",x1:n,y1:t,x2:e,y2:r,paint:i,...o}}function ae(n,t,e={}){return{kind:"path",d:n,paint:t,...e}}function z(n,t,e=.08){return W(-n/2,-t/2,n,t,"body",Math.min(n,t)*e)}function js(n){return n.map(t=>{switch(t.kind){case"rect":return{...t,x:-(t.x+t.w)};case"ellipse":return{...t,cx:-t.cx};case"line":return{...t,x1:-t.x1,x2:-t.x2};case"path":return{...t,d:t.d.map(e=>{switch(e[0]){case"M":case"L":return[e[0],-e[1],e[2]];case"Q":return["Q",-e[1],e[2],-e[3],e[4]];case"A":return["A",e[1],e[2],e[3],e[4]===1?0:1,-e[5],e[6]];default:return e}})}}})}function pr(n,t,e,r){const i=kt(n*r,.1,n*.25),o=kt(t*.26,.12,t*.45),s=Math.min(.04,n*.02,t*.04),a=n-i*2,c=a/e,l=[z(n,t),W(-n/2+i,-t/2,a,o,"accent",o*.2),W(-n/2,-t/2,i,t,"accent",i*.3),W(n/2-i,-t/2,i,t,"accent",i*.3)];for(let h=0;h<e;h++){const u=c-s;l.push(W(-n/2+i+h*c+s/2,-t/2+o+s/2,u,t-o-s,"body",Math.min(u,t)*.1))}return l}function mr(n,t){const e=kt(n*.22,.15,n*.4),r=kt(t*.24,.1,t*.45),i=Math.min(.05,n*.03,t*.05),o=n-e,s=-t/2+r+i,a=Math.max(s,t/2-i);return[z(n,t,.1),W(-n/2,-t/2,n*.65,r,"accent",r*.25),W(-n/2,-t/2,e,t,"accent",e*.2),W(-n/2+e+i,-t/2+r+i,o-i*2,t-r-i*2,"body",Math.min(o,t)*.08),D(-n/2+e+o/3,s,-n/2+e+o/3,a,"outline",{dash:"3,3",opacity:.5}),D(-n/2+e+o*2/3,s,-n/2+e+o*2/3,a,"outline",{dash:"3,3",opacity:.5})]}function gr(n,t,e){const r=Math.min(n*.05,t*.04,.08),i=Math.min(t*.03,.05),o=t*.18,s=(n-r*(e+1))/e,a=-t/2+i+r,c=Math.min(t/2,a+o+r),l=[z(n,t,.06),D(-n/2,-t/2+i,n/2,-t/2+i,"highlight",{strokeWidth:2.5})];for(let h=0;h<e;h++)l.push(W(-n/2+r+h*(s+r),a,s,o,"soft",Math.min(s,o)*.2));return l.push(ae([["M",-n/2+r/2,c],["Q",0,c+t*.04,n/2-r/2,c]],"outline",{strokeWidth:1.8})),l}const zs=[{type:"sofa_3p",name:"Canapé 3 places",category:"seating",width:2.2,length:.95,icon:"🛋️",strokeWidth:1.6,shapes:(n,t)=>pr(n,t,3,.1)},{type:"sofa_2p",name:"Canapé 2 places",category:"seating",width:1.6,length:.9,icon:"🛋️",strokeWidth:1.6,shapes:(n,t)=>pr(n,t,2,.12)},{type:"divan",name:"Divan / Méridienne (Tête Gauche)",category:"seating",width:1.8,length:.85,icon:"🛋️",strokeWidth:1.6,shapes:(n,t)=>mr(n,t)},{type:"divan_right",name:"Divan / Méridienne (Tête Droite)",category:"seating",width:1.8,length:.85,icon:"🛋️",strokeWidth:1.6,shapes:(n,t)=>js(mr(n,t))},{type:"armchair",name:"Fauteuil club",category:"seating",width:.85,length:.85,icon:"🪑",shapes:(n,t)=>{const e=kt(n*.18,.08,n*.3),r=kt(t*.28,.1,t*.45),i=Math.min(.04,n*.04,t*.04);return[z(n,t),W(-n/2+e,-t/2,n-e*2,r,"accent",r*.2),W(-n/2,-t/2,e,t,"accent",e*.3),W(n/2-e,-t/2,e,t,"accent",e*.3),W(-n/2+e+i/2,-t/2+r+i/2,n-e*2-i,t-r-i,"body",Math.min(n,t)*.06)]}},{type:"coffee_table",name:"Table basse",category:"seating",width:1.1,length:.6,icon:"☕",shapes:(n,t)=>{const e=Math.min(n,t)*.12;return[z(n,t,.12),D(-n/2+e,-t/2+e,n/2-e,t/2-e,"outline",{dash:"3,3",opacity:.4}),D(n/2-e,-t/2+e,-n/2+e,t/2-e,"outline",{dash:"3,3",opacity:.4})]}},{type:"bed_double",name:"Lit double (Queen)",category:"bed",width:1.6,length:2,icon:"🛏️",strokeWidth:1.6,shapes:(n,t)=>gr(n,t,2)},{type:"bed_single",name:"Lit simple",category:"bed",width:.9,length:1.9,icon:"🛏️",shapes:(n,t)=>gr(n,t,1)},{type:"nightstand",name:"Table de chevet",category:"bed",width:.45,length:.4,icon:"🕰️",strokeWidth:1.4,shapes:(n,t)=>{const e=Math.min(n,t)*.1,r=Math.min(n,t)*.05;return[z(n,t),D(-n/2+e,0,n/2-e,0,"outline",{strokeWidth:1.2}),Y(0,-t/4,r,r,"knob"),Y(0,t/4,r,r,"knob")]}},{type:"wardrobe",name:"Armoire dressing",category:"storage",width:1.8,length:.6,icon:"🚪",shapes:(n,t)=>{const e=Math.min(n,t)*.1;return[z(n,t,.05),D(-n/2+n/3,-t/2,-n/2+n/3,t/2,"outline"),D(-n/2+n*2/3,-t/2,-n/2+n*2/3,t/2,"outline"),D(-n/2+e,0,n/2-e,0,"outline",{dash:"4,3",strokeWidth:1.2,opacity:.6})]}},{type:"open_wardrobe",name:"Dressing ouvert (sans portes)",category:"storage",width:1.8,length:.55,icon:"👔",shapes:(n,t)=>{const e=Math.min(n,t)*.08;return[z(n,t,.02),D(-n/2+n/3,-t/2,-n/2+n/3,t/2,"outline"),D(-n/2+n*2/3,-t/2,-n/2+n*2/3,t/2,"outline"),D(-n/2+e,-t/4,-n/2+n/3-e,-t/4,"outline"),D(-n/2+e,t/4,-n/2+n/3-e,t/4,"outline"),D(-n/2+n*2/3+e,-t/4,n/2-e,-t/4,"outline"),D(-n/2+n*2/3+e,t/4,n/2-e,t/4,"outline"),D(-n/2+n/3+e,0,-n/2+n*2/3-e,0,"outline",{strokeWidth:2,opacity:.85})]}},{type:"dining_table_6",name:"Table repas (6 chaises)",category:"table",width:1.6,length:.9,icon:"🍽️",shapes:(n,t)=>{const e=n*.24,r=Math.min(.18,t*.25),i=n*.04,o=[-n/2+i,-e/2,n/2-e-i],s=Math.min(e,r)*.2;return[z(n,t,.06),...o.map(a=>W(a,-t/2-r,e,r,"body",s)),...o.map(a=>W(a,t/2,e,r,"body",s))]}},{type:"desk",name:"Bureau avec fauteuil",category:"table",width:1.4,length:.7,icon:"💻",shapes:(n,t)=>{const e=Math.min(n*.4,.6),r=Math.min(t*.06,.05),i=Math.min(n*.2,t*.45);return[z(n,t,.05),W(-e/2,-t/2+t*.08,e,r,"highlight",r*.25),ae([["M",-i,t/2],["A",i,i,0,1,i,t/2]],"outline",{dash:"3,3"})]}},{type:"chair_starck",name:"Chaise médaillon transparente",legacyNames:["Chaise Starck (Ghost)"],category:"table",width:.54,length:.55,icon:"🪑",shapes:(n,t)=>{const e=Math.min(n,t),r=n*.04,i=-t/2+t*.11;return[W(-n/2+r,i,n-r*2,t-t*.18,"body",e*.11),Y(0,i,e*.32,t*.16,"glass",{strokeWidth:1.6}),ae([["M",-n/2+r*2,-t/2+t*.18],["Q",-n/2+r*.5,0,-n/2+r*3,t/2-t*.11]],"outline",{strokeWidth:1.4,opacity:.8}),ae([["M",n/2-r*2,-t/2+t*.18],["Q",n/2-r*.5,0,n/2-r*3,t/2-t*.11]],"outline",{strokeWidth:1.4,opacity:.8}),Y(0,t*.08,e*.21,e*.21,"outline",{dash:"2,2",opacity:.4})]}},{type:"console",name:"Console murale",category:"table",width:1.2,length:.35,icon:"🗄️",shapes:(n,t)=>{const e=Math.min(n,t)*.08,r=(n-e*3)/2,i=Math.min(n,t)*.05;return[z(n,t,.08),W(-n/2+e,-t/2+e,r,t-e*2,"accent",e*.6),W(e/2,-t/2+e,r,t-e*2,"accent",e*.6),Y(-n/4,0,i,i,"brass"),Y(n/4,0,i,i,"brass")]}},{type:"toilet",name:"WC / Toilettes",category:"bathroom",width:.45,length:.65,icon:"🚽",shapes:(n,t)=>{const e=t*.28,r=n*.04,i=Math.max(0,n/2-r),o=-t/2+e,s=Math.max(o,t/2-i);return[W(-n/2,-t/2,n,e,"accent",Math.min(n,e)*.15),ae([["M",-n/2+r,o],["L",n/2-r,o],["L",n/2-r,s],["A",i,i,0,1,-n/2+r,s],["Z"]],"body")]}},{type:"shower",name:"Douche italienne",category:"bathroom",width:.9,length:.9,icon:"🚿",shapes:(n,t)=>{const e=Math.min(n,t)*.045,r={strokeWidth:1,dash:"2,2",opacity:.6};return[z(n,t,.03),D(-n/2,-t/2,0,0,"outline",r),D(n/2,-t/2,0,0,"outline",r),D(-n/2,t/2,0,0,"outline",r),D(n/2,t/2,0,0,"outline",r),Y(0,0,e,e,"drain")]}},{type:"bathtub",name:"Baignoire droite",category:"bathroom",width:1.7,length:.75,icon:"🛁",strokeWidth:1.6,shapes:(n,t)=>{const e=Math.min(n,t)*.08,r=Math.min(n,t)*.035;return[z(n,t,.07),W(-n/2+e,-t/2+e,n-e*2,t-e*2,"water",(t-e*2)/2),Y(-n/2+e+Math.min(n,t)*.15,0,r,r,"knob")]}},{type:"sink_vanity",name:"Meuble vasque",category:"bathroom",width:.9,length:.5,icon:"🧼",shapes:(n,t)=>{const e=t*.65/2,r=Math.min(n,t)*.04;return[z(n,t,.06),Y(0,0,n*.65/2,e,"water"),Y(0,-e+r*1.2,r,r,"knob")]}},{type:"double_vanity",name:"Meuble double vasque",category:"bathroom",width:1.4,length:.5,icon:"🫧",shapes:(n,t)=>{const e=n*.35,r=t*.65/2,i=Math.min(n,t)*.04,o=-n/4,s=n/4;return[z(n,t,.06),Y(o,0,e/2,r,"water"),Y(o,-r+i*1.2,i,i,"knob"),Y(s,0,e/2,r,"water"),Y(s,-r+i*1.2,i,i,"knob")]}},{type:"towel_dryer",name:"Sèche-serviettes",category:"bathroom",width:.55,length:.15,icon:"♨️",shapes:(n,t)=>{const r=t/5;return[z(n,t,.04),...Array.from({length:4},(i,o)=>{const s=-t/2+(o+1)*r;return D(-n/2+.04,s,n/2-.04,s,"heat",{strokeWidth:1.5})})]}},{type:"kitchen_sink",name:"Évier cuisine double",category:"kitchen",width:1,length:.6,icon:"🚰",shapes:(n,t)=>{const e=Math.min(n,t)*.08,r=(n-e*3)/2,i=t-e*2.6;return[z(n,t,.05),W(-n/2+e,-t/2+e*1.6,r,i,"water",Math.min(r,i)*.12),W(e/2,-t/2+e*1.6,r,i,"water",Math.min(r,i)*.12),Y(0,-t/2+e*.8,e*.4,e*.4,"brass")]}},{type:"cooktop",name:"Plaque de cuisson",category:"kitchen",width:.6,length:.6,icon:"🍳",shapes:(n,t)=>{const e=Math.min(n,t)*.18,r=Math.min(n,t)*.13;return[z(n,t,.07),Y(-n/4,-t/4,e,e,"heat"),Y(n/4,-t/4,r,r,"heat"),Y(-n/4,t/4,r,r,"heat"),Y(n/4,t/4,e,e,"heat")]}},{type:"fridge",name:"Réfrigérateur",category:"kitchen",width:.65,length:.65,icon:"🧊",shapes:(n,t)=>{const e=Math.min(n,t)*.18,r=[90,30,150].map(i=>{const o=e*Math.cos(i*Math.PI/180),s=e*Math.sin(i*Math.PI/180);return D(-o,t*.06-s,o,t*.06+s,"frost",{strokeWidth:1.4})});return[z(n,t,.05),D(-n/2,-t/2+t*.09,n/2,-t/2+t*.09,"outline",{strokeWidth:2}),D(-n/2+n*.12,-t/2+t*.045,-n/2+n*.3,-t/2+t*.045,"frost",{strokeWidth:2}),...r]}},{type:"fridge_us",name:"Réfrigérateur américain",category:"kitchen",width:.95,length:.75,icon:"🧊",shapes:(n,t)=>[z(n,t,.05),D(0,-t/2,0,t/2,"outline",{strokeWidth:1.8}),D(-n/2,-t/2+t*.1,n/2,-t/2+t*.1,"outline",{strokeWidth:1.4}),D(-.04,-t/2+.02,-.04,-t/2+.08,"brass",{strokeWidth:2.2}),D(.04,-t/2+.02,.04,-t/2+.08,"brass",{strokeWidth:2.2})]},{type:"dishwasher",name:"Lave-vaisselle",category:"kitchen",width:.6,length:.6,icon:"🍽️",shapes:(n,t)=>{const e=Math.min(n,t)*.04;return[z(n,t,.05),D(-n/2,-t/2+t*.15,n/2,-t/2+t*.15,"outline",{strokeWidth:1.5}),Y(-n/4,-t/2+t*.075,e,e,"knob"),D(-n*.1,-t/2+t*.075,n*.3,-t/2+t*.075,"outline",{strokeWidth:1.5}),W(-n/2+.06,-t/2+t*.22,n-.12,t*.65,"outline",.03,{strokeWidth:1,dash:"3,3",opacity:.6})]}},{type:"washing_machine",name:"Lave-linge",category:"kitchen",width:.6,length:.6,icon:"🧺",shapes:(n,t)=>{const e=Math.min(n,t)*.32,r=Math.min(n,t)*.035;return[z(n,t,.05),D(-n/2,-t/2+t*.15,n/2,-t/2+t*.15,"outline",{strokeWidth:1.5}),Y(-n/4,-t/2+t*.075,r,r,"knob"),Y(n/4,-t/2+t*.075,r*1.5,r*1.5,"knob"),Y(0,t*.08,e,e,"glass",{strokeWidth:2}),Y(0,t*.08,e*.5,e*.5,"water",{strokeWidth:1.2})]}},{type:"mirror",name:"Miroir mural",category:"other",width:.8,length:.12,icon:"🪞",shapes:(n,t)=>[z(n,t,.04),W(-n/2+.02,-t/2+.02,n-.04,t-.04,"glass",.02),D(-n/3,-t/4,-n/6,t/4,"highlight",{strokeWidth:1.2,opacity:.8})]},{type:"wall_art",name:"Tableau / Poster",category:"other",width:.9,length:.1,icon:"🖼️",shapes:(n,t)=>[z(n,t,.04),W(-n/2+.02,-t/2+.02,n-.04,t-.04,"accent",.01),D(-n/2+.04,0,n/2-.04,0,"highlight",{strokeWidth:1.2})]},{type:"straight_stairs",name:"Escalier droit",category:"other",width:.9,length:2.8,icon:"🪜",shapes:(n,t)=>{const r=t/13,i=[z(n,t,.02)];for(let o=1;o<13;o++){const s=-t/2+o*r;i.push(D(-n/2,s,n/2,s,"outline",{strokeWidth:1.2}))}return i.push(D(0,t/2-.2,0,-t/2+.3,"outline",{strokeWidth:1.5})),i.push(D(-.1,-t/2+.45,0,-t/2+.3,"outline",{strokeWidth:1.5})),i.push(D(.1,-t/2+.45,0,-t/2+.3,"outline",{strokeWidth:1.5})),i}}],Ci=zs.map(n=>({...n,renderSvg:(t,e,r)=>Ks(n,t,e,r)})),qh=Ti.filter(n=>Ci.some(t=>t.category===n));function nt(n){return Ci.find(t=>t.type===n)}function Ws(n){return nt(n)?R(`geometry.furniture.${n}`):n}function Ri(n,t){return t===n.name||(n.legacyNames?.includes(t)??!1)||Is(`geometry.furniture.${n.type}`).includes(t)}function Us(n){const t=nt(n.type);return t?!n.name||Ri(t,n.name)?Ws(t.type):n.name:n.name||n.type}function Hs(n){const t=nt(n.type);return t?!n.name||Ri(t,n.name)?t.name:n.name:n.name||n.type}function Li(n,t,e){const r=Lt,i=t?r.selected:r.stroke;switch(n){case"body":return{fill:e,stroke:i};case"accent":return{fill:r.accent,stroke:i};case"soft":return{fill:r.soft,stroke:i};case"water":return{fill:r.water,stroke:i};case"heat":return{fill:r.heat,stroke:i};case"glass":return{fill:r.glass,stroke:i};case"outline":return{fill:null,stroke:i};case"highlight":return t?{fill:r.selected,stroke:r.selected}:{fill:r.highlight,stroke:r.highlight};case"frost":return{fill:null,stroke:r.frost};case"knob":return{fill:i,stroke:null};case"brass":return{fill:t?r.selected:r.brass,stroke:null};case"drain":return{fill:t?r.selected:r.drain,stroke:null}}}function pn(n){return n?n.value:"none"}function ye(n){return n?n.token?`var(--arch-furniture-${n.token}, ${n.value})`:n.value:"none"}function yr(n){return n&&Ns.test(n)&&!Fs.test(n)?n:void 0}function Ys(n,t,e){if(n)return Lt["selected-fill"];const r=yr(t)??yr(e);return r?{value:r}:Lt.fill}function gt(n){return typeof n=="number"&&Number.isFinite(n)&&n>0?n:void 0}function Oi(n,t){return{w:gt(n.width)??t?.width??1,l:gt(n.length)??t?.length??1}}function Ni(n,t,e,r,i,o,s){const a=Ys(i,o,n?.defaultColor),l={shapes:n!==void 0&&Math.min(t,e)*r>=dr?n.shapes(t,e):[z(t,e,.06)],strokeWidth:n?.strokeWidth??Di,bodyFill:a,selected:i};return!n&&Math.min(t,e)*r>=dr&&(l.icon={text:s||Os,size:kt(Math.min(t,e)*r*.5,8,16)}),l}function Fi(n,t){const e=nt(n.type),{w:r,l:i}=Oi(n,e),o=gt(t.pixelsPerMeter)??1;return{sym:Ni(e,r,i,o,t.selected===!0,n.color,n.icon),k:o}}function T(n){const t=Math.round(n*100)/100;return t===0?0:t}function ji(n,t){return n.map(e=>{switch(e[0]){case"M":case"L":return`${e[0]} ${T(e[1]*t)} ${T(e[2]*t)}`;case"Q":return`Q ${T(e[1]*t)} ${T(e[2]*t)} ${T(e[3]*t)} ${T(e[4]*t)}`;case"A":return`A ${T(e[1]*t)} ${T(e[2]*t)} 0 ${e[3]} ${e[4]} ${T(e[5]*t)} ${T(e[6]*t)}`;default:return"Z"}}).join(" ")}function Bs(n,t){switch(n.kind){case"rect":return[["x",T(n.x*t)],["y",T(n.y*t)],["width",T(n.w*t)],["height",T(n.h*t)],["rx",T((n.r??0)*t)]];case"ellipse":return[["cx",T(n.cx*t)],["cy",T(n.cy*t)],["rx",T(n.rx*t)],["ry",T(n.ry*t)]];case"line":return[["x1",T(n.x1*t)],["y1",T(n.y1*t)],["x2",T(n.x2*t)],["y2",T(n.y2*t)]];case"path":return[["d",ji(n.d,t)]]}}function Xs(n,t){const e=Li(n.paint,t.selected,t.bodyFill),r=[["fill",pn(e.fill)],["stroke",pn(e.stroke)]];return e.stroke&&r.push(["stroke-width",n.strokeWidth??t.strokeWidth]),e.stroke&&n.dash&&r.push(["stroke-dasharray",n.dash]),n.opacity!==void 0&&r.push(["opacity",n.opacity]),r}function qs(n,t,e){const r=Li(n.paint,e.selected,e.bodyFill),i=`fill: ${ye(r.fill)}; stroke: ${ye(r.stroke)}`,o=r.stroke?n.strokeWidth??e.strokeWidth:$,s=r.stroke&&n.dash?n.dash:$,a=n.opacity??$;switch(n.kind){case"rect":return w`<rect x=${T(n.x*t)} y=${T(n.y*t)} width=${T(n.w*t)} height=${T(n.h*t)} rx=${T((n.r??0)*t)}
        style=${i} stroke-width=${o} stroke-dasharray=${s} opacity=${a} />`;case"ellipse":return w`<ellipse cx=${T(n.cx*t)} cy=${T(n.cy*t)} rx=${T(n.rx*t)} ry=${T(n.ry*t)}
        style=${i} stroke-width=${o} stroke-dasharray=${s} opacity=${a} />`;case"line":return w`<line x1=${T(n.x1*t)} y1=${T(n.y1*t)} x2=${T(n.x2*t)} y2=${T(n.y2*t)}
        style=${i} stroke-width=${o} stroke-dasharray=${s} opacity=${a} />`;case"path":return w`<path d=${ji(n.d,t)}
        style=${i} stroke-width=${o} stroke-dasharray=${s} opacity=${a} />`}}function Gs(n,t,e,r){const i=n.viewBox,o=c=>Math.round(c*1e4)/1e4||0,s=t*r/i.width,a=e*r/i.height;return`translate(${o(-t*r/2-i.minX*s)}, ${o(-e*r/2-i.minY*a)}) scale(${o(s)}, ${o(a)})`}function Vs(n,t){const e=n.customSvg;if(e){const o=gt(n.width)??1,s=gt(n.length)??1,a=gt(t.pixelsPerMeter)??1,c=e.viewBox,l=`data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${c.minX} ${c.minY} ${c.width} ${c.height}">${e.markup}</svg>`)}`;return w`
      <g class="furniture-symbol furniture-custom-svg">
        ${t.selected?w`<rect x=${T(-o*a/2)} y=${T(-s*a/2)} width=${T(o*a)} height=${T(s*a)}
          style=${`fill: ${ye(Lt["selected-fill"])}; stroke: ${ye(Lt.selected)}`}
          stroke-width=${Di} />`:$}
        <image x=${T(-o*a/2)} y=${T(-s*a/2)} width=${T(o*a)} height=${T(s*a)} preserveAspectRatio="none" href=${l} />
      </g>
    `}const{sym:r,k:i}=Fi(n,t);return zi(r,i)}function zi(n,t){return w`
    <g class="furniture-symbol">
      ${n.shapes.map(e=>qs(e,t,n))}
      ${n.icon?w`<text x="0" y=${T(n.icon.size*.35)} text-anchor="middle" font-size=${T(n.icon.size)}
        style=${`fill: ${ye(Lt.highlight)}; stroke: none`}>${n.icon.text}</text>`:$}
    </g>
  `}function Ks(n,t,e,r){const i=t>0?t/n.width:1;return zi(Ni(n,Math.max(0,t)/i,Math.max(0,e)/i,i,r),i)}function Ze(n){return n.replace(/[<>&'"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;","'":"&apos;",'"':"&quot;"})[t])}function Zs(n,t){const e=n.customSvg;if(e){const a=gt(n.width)??1,c=gt(n.length)??1,l=gt(t.pixelsPerMeter)??1,h=Gs(e,a,c,l);return`<g class="furniture-symbol furniture-custom-svg"><g transform="${Ze(h)}">${e.markup}</g></g>`}const{sym:r,k:i}=Fi(n,t),o=a=>a.map(([c,l])=>`${c}="${Ze(String(l))}"`).join(" "),s=r.shapes.map(a=>`<${a.kind} ${o([...Bs(a,i),...Xs(a,r)])} />`);return r.icon&&s.push(`<text x="0" y="${T(r.icon.size*.35)}" text-anchor="middle" font-size="${T(r.icon.size)}" fill="${pn(Lt.highlight)}" stroke="none">${Ze(r.icon.text)}</text>`),`<g class="furniture-symbol">${s.join("")}</g>`}function Js(n,t,e){let r=-t/2,i=-e/2,o=t/2,s=e/2;const a=(c,l)=>{r=Math.min(r,c),i=Math.min(i,l),o=Math.max(o,c),s=Math.max(s,l)};for(const c of n)switch(c.kind){case"rect":a(c.x,c.y),a(c.x+c.w,c.y+c.h);break;case"ellipse":a(c.cx-c.rx,c.cy-c.ry),a(c.cx+c.rx,c.cy+c.ry);break;case"line":a(c.x1,c.y1),a(c.x2,c.y2);break;case"path":for(const l of c.d)l[0]==="M"||l[0]==="L"?a(l[1],l[2]):l[0]==="Q"?(a(l[1],l[2]),a(l[3],l[4])):l[0]==="A"&&a(l[5],l[6]);break}return{minX:r,minY:i,maxX:o,maxY:s}}function Qs(n){const t=nt(n.type),{w:e,l:r}=Oi(n,t),i=Js(t?t.shapes(e,r):[],e,r),o=(n.rotation??0)%360*Math.PI/180,s=Math.cos(o),a=Math.sin(o);let c=1/0,l=1/0,h=-1/0,u=-1/0;for(const[f,g]of[[i.minX,i.minY],[i.maxX,i.minY],[i.maxX,i.maxY],[i.minX,i.maxY]]){const d=n.position.x+f*s-g*a,m=n.position.y+f*a+g*s;c=Math.min(c,d),l=Math.min(l,m),h=Math.max(h,d),u=Math.max(u,m)}return{minX:c,minY:l,maxX:h,maxY:u}}je("fr",{"ui.level.sous-sol":"Sous-Sol","ui.level.sous-sol.full":"Sous-Sol","ui.level.rdc":"RDC","ui.level.rdc.full":"Rez-de-Chaussée","ui.level.etage1":"1er Étage","ui.level.etage1.full":"1er Étage","ui.level.etage2":"2ème Étage","ui.level.etage2.full":"2ème Étage","ui.level.etage3":"3ème Étage","ui.level.etage3.full":"3ème Étage","ui.level.jardin":"Jardin","ui.level.jardin.full":"Jardin","ui.level.autre":"Autre","ui.level.autre.full":"Autre","ui.project.default_name":"Nouveau plan","ui.project.default_room_name":"Pièce","ui.api.size_mib":"{value} Mo","ui.api.conflict":"Le plan a été modifié ailleurs depuis son ouverture.","ui.api.conflict_revision":"Le plan a été modifié ailleurs depuis son ouverture (révision serveur {revision}).","ui.api.unauthorized":"Action réservée aux administrateurs Home Assistant.","ui.api.payload_too_large":"Données trop volumineuses pour le serveur.","ui.api.payload_too_large_size":"Données trop volumineuses pour le serveur ({size}, maximum {limit}).","ui.api.not_connected":"Connexion à Home Assistant indisponible.","ui.api.connection_lost":"La connexion à Home Assistant a été perdue.","ui.api.invalid_project_id":"Identifiant de projet invalide : {id}","ui.api.invalid_asset_id":"Identifiant d'image invalide : {id}","ui.api.not_found":"Ressource introuvable sur le serveur.","ui.api.project_not_found":"Plan introuvable sur le serveur (il a peut-être été supprimé).","ui.api.write_failed":"Le serveur n'a pas pu enregistrer les données.","ui.api.unknown_command":"Commande inconnue du serveur : redémarrez Home Assistant après la mise à jour de Home Architect.","ui.api.file_too_large":"Fichier trop volumineux pour le serveur.","ui.api.unsupported_media_type":"Format d'image non pris en charge.","ui.api.invalid_image":"Image invalide ou corrompue.","ui.api.not_ready":"Home Architect n'est pas encore chargé sur le serveur.","ui.api.http_error":"Erreur HTTP {status}.","ui.api.background_not_uploaded":"L'image de fond doit être téléversée sur le serveur avant la sauvegarde.","ui.api.project_too_large":"Plan trop volumineux ({size}, maximum {limit}).","ui.api.image_too_large":"Image trop volumineuse ({size}, maximum {limit}).","ui.api.svg_too_large":"SVG trop volumineux ({size}, maximum {limit}).","ui.api.invalid_upload_response":"Réponse inattendue du serveur après le téléversement.","ui.api.invalid_publish_response":"Réponse inattendue du serveur après la publication."});je("en",{"ui.level.sous-sol":"Basement","ui.level.sous-sol.full":"Basement","ui.level.rdc":"Ground floor","ui.level.rdc.full":"Ground floor","ui.level.etage1":"First floor","ui.level.etage1.full":"First floor","ui.level.etage2":"Second floor","ui.level.etage2.full":"Second floor","ui.level.etage3":"Third floor","ui.level.etage3.full":"Third floor","ui.level.jardin":"Garden","ui.level.jardin.full":"Garden","ui.level.autre":"Other","ui.level.autre.full":"Other","ui.project.default_name":"New plan","ui.project.default_room_name":"Room","ui.api.size_mib":"{value} MB","ui.api.conflict":"The plan has been changed elsewhere since it was opened.","ui.api.conflict_revision":"The plan has been changed elsewhere since it was opened (server revision {revision}).","ui.api.unauthorized":"Only Home Assistant administrators can do this.","ui.api.payload_too_large":"The data is too large for the server.","ui.api.payload_too_large_size":"The data is too large for the server ({size}, maximum {limit}).","ui.api.not_connected":"The connection to Home Assistant is unavailable.","ui.api.connection_lost":"The connection to Home Assistant was lost.","ui.api.invalid_project_id":"Invalid project identifier: {id}","ui.api.invalid_asset_id":"Invalid image identifier: {id}","ui.api.not_found":"Resource not found on the server.","ui.api.project_not_found":"Plan not found on the server (it may have been deleted).","ui.api.write_failed":"The server could not save the data.","ui.api.unknown_command":"Unknown server command: restart Home Assistant after updating Home Architect.","ui.api.file_too_large":"The file is too large for the server.","ui.api.unsupported_media_type":"Unsupported image format.","ui.api.invalid_image":"The image is invalid or corrupted.","ui.api.not_ready":"Home Architect is not loaded on the server yet.","ui.api.http_error":"HTTP error {status}.","ui.api.background_not_uploaded":"The background image must be uploaded to the server before saving.","ui.api.project_too_large":"The plan is too large ({size}, maximum {limit}).","ui.api.image_too_large":"The image is too large ({size}, maximum {limit}).","ui.api.svg_too_large":"The SVG is too large ({size}, maximum {limit}).","ui.api.invalid_upload_response":"Unexpected server response after the upload.","ui.api.invalid_publish_response":"Unexpected server response after publishing."});function Tt(n,t,e,r){return Object.freeze({id:n,order:t,icon:e,floor:r,get label(){return R(`ui.level.${n}`)},get fullLabel(){return R(`ui.level.${n}.full`)}})}const En=Object.freeze([Tt("sous-sol",0,"🏠",-1),Tt("rdc",1,"🏠",0),Tt("etage1",2,"🏠",1),Tt("etage2",3,"🏠",2),Tt("etage3",4,"🏠",3),Tt("jardin",5,"🌳",null)]),Gh="rdc",Wi="autre",ta=Tt(Wi,En.length,"📁",null);function ze(n){return n?En.find(t=>t.id===n):void 0}function ea(n){return ze(n)!==void 0}function Vh(n){const t=ze(n);return t?t.label:!n||n===Wi?ta.label:n}function Kh(n){const t=ze(n);if(!t||t.floor===null)return null;const e=En.find(r=>r.floor===t.floor-1);return e?e.id:null}const _e=2*1024*1024,ke=3.5*1024*1024,xr=256*1024,Jt=/^[a-zA-Z0-9_-]{1,64}$/,We=/^[A-Za-z0-9_-]{1,64}-[A-Za-z0-9]{6,64}\.[A-Za-z0-9]{2,5}$/,br="abcdefghijklmnopqrstuvwxyz0123456789",tt=/^[a-z0-9_]+\.[a-z0-9_]+$/i,na=/^(?:https?:\/\/|\/)[^\s\x00-\x1f\x7f]*$/i,ra=2048,ia=/^data:image\//i,oa=/^image\/[a-z0-9.+-]+$/i,sa=/^(?:\/(?!\/)|#)[^\s\x00-\x1f\x7f\\]*$/,aa=/^[#a-zA-Z0-9(),.%\s+-]{1,64}$/,ca=/url\s*\(|expression|image-set/i,la=/^[a-z0-9_-]{1,32}:[a-z0-9_-]{1,64}$/i,ha=64,Ui=200,Hi=64,Yi=50,Bi=5,Xi=2e3,ua=.2,da=.02,fa=1.5,qi=.5,pa=.01,ma=2,ga=.9,ya=.4,Ue=50,mn=100;function G(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}function yt(n){return Array.isArray(n)?n:[]}function O(n){if(typeof n=="number")return Number.isFinite(n)?n:void 0;if(typeof n=="string"&&n.trim()!==""){const t=Number(n);return Number.isFinite(t)?t:void 0}}function Z(n,t,e){return Math.min(e,Math.max(t,n))}function J(n,t){const e=O(n);return e===void 0?t:e}function qt(n,t){const e=O(n);return e!==void 0&&e>0?Math.min(e,t):void 0}function xa(n){return typeof n=="number"&&Number.isInteger(n)&&n>=0?n:void 0}function N(n){if(typeof n!="string")return;const t=n.trim();return t===""?void 0:t}function Ct(n,t){const e=N(n);return e===void 0?void 0:e.length>t?e.slice(0,t).trim():e}function He(n){const t=N(n);return t&&aa.test(t)&&!ca.test(t)?t:void 0}function Sn(n){const t=N(n);return t&&t.length<=ha?t:void 0}function Gi(n){return typeof n=="string"?n.trim()===""?"":n:typeof n=="number"&&Number.isFinite(n)?String(n):""}function st(n){if(!G(n))return null;const t=O(n.x),e=O(n.y);return t===void 0||e===void 0?null:{x:t,y:e}}function Mt(n,t){return typeof n=="string"&&t.includes(n)?n:void 0}function Vi(n){const t=(n%360+360)%360;return t===0?0:t}function Qt(n,t,e){let r=Gi(n);for(;r===""||e.has(r);)r=Gt(t);return e.add(r),r}function Ki(n){const t=typeof crypto<"u"&&typeof crypto.getRandomValues=="function";let e="";for(;e.length<n;){const r=new Uint8Array(n*2);if(t)crypto.getRandomValues(r);else for(let i=0;i<r.length;i++)r[i]=Math.floor(Math.random()*256);for(const i of r)if(!(i>=252)&&(e+=br[i%br.length],e.length===n))break}return e}function Zi(){return`plan_${Ki(8)}`}function Gt(n){return`${n}_${Ki(10)}`}function ba(){return{size:qi,subdivisions:2,snapToGrid:!0,snapToAngles:!0,snapToElements:!0}}function Ji(n){return n&&ea(n)?n:void 0}function Qi(n){return ze(n)?.fullLabel??R("ui.project.default_name")}function va(n={}){const t=new Date().toISOString(),e=Ct(n.category,Hi);return{id:Zi(),name:Ct(n.name,Ui)??Qi(e),category:e,schema_version:fn,created_at:t,updated_at:t,pixelsPerMeter:Z(J(n.pixelsPerMeter,Yi),Bi,Xi),grid:ba(),walls:[],openings:[],rooms:[],bindings:[],furniture:[]}}function wa(n){const t=G(n)?n:{},e=O(t.subdivisions);return{size:Z(J(t.size,qi),pa,ma),subdivisions:e===void 0?2:Z(Math.round(e),1,20),snapToGrid:typeof t.snapToGrid=="boolean"?t.snapToGrid:!0,snapToAngles:typeof t.snapToAngles=="boolean"?t.snapToAngles:!0,snapToElements:typeof t.snapToElements=="boolean"?t.snapToElements:!0}}function $a(n){return typeof n!="string"?"":ia.test(n)||n.length<=ra&&na.test(n)?n:""}function _a(n){if(!G(n))return;const t=$a(n.imageUrl),e=typeof n.assetId=="string"&&We.test(n.assetId)?n.assetId:void 0;if(!t&&!e)return;const r=O(n.scale),i={imageUrl:t,opacity:Z(J(n.opacity,ya),0,1),visible:n.visible!==!1,offset:st(n.offset)??{x:0,y:0},scale:r!==void 0&&r>0?r:1,rotation:J(n.rotation,0)};e&&(i.assetId=e),typeof n.mimeType=="string"&&oa.test(n.mimeType)&&(i.mimeType=n.mimeType);const o=qt(n.widthPx,Number.MAX_SAFE_INTEGER),s=qt(n.heightPx,Number.MAX_SAFE_INTEGER);return o!==void 0&&(i.widthPx=o),s!==void 0&&(i.heightPx=s),i}function ka(n){const t=new Set,e=[];for(const r of yt(n)){if(!G(r))continue;const i=st(r.start),o=st(r.end);if(!i||!o||Math.hypot(o.x-i.x,o.y-i.y)<1e-6)continue;const s={id:Qt(r.id,"wall",t),start:i,end:o,thickness:Z(J(r.thickness,ua),da,fa),type:Mt(r.type,Ts)??"standard"},a=qt(r.height,Ue),c=Mt(r.texture,Ds),l=He(r.color);a!==void 0&&(s.height=a),c&&(s.texture=c),l&&(s.color=l),e.push(s)}return e}function Ma(n,t){const e=new Map(t.map(o=>[o.id,Math.hypot(o.end.x-o.start.x,o.end.y-o.start.y)])),r=new Set,i=[];for(const o of yt(n)){if(!G(o))continue;const s=Gi(o.wallId),a=e.get(s);if(a===void 0)continue;const c={id:Qt(o.id,"op",r),wallId:s,type:Mt(o.type,As)??"door",offset:Z(J(o.offset,a/2),0,a),width:Z(J(o.width,ga),.05,mn),flipSide:o.flipSide===!0,flipDirection:o.flipDirection===!0},l=qt(o.height,Ue);l!==void 0&&(c.height=l),(o.sashCount===1||o.sashCount===2)&&(c.sashCount=o.sashCount);const h=N(o.entityId);h&&tt.test(h)&&(c.entityId=h);const u=N(o.coverEntityId);u&&tt.test(u)&&(c.coverEntityId=u),i.push(c)}return i}function Ea(n){const t=new Set,e=[];for(const r of yt(n)){if(!G(r))continue;const i=yt(r.polygon).map(st).filter(f=>f!==null);if(i.length<3)continue;const o=O(r.areaM2),s={id:Qt(r.id,"room",t),name:typeof r.name=="string"?r.name:R("ui.project.default_room_name"),polygon:i,areaM2:o!==void 0&&o>=0?o:V.computeArea(i)},a=N(r.area_id),c=He(r.color),l=Mt(r.texture,Cs),h=Sn(r.icon),u=qt(r.height,Ue);a&&(s.area_id=a),c&&(s.color=c),l&&l!=="none"&&(s.texture=l),h&&(s.icon=h),u!==void 0&&(s.height=u),e.push(s)}return e}function Sa(n){if(!G(n))return;const t=[];for(const u of yt(n.targets).slice(0,6)){if(!G(u))continue;const f=N(u.xEntityId),g=N(u.yEntityId);if(!f||!tt.test(f)||!g||!tt.test(g))continue;const d={xEntityId:f,yEntityId:g},m=Ct(u.label,64),p=N(u.distanceEntityId),x=N(u.resolutionEntityId),y=He(u.color);m&&(d.label=m),p&&tt.test(p)&&(d.distanceEntityId=p),x&&tt.test(x)&&(d.resolutionEntityId=x),y&&(d.color=y),t.push(d)}const e=new Set,r=[];for(const u of yt(n.calibrationPoints).slice(0,32)){if(!G(u))continue;const f=st(u.radarMm),g=st(u.planMeters);if(!f||!g)continue;const d=Qt(u.id,"corner",e),m=Ct(u.label,64)??`Coin ${r.length+1}`;r.push({id:d,label:m,radarMm:f,planMeters:g})}let i;if(G(n.affineMatrix)){const u=O(n.affineMatrix.a),f=O(n.affineMatrix.b),g=O(n.affineMatrix.tx),d=O(n.affineMatrix.c),m=O(n.affineMatrix.d),p=O(n.affineMatrix.ty);u!==void 0&&f!==void 0&&g!==void 0&&d!==void 0&&m!==void 0&&p!==void 0&&(i={a:u,b:f,tx:g,c:d,d:m,ty:p})}const o=[];for(const u of yt(n.zones).slice(0,3)){if(!G(u))continue;const f=O(u.index);if(f!==1&&f!==2&&f!==3)continue;const g=st(u.p1),d=st(u.p2);if(!g||!d)continue;const m={index:f,enabled:u.enabled!==!1,p1:g,p2:d},p=Ct(u.name,64),x=N(u.x1EntityId),y=N(u.y1EntityId),b=N(u.x2EntityId),k=N(u.y2EntityId);p&&(m.name=p),x&&tt.test(x)&&(m.x1EntityId=x),y&&tt.test(y)&&(m.y1EntityId=y),b&&tt.test(b)&&(m.x2EntityId=b),k&&tt.test(k)&&(m.y2EntityId=k),o.push(m)}const s={enabled:n.enabled!==!1,orientationDeg:Vi(J(n.orientationDeg,180)),heightMeters:Z(J(n.heightMeters,1.2),.05,10),fovDeg:Z(J(n.fovDeg,120),10,360),maxRangeMeters:Z(J(n.maxRangeMeters,6),.5,30),showCone:n.showCone!==!1,targets:t,calibrationPoints:r},a=O(n.tiltDeg);a!==void 0&&(s.tiltDeg=Z(a,-85,85)),n.invertX===!0&&(s.invertX=!0),typeof n.smoothing=="boolean"&&(s.smoothing=n.smoothing);const c=Mt(n.coordinateUnit,["mm","m","cm","auto"]);c&&(s.coordinateUnit=c);const l=N(n.thresholdEntityId);l&&tt.test(l)&&(s.thresholdEntityId=l);const h=O(n.defaultThresholdMm);return h!==void 0&&h>0&&(s.defaultThresholdMm=Z(h,10,5e3)),i&&(s.affineMatrix=i),o.length>0&&(s.zones=o),s}function Pa(n,t){const e=new Set,r=[];for(const i of yt(n)){if(!G(i))continue;const o=N(i.entityId);if(!o||!tt.test(o))continue;const s=st(i.position);if(!s)continue;const a={id:Qt(i.id,"bind",e),entityId:o,position:s},c=N(i.roomId),l=Sn(i.icon),h=N(i.mdiIcon),u=h&&la.test(h)?h:void 0,f=typeof i.elevation=="number"&&Number.isFinite(i.elevation)&&i.elevation>=0?Math.round(i.elevation*100)/100:void 0,g=N(i.customName),d=N(i.navigationPath),m=d&&sa.test(d)?d:void 0,p=k=>{const _=Mt(k,Rs);return _==="navigate"&&!m?void 0:_},x=p(i.tapAction),y=p(i.holdAction),b=Sa(i.radarConfig);c&&(a.roomId=c),f!==void 0&&(a.elevation=f),l&&(a.icon=l),u&&(a.mdiIcon=u),g&&(a.customName=g),x&&!(t&&x==="toggle")&&(a.tapAction=x),y&&(a.holdAction=y),m&&(a.navigationPath=m),b&&(a.radarConfig=b),r.push(a)}return r}const Ia=/<(?:script|foreignObject|iframe|object|embed|style|image|use)\b|\bon[a-z]+\s*=|(?:javascript:|vbscript:|url\s*\()/i;function Ta(n){if(!G(n)||!G(n.viewBox)||typeof n.markup!="string"||n.markup.length===0||n.markup.length>64*1024||Ia.test(n.markup))return;const t=O(n.viewBox.minX),e=O(n.viewBox.minY),r=O(n.viewBox.width),i=O(n.viewBox.height);if(!(t===void 0||e===void 0||r===void 0||i===void 0||r<=0||i<=0))return{viewBox:{minX:t,minY:e,width:r,height:i},markup:n.markup}}function Da(n){const t=new Set,e=[];for(const r of yt(n)){if(!G(r))continue;const i=N(r.type),o=st(r.position);if(!i||!o)continue;const s=nt(i),a=O(r.width),c=O(r.length),l={id:Qt(r.id,"furn",t),type:i,name:typeof r.name=="string"?Hs({type:i,name:r.name}):s?.name??i,category:Mt(r.category,Ii)??s?.category??"other",position:o,width:a!==void 0&&a>0?Math.min(a,mn):s?.width??1,length:c!==void 0&&c>0?Math.min(c,mn):s?.length??1,rotation:Vi(J(r.rotation,0))},h=N(r.roomId),u=He(r.color),f=Mt(r.material,Ls),g=Sn(r.icon),d=Ta(r.customSvg);h&&(l.roomId=h),u&&(l.color=u),f&&f!=="default"&&(l.material=f),g&&(l.icon=g),d&&(l.customSvg=d),e.push(l)}return e}function Aa(n){if(!G(n))return;const t=O(n.minX),e=O(n.minY),r=O(n.maxX),i=O(n.maxY);if(!(t===void 0||e===void 0||r===void 0||i===void 0)&&!(r<=t||i<=e))return{minX:t,minY:e,maxX:r,maxY:i}}function Pn(n){if(!G(n))return;const{url:t,path:e,hash:r,published_at:i}=n;if(typeof t!="string"||typeof e!="string"||typeof r!="string"||typeof i!="string"||!t.startsWith("/")||t.startsWith("//")||!e.startsWith("/")||e.startsWith("//"))return;const o={url:t,path:e,hash:r,published_at:i,include_background:n.include_background===!0};return typeof n.legacy_path=="string"&&n.legacy_path.startsWith("/local/")&&(o.legacy_path=n.legacy_path),o}function Ca(n){const t=G(n)?n:{},e=new Date().toISOString(),r=typeof t.id=="string"&&Jt.test(t.id)?t.id:Zi(),i=Ct(t.category,Hi)??Ji(r),o=O(t.schema_version),s=o===void 0||o<fn,a=ka(t.walls),c={id:r,name:Ct(t.name,Ui)??Qi(i),category:i,schema_version:fn,created_at:N(t.created_at)??e,updated_at:N(t.updated_at)??N(t.created_at)??e,pixelsPerMeter:Z(J(t.pixelsPerMeter,Yi),Bi,Xi),grid:wa(t.grid),walls:a,openings:Ma(t.openings,a),rooms:Ea(t.rooms),bindings:Pa(t.bindings,s),furniture:Da(t.furniture)};i===void 0&&delete c.category;const l=xa(t.revision);l!==void 0&&(c.revision=l);const h=qt(t.defaultCeilingHeight,Ue);h!==void 0&&(c.defaultCeilingHeight=h);const u=_a(t.background);u&&(c.background=u),typeof t.showDimensions=="boolean"&&(c.showDimensions=t.showDimensions),typeof t.showThermalHeatmap=="boolean"&&(c.showThermalHeatmap=t.showThermalHeatmap),typeof t.showGhostLevel=="boolean"&&(c.showGhostLevel=t.showGhostLevel);const f=N(t.ghostLevelId);f&&(c.ghostLevelId=f);const g=O(t.northAngle);g!==void 0&&(c.northAngle=(g%360+360)%360),typeof t.showCompass=="boolean"&&(c.showCompass=t.showCompass);const d=Aa(t.exportFrame);d&&(c.exportFrame=d);const m=Pn(t.publish);return m&&(c.publish=m),c}function In(n){try{return Ca(n)}catch(t){return console.warn("[home-architect] Projet illisible, remplacé par un plan vide :",t),va()}}function Ra(n){const t={};for(const[e,r]of Object.entries(n))e==="publish"||e.startsWith("_")||(t[e]=r);return t}function La(n){const t=JSON.stringify(n);return t===void 0?0:new TextEncoder().encode(t).length}function Zh(n){if(typeof structuredClone=="function")try{return structuredClone(n)}catch{}return JSON.parse(JSON.stringify(n))}function Et(n){const t=typeof n=="string"?n.indexOf("."):-1;return t>0?n.slice(0,t):""}const Oa=new Set(["light","switch","fan","input_boolean","automation","scene","script","button","input_button"]),Na={light:{domain:"light",service:"toggle"},switch:{domain:"switch",service:"toggle"},fan:{domain:"fan",service:"toggle"},input_boolean:{domain:"input_boolean",service:"toggle"},automation:{domain:"automation",service:"toggle"},siren:{domain:"siren",service:"toggle"},cover:{domain:"cover",service:"toggle"},valve:{domain:"valve",service:"toggle"},humidifier:{domain:"humidifier",service:"toggle"},media_player:{domain:"media_player",service:"toggle"},climate:{domain:"climate",service:"toggle"},remote:{domain:"remote",service:"toggle"},group:{domain:"homeassistant",service:"toggle"},scene:{domain:"scene",service:"turn_on"},script:{domain:"script",service:"turn_on"},button:{domain:"button",service:"press"},input_button:{domain:"input_button",service:"press"}};function Fa(n){return Oa.has(Et(n))?"toggle":"more-info"}function ja(n){const t=Na[Et(n)];return t?{...t}:null}function to(n,t){const e=n?.[t]?.attributes?.friendly_name;return typeof e=="string"&&e.trim()!==""?e:void 0}function eo(n,t){return N(n.customName)??to(t,n.entityId)??n.entityId}function Jh(n,t){if(!Array.isArray(n?.bindings))return n;let e=!1;const r=n.bindings.map(i=>{if(i.customName===void 0||!(i.customName===i.entityId||t!==void 0&&i.customName===to(t,i.entityId)))return i;e=!0;const{customName:s,...a}=i;return a});return e?{...n,bindings:r}:n}const Je="#0f172a",za=50,vr=2,Wa={minX:-1,minY:-1,maxX:11,maxY:7},wr=50,$r=.001,Ua=4,E={roomStroke:.03,wallOutline:.02,cutoutOverlap:.03,jamb:.08,doorLeaf:.04,doorArc:.024,doorDash:.06,windowFrame:.05,windowGlass:.03,windowSash:.02,windowMullion:.05,slidingPanel:.06,labelName:.26,labelArea:.22,labelGap:.12,labelHalo:.05,markerRadius:.32,markerStroke:.03,markerIcon:.26,markerLabel:.2},C={roomFill:"rgba(56, 189, 248, 0.12)",roomStroke:"rgba(56, 189, 248, 0.4)",wallFill:"#334155",wallStroke:"#64748b",jamb:"#94a3b8",frame:"#94a3b8",accent:"#38bdf8",accentFaint:"rgba(56, 189, 248, 0.45)",doorSwing:"rgba(56, 189, 248, 0.08)",labelName:"#f8fafc",markerFill:"rgba(30, 41, 59, 0.85)",markerLabel:"#f1f5f9"},_r="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",Ha="ui-monospace, SFMono-Regular, Menlo, monospace",Ya=/^(?:#[0-9a-f]{3,8}|(?:rgb|rgba|hsl|hsla)\([0-9\s.,%+-]{1,60}\)|[a-z]{3,24})$/i,Ba=/^data:image\/(?:png|jpe?g|webp|gif|svg\+xml)(?:;[a-z0-9=._+-]+)*;base64,[a-z0-9+/=\s]+$/i,Xa=/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\x00-\x08\x0B\x0C\x0E-\x1F\uD800-\uDFFF\uFFFE\uFFFF]/g;function no(n){return n.replace(Xa,t=>t.length===2?t:"")}function vt(n){return no(String(n)).replace(/[<>&'"]/g,t=>{switch(t){case"<":return"&lt;";case">":return"&gt;";case"&":return"&amp;";case"'":return"&apos;";default:return"&quot;"}})}function X(n){if(!Number.isFinite(n))return"0";const t=Math.round(n*100)/100;return String(t===0?0:t)}function kr(n,t){const e=typeof n=="string"?n.trim():"";return e&&Ya.test(e)?e:t}function Qe(n,t){return n.x*t.y-n.y*t.x}function Le(n,t,e){return{x:n.x+t.x*e,y:n.y+t.y*e}}function Mr(n,t,e){const r={x:-t.dir.y,y:t.dir.x},i={x:e.dir.y,y:-e.dir.x},o=Qe(t.dir,e.dir);if(Math.abs(o)<1e-6)return null;const s=Le(n,r,t.half),a=Le(n,i,e.half),c={x:a.x-s.x,y:a.y-s.y},l=Qe(c,e.dir)/o,h=Qe(c,t.dir)/o;if(l>=t.length||h>=e.length)return null;const u={x:s.x+t.dir.x*l,y:s.y+t.dir.y*l};return Math.hypot(u.x-n.x,u.y-n.y)<=Ua*Math.max(t.half,e.half)?u:null}function re(n,t,e){return Le(n,{x:-t.dir.y*e,y:t.dir.x*e},t.half)}function Oe(n){const t=[],e=s=>{let a=t.find(c=>Math.hypot(c.point.x-s.x,c.point.y-s.y)<=$r);return a||(a={point:s,ends:[]},t.push(a)),a},r=new Map;for(const s of n){const a=s.end.x-s.start.x,c=s.end.y-s.start.y,l=Math.hypot(a,c);if(!(l>$r)||!Number.isFinite(l))continue;const h=Math.max(0,Number.isFinite(s.thickness)?s.thickness:0)/2,u={x:a/l,y:c/l},f={x:-u.x,y:-u.y},g={dir:u,half:h,length:l,angle:Math.atan2(u.y,u.x)},d={dir:f,half:h,length:l,angle:Math.atan2(f.y,f.x)},m=e(s.start),p=e(s.end);m.ends.push(g),p.ends.push(d),r.set(s.id,{start:g,end:d,startJoint:m.point,endJoint:p.point})}const i=new Map;for(const s of t){const a=[...s.ends].sort((l,h)=>l.angle-h.angle),c=a.length;a.forEach((l,h)=>{if(c<2){i.set(l,{left:re(s.point,l,1),right:re(s.point,l,-1),joined:!1});return}const u=a[(h+1)%c],f=a[(h-1+c)%c],g=Mr(s.point,l,u),d={left:g??re(s.point,l,1),right:Mr(s.point,f,l)??re(s.point,l,-1),joined:!0};g||(d.bevel=re(s.point,u,-1)),i.set(l,d)})}const o=new Map;for(const[s,a]of r){const c=i.get(a.start),l=i.get(a.end),h=[c.left,l.right];l.joined&&h.push(a.endJoint),l.bevel&&h.push(l.bevel),h.push(l.left,c.right),c.joined&&h.push(a.startJoint),c.bevel&&h.push(c.bevel),qa(h)<0&&h.reverse(),o.set(s,h)}return o}function qa(n){let t=0;for(let e=0;e<n.length;e++){const r=n[e],i=n[(e+1)%n.length];t+=r.x*i.y-i.x*r.y}return t/2}function Er(n){return!!n&&[n.minX,n.minY,n.maxX,n.maxY].every(Number.isFinite)&&n.maxX>n.minX&&n.maxY>n.minY}function Sr(n,t,e){if(t-n>=e)return[n,t];const i=(n+t)/2;return[i-e/2,i+e/2]}function Pr(n,t){const e=t.end.x-t.start.x,r=t.end.y-t.start.y,i=Math.hypot(e,r);if(!(i>0))return null;const o={x:e/i,y:r/i};return{center:{x:t.start.x+o.x*n.offset,y:t.start.y+o.y*n.offset},dir:o,normal:{x:-o.y,y:o.x},angleDeg:Math.atan2(r,e)*180/Math.PI}}function Ga(n){return n==="door"||n==="double_door"}class Ir{static computeContentFrame(t,e){const r=this.contentBounds(t);if(!r)return{...Wa};const i=Math.max(r.maxX-r.minX,r.maxY-r.minY),o=e!==void 0&&Number.isFinite(e)&&e>=0?e:Math.max(.6,i*.05),[s,a]=Sr(r.minX-o,r.maxX+o,vr),[c,l]=Sr(r.minY-o,r.maxY+o,vr);return{minX:s,minY:c,maxX:a,maxY:l}}static contentBounds(t){const e=this.collectContentPoints(t);if(e.length===0)return null;let r=1/0,i=1/0,o=-1/0,s=-1/0;for(const a of e)a.x<r&&(r=a.x),a.x>o&&(o=a.x),a.y<i&&(i=a.y),a.y>s&&(s=a.y);return{minX:r,minY:i,maxX:o,maxY:s}}static resolveExportFrame(t,e,r){return Er(e)?{...e}:Er(t.exportFrame)?{...t.exportFrame}:this.computeContentFrame(t,r)}static frameContains(t,e){return e.minX>=t.minX-.001&&e.minY>=t.minY-.001&&e.maxX<=t.maxX+.001&&e.maxY<=t.maxY+.001}static calculateBoundingBox(t,e){const r=this.computeContentFrame(t,e);return{minX:r.minX,minY:r.minY,width:r.maxX-r.minX,height:r.maxY-r.minY,ppm:this.unitsPerMeter(t)}}static worldToPercentage(t,e){const r=(t.x-e.minX)/(e.maxX-e.minX)*100,i=(t.y-e.minY)/(e.maxY-e.minY)*100;return{left:Number.isFinite(r)?Math.round(r*100)/100:0,top:Number.isFinite(i)?Math.round(i*100)/100:0}}static unitsPerMeter(t){const e=t.pixelsPerMeter;return Number.isFinite(e)&&e>0?e:za}static embeddableDataUrl(t){return typeof t=="string"&&Ba.test(t)?t:null}static exportToSvg(t,e){const r={includeRooms:!0,includeWalls:!0,includeOpenings:!0,includeFurniture:!0,includeRoomLabels:!0,includeEntityMarkers:!1,includeBackground:!0,backgroundColor:Je,...e},i=this.unitsPerMeter(t),o=_=>X(_*i),s=this.resolveExportFrame(t,r.frame,r.paddingMeters),a=o(s.minX),c=o(s.minY),l=o(s.maxX-s.minX),h=o(s.maxY-s.minY),u=kr(r.backgroundColor,Je),f=u==="transparent"?Je:u,g=t.walls||[],d=t.rooms||[],m=t.openings||[],p=t.furniture||[],x=t.bindings||[];let y="";u!=="transparent"&&(y+=`  <rect id="background" x="${a}" y="${c}" width="${l}" height="${h}" fill="${u}" />
`);const b=t.background,k=r.includeBackground!==!1&&b?.visible?this.embeddableDataUrl(r.backgroundDataUrl)??this.embeddableDataUrl(b.imageUrl):null;if(b&&k){const _=Number.isFinite(b.scale)&&b.scale>0?b.scale:1,v=b.offset||{x:0,y:0},M=Number.isFinite(b.opacity)?Math.min(1,Math.max(0,b.opacity)):.6;y+=`  <image id="background-image" href="${vt(k)}" x="${o(v.x)}" y="${o(v.y)}" width="${X((b.widthPx||1200)*_)}" height="${X((b.heightPx||900)*_)}" opacity="${X(M)}" />
`}if(r.includeRooms&&d.length>0){y+=`  <g id="rooms" stroke="${C.roomStroke}" stroke-width="${o(E.roomStroke)}">
`;for(const _ of d){if(!_.polygon||_.polygon.length<3)continue;const v=_.polygon.map(M=>`${o(M.x)},${o(M.y)}`).join(" ");y+=`    <polygon points="${v}" fill="${kr(_.color,C.roomFill)}" />
`}y+=`  </g>
`}if(r.includeFurniture!==!1&&p.length>0){const _=String(Math.round(i/wr*1e4)/1e4);y+=`  <g id="furniture">
`;for(const v of p){if(!v.position)continue;const M=Number.isFinite(v.rotation)?v.rotation:0,S=no(Zs(v,{pixelsPerMeter:wr}));y+=`    <g transform="translate(${o(v.position.x)}, ${o(v.position.y)}) rotate(${X(M)}) scale(${_})">${S}</g>
`}y+=`  </g>
`}if(r.includeWalls&&g.length>0){const v=[...Oe(g).values()].map(M=>`M${M.map(S=>`${o(S.x)} ${o(S.y)}`).join(" L")} Z`).join(" ");v&&(y+=`  <g id="walls">
`,y+=`    <path d="${v}" fill="${C.wallStroke}" stroke="${C.wallStroke}" stroke-width="${o(E.wallOutline*2)}" stroke-linejoin="round" />
`,y+=`    <path d="${v}" fill="${C.wallFill}" />
`,y+=`  </g>
`)}if(r.includeOpenings&&m.length>0){y+=`  <g id="openings">
`;for(const _ of m){const v=g.find(S=>S.id===_.wallId);if(!v)continue;const M=Pr(_,v);M&&(y+=`    <g transform="translate(${o(M.center.x)}, ${o(M.center.y)}) rotate(${X(M.angleDeg)})">
`,y+=this.renderOpening(_,v,i,f),y+=`    </g>
`)}y+=`  </g>
`}if(r.includeRoomLabels&&d.length>0){y+=`  <g id="room-labels" text-anchor="middle" stroke="${f}" stroke-width="${o(E.labelHalo)}" stroke-linejoin="round" paint-order="stroke">
`;for(const _ of d){if(!_.polygon||_.polygon.length<3)continue;const v=V.labelPoint(_.polygon),M=Number.isFinite(_.areaM2)?_.areaM2:V.computeArea(_.polygon),S=`${Ei(M,{minimumFractionDigits:1,maximumFractionDigits:1})} m²`;y+=`    <g transform="translate(${o(v.x)}, ${o(v.y)})">
`,y+=`      <text y="${o(-.12/2)}" fill="${C.labelName}" font-size="${o(E.labelName)}" font-weight="700">${vt(_.name||"")}</text>
`,y+=`      <text y="${o(E.labelGap/2+E.labelArea)}" fill="${C.accent}" font-size="${o(E.labelArea)}" font-weight="600" font-family="${Ha}">${vt(S)}</text>
`,y+=`    </g>
`}y+=`  </g>
`}if(r.includeEntityMarkers&&x.length>0){y+=`  <g id="entity-markers" text-anchor="middle">
`;for(const _ of x){if(!_.position)continue;const v=eo(_,r.states);y+=`    <g transform="translate(${o(_.position.x)}, ${o(_.position.y)})">
`,y+=`      <circle r="${o(E.markerRadius)}" fill="${C.markerFill}" stroke="${C.accent}" stroke-width="${o(E.markerStroke)}" />
`,y+=`      <text y="${o(E.markerIcon*.35)}" font-size="${o(E.markerIcon)}">${vt(_.icon||"⚡")}</text>
`,y+=`      <text y="${o(E.markerRadius+E.markerLabel*1.1)}" fill="${C.markerLabel}" font-size="${o(E.markerLabel)}" font-weight="600">${vt(v)}</text>
`,y+=`    </g>
`}y+=`  </g>
`}if(t.showCompass!==!1&&typeof t.northAngle=="number"){const _=(t.northAngle%360+360)%360,v=Math.max(16,(s.maxX-s.minX)*i*.035),M=v*1.4,S=s.maxX*i-M,L=s.minY*i+M;y+=`  <g id="compass-rose" transform="translate(${X(S)}, ${X(L)})" pointer-events="none">
`,y+=`    <circle r="${X(v)}" fill="${f}" stroke="${C.accent}" stroke-width="1.5" stroke-dasharray="3,3" opacity="0.85" />
`,y+=`    <circle r="${X(v*.88)}" fill="none" stroke="${C.frame}" stroke-width="0.75" opacity="0.5" />
`,y+=`    <g transform="rotate(${X(_)})">
`,y+=`      <polygon points="0,${X(-v*.82)} ${X(v*.22)},0 0,0" fill="#ef4444" />
`,y+=`      <polygon points="0,${X(-v*.82)} ${X(-v*.22)},0 0,0" fill="#b91c1c" />
`,y+=`      <polygon points="0,${X(v*.82)} ${X(v*.22)},0 0,0" fill="#94a3b8" />
`,y+=`      <polygon points="0,${X(v*.82)} ${X(-v*.22)},0 0,0" fill="#64748b" />
`,y+=`      <circle r="${X(v*.12)}" fill="#ffffff" stroke="${C.wallStroke}" stroke-width="1" />
`,y+=`      <text y="${X(-v*.88)}" text-anchor="middle" fill="#ef4444" font-size="${X(v*.42)}" font-weight="800" font-family="${vt(_r)}">N</text>
`,y+=`    </g>
`,y+=`  </g>
`}return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${a} ${c} ${l} ${h}" width="${l}" height="${h}" font-family="${vt(_r)}">
  <title>${vt(t.name||"Home Architect")}</title>
${y}</svg>`}static renderOpening(t,e,r,i){const o=p=>X(p*r),s=t.width,a=s/2,c=e.thickness,l=c/2,h="      ";let u=`${h}<rect x="${o(-a)}" y="${o(-l-E.cutoutOverlap)}" width="${o(s)}" height="${o(c+E.cutoutOverlap*2)}" fill="${i}" />
`;const f=`${h}<rect x="${o(-a)}" y="${o(-l)}" width="${o(s)}" height="${o(c)}" fill="none" stroke="${C.frame}" stroke-width="${o(E.windowFrame)}" />
`,g=()=>{const p=Math.min(E.jamb,s/4);return`${h}<rect x="${o(-a)}" y="${o(-l)}" width="${o(p)}" height="${o(c)}" fill="${C.jamb}" />
${h}<rect x="${o(a-p)}" y="${o(-l)}" width="${o(p)}" height="${o(c)}" fill="${C.jamb}" />
`},d=t.flipSide?-1:1,m=(p,x,y)=>{const b=x*d>0?1:0;return`${h}<line x1="${o(p)}" y1="0" x2="${o(p)}" y2="${o(d*y)}" stroke="${C.accent}" stroke-width="${o(E.doorLeaf)}" stroke-linecap="round" />
${h}<path d="M ${o(p+x*y)} 0 A ${o(y)} ${o(y)} 0 0 ${b} ${o(p)} ${o(d*y)}" fill="${C.doorSwing}" stroke="${C.accent}" stroke-width="${o(E.doorArc)}" stroke-dasharray="${o(E.doorDash)} ${o(E.doorDash)}" />
`};switch(t.type){case"door":{const p=t.flipDirection?a:-a;u+=g()+m(p,t.flipDirection?-1:1,s);break}case"double_door":u+=g()+m(-a,1,a)+m(a,-1,a);break;case"sliding_door":{const p=s*.55;u+=f+`${h}<rect x="${o(-a)}" y="${o(-c/4-E.slidingPanel/2)}" width="${o(p)}" height="${o(E.slidingPanel)}" fill="${C.accent}" />
${h}<rect x="${o(a-p)}" y="${o(c/4-E.slidingPanel/2)}" width="${o(p)}" height="${o(E.slidingPanel)}" fill="${C.accent}" />
`;break}case"garage_door":{const p=Math.min(1.8,Math.max(.9,s*.55)),x=d*p,y=Math.max(.1,s-2*E.jamb);u+=g()+f+`${h}<rect x="${o(-a+E.jamb)}" y="${o(-.06)}" width="${o(y)}" height="${o(E.slidingPanel*2)}" fill="${C.accent}" />
${h}<line x1="${o(-a+E.jamb/2)}" y1="0" x2="${o(-a+E.jamb/2)}" y2="${o(x)}" stroke="${C.accent}" stroke-width="${o(E.doorArc)}" stroke-dasharray="${o(E.doorDash)} ${o(E.doorDash)}" />
${h}<line x1="${o(a-E.jamb/2)}" y1="0" x2="${o(a-E.jamb/2)}" y2="${o(x)}" stroke="${C.accent}" stroke-width="${o(E.doorArc)}" stroke-dasharray="${o(E.doorDash)} ${o(E.doorDash)}" />
${h}<line x1="${o(-a+E.jamb/2)}" y1="${o(x)}" x2="${o(a-E.jamb/2)}" y2="${o(x)}" stroke="${C.accent}" stroke-width="${o(E.doorArc)}" stroke-dasharray="${o(E.doorDash)} ${o(E.doorDash)}" />
`;break}case"french_window":u+=f+`${h}<rect x="${o(-a)}" y="${o(-c/4)}" width="${o(a)}" height="${o(E.slidingPanel)}" fill="${C.accent}" />
${h}<rect x="0" y="${o(c/4)}" width="${o(a)}" height="${o(E.slidingPanel)}" fill="${C.accent}" />
`;break;default:{const p=t.sashCount||(s>=1.25?2:1),x=Math.min(E.jamb,s/4);u+=f+`${h}<line x1="${o(-a)}" y1="0" x2="${o(a)}" y2="0" stroke="${C.accent}" stroke-width="${o(E.windowGlass)}" />
`,p===2?u+=`${h}<line x1="0" y1="${o(-l)}" x2="0" y2="${o(l)}" stroke="${C.accent}" stroke-width="${o(E.windowMullion)}" />
${h}<line x1="${o(-a+x)}" y1="${o(-c/4)}" x2="${o(-x/2)}" y2="${o(-c/4)}" stroke="${C.accentFaint}" stroke-width="${o(E.windowSash)}" />
${h}<line x1="${o(x/2)}" y1="${o(c/4)}" x2="${o(a-x)}" y2="${o(c/4)}" stroke="${C.accentFaint}" stroke-width="${o(E.windowSash)}" />
`:u+=`${h}<line x1="${o(-a+x)}" y1="${o(-c/4)}" x2="${o(a-x)}" y2="${o(-c/4)}" stroke="${C.accentFaint}" stroke-width="${o(E.windowSash)}" />
${h}<line x1="${o(-a+x)}" y1="${o(c/4)}" x2="${o(a-x)}" y2="${o(c/4)}" stroke="${C.accentFaint}" stroke-width="${o(E.windowSash)}" />
`;break}}return u}static collectContentPoints(t){const e=[],r=t.walls||[];for(const o of Oe(r).values())e.push(...o);for(const o of t.rooms||[])o.polygon&&o.polygon.length>0&&e.push(...o.polygon);for(const o of t.bindings||[])o.position&&e.push(o.position);for(const o of t.furniture||[]){if(!o.position)continue;const s=Qs(o);e.push({x:s.minX,y:s.minY},{x:s.maxX,y:s.maxY})}for(const o of t.openings||[]){if(!Ga(o.type))continue;const s=r.find(h=>h.id===o.wallId),a=s?Pr(o,s):null;if(!a)continue;const c=o.flipSide?-1:1,l=o.width/2;for(const h of[-l,l]){const u={x:a.center.x+a.dir.x*h,y:a.center.y+a.dir.y*h},f=o.type==="door"?o.width:l;e.push(u,Le(u,a.normal,c*f))}}const i=t.background;if(i&&i.visible&&(i.imageUrl||i.assetId)){const o=this.unitsPerMeter(t),s=i.offset||{x:0,y:0},a=Number.isFinite(i.scale)&&i.scale>0?i.scale:1;e.push({x:s.x,y:s.y},{x:s.x+(i.widthPx||1200)*a/o,y:s.y+(i.heightPx||900)*a/o})}return e.filter(o=>Number.isFinite(o.x)&&Number.isFinite(o.y))}}function Va(n,t){if(typeof customElements>"u")return;const e=customElements.get(n);if(e){e!==t&&console.warn(`[home-architect] ${n} déjà défini (ancienne version en cache ?)`);return}try{customElements.define(n,t)}catch(r){console.error(`[home-architect] Impossible de définir <${n}> :`,r)}}const Ka=new Set(["INPUT","TEXTAREA","SELECT"]),Za=new Set(["ha-textfield","ha-textarea","ha-code-editor","ha-combo-box","ha-select","ha-search-input","ha-entity-picker","ha-icon-picker","mwc-textfield","mwc-textarea","mwc-select","md-filled-text-field","md-outlined-text-field","vaadin-combo-box-light"]),Ja=new Set(["textbox","searchbox","combobox","spinbutton"]);function Tn(n){return typeof n.composedPath=="function"?n.composedPath():[]}function Tr(n){const t=n;if(typeof t.tagName!="string")return!1;if(Ka.has(t.tagName.toUpperCase())||Za.has(t.tagName.toLowerCase())||t.isContentEditable)return!0;const e=typeof t.getAttribute=="function"?t.getAttribute("role"):null;return e!==null&&Ja.has(e.toLowerCase())}function Qa(n){if(!n.isConnected)return!1;const t=n;return typeof t.checkVisibility=="function"?t.checkVisibility():n.getClientRects().length>0}function tc(n){const t=Tn(n);return t.length>0?t[0]:n.target}function ec(n){const t=Tn(n);return t.length===0?n.target!==null&&Tr(n.target):t.some(Tr)}function nc(n,t){return Tn(n).includes(t)}function rc(n){return n.ctrlKey||n.metaKey||n.altKey}function Qh(n){return(n.ctrlKey||n.metaKey)&&!n.altKey}function ic(n,t){if(ec(n)||t.modalOpen&&!t.allowWhenModalOpen)return!1;if(nc(n,t.host))return!0;const e=tc(n),r=t.host.ownerDocument;return e!==null&&(e===r.body||e===r.documentElement)&&Qa(t.host)}const oc=2500,Me=12*1024*1024,sc=new Set(["image/png","image/jpeg","image/webp","image/gif"]),ac=2*1024*1024,cc=.85,lc=6e4;function hc(n){return new Promise((t,e)=>{const r=URL.createObjectURL(n),i=new Image;i.onload=()=>{t({source:i,width:i.naturalWidth,height:i.naturalHeight,release:()=>URL.revokeObjectURL(r)})},i.onerror=()=>{URL.revokeObjectURL(r),e(new Error("Image illisible ou format non pris en charge."))},i.src=r})}async function uc(n){if(typeof createImageBitmap=="function"&&n.type!=="image/svg+xml")try{const t=await createImageBitmap(n);return{source:t,width:t.width,height:t.height,release:()=>t.close()}}catch{}return hc(n)}function tn(n,t,e){return new Promise(r=>{try{n.toBlob(i=>r(i),t,e)}catch{r(null)}})}function dc(n,t,e){const r=n.getImageData(0,0,t,e).data;for(let i=3;i<r.length;i+=4)if(r[i]<255)return!0;return!1}async function tu(n,t={}){if(n.type==="image/svg+xml")throw new Error("Les images SVG ne sont pas compressées : elles sont téléversées telles quelles.");const e=t.maxSide&&t.maxSide>0?t.maxSide:oc,r=t.quality&&t.quality>0&&t.quality<=1?t.quality:cc,i=await uc(n),o=document.createElement("canvas");try{if(!i.width||!i.height)throw new Error("Image vide ou dimensions inconnues.");const s=Math.min(1,e/Math.max(i.width,i.height)),a=Math.max(1,Math.round(i.width*s)),c=Math.max(1,Math.round(i.height*s)),l=s<1;o.width=a,o.height=c;const h=o.getContext("2d");if(!h)throw new Error("Canvas 2D indisponible dans ce navigateur.");h.imageSmoothingEnabled=!0,h.imageSmoothingQuality="high",h.drawImage(i.source,0,0,a,c);const u=n.type!=="image/jpeg"&&dc(h,a,c);let f=null;if(u){const g=await tn(o,"image/png");g&&g.size<ac&&(f=g)}if(!f){const g=await tn(o,"image/webp",r);g&&g.type==="image/webp"&&(f=g)}if(f||(u&&(h.globalCompositeOperation="destination-over",h.fillStyle="#ffffff",h.fillRect(0,0,a,c),h.globalCompositeOperation="source-over"),f=await tn(o,"image/jpeg",r)),!f)throw new Error("Impossible d'encoder l'image.");return!l&&f.size>=n.size&&sc.has(n.type)?{blob:n,width:i.width,height:i.height,mimeType:n.type}:{blob:f,width:a,height:c,mimeType:f.type}}finally{i.release(),o.width=0,o.height=0}}function fc(n){return new Promise((t,e)=>{const r=new FileReader;r.onload=()=>{typeof r.result=="string"?t(r.result):e(new Error("Lecture du fichier impossible."))},r.onerror=()=>e(r.error??new Error("Lecture du fichier impossible.")),r.readAsDataURL(n)})}function eu(n){const t=/^data:([^,]*),/i.exec(n);if(!t)throw new Error("Data-URL invalide.");const e=t[1],r=n.slice(t[0].length),i=/;base64$/i.test(e),o=(e.split(";")[0]||"application/octet-stream").toLowerCase();if(!i)return new Blob([decodeURIComponent(r)],{type:o});const s=atob(r.replace(/\s+/g,"")),a=new Uint8Array(s.length);for(let c=0;c<s.length;c++)a[c]=s.charCodeAt(c);return new Blob([a],{type:o})}function nu(n){return new Promise((t,e)=>{const r=new FileReader;r.onload=()=>{typeof r.result=="string"?t(r.result):e(new Error("Lecture du fichier impossible."))},r.onerror=()=>e(r.error??new Error("Lecture du fichier impossible.")),r.readAsText(n)})}function ru(n,t){const e=URL.createObjectURL(n),r=document.createElement("a");r.href=e,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(e),lc)}const ro=50,pc=.15,mc=8,gc=.2,yc=2.5,xc=100,bc=16,vc=240,wc=25,$c=.0015,_c=.01;function Ye(n){const t=(n%360+360)%360;return t===0?0:t}function kc(n){const t=Ye(n);if(t===0)return[1,0];if(t===90)return[0,1];if(t===180)return[-1,0];if(t===270)return[0,-1];const e=t*Math.PI/180;return[Math.cos(e),Math.sin(e)]}function Be(n,t){const[e,r]=kc(t);return{x:n.x*e-n.y*r,y:n.x*r+n.y*e}}function zt(n){return{x:n.width/2,y:n.height/2}}function io(n){return n.pixelsPerMeter*n.viewport.zoom}function Dt(n,t,e){return{x:n-e.left,y:t-e.top}}function oo(n,t){return{x:n.x+t.left,y:n.y+t.top}}function so(n,t){if(Ye(t.rotationDeg)===0)return{x:n.x,y:n.y};const e=zt(t.size),r=Be({x:n.x-e.x,y:n.y-e.y},-t.rotationDeg);return{x:e.x+r.x,y:e.y+r.y}}function Mc(n,t){if(Ye(t.rotationDeg)===0)return{x:n.x,y:n.y};const e=zt(t.size),r=Be({x:n.x-e.x,y:n.y-e.y},t.rotationDeg);return{x:e.x+r.x,y:e.y+r.y}}function ao(n,t){const e=io(t);return{x:(n.x-t.viewport.x)/e,y:(n.y-t.viewport.y)/e}}function co(n,t){const e=io(t);return{x:n.x*e+t.viewport.x,y:n.y*e+t.viewport.y}}function Ec(n,t,e,r){return ao(so(Dt(n,t,e),r),r)}function Sc(n,t,e){return oo(Mc(co(n,e),e),t)}function Pc(n,t,e){const r=Be(t,-e);return{x:n.x+r.x,y:n.y+r.y}}function Dr(n,t,e){const r=e/n.zoom;return{x:t.x-(t.x-n.x)*r,y:t.y-(t.y-n.y)*r,zoom:e}}function ve(n){return n>0&&Number.isFinite(n)?ro/n:1}function Ic(n){const t=ve(n);return{min:pc*t,max:mc*t}}function gn(n,t){const{min:e,max:r}=Ic(t),i=Number.isFinite(n)?n:ve(t);return Math.min(Math.max(i,e),r)}function Tc(n){return ve(n)}function Dc(n,t){return n/ve(t)}function Ar(n,t,e){return Number.isFinite(n)?t===1?n*bc:t===2?n*(e>0?e:800):n:0}function Ac(n,t){const e=t?wc:vc,r=Math.max(-e,Math.min(e,n));return Math.exp(-r*(t?_c:$c))}function Cc(n,t,e,r,i){const o=ve(t),s=Ye(r),a=s===90||s===270,c=n.width*t,l=n.height*t,h=a?l:c,u=a?c:l,f=(n.minX+n.width/2)*t,g=(n.minY+n.height/2)*t,d=Math.max(100,e.width-i*2),m=Math.max(100,e.height-i*2),p=xc/o;let x=Math.min(d/Math.max(h,p),m/Math.max(u,p));return x=Math.min(Math.max(x,gc*o),yc*o),{x:e.width/2-f*x,y:e.height/2-g*x,zoom:x}}function Rc(n){const t=(Math.round(n)%360+360)%360;return t>=338||t<23?"Nord":t<68?"Nord-Est":t<113?"Est":t<158?"Sud-Est":t<203?"Sud":t<248?"Sud-Ouest":t<293?"Ouest":"Nord-Ouest"}const Cr={mouse:3,pen:6,touch:10};function Lc(n){return Cr[n]??Cr.touch}function Ae(n,t,e){return Math.hypot(t.x-n.x,t.y-n.y)>Lc(e)}class Oc{constructor(){this.pointers=new Map}get size(){return this.pointers.size}set(t,e,r,i){this.pointers.set(t,{x:e,y:r,type:i})}move(t,e,r){const i=this.pointers.get(t);return i?(i.x=e,i.y=r,!0):!1}delete(t){this.pointers.delete(t)}clear(){this.pointers.clear()}pair(){if(this.pointers.size<2)return null;const[t,e]=[...this.pointers.entries()];return{ids:[t[0],e[0]],points:[{x:t[1].x,y:t[1].y},{x:e[1].x,y:e[1].y}],types:[t[1].type,e[1].type]}}get(t){const e=this.pointers.get(t);return e?{x:e.x,y:e.y}:null}}function Rr(n,t){return{x:(n.x+t.x)/2,y:(n.y+t.y)/2}}function ie(n,t){return Math.hypot(n.x-t.x,n.y-t.y)}function Nc(n,t,e,r,i){const o=i*n.zoom,s={x:(t.x-n.x)/o,y:(t.y-n.y)/o},a=gn(n.zoom*(Number.isFinite(r)&&r>0?r:1),i),c=i*a;return{x:e.x-s.x*c,y:e.y-s.y*c,zoom:a}}const Xe={wall:"wallIds",opening:"openingIds",room:"roomIds",binding:"bindingIds",furniture:"furnitureIds"},Dn=["wallIds","openingIds","roomIds","bindingIds","furnitureIds"];function pt(){return{wallIds:[],openingIds:[],roomIds:[],bindingIds:[],furnitureIds:[]}}function ct(n,t){return n[t]??[]}function en(n,t){return ct(n,Xe[t.kind]).includes(t.id)}function ut(n){const t=pt();return t[Xe[n.kind]]=[n.id],t}function nn(n,t){const e=Xe[t.kind];return ct(n,e).includes(t.id)?n:{...pt(),...n,[e]:[...ct(n,e),t.id]}}function rn(n,t){const e=Xe[t.kind];return ct(n,e).includes(t.id)?{...pt(),...n,[e]:ct(n,e).filter(r=>r!==t.id)}:n}function on(n){return Dn.reduce((t,e)=>t+ct(n,e).length,0)}function Fc(n,t){return Dn.every(e=>{const r=ct(n,e),i=ct(t,e);return r.length===i.length&&r.every((o,s)=>o===i[s])})}function jc(n,t){const e={wallIds:new Set(t.walls.map(o=>o.id)),openingIds:new Set(t.openings.map(o=>o.id)),roomIds:new Set(t.rooms.map(o=>o.id)),bindingIds:new Set(t.bindings.map(o=>o.id)),furnitureIds:new Set((t.furniture??[]).map(o=>o.id))};let r=!1;const i=pt();for(const o of Dn){const s=ct(n,o).filter(a=>e[o].has(a));s.length!==ct(n,o).length&&(r=!0),i[o]=s}return r?i:n}const zc=.01,Wc=.02,lo=.05,Uc=.1,Lr=.001,Hc=/^[a-z0-9_]+\.[a-z0-9_]+$/;function Nt(n){return A.roundPoint(n)}function Yt(n,t,e=1e-9){return Math.abs(n.x-t.x)<=e&&Math.abs(n.y-t.y)<=e}function xe(n){const t=n.rooms,e=o=>{let s=!1;const a=o.map(c=>{const l=V.findRoomContainingPoint(c.position,t)?.id;if(l===c.roomId)return c;s=!0;const h={...c};return l?h.roomId=l:delete h.roomId,h});return s?a:o},r=e(n.bindings),i=n.furniture?e(n.furniture):n.furniture;return r===n.bindings&&i===n.furniture?n:{...n,bindings:r,furniture:i}}function Or(n){return n.wallIds.length+n.roomIds.length+n.furnitureIds.length+n.bindingIds.length===0}function Yc(n,t){return!n.polygon||n.polygon.length<3?[]:t.filter(e=>{const r={x:(e.start.x+e.end.x)/2,y:(e.start.y+e.end.y)/2};return[e.start,e.end,r].every(i=>V.distanceToBoundary(i,n.polygon)<=Wc)}).map(e=>e.id)}function Nr(n,t){const e=n.rooms.filter(c=>t.roomIds.includes(c.id)),r=new Set(e.map(c=>c.id)),i=new Set(t.wallIds.filter(c=>n.walls.some(l=>l.id===c)));for(const c of e)for(const l of Yc(c,n.walls))i.add(l);const o=c=>c!==void 0&&r.has(c),s=new Set(t.furnitureIds??[]),a=new Set(t.bindingIds);return{wallIds:[...i],roomIds:[...r],furnitureIds:(n.furniture??[]).filter(c=>s.has(c.id)||o(c.roomId)).map(c=>c.id),bindingIds:n.bindings.filter(c=>a.has(c.id)||o(c.roomId)).map(c=>c.id)}}function ho(n,t){return t.find(e=>Math.hypot(n.x-e.from.x,n.y-e.from.y)<=zc)}function sn(n,t){const e=ho(n,t);if(!e)return null;const r=Nt({x:n.x+(e.to.x-e.from.x),y:n.y+(e.to.y-e.from.y)});return Yt(r,n)?null:r}function Bc(n,t,e,r){let i=!1;const o=n.map(s=>{const a=t.get(s.wallId),c=e.get(s.wallId);if(!a||!c)return s;const l={x:c.start.x-a.start.x,y:c.start.y-a.start.y},h={x:c.end.x-a.end.x,y:c.end.y-a.end.y};if(Yt(l,h))return s;const u=A.wallLength(a),f=A.wallLength(c),g=!Yt(l,{x:0,y:0}),d=!Yt(h,{x:0,y:0});let m=s.offset;g&&!d?m=f-(u-s.offset):g&&d&&(m=u>0?s.offset*f/u:f/2);const p=A.fitOpening(c,m,s.width,{walls:r}),x=p.fits?p.offset:Math.min(Math.max(m,0),f),y=p.fits?p.width:s.width;return Math.abs(x-s.offset)<1e-9&&Math.abs(y-s.width)<1e-9?s:(i=!0,{...s,offset:x,width:y})});return i?o:n}function uo(n,t,e){const r=new Map,i=new Map,o=n.walls.map(c=>{const l=sn(c.start,t),h=sn(c.end,t);if(!l&&!h)return c;const u={...c,start:l??c.start,end:h??c.end};return r.set(c.id,c),i.set(c.id,u),u});for(const c of i.values())if(A.wallLength(c)<lo)return null;let s=!1;const a=n.rooms.map(c=>{if(e&&e.roomIds.has(c.id))return e.delta.x===0&&e.delta.y===0?c:(s=!0,{...c,polygon:c.polygon.map(u=>Nt({x:u.x+e.delta.x,y:u.y+e.delta.y}))});let l=!1;const h=c.polygon.map(u=>{const f=sn(u,t);return f?(l=!0,f):u});return l?(s=!0,{...c,polygon:h,areaM2:V.computeArea(h)}):c});return i.size===0&&!s?n:{...n,walls:i.size>0?o:n.walls,rooms:s?a:n.rooms,openings:i.size>0?Bc(n.openings,r,i,o):n.openings}}function Fr(n,t,e){if(e.x===0&&e.y===0)return n;const r=new Set(t.wallIds),i=[];for(const u of n.walls)if(r.has(u.id))for(const f of[u.start,u.end])ho(f,i)||i.push({from:f,to:{x:f.x+e.x,y:f.y+e.y}});const o=uo(n,i,{roomIds:new Set(t.roomIds),delta:e});if(!o)return null;const s=u=>Nt({x:u.x+e.x,y:u.y+e.y}),a=new Set(t.furnitureIds),c=new Set(t.bindingIds),l=o.furniture&&a.size>0?o.furniture.map(u=>a.has(u.id)?{...u,position:s(u.position)}:u):o.furniture,h=c.size>0?o.bindings.map(u=>{if(!c.has(u.id))return u;const f=s(u.position);if(!u.radarConfig)return{...u,position:f};const g=u.radarConfig,d=g.calibrationPoints.map(x=>({...x,planMeters:s(x.planMeters)})),m=g.zones?.map(x=>({...x,p1:s(x.p1),p2:s(x.p2)})),p=g.affineMatrix?{...g.affineMatrix,tx:g.affineMatrix.tx+e.x,ty:g.affineMatrix.ty+e.y}:void 0;return{...u,position:f,radarConfig:{...g,calibrationPoints:d,...m?{zones:m}:{},...p?{affineMatrix:p}:{}}}}):o.bindings;return l===o.furniture&&h===o.bindings?xe(o):xe({...o,furniture:l,bindings:h})}function Xc(n,t,e,r){const i=n.walls.find(s=>s.id===t);if(!i)return null;const o=uo(n,[{from:i[e],to:r}]);return o?xe(o):null}function qc(n,t,e,r){const i=n.rooms.find(a=>a.id===t);if(!i||e<0||e>=i.polygon.length)return null;const o=i.polygon.map((a,c)=>c===e?Nt(r):a);if(po(o)!==null)return null;const s=n.rooms.map(a=>a.id===t?{...a,polygon:o,areaM2:V.computeArea(o)}:a);return xe({...n,rooms:s})}function jr(n,t){const e=n.end.x-n.start.x,r=n.end.y-n.start.y,i=Math.hypot(e,r);return i===0?0:((t.x-n.start.x)*e+(t.y-n.start.y)*r)/i}function Gc(n,t,e){const r=n.openings.find(s=>s.id===t),i=r?n.walls.find(s=>s.id===r.wallId):void 0;if(!r||!i)return null;const o=A.fitOpening(i,e,r.width,{walls:n.walls,openings:n.openings,ignoreOpeningId:r.id});return!o.fits||o.overlaps.length>0?null:o.offset===r.offset&&o.width===r.width?n:{...n,openings:n.openings.map(s=>s.id===r.id?{...s,offset:o.offset,width:o.width}:s)}}function fo(n){const t=[];for(const e of n){const r=t[t.length-1];(!r||!Yt(r,e,Lr))&&t.push({x:e.x,y:e.y})}for(;t.length>1&&Yt(t[0],t[t.length-1],Lr);)t.pop();return t}function po(n){const t=fo(n);return t.length<3?"too-few":V.isSelfIntersecting(t)?"self-intersecting":V.computeArea(t)<Uc?"too-small":null}function Vc(n){const t=new Set(n.map(r=>r.name));let e=n.length+1;for(;t.has(`Pièce ${e}`);)e++;return`Pièce ${e}`}function zr(n,t){const e=fo(n).map(Nt);return{id:Gt("room"),name:Vc(t),polygon:e,areaM2:V.computeArea(e)}}function Wr(n,t){const e=Math.min(n.x,t.x),r=Math.max(n.x,t.x),i=Math.min(n.y,t.y),o=Math.max(n.y,t.y);return[{x:e,y:i},{x:r,y:i},{x:r,y:o},{x:e,y:o}]}function Kc(n){return typeof n=="string"&&Hc.test(n)}function Zc(n){if(!n||typeof n!="object"||Array.isArray(n))return null;const t=n;if(t.kind==="furniture"){if(typeof t.furnitureType!="string")return null;if(nt(t.furnitureType))return{kind:"furniture",furnitureType:t.furnitureType};const e=t.customTemplate;return e&&typeof e=="object"&&typeof e.type=="string"&&typeof e.name=="string"&&typeof e.width=="number"&&typeof e.length=="number"&&e.customSvg?{kind:"furniture",furnitureType:t.furnitureType,customTemplate:e}:null}return t.kind==="entity"&&Kc(t.entityId)?{kind:"entity",entityId:t.entityId,domain:Et(t.entityId)}:null}function Jc(n,t,e){const r=Nt(t),i={id:Gt("bind"),entityId:n,position:r},o=V.findRoomContainingPoint(r,e);return o&&(i.roomId=o.id),i}function Qc(n,t,e,r){const i=nt(n),o=i?void 0:r;if(!i&&!o)return null;const s=i??o,a=Nt(t),c={id:Gt("furn"),type:s.type,name:s.name,category:s.category,position:a,width:s.width,length:s.length,rotation:0,icon:s.icon??"🧩"};s.defaultColor&&(c.color=s.defaultColor),o&&(c.customSvg=o.customSvg);const l=V.findRoomContainingPoint(a,e);return l&&(c.roomId=l.id),c}function tl(n){return{point:A.roundPoint(n),snappedTo:"none",constraints:[]}}function Ee(n,t,e,r,i,o,s={}){return o?tl(n):A.snapPoint(n,t,e,r,{...s,screenPixelsPerMeter:i})}function Ur(n,t,e,r){if(r)return{point:{...n},snappedTo:"none",constraints:[]};const i=A.metersFromPixels(de.vertex,e);let o=null,s=i;for(const c of t)for(const l of[c.start,c.end]){const h=A.distance(n,l);h<=s&&(s=h,o=l)}if(o)return{point:{x:o.x,y:o.y},snappedTo:"vertex",constraints:["vertex"]};const a=mo(n,t,e);return a?{point:a.projectionPoint,snappedTo:"wall",constraints:["wall"],wallId:a.wall.id}:{point:{...n},snappedTo:"none",constraints:[]}}function mo(n,t,e){return A.snapPointToWall(n,t,A.metersFromPixels(de.wall,e),{measureFromFace:!0})}function wt(n){let t=null,e;return(...r)=>(t!==null&&t.length===r.length&&t.every((i,o)=>Object.is(i,r[o]))||(e=n(...r),t=r),e)}const Wt=["#00bcd4","#ff9800","#e91e63"],go=320;function oe(n){if(!n||n.state==="unavailable"||n.state==="unknown")return null;const t=Number(n.state);return Number.isFinite(t)?t:null}function Se(n,t,e){const r=t??"auto";if(r==="mm")return n;if(r==="cm")return n*10;if(r==="m")return n*1e3;const i=typeof e?.attributes?.unit_of_measurement=="string"?e.attributes.unit_of_measurement.trim().toLowerCase():"";return i==="m"||i==="meters"||i==="mètres"?n*1e3:i==="cm"||i==="centimeters"?n*10:n}function yo(n,t,e){const r=e.invertX?-1:1,i=n.x/1e3*r;let o=n.y/1e3;if(e.tiltDeg&&Math.abs(e.tiltDeg)>.01){const u=e.tiltDeg*Math.PI/180;o=o*Math.cos(u)}const s=(e.orientationDeg??180)*Math.PI/180,a=Math.sin(s),c=Math.cos(s),l=i*c+o*a,h=-i*a+o*c;return{x:Math.round((t.x+l)*1e3)/1e3,y:Math.round((t.y-h)*1e3)/1e3}}function ce(n,t,e){const r=e.affineMatrix;return r&&Number.isFinite(r.a)&&Number.isFinite(r.b)&&Number.isFinite(r.tx)&&Number.isFinite(r.c)&&Number.isFinite(r.d)&&Number.isFinite(r.ty)?{x:Math.round((r.a*n.x+r.b*n.y+r.tx)*1e3)/1e3,y:Math.round((r.c*n.x+r.d*n.y+r.ty)*1e3)/1e3}:yo(n,t,e)}const jt=new Map;function el(n,t,e=!0){if(!e)return jt.set(n,t),t;const r=jt.get(n);if(!r)return jt.set(n,t),t;const i=Math.hypot(t.x-r.x,t.y-r.y);if(i>2.5)return jt.set(n,t),t;const o=i<.12?.28:i<.35?.55:.85,s={x:Math.round((r.x+o*(t.x-r.x))*1e3)/1e3,y:Math.round((r.y+o*(t.y-r.y))*1e3)/1e3};return jt.set(n,s),s}function nl(n,t,e){const r=t.defaultThresholdMm??go,i=t.thresholdEntityId?oe(e?.[t.thresholdEntityId]):null,o=i!==null&&i>0?i:r;if(!n||!e)return{active:!1,radarMm:{x:0,y:0},distanceMm:0,resolutionMm:null,thresholdMm:o,kind:"human"};const s=e[n.xEntityId],a=e[n.yEntityId],c=oe(s),l=oe(a);if(c===null||l===null)return{active:!1,radarMm:{x:0,y:0},distanceMm:0,resolutionMm:null,thresholdMm:o,kind:"human"};const h=Se(c,t.coordinateUnit,s),u=Se(l,t.coordinateUnit,a);let f=Math.hypot(h,u);if(n.distanceEntityId){const y=e[n.distanceEntityId],b=oe(y);if(b===null||b<=0)return{active:!1,radarMm:{x:h,y:u},distanceMm:0,resolutionMm:null,thresholdMm:o,kind:"human"};f=Se(b,t.coordinateUnit,y)}const g=f>0&&!(Math.abs(h)<.001&&Math.abs(u)<.001),d=n.resolutionEntityId?e[n.resolutionEntityId]:void 0,m=oe(d),p=m!==null?Se(m,t.coordinateUnit,d):null,x=p!==null&&p>0&&p<o?"animal":"human";return{active:g,radarMm:{x:Math.round(h),y:Math.round(u)},distanceMm:Math.round(f),resolutionMm:p!==null?Math.round(p):null,thresholdMm:Math.round(o),kind:x}}function rl(n,t,e={}){const r=n.radarConfig;if(!r||!r.enabled||!t||r.targets.length===0)return[];const i=e.applySmoothing===!0&&r.smoothing!==!1,o=[];return r.targets.forEach((s,a)=>{const c=`${n.id}:t${a}`,l=nl(s,r,t);if(!l.active){jt.delete(c);return}const h=ce(l.radarMm,n.position,r),u=el(c,h,i);o.push({index:a,label:s.label||`Cible ${a+1}`,kind:l.kind,icon:l.kind==="animal"?"🐱":"👤",color:s.color||Wt[a%Wt.length],radarMm:l.radarMm,distanceMm:l.distanceMm,resolutionMm:l.resolutionMm,thresholdMm:l.thresholdMm,planPosition:u})}),o}function il(n,t=.45){const e=new Map,r=[];for(const i of n){const o=[];for(const s of i.targets){const a=r.find(c=>c.bindingId!==i.bindingId&&Math.hypot(c.target.planPosition.x-s.planPosition.x,c.target.planPosition.y-s.planPosition.y)<=t);a?a.target.planPosition={x:Math.round((a.target.planPosition.x+s.planPosition.x)/2*1e3)/1e3,y:Math.round((a.target.planPosition.y+s.planPosition.y)/2*1e3)/1e3}:(o.push(s),r.push({bindingId:i.bindingId,target:s}))}e.set(i.bindingId,o)}return e}function ol(n,t,e,r,i){if(e<=0||i<=0)return"";const o=Math.min(359.9,Math.max(5,i)),s=o/2*Math.PI/180,a=(r-90)*Math.PI/180,c=a-s,l=a+s,h=n+e*Math.cos(c),u=t+e*Math.sin(c),f=n+e*Math.cos(l),g=t+e*Math.sin(l),d=o>180?1:0;return`M ${n} ${t} L ${h} ${u} A ${e} ${e} 0 ${d} 1 ${f} ${g} Z`}const sl=1.2,al=120,cl=6;function iu(){return{enabled:!0,orientationDeg:180,heightMeters:sl,tiltDeg:0,fovDeg:al,maxRangeMeters:cl,showCone:!0,invertX:!1,coordinateUnit:"auto",defaultThresholdMm:go,targets:[],calibrationPoints:[]}}function xo(n){const t=n.indexOf("."),e=t>=0?n.slice(t+1):n;if(!e)return[];const r=["_presence_brute_toute_cible","_presence_brute","_presence_immobile","_presence_humaine_alongee","_presence_humaine_allongee","_presence_humaine_debout","_presence_humaine","_presence_humain","_presence_chat_animal","_presence_animale","_presence_chat","_presence_detectee","_presence","_occupancy","_motion","_moving_target","_still_target","_toute_cible","_cible_1_x","_cible_1_y","_cible_1_distance","_cible_1_resolution","_target_1_x","_target_1_y","_target_1_distance","_target_1_resolution","_radar"],i=new Set;for(const o of r)if(e.endsWith(o)&&e.length>o.length){const s=e.slice(0,-o.length);i.add(s),s.endsWith("_radar")&&s.length>6?i.add(s.slice(0,-6)):i.add(`${s}_radar`)}return i.add(e),e.endsWith("_radar")||i.add(`${e}_radar`),[...i]}function bo(n,t,e){if(!t)return{targets:[]};const r=Object.keys(t);if(r.length===0)return{targets:[]};const i=new Set(r),o=d=>{if(!d.startsWith("sensor."))return!1;const m=t[d];if(!m)return!1;const p=m.attributes?.unit_of_measurement,x=typeof p=="string"?p.toLowerCase():"";return!(x&&(x==="°c"||x==="dbm"||x==="v"||x==="ma"||x==="w"||x==="kwh"||x==="%"))},s=d=>{const m=[],p=b=>{for(const k of d)for(const _ of b)if(_.test(k))return k};for(let b=1;b<=3;b++){const k=[new RegExp(`(?:cible|target|c|t)[-_ ]?0?${b}[-_ ]?(?:x(?:_coordinate|_pos)?|coord_x)$`,"i"),new RegExp(`(?:^|\\W)x[-_ ]?0?${b}(?:$|\\W)`,"i")],_=[new RegExp(`(?:cible|target|c|t)[-_ ]?0?${b}[-_ ]?(?:y(?:_coordinate|_pos)?|coord_y)$`,"i"),new RegExp(`(?:^|\\W)y[-_ ]?0?${b}(?:$|\\W)`,"i")],v=[new RegExp(`(?:cible|target|c|t)[-_ ]?0?${b}[-_ ]?(?:dist|distance)$`,"i")],M=[new RegExp(`(?:cible|target|c|t)[-_ ]?0?${b}[-_ ]?(?:res|resolution|energy)$`,"i")],S=p(k),L=p(_);if(S&&L&&o(S)&&o(L)){const q=p(v),B=p(M);m.push({label:`Cible ${b}`,xEntityId:S,yEntityId:L,distanceEntityId:q,resolutionEntityId:B,color:Wt[(b-1)%Wt.length]})}}let x;const y=[/(?:seuil.*(?:humain|resolution|chat)|(?:human|resolution).*threshold)/i];for(const b of d)if(b.startsWith("number.")||b.startsWith("input_number.")){for(const k of y)if(k.test(b)){x=b;break}if(x)break}return{targets:m,thresholdEntityId:x}};if(e&&typeof e=="object"){const m=e[n]?.device_id;if(m&&typeof m=="string"){const p=Object.keys(e).filter(x=>e[x]?.device_id===m&&i.has(x));if(p.length>0){const x=s(p);if(x.targets.length>0)return{...x,deviceId:m}}}}const a=xo(n),c=d=>{for(const m of d)if(i.has(m)&&o(m))return m};for(const d of a){const m=[];for(let p=1;p<=3;p++){const x=c([`sensor.${d}_cible_${p}_x`,`sensor.${d}_radar_cible_${p}_x`,`sensor.${d}_target_${p}_x`,`sensor.${d}_target_${p}_x_coordinate`,`sensor.${d}_t${p}_x`,`sensor.${d}_c${p}_x`]),y=c([`sensor.${d}_cible_${p}_y`,`sensor.${d}_radar_cible_${p}_y`,`sensor.${d}_target_${p}_y`,`sensor.${d}_target_${p}_y_coordinate`,`sensor.${d}_t${p}_y`,`sensor.${d}_c${p}_y`]);if(x&&y){const b=c([`sensor.${d}_cible_${p}_distance`,`sensor.${d}_radar_cible_${p}_distance`,`sensor.${d}_target_${p}_distance`,`sensor.${d}_t${p}_dist`,`sensor.${d}_c${p}_dist`]),k=c([`sensor.${d}_cible_${p}_resolution`,`sensor.${d}_radar_cible_${p}_resolution`,`sensor.${d}_target_${p}_resolution`,`sensor.${d}_t${p}_res`,`sensor.${d}_c${p}_res`]);m.push({label:`Cible ${p}`,xEntityId:x,yEntityId:y,distanceEntityId:b,resolutionEntityId:k,color:Wt[(p-1)%Wt.length]})}}if(m.length>0){const p=[`number.${d}_seuil_de_resolution_humain`,`number.${d}_radar_seuil_de_resolution_humain`,`number.${d}_seuil_humain_chat`,`number.${d}_human_threshold`,`input_number.${d}_seuil_de_resolution_humain`].find(x=>i.has(x));return{targets:m,thresholdEntityId:p}}}const l=n.indexOf("."),h=l>=0?n.slice(l+1):n,u=/^sensor\.(.+?)_(?:radar_)?(?:cible|target|c|t)_?1_?x(?:_coordinate)?$/i;let f=null,g=0;for(const d of r){const m=u.exec(d);if(!m)continue;const p=m[1];let x=0;if(h.includes(p)||p.includes(h))x=p.length*2;else{let y=0;const b=Math.min(h.length,p.length);for(;y<b&&h[y]===p[y];)y++;y>=4&&(x=y)}x>g&&(g=x,f=p)}return f?bo(`binary_sensor.${f}_presence`,t,e):{targets:[]}}function ou(n,t){if(n.radarConfig)return!0;const e=n.entityId.toLowerCase();return!!(e.includes("radar")||e.includes("ld2450")||e.includes("mmwave")||e.includes("cible_")||t&&bo(n.entityId,t).targets.length>0)}function su(n){if(n.length<2)return;if(n.length===2)return Hr(n[0],n[1]);let t=0,e=0,r=0,i=0,o=0;const s=n.length;let a=0,c=0,l=0,h=0,u=0,f=0;for(const m of n){const p=m.radarMm.x,x=m.radarMm.y,y=m.planMeters.x,b=m.planMeters.y;t+=p*p,e+=p*x,r+=p,i+=x*x,o+=x,a+=y*p,c+=y*x,l+=y,h+=b*p,u+=b*x,f+=b}const g=Yr([[t,e,r],[e,i,o],[r,o,s]],[a,c,l]),d=Yr([[t,e,r],[e,i,o],[r,o,s]],[h,u,f]);if(!g||!d){let m=0,p=1,x=-1;for(let y=0;y<n.length;y++)for(let b=y+1;b<n.length;b++){const k=Math.hypot(n[b].radarMm.x-n[y].radarMm.x,n[b].radarMm.y-n[y].radarMm.y);k>x&&(x=k,m=y,p=b)}return Hr(n[m],n[p])}return{a:g[0],b:g[1],tx:g[2],c:d[0],d:d[1],ty:d[2]}}function Hr(n,t){const e=t.radarMm.x-n.radarMm.x,r=t.radarMm.y-n.radarMm.y,i=e*e+r*r;if(i<1e-6)return;const o=t.planMeters.x-n.planMeters.x,s=t.planMeters.y-n.planMeters.y,a=(o*e+s*r)/i,c=(o*r-s*e)/i,l=n.planMeters.x-(a*n.radarMm.x+c*n.radarMm.y),h=n.planMeters.y-(-c*n.radarMm.x+a*n.radarMm.y);return{a,b:c,tx:l,c:-c,d:a,ty:h}}function Yr(n,t){const e=[[n[0][0],n[0][1],n[0][2],t[0]],[n[1][0],n[1][1],n[1][2],t[1]],[n[2][0],n[2][1],n[2][2],t[2]]];for(let i=0;i<3;i++){let o=i,s=Math.abs(e[i][i]);for(let a=i+1;a<3;a++){const c=Math.abs(e[a][i]);c>s&&(s=c,o=a)}if(s<1e-11)return null;if(o!==i){const a=e[i];e[i]=e[o],e[o]=a}for(let a=i+1;a<3;a++){const c=e[a][i]/e[i][i];for(let l=i;l<4;l++)e[a][l]-=c*e[i][l]}}const r=[0,0,0];for(let i=2;i>=0;i--){let o=e[i][3];for(let s=i+1;s<3;s++)o-=e[i][s]*r[s];if(r[i]=o/e[i][i],!Number.isFinite(r[i]))return null}return[r[0],r[1],r[2]]}function au(n,t,e,r){const i=n.map(a=>({...a,geoMeters:yo(a.radarMm,t,e)}));if(!r||!r.polygon||r.polygon.length<3)return i.map(a=>({id:a.id,label:a.label,radarMm:{...a.radarMm},planMeters:{...a.geoMeters}}));const o=r.polygon,s=new Set;return i.map(a=>{let c=-1,l=1/0;for(let h=0;h<o.length;h++){if(s.has(h)&&s.size<o.length)continue;const u=Math.hypot(o[h].x-a.geoMeters.x,o[h].y-a.geoMeters.y);u<l&&(l=u,c=h)}return c>=0?(s.add(c),{id:a.id,label:a.label,radarMm:{...a.radarMm},planMeters:{x:Math.round(o[c].x*1e3)/1e3,y:Math.round(o[c].y*1e3)/1e3}}):{id:a.id,label:a.label,radarMm:{...a.radarMm},planMeters:{...a.geoMeters}}})}function Br(n,t,e){const r=e.affineMatrix;if(r&&Number.isFinite(r.a)&&Number.isFinite(r.b)&&Number.isFinite(r.tx)&&Number.isFinite(r.c)&&Number.isFinite(r.d)&&Number.isFinite(r.ty)){const f=r.a*r.d-r.b*r.c;if(Math.abs(f)>1e-11){const g=n.x-r.tx,d=n.y-r.ty,m=(r.d*g-r.b*d)/f,p=(-r.c*g+r.a*d)/f;return{x:Math.round(m),y:Math.round(p)}}}const i=n.x-t.x,o=n.y-t.y,s=(e.orientationDeg??180)*Math.PI/180,a=Math.sin(s),c=Math.cos(s),l=i*c+o*a,h=i*a-o*c,u=e.invertX?-1:1;return{x:Math.round(u*l*1e3),y:Math.round(Math.max(0,h)*1e3)}}function cu(n,t,e,r){const i=xo(n);if(i.length===0)return[];const o=t?Object.keys(t):[],s=(l,h)=>{for(const u of i){const f=[`number.${u}_zone_${l}_${h}`,`number.${u}_radar_zone_${l}_${h}`,`number.${u}_zone${l}_${h}`];for(const p of f)if(t&&p in t)return p;const g=u.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),d=new RegExp(`^number\\.${g}.*zone[_-]?${l}[_-]?${h}$`,"i"),m=o.find(p=>d.test(p));if(m)return m}return`number.${i[0]}_zone_${l}_${h}`},a=l=>{if(!l||l.state==="unavailable"||l.state==="unknown")return null;const h=Number(l.state);return Number.isFinite(h)?h:null},c=[];for(const l of[1,2,3]){const h=s(l,"x1"),u=s(l,"y1"),f=s(l,"x2"),g=s(l,"y2"),d=h?a(t?.[h]):null,m=u?a(t?.[u]):null,p=f?a(t?.[f]):null,x=g?a(t?.[g]):null,y=d!==null&&m!==null&&p!==null&&x!==null&&(Math.abs(d)>0||Math.abs(m)>0||Math.abs(p)>0||Math.abs(x)>0),b=ce(y?{x:d,y:m}:{x:-1e3+(l-1)*400,y:1e3},e,r),k=ce(y?{x:p,y:x}:{x:1e3+(l-1)*400,y:2500},e,r);c.push({index:l,name:`Zone ${l}`,enabled:y,p1:b,p2:k,x1EntityId:h,y1EntityId:u,x2EntityId:f,y2EntityId:g})}return c}function lu(n,t,e){const r=Br(n.p1,t,e),i=Br(n.p2,t,e);return{x1:Math.min(r.x,i.x),y1:Math.max(0,Math.min(r.y,i.y)),x2:Math.max(r.x,i.x),y2:Math.max(0,Math.max(r.y,i.y))}}function ll(n){if(!n)return[];const t=[];n.thresholdEntityId&&t.push(n.thresholdEntityId);for(const e of n.targets)e.xEntityId&&t.push(e.xEntityId),e.yEntityId&&t.push(e.yEntityId),e.distanceEntityId&&t.push(e.distanceEntityId),e.resolutionEntityId&&t.push(e.resolutionEntityId);if(n.zones)for(const e of n.zones)e.x1EntityId&&t.push(e.x1EntityId),e.y1EntityId&&t.push(e.y1EntityId),e.x2EntityId&&t.push(e.x2EntityId),e.y2EntityId&&t.push(e.y2EntityId);return t}const hl="Entité introuvable",ul="…",dl="⚠️",Xr="⚡",qr={light:"💡",switch:"🔌",input_boolean:"🔘",binary_sensor:"🚨",sensor:"📊",climate:"🌡️",water_heater:"♨️",humidifier:"💧",camera:"📷",media_player:"📺",remote:"🎛️",cover:"🪟",valve:"🚰",fan:"💨",lock:"🔒",alarm_control_panel:"🛡️",siren:"📢",scene:"🎬",script:"📜",automation:"🤖",button:"🔘",input_button:"🔘",person:"👤",device_tracker:"📍",vacuum:"🧹"},fl={"binary_sensor.motion":"🏃","binary_sensor.occupancy":"🏃","binary_sensor.presence":"🏃","binary_sensor.door":"🚪","binary_sensor.garage_door":"🚪","binary_sensor.window":"🪟","binary_sensor.smoke":"🔥","binary_sensor.gas":"🔥","binary_sensor.carbon_monoxide":"🔥","binary_sensor.moisture":"💧","sensor.temperature":"🌡️","sensor.humidity":"💧","sensor.power":"⚡","sensor.energy":"⚡","cover.garage":"🚪","cover.gate":"🚧","cover.door":"🚪"},pl={motion:{on:"Mouvement",off:"Au repos",alertWhen:"on"},occupancy:{on:"Occupé",off:"Libre",alertWhen:"on"},presence:{on:"Présent",off:"Absent",alertWhen:"on"},door:{on:"Ouvert",off:"Fermé",alertWhen:"on"},window:{on:"Ouvert",off:"Fermé",alertWhen:"on"},garage_door:{on:"Ouvert",off:"Fermé",alertWhen:"on"},opening:{on:"Ouvert",off:"Fermé",alertWhen:"on"},lock:{on:"Déverrouillé",off:"Verrouillé",alertWhen:"on"},smoke:{on:"Fumée !",off:"Normal",alertWhen:"on"},gas:{on:"Gaz !",off:"Normal",alertWhen:"on"},carbon_monoxide:{on:"CO !",off:"Normal",alertWhen:"on"},moisture:{on:"Fuite !",off:"Sec",alertWhen:"on"},safety:{on:"Danger",off:"Sûr",alertWhen:"on"},problem:{on:"Problème",off:"OK",alertWhen:"on"},tamper:{on:"Sabotage",off:"OK",alertWhen:"on"},heat:{on:"Chaud",off:"Normal",alertWhen:"on"},cold:{on:"Froid",off:"Normal",alertWhen:"on"},battery:{on:"Batterie faible",off:"Normale",alertWhen:"on"},sound:{on:"Son détecté",off:"Calme",alertWhen:"on"},vibration:{on:"Vibration",off:"Calme",alertWhen:"on"},connectivity:{on:"Connecté",off:"Déconnecté",alertWhen:"off",calm:"on"},power:{on:"Alimenté",off:"Coupé"},plug:{on:"Branché",off:"Débranché"},running:{on:"En marche",off:"Arrêté"},light:{on:"Lumière",off:"Sombre"},battery_charging:{on:"En charge",off:"Pas en charge"},moving:{on:"En mouvement",off:"Immobile"},update:{on:"Mise à jour",off:"À jour"}},ml={on:"Actif",off:"Inactif"},gl=new Set(["motion","occupancy","presence"]),yl={off:"Arrêt",heat:"Chauffage",cool:"Climatisation",heat_cool:"Auto",auto:"Auto",dry:"Déshumidification",fan_only:"Ventilation"},xl=new Set(["heating","cooling","drying","fan","preheating","defrosting"]),Gr=new Set(["scene","button","input_button"]),bl=new Set(["°C","°F"]);function Ot(n,t){return n.attributes?.[t]}function Vt(n,t){const e=Ot(n,t);return typeof e=="string"?e:""}function xt(n){if(typeof n=="number")return Number.isFinite(n)?n:null;if(typeof n=="string"&&n.trim()!==""){const t=Number(n);return Number.isFinite(t)?t:null}return null}const Vr=new Map;function vl(n){switch(n?.locale?.number_format){case"comma_decimal":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return n?.locale?.language||n?.language||void 0}}function An(n,t,e=1){const r=vl(t),i=t?.locale?.number_format!=="none",o=`${r??""}|${e}|${i}`;let s=Vr.get(o);if(!s){const a={maximumFractionDigits:e,useGrouping:i};try{s=new Intl.NumberFormat(r,a)}catch{s=new Intl.NumberFormat(void 0,a)}Vr.set(o,s)}return s.format(n)}function Kr(n,t){if(typeof t.formatEntityState!="function")return null;try{const e=t.formatEntityState(n);return typeof e=="string"&&e!==""?e:null}catch{return null}}function wl(n,t,e){return n.icon?n.icon:e?t==="lock"&&e.state!=="locked"?"🔓":fl[`${t}.${Vt(e,"device_class")}`]??qr[t]??Xr:qr[t]??Xr}function Zr(n){const t=n?.config?.unit_system?.temperature;return typeof t=="string"&&t!==""?t:"°C"}function Jr(n,t){return t==="°F"?(n-32)*5/9:t==="K"?n-273.15:n}function Cn(n,t){const e=t?.states?.[n];if(!e)return null;const r=Et(n);if(r==="climate"){const a=xt(Ot(e,"current_temperature"));if(a===null)return null;const c=Zr(t);return{entityId:n,value:a,unit:c,celsius:Jr(a,c)}}if(r!=="sensor")return null;const i=Vt(e,"unit_of_measurement");if(Vt(e,"device_class")!=="temperature"&&!bl.has(i))return null;const o=xt(e.state);if(o===null)return null;const s=i||Zr(t);return{entityId:n,value:o,unit:s,celsius:Jr(o,s)}}function Rn(n,t){return`${An(n.value,t)} ${n.unit}`}function $l(n,t,e){for(const r of t){if(r.roomId!==n)continue;const i=Cn(r.entityId,e);if(i)return i}return null}function _l(n){return n<18?"rgba(59, 130, 246, 0.38)":n<20?"rgba(14, 165, 233, 0.32)":n<22?"rgba(16, 185, 129, 0.30)":n<24?"rgba(245, 158, 11, 0.34)":"rgba(239, 68, 68, 0.40)"}function kl(n,t,e){for(const r of t){if(r.roomId!==n||Et(r.entityId)!=="light")continue;const i=e?.states?.[r.entityId];if(!i||i.state!=="on")continue;const o=Ot(i,"rgb_color"),[s,a,c]=Array.isArray(o)&&o.length>=3&&o.slice(0,3).every(u=>xt(u)!==null)?o.slice(0,3).map(u=>Math.min(255,Math.max(0,Math.round(Number(u))))):[255,240,180],l=xt(Ot(i,"brightness"))??255,h=.12+Math.min(255,Math.max(0,l))/255*.22;return`rgba(${s}, ${a}, ${c}, ${h.toFixed(2)})`}return null}function Ml(n,t,e,r){const i=r?$l(n.id,t,e):null;if(i)return{fill:_l(i.celsius),illuminated:!1,temperature:i};const o=kl(n.id,t,e);return{fill:o,illuminated:o!==null,temperature:null}}function vo(n){const t=Vt(n,"device_class"),e=pl[t]??ml,r=n.state==="on",i=r?e.on:e.off;let o;return e.alertWhen?o=(r?"on":"off")===e.alertWhen?"alert":e.calm??"info":o=r?"on":"off",{text:i,status:o,radar:r&&gl.has(t)}}function El(n,t){const e=xt(Ot(n,"current_position")),r=e!==null?`${An(e,t,0)} %`:null;switch(n.state){case"open":return{text:"Ouvert",status:"on",badge:r};case"closed":return{text:"Fermé",status:"off",badge:r};case"opening":return{text:"Ouverture…",status:"info",badge:r};case"closing":return{text:"Fermeture…",status:"info",badge:r};default:return{text:n.state,status:"info",badge:r}}}function Sl(n){switch(n){case"locked":return{text:"Verrouillé",status:"info"};case"unlocked":return{text:"Déverrouillé",status:"alert"};case"jammed":return{text:"Bloqué",status:"alert"};case"open":return{text:"Ouvert",status:"alert"};case"opening":return{text:"Ouverture…",status:"info"};case"locking":return{text:"Verrouillage…",status:"info"};case"unlocking":return{text:"Déverrouillage…",status:"info"};default:return{text:n,status:"info"}}}function Pl(n){return n==="disarmed"?{text:"Désarmée",status:"off"}:n==="triggered"?{text:"Déclenchée !",status:"alert"}:n.startsWith("armed")?{text:"Armée",status:"info"}:n==="arming"?{text:"Activation…",status:"info"}:n==="pending"?{text:"En attente",status:"info"}:n==="disarming"?{text:"Désactivation…",status:"info"}:{text:n,status:"info"}}function Il(n){switch(n){case"playing":return{text:"Lecture",status:"on"};case"paused":return{text:"Pause",status:"info"};case"buffering":return{text:"Chargement…",status:"info"};case"on":return{text:"Allumé",status:"info"};case"idle":return{text:"Inactif",status:"info"};case"standby":return{text:"Veille",status:"off"};case"off":return{text:"Éteint",status:"off"};default:return{text:n,status:"info"}}}function Tl(n,t,e){const r=Vt(n,"hvac_action"),i=n.state==="off"?"off":xl.has(r)?"on":"info",o=Cn(t,e),s=yl[n.state]??n.state,a=o?Rn(o,e):null;return{text:a?`${s} · ${a}`:s,status:i,badge:a}}function Dl(n,t,e){const r=Vt(n,"unit_of_measurement"),i=xt(n.state),o=i!==null?`${An(i,e)}${r?` ${r}`:""}`:n.state,s=Cn(t,e);return{text:o,status:"info",badge:s?Rn(s,e):null}}function Al(n,t,e,r){const i=t.state==="on";switch(n){case"light":{if(!i)return{text:"Éteint",status:"off"};const o=xt(Ot(t,"brightness"));return{text:o!==null?`Allumé (${Math.round(o/255*100)} %)`:"Allumé",status:"on"}}case"switch":case"input_boolean":case"automation":case"siren":case"humidifier":case"remote":return i?{text:"Allumé",status:"on"}:{text:"Éteint",status:"off"};case"fan":return i?{text:"En marche",status:"on"}:{text:"Arrêté",status:"off"};case"cover":case"valve":return El(t,r);case"lock":return Sl(t.state);case"alarm_control_panel":return Pl(t.state);case"media_player":return Il(t.state);case"climate":return Tl(t,e,r);case"sensor":return Dl(t,e,r);case"binary_sensor":return vo(t);case"person":case"device_tracker":return t.state==="home"?{text:"Présent",status:"on"}:t.state==="not_home"?{text:"Absent",status:"off"}:{text:t.state,status:"info"};case"script":return i?{text:"En cours",status:"on"}:{text:"Prêt",status:"info"};case"scene":case"button":case"input_button":return{text:"Prêt",status:"info"};case"vacuum":return t.state==="cleaning"?{text:"Nettoyage",status:"on"}:t.state==="docked"?{text:"À la base",status:"off"}:t.state==="error"?{text:"Erreur",status:"alert"}:{text:t.state,status:"info"};default:return i?{text:"Actif",status:"on"}:t.state==="off"?{text:"Inactif",status:"off"}:{text:t.state,status:"info"}}}function Cl(n,t){const e=Et(n.entityId),r=t?.states?.[n.entityId],i={name:eo(n,t?.states),stateText:ul,status:"off",icon:wl(n,e,r),orphan:!1,unavailable:!1,radar:!1,lightOn:!1,fanOn:!1,playing:!1,badge:null};if(!t?.states)return i;if(!r)return{...i,stateText:hl,status:"missing",orphan:!0,icon:n.icon||dl};if(r.state==="unavailable"||r.state==="unknown"&&!Gr.has(e))return{...i,stateText:Kr(r,t)??(r.state==="unavailable"?"Indisponible":"Inconnu"),status:"off",unavailable:!0};const o=Al(e,r,n.entityId,t);let s=(Gr.has(e)?null:Kr(r,t))??o.text;if(e==="light"&&r.state==="on"&&s!==o.text){const a=xt(Ot(r,"brightness"));a!==null&&(s=`${s} (${Math.round(a/255*100)} %)`)}else e==="climate"&&o.badge&&s!==o.text&&(s=`${s} · ${o.badge}`);return{...i,stateText:s,status:o.status,radar:e==="binary_sensor"&&vo(r).radar,lightOn:e==="light"&&r.state==="on",fanOn:e==="fan"&&r.state==="on",playing:e==="media_player"&&r.state==="playing",badge:o.badge??null}}function Rl(n,t=[]){const e=n.flatMap(i=>ll(i.radarConfig)),r=[...n.map(i=>i.entityId),...e,...t.map(i=>i.entityId),...t.map(i=>i.coverEntityId)];return[...new Set(r.filter(i=>typeof i=="string"))]}function Qr(n,t,e){if(!n||!t)return n!==t;if(n.language!==t.language||n.locale?.language!==t.locale?.language||n.locale?.number_format!==t.locale?.number_format||n.config?.unit_system?.temperature!==t.config?.unit_system?.temperature||n.themes?.darkMode!==t.themes?.darkMode||n.entities!==t.entities||n.formatEntityState!==t.formatEntityState)return!0;const r=n.states,i=t.states;return r===i?!1:!r||!i?!0:e.some(o=>r[o]!==i[o])}const ti=new Set(["on","open","opening","closing"]);function Ll(n,t){if(!n)return{open:!1,status:"unbound"};let e,r;if(typeof n=="string"?e=n:(e=n.entityId,r=n.coverEntityId),!e&&!r)return{open:!1,status:"unbound"};if(!t?.states)return{open:!1,status:"ok"};let i=!1,o="ok";if(e){const h=t.states[e];h?h.state==="unavailable"||h.state==="unknown"?o="unavailable":Et(e)==="cover"&&!r?r=e:i=ti.has(h.state):o="missing"}let s;if(r){const h=t.states[r];if(!h)s={open:!1,closed:!1,position:null,state:"missing",status:"missing"};else if(h.state==="unavailable"||h.state==="unknown")s={open:!1,closed:!1,position:null,state:h.state,status:"unavailable"};else{const u=xt(h.attributes?.current_position),f=u!==null?u>0:ti.has(h.state),g=u!==null?u===0:h.state==="closed"||h.state==="off";s={open:f,closed:g,position:u,state:h.state,status:"ok"}}}let a,c;e&&Et(e)!=="cover"?(a=i,c=o):s?(a=s.open,c=s.status):(a=i,c=o),e&&r&&(o==="unavailable"&&s?.status==="unavailable"?c="unavailable":o==="missing"&&s?.status==="missing"?c="missing":c="ok");const l={open:a,status:c};return s&&(l.cover=s),l}const Ol=500,Nl=250,Fl=/^(?:\/(?!\/)|#)[^\s\x00-\x1f\x7f\\]*$/;function jl(n){return typeof n=="string"&&Fl.test(n)}function zl(n,t){return t==="double_tap"?"more-info":t==="hold"?n.holdAction??"more-info":n.tapAction??Fa(n.entityId)}function wo(n,t){const e=zl(n,t),r={kind:"more-info",entityId:n.entityId};switch(e){case"none":return{kind:"none"};case"navigate":return jl(n.navigationPath)?{kind:"navigate",path:n.navigationPath}:r;case"toggle":{const i=ja(n.entityId);return i?{kind:"service",domain:i.domain,service:i.service,entityId:n.entityId}:r}default:return r}}function Wl(n){return n&&typeof n=="object"&&"message"in n&&typeof n.message=="string"?n.message:typeof n=="string"?n:""}function ei(n,t,e){const r=wo(n,t);switch(r.kind){case"more-info":e.host.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:r.entityId},bubbles:!0,composed:!0}));break;case"service":{const i=e.hass?.callService;if(typeof i!="function"){e.onError("Home Assistant est indisponible.");break}const o=s=>{console.error(`[home-architect] ${r.domain}.${r.service} (${r.entityId}) a échoué :`,s);const a=Wl(s);e.onError(`Action impossible sur ${r.entityId}${a?` : ${a}`:"."}`)};try{Promise.resolve(i.call(e.hass,r.domain,r.service,{entity_id:r.entityId})).catch(o)}catch(s){o(s)}break}case"navigate":history.pushState(null,"",r.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));break}return r}class Ul{constructor(t,e=Ol,r=Nl){this.handlers=t,this.holdMs=e,this.doubleTapMs=r,this.press=null,this.swallowClick=!1,this.pendingTap=null,this.lastImmediate=null}down(t,e,r,i){this.clearPress(),this.swallowClick=!1;const o={id:t,start:{x:e,y:r},pointerType:i,timer:null};o.timer=setTimeout(()=>{o.timer=null,this.swallowClick=!0,this.handlers.onHold(t)},this.holdMs),this.press=o}move(t,e){const r=this.press;!r||!Ae(r.start,{x:t,y:e},r.pointerType)||(this.clearPress(),this.swallowClick=!0)}up(){this.clearPress()}cancel(){this.clearPress(),this.clearPendingTap(),this.swallowClick=!1}click(t){if(this.swallowClick){this.swallowClick=!1;return}const e=this.pendingTap;if(e&&e.id===t){this.clearPendingTap(),this.handlers.onDoubleTap(t);return}e&&(this.clearPendingTap(),this.handlers.onTap(e.id));const r=Date.now();if(this.lastImmediate&&this.lastImmediate.id===t&&r-this.lastImmediate.at<=this.doubleTapMs){this.lastImmediate=null;return}if(this.handlers.waitsForDoubleTap(t)){const i=setTimeout(()=>{this.pendingTap=null,this.handlers.onTap(t)},this.doubleTapMs);this.pendingTap={id:t,timer:i},this.lastImmediate=null}else this.lastImmediate={id:t,at:r},this.handlers.onTap(t)}dispose(){this.clearPress(),this.clearPendingTap(),this.swallowClick=!1,this.lastImmediate=null}clearPress(){this.press?.timer&&clearTimeout(this.press.timer),this.press=null}clearPendingTap(){this.pendingTap&&clearTimeout(this.pendingTap.timer),this.pendingTap=null}}const K=.08,it=.06,Hl=1.25;function Yl(n){return n.sashCount?n.sashCount===2?2:1:n.width>=Hl?2:1}function Bl(n,t,e,r,i){const o=Math.max(0,n.width),s=o/2,a=Math.max(0,t),c=a/2,l=[{kind:"rect",role:"cutout",x:-s,y:-c-e,w:o,h:a+e*2}],h={kind:"rect",role:"frame",x:-s,y:-c,w:o,h:a},u=()=>{const d=Math.min(K,o/4);return[{kind:"rect",role:"jamb",x:-s,y:-c,w:d,h:a},{kind:"rect",role:"jamb",x:s-d,y:-c,w:d,h:a}]},f=n.flipSide?-1:1,g=(d,m,p)=>[{kind:"line",role:"leaf",x1:d,y1:0,x2:d,y2:f*p},{kind:"arc",role:"swing",x1:d+m*p,y1:0,x2:d,y2:f*p,r:p,sweep:m*f>0?1:0}];switch(n.type){case"door":{const d=n.flipDirection?s:-s,m=n.flipDirection?-1:1;r===!1?l.push(...u(),{kind:"line",role:"leaf",x1:d,y1:0,x2:d+m*o,y2:0}):l.push(...u(),...g(d,m,o));break}case"double_door":r===!1?l.push(...u(),{kind:"line",role:"leaf",x1:-s,y1:0,x2:0,y2:0},{kind:"line",role:"leaf",x1:s,y1:0,x2:0,y2:0}):l.push(...u(),...g(-s,1,s),...g(s,-1,s));break;case"sliding_door":{const d=r===!0?o*.35:o*.55;l.push(h,{kind:"rect",role:"panel",x:-s,y:-a/4-it/2,w:d,h:it},{kind:"rect",role:"panel",x:s-d,y:a/4-it/2,w:d,h:it});break}case"garage_door":{const d=Math.min(1.8,Math.max(.9,o*.55)),m=f*d,p=r===!0||i?.open===!0&&(i.position===null||i.position>=95);if(l.push(...u(),{kind:"line",role:"swing",x1:-s+K/2,y1:0,x2:-s+K/2,y2:m},{kind:"line",role:"swing",x1:s-K/2,y1:0,x2:s-K/2,y2:m},{kind:"line",role:"swing",x1:-s+K/2,y1:m,x2:s-K/2,y2:m}),p){const x=f>0?m-it*2:m;l.push({kind:"rect",role:"panel",x:-s+K,y:x,w:Math.max(.1,o-2*K),h:it*2})}else l.push(h,{kind:"rect",role:"panel",x:-s+K,y:-it,w:Math.max(.1,o-2*K),h:it*2},{kind:"line",role:"sash",x1:-s+K,y1:0,x2:s-K,y2:0});break}case"french_window":r===!0?l.push(h,...g(-s,1,s),...g(s,-1,s)):l.push(h,{kind:"rect",role:"panel",x:-s,y:-a/4,w:s,h:it},{kind:"rect",role:"panel",x:0,y:a/4,w:s,h:it});break;default:{const d=Math.min(K,o/4);l.push(h,{kind:"line",role:"glass",x1:-s,y1:0,x2:s,y2:0}),r===!0?l.push(...g(n.flipDirection?s:-s,n.flipDirection?-1:1,o*.45)):Yl(n)===2?l.push({kind:"line",role:"mullion",x1:0,y1:-c,x2:0,y2:c},{kind:"line",role:"sash",x1:-s+d,y1:-a/4,x2:-d/2,y2:-a/4},{kind:"line",role:"sash",x1:d/2,y1:a/4,x2:s-d,y2:a/4}):l.push({kind:"line",role:"sash",x1:-s+d,y1:-a/4,x2:s-d,y2:-a/4},{kind:"line",role:"sash",x1:-s+d,y1:a/4,x2:s-d,y2:a/4});break}}if(i){const d=-f*c;if(l.push({kind:"line",role:"shutter-guide",x1:-s,y1:d-.015*f,x2:-s,y2:d+.015*f},{kind:"line",role:"shutter-guide",x1:s,y1:d-.015*f,x2:s,y2:d+.015*f}),i.closed)l.push({kind:"line",role:"shutter",x1:-s,y1:d,x2:s,y2:d});else if(i.open&&(i.position===null||i.position>=95)){const m=Math.min(.08,s*.35);l.push({kind:"line",role:"shutter",x1:-s,y1:d,x2:-s+m,y2:d},{kind:"line",role:"shutter",x1:s-m,y1:d,x2:s,y2:d})}else l.push({kind:"line",role:"shutter",x1:-s,y1:d,x2:s,y2:d})}return l}function Xl(n,t){const e=i=>Math.min(i,Math.max(0,t-.05)),r=typeof n.height=="number"&&n.height>0?n.height:void 0;switch(n.type){case"window":{const i=Math.min(.9,t*.4);return[i,e(i+(r??1.25))]}case"french_window":case"garage_door":return[0,e(r??2.15)];default:return[0,e(r??2.04)]}}function ql(n){const t=Math.max(16,Math.round(n*.6)),e=t/2,r=t/4;return w`
    <!-- Parquet Chêne -->
    <pattern id="arch-tex-floor-parquet_oak" width=${t} height=${t} patternUnits="userSpaceOnUse">
      <rect width=${t} height=${t} fill="#b68656" fill-opacity="0.32" />
      <line x1="0" y1=${r} x2=${t} y2=${r} stroke="#5c3a1e" stroke-opacity="0.35" stroke-width="1" />
      <line x1="0" y1=${e} x2=${t} y2=${e} stroke="#5c3a1e" stroke-opacity="0.35" stroke-width="1" />
      <line x1="0" y1=${r*3} x2=${t} y2=${r*3} stroke="#5c3a1e" stroke-opacity="0.35" stroke-width="1" />
      <line x1=${e} y1="0" x2=${e} y2=${r} stroke="#5c3a1e" stroke-opacity="0.3" stroke-width="1" />
      <line x1=${r} y1=${r} x2=${r} y2=${e} stroke="#5c3a1e" stroke-opacity="0.3" stroke-width="1" />
      <line x1=${r*3} y1=${e} x2=${r*3} y2=${r*3} stroke="#5c3a1e" stroke-opacity="0.3" stroke-width="1" />
    </pattern>

    <!-- Point de Hongrie -->
    <pattern id="arch-tex-floor-parquet_herringbone" width=${t} height=${t} patternUnits="userSpaceOnUse">
      <rect width=${t} height=${t} fill="#a47449" fill-opacity="0.32" />
      <path d=${`M 0 ${e} L ${e} 0 L ${t} ${e} M 0 ${t} L ${e} ${e} L ${t} ${t}`} fill="none" stroke="#5c3a1e" stroke-opacity="0.38" stroke-width="1.2" />
    </pattern>

    <!-- Carrelage Clair -->
    <pattern id="arch-tex-floor-tiles_light" width=${e} height=${e} patternUnits="userSpaceOnUse">
      <rect width=${e} height=${e} fill="#e2e8f0" fill-opacity="0.26" />
      <path d=${`M ${e} 0 L 0 0 0 ${e}`} fill="none" stroke="#94a3b8" stroke-opacity="0.45" stroke-width="1" />
    </pattern>

    <!-- Carrelage Ardoise -->
    <pattern id="arch-tex-floor-tiles_slate" width=${e} height=${e} patternUnits="userSpaceOnUse">
      <rect width=${e} height=${e} fill="#1e293b" fill-opacity="0.42" />
      <path d=${`M ${e} 0 L 0 0 0 ${e}`} fill="none" stroke="#64748b" stroke-opacity="0.45" stroke-width="1" />
    </pattern>

    <!-- Terre Cuite / Tomettes -->
    <pattern id="arch-tex-floor-terracotta" width=${e} height=${e} patternUnits="userSpaceOnUse">
      <rect width=${e} height=${e} fill="#c2593f" fill-opacity="0.34" />
      <path d=${`M ${e} 0 L 0 0 0 ${e}`} fill="none" stroke="#7c2d12" stroke-opacity="0.4" stroke-width="1.2" />
    </pattern>

    <!-- Marbre -->
    <pattern id="arch-tex-floor-marble" width=${t} height=${t} patternUnits="userSpaceOnUse">
      <rect width=${t} height=${t} fill="#f1f5f9" fill-opacity="0.28" />
      <path d=${`M 0 ${r} Q ${e} ${e} ${t} ${r} M ${r} ${t} Q ${e} ${r*2.5} ${t} ${r*3}`} fill="none" stroke="#94a3b8" stroke-opacity="0.38" stroke-width="1.2" />
    </pattern>

    <!-- Béton Ciré -->
    <pattern id="arch-tex-floor-concrete" width=${t} height=${t} patternUnits="userSpaceOnUse">
      <rect width=${t} height=${t} fill="#64748b" fill-opacity="0.28" />
      <circle cx=${r} cy=${r} r="1.2" fill="#334155" fill-opacity="0.3" />
      <circle cx=${r*3} cy=${e} r="1" fill="#cbd5e1" fill-opacity="0.25" />
    </pattern>

    <!-- Moquette -->
    <pattern id="arch-tex-floor-carpet" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="#64748b" fill-opacity="0.26" />
      <circle cx="3" cy="3" r="1" fill="#ffffff" fill-opacity="0.2" />
      <circle cx="9" cy="9" r="1" fill="#0f172a" fill-opacity="0.2" />
    </pattern>

    <!-- Pelouse / Jardin -->
    <pattern id="arch-tex-floor-grass" width="18" height="18" patternUnits="userSpaceOnUse">
      <rect width="18" height="18" fill="#22c55e" fill-opacity="0.28" />
      <path d="M 4 14 L 3 9 M 6 14 L 8 9 M 13 7 L 12 2 M 15 7 L 17 3" stroke="#15803d" stroke-opacity="0.5" stroke-width="1.2" stroke-linecap="round" />
    </pattern>

    <!-- Terrasse Bois -->
    <pattern id="arch-tex-floor-decking" width=${t} height="12" patternUnits="userSpaceOnUse">
      <rect width=${t} height="10" fill="#8c5832" fill-opacity="0.36" />
      <line x1="0" y1="11" x2=${t} y2="11" stroke="#3e2211" stroke-opacity="0.55" stroke-width="2" />
    </pattern>

    <!-- Parements Murs 2D -->
    <pattern id="arch-tex-wall-brick" width="16" height="8" patternUnits="userSpaceOnUse">
      <rect width="16" height="8" fill="#b4533c" fill-opacity="0.65" />
      <path d="M 0 4 L 16 4 M 8 0 L 8 4 M 0 4 L 0 8" stroke="#cbd5e1" stroke-opacity="0.6" stroke-width="1" />
    </pattern>
    <pattern id="arch-tex-wall-stone" width="18" height="10" patternUnits="userSpaceOnUse">
      <rect width="18" height="10" fill="#a8a29e" fill-opacity="0.6" />
      <path d="M 0 5 L 18 5 M 6 0 L 6 5 M 13 5 L 13 10" stroke="#57534e" stroke-opacity="0.65" stroke-width="1.2" />
    </pattern>
    <pattern id="arch-tex-wall-wood_cladding" width="10" height="10" patternUnits="userSpaceOnUse">
      <rect width="10" height="10" fill="#9c6b3f" fill-opacity="0.65" />
      <line x1="0" y1="0" x2="0" y2="10" stroke="#451a03" stroke-opacity="0.55" stroke-width="1.5" />
    </pattern>
    <pattern id="arch-tex-wall-concrete" width="14" height="14" patternUnits="userSpaceOnUse">
      <rect width="14" height="14" fill="#64748b" fill-opacity="0.55" />
      <circle cx="4" cy="4" r="1" fill="#1e293b" fill-opacity="0.45" />
    </pattern>
    <pattern id="arch-tex-wall-plaster" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="#f5ebe0" fill-opacity="0.55" />
      <circle cx="6" cy="6" r="1" fill="#a8a29e" fill-opacity="0.45" />
    </pattern>
  `}const Gl=.001;function ni(n){const t=n.yawDeg*Math.PI/180,e=n.pitchDeg*Math.PI/180;return{cosYaw:Math.cos(t),sinYaw:Math.sin(t),cosPitch:Math.max(Gl,Math.cos(e)),sinPitch:Math.sin(e)}}function $o(n,t,e){const r=n.x-e.x,i=n.y-e.y;return{x:r*t.cosYaw-i*t.sinYaw,y:r*t.sinYaw+i*t.cosYaw}}function dt(n,t,e,r){const i=$o(n,e,r);return{x:r.x+i.x,y:r.y+i.y*e.cosPitch-t*e.sinPitch}}function ri(n,t,e,r){return $o(n,e,r).y*e.sinPitch+t*e.cosPitch}function Vl(n,t){const e=n.cosYaw,r=n.sinYaw*n.cosPitch,i=-n.sinYaw,o=n.cosYaw*n.cosPitch;return[e,r,i,o,t.x-(e*t.x+i*t.y),t.y-(r*t.x+o*t.y)]}function _o(n,t){const e=n.x,r=n.y/t.cosPitch;return{x:e*t.cosYaw+r*t.sinYaw,y:-e*t.sinYaw+r*t.cosYaw}}function Kl(n,t,e){const r=_o({x:n.x-e.x,y:n.y-e.y},t);return{x:e.x+r.x,y:e.y+r.y}}function Zl(n){return{x:n.sinYaw,y:n.cosYaw}}function Jl(n,t){let e=(t-n)%360;return e>180&&(e-=360),e<=-180&&(e+=360),e}const ko=2.5,Ql=.35,ii=.002,th=.02,eh=.01,oi={x:-.55,y:.835};function nh(n,t,e){const r=e&&e>0?e:ko,i=t.filter(s=>s.polygon&&s.polygon.length>=3),o=new Map;for(const s of n){const a={x:(s.start.x+s.end.x)/2,y:(s.start.y+s.end.y)/2},c=s.thickness/2+Ql,l=i.filter(u=>V.isPointInPolygon(a,u.polygon)||V.distanceToBoundary(a,u.polygon)<=c),h=s.height&&s.height>0?s.height:void 0;o.set(s.id,h!==void 0?h:l.length>0?Math.max(...l.map(u=>u.height||r)):r)}return o}function si(n,t,e){return Math.abs(n.x-t.x)<=e&&Math.abs(n.y-t.y)<=e}function rh(n){let t=0;for(let e=0;e<n.length;e++){const r=n[e],i=n[(e+1)%n.length];t+=r.x*i.y-i.x*r.y}return t/2}function ai(n,t,e){return(e.x-n.start.x)*t.x+(e.y-n.start.y)*t.y}function ih(n){const{basis:t,center:e,toView:r,scale:i,heightScale:o}=n,s=Zl(t),a=new Map;for(const h of n.openings){const u=a.get(h.wallId);u?u.push(h):a.set(h.wallId,[h])}const c=[],l=[];for(const h of n.walls){const u=n.polygons.get(h.id);if(!u||u.length<3)continue;const f=Math.hypot(h.end.x-h.start.x,h.end.y-h.start.y);if(!(f>0))continue;const g={x:(h.end.x-h.start.x)/f,y:(h.end.y-h.start.y)/f},d=n.heights.get(h.id)??ko,m=d*o*i,p=rh(u)<0?[...u].reverse():u,x=p.map(r),y=x.map(v=>dt(v,0,t,e)),b=x.map(v=>dt(v,m,t,e)),k=a.get(h.id)??[];for(let v=0;v<p.length;v++){const M=(v+1)%p.length,S=p[v],L=p[M];if([S,L].some(Pt=>si(Pt,h.start,ii)||si(Pt,h.end,ii)))continue;const q=L.x-S.x,B=L.y-S.y,j=Math.hypot(q,B);if(j<1e-6)continue;const Q={x:B/j,y:-q/j};if(Q.x*s.x+Q.y*s.y<=0)continue;const we=Q.x*t.cosYaw-Q.y*t.sinYaw,Ro=Q.x*t.sinYaw+Q.y*t.cosYaw,Lo=Math.max(-1,Math.min(1,we*oi.x+Ro*oi.y)),Oo=r({x:(S.x+L.x)/2,y:(S.y+L.y)/2}),On=[];if(k.length>0&&Math.abs(q/j*g.y-B/j*g.x)<th){const Pt=ai(h,g,S),Ge=ai(h,g,L),Nn=lt=>{const te=(lt-Pt)/(Ge-Pt);return r({x:S.x+q*te,y:S.y+B*te})};for(const lt of k){const te=Math.max(lt.offset-lt.width/2,Math.min(Pt,Ge)),Fn=Math.min(lt.offset+lt.width/2,Math.max(Pt,Ge));if(Fn-te<eh)continue;const[No,Fo]=Xl(lt,d),jn=Nn(te),zn=Nn(Fn),Wn=No*o*i,Un=Fo*o*i;On.push({openingId:lt.id,type:lt.type,points:[dt(jn,Wn,t,e),dt(zn,Wn,t,e),dt(zn,Un,t,e),dt(jn,Un,t,e)]})}}c.push({kind:"face",wallId:h.id,points:[y[v],y[M],b[M],b[v]],depth:ri(Oo,m/2,t,e),shade:Lo,panels:On})}const _=p.reduce((v,M)=>({x:v.x+M.x/p.length,y:v.y+M.y/p.length}),{x:0,y:0});l.push({kind:"cap",wallId:h.id,points:b,depth:ri(r(_),m,t,e)})}return c.sort((h,u)=>h.depth-u.depth),l.sort((h,u)=>h.depth-u.depth),[...c,...l]}const oh="Vue 3D simplifiée : WebGL est indisponible sur cet appareil.",sh="Vue 3D simplifiée : le moteur 3D n'a pas pu être chargé.";let se=null,Mo=!1,Ut=null;function ah(){try{const n=document.createElement("canvas"),t=n.getContext("webgl2")??n.getContext("webgl");return t?(t.getExtension("WEBGL_lose_context")?.loseContext(),!0):!1}catch{return!1}}function ch(){return Mo&&Ut===null}function lh(n){Ut=n}function hh(){return Ut!==null?Promise.reject(new Error(Ut)):se||(ah()?(se=Wo(()=>import("./view3d-element-BqyrmKn0.js"),[],import.meta.url).then(()=>{Mo=!0},n=>{throw console.warn("[home-architect] Chargement de la vue 3D impossible :",n),se=null,new Error(sh)}),se):(Ut=oh,Promise.reject(new Error(Ut))))}function uh(n){try{const t=localStorage.getItem(n);if(!t)return null;const e=JSON.parse(t);if(typeof e=="object"&&e!==null&&"x"in e&&"y"in e&&typeof e.x=="number"&&typeof e.y=="number"&&Number.isFinite(e.x)&&Number.isFinite(e.y))return{x:e.x,y:e.y}}catch{}return null}function an(n,t){try{t?localStorage.setItem(n,JSON.stringify(t)):localStorage.removeItem(n)}catch{}}class Pe{constructor(t,e,r){this.isDragging=!1,this.hasMoved=!1,this.position=null,this.startPointer={x:0,y:0},this.startPos={x:0,y:0},this.capturedTarget=null,this.handlePointerDown=i=>{if(i.button!==0)return;const o=i.target;if(o){const u=o.closest("button, input, select, textarea, a, .hud-btn, .hud-opt-btn, .hud-preset-btn, .icon-picker-btn");if(u&&!u.classList.contains("hud-drag-handle"))return}const s=this.getTarget(),a=this.getContainer();if(!s||!a)return;i.preventDefault(),i.stopPropagation();const c=s.getBoundingClientRect(),l=a.getBoundingClientRect();this.startPos={x:c.left-l.left,y:c.top-l.top},this.startPointer={x:i.clientX,y:i.clientY},this.isDragging=!0,this.hasMoved=!1;const h=i.currentTarget||s;this.capturedTarget=h;try{h.setPointerCapture(i.pointerId)}catch{}},this.handlePointerMove=i=>{if(!this.isDragging)return;i.preventDefault(),i.stopPropagation();const o=this.getTarget(),s=this.getContainer();if(!o||!s)return;const a=i.clientX-this.startPointer.x,c=i.clientY-this.startPointer.y;Math.hypot(a,c)>4&&(this.hasMoved=!0);const l=s.getBoundingClientRect(),h=o.getBoundingClientRect(),u=this.startPos.x+a,f=this.startPos.y+c,g=this.margin,d=Math.max(g,l.width-h.width-this.margin),m=this.margin,p=Math.max(m,l.height-h.height-this.margin),x=Math.round(Math.min(d,Math.max(g,u))),y=Math.round(Math.min(p,Math.max(m,f)));this.position={x,y},o.style.setProperty("left",`${x}px`,"important"),o.style.setProperty("top",`${y}px`,"important"),o.style.setProperty("right","auto","important"),o.style.setProperty("bottom","auto","important"),o.style.setProperty("transform","none","important")},this.handlePointerUp=i=>{if(this.isDragging){if(this.isDragging=!1,this.capturedTarget){try{this.capturedTarget.releasePointerCapture(i.pointerId)}catch{}this.capturedTarget=null}this.position&&this.storageKey&&an(this.storageKey,this.position),this.onPositionChanged&&this.onPositionChanged(this.position)}},this.reset=()=>{this.isDragging=!1,this.hasMoved=!1,this.position=null,this.storageKey&&an(this.storageKey,null);const i=this.getTarget();i&&(i.style.removeProperty("left"),i.style.removeProperty("top"),i.style.removeProperty("right"),i.style.removeProperty("bottom"),i.style.removeProperty("transform")),this.onPositionChanged&&this.onPositionChanged(null)},this.handleKeyDown=i=>{if(i.key==="Home"){i.preventDefault(),i.stopPropagation(),this.reset();return}const o=i.shiftKey?40:10,a={ArrowLeft:{x:-o,y:0},ArrowRight:{x:o,y:0},ArrowUp:{x:0,y:-o},ArrowDown:{x:0,y:o}}[i.key];if(!a)return;i.preventDefault(),i.stopPropagation();const c=this.getTarget(),l=this.getContainer();if(!c||!l)return;const h=c.getBoundingClientRect(),u=l.getBoundingClientRect(),f=this.position?this.position.x:h.left-u.left,g=this.position?this.position.y:h.top-u.top,d=this.margin,m=Math.max(d,u.width-h.width-this.margin),p=this.margin,x=Math.max(p,u.height-h.height-this.margin),y=Math.round(Math.min(m,Math.max(d,f+a.x))),b=Math.round(Math.min(x,Math.max(p,g+a.y)));this.position={x:y,y:b},c.style.setProperty("left",`${y}px`,"important"),c.style.setProperty("top",`${b}px`,"important"),c.style.setProperty("right","auto","important"),c.style.setProperty("bottom","auto","important"),c.style.setProperty("transform","none","important"),this.storageKey&&an(this.storageKey,this.position),this.onPositionChanged&&this.onPositionChanged(this.position)},this.applyStoredPosition=()=>{if(!this.position)return;const i=this.getTarget(),o=this.getContainer();if(!i||!o)return;const s=o.getBoundingClientRect();if(s.width===0||s.height===0)return;const a=i.getBoundingClientRect(),c=this.margin,l=Math.max(c,s.width-(a.width||120)-this.margin),h=this.margin,u=Math.max(h,s.height-(a.height||40)-this.margin),f=Math.round(Math.min(l,Math.max(c,this.position.x))),g=Math.round(Math.min(u,Math.max(h,this.position.y)));this.position={x:f,y:g},i.style.setProperty("left",`${f}px`,"important"),i.style.setProperty("top",`${g}px`,"important"),i.style.setProperty("right","auto","important"),i.style.setProperty("bottom","auto","important"),i.style.setProperty("transform","none","important")},this.getTarget=t,this.getContainer=e,this.storageKey=r?.storageKey??null,this.margin=r?.margin??8,this.onPositionChanged=r?.onPositionChanged,this.storageKey&&(this.position=uh(this.storageKey))}get currentPosition(){return this.position}get styleString(){return this.position?`left: ${this.position.x}px !important; top: ${this.position.y}px !important; right: auto !important; bottom: auto !important; transform: none !important;`:""}}function cn(n,t="Déplacer la barre"){return et`
    <button
      type="button"
      class="hud-drag-handle ${n.isDragging?"dragging":""}"
      @pointerdown=${n.handlePointerDown}
      @pointermove=${n.handlePointerMove}
      @pointerup=${n.handlePointerUp}
      @pointercancel=${n.handlePointerUp}
      @dblclick=${n.reset}
      @keydown=${n.handleKeyDown}
      title="${t} (cliquer-glisser, double-clic pour réinitialiser)"
      aria-label="${t}"
    >
      <span class="grip-dots" aria-hidden="true">⋮⋮</span>
    </button>
  `}var dh=Object.defineProperty,I=(n,t,e,r)=>{for(var i=void 0,o=n.length-1,s;o>=0;o--)(s=n[o])&&(i=s(t,e,i)||i);return i&&dh(t,e,i),i};const ci=".canvas-hud, .coords-hud, .help-hud, .compass-hud, .hud-drag-handle, button",fh=".wall-element, .wall-face-3d, .wall-cap-3d, .opening-3d, .room-group, .room-3d-badge-group, .entity-pin, .opening-element, .furniture-group, .dimension-badge, .wall-dim-badge",ph=.55,mh=400,gh=600,yh=[{label:"SO",title:"Vue Sud-Ouest (défaut)",camera:{pitchDeg:45,yawDeg:-35}},{label:"SE",title:"Vue Sud-Est",camera:{pitchDeg:45,yawDeg:35}},{label:"NE",title:"Vue Nord-Est",camera:{pitchDeg:45,yawDeg:125}},{label:"NO",title:"Vue Nord-Ouest",camera:{pitchDeg:45,yawDeg:-125}},{label:"Top",title:"Vue de dessus",camera:{pitchDeg:0,yawDeg:0}},{label:"Face",title:"Vue de face (depuis le sud)",camera:{pitchDeg:75,yawDeg:0}}];function xh(){return typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}function ot(n){return n.map(t=>`${t.x},${t.y}`).join(" ")}const bh=.15,li=.2,vh=10,wh=.05,hi=12,$h=6,_h=.01,Ie=.2,kh=.01,Mh=1800,Eh="Ctrl (⌘ sur Mac) + molette pour zoomer",ui={"too-few":"Une pièce a besoin d'au moins 3 angles.","self-intersecting":"Contour invalide : deux côtés de la pièce se croisent.","too-small":"Pièce trop petite."},di={snappedTo:"none"},fi={kind:"none"};function ln(n,t,e){for(const r of n.composedPath()){if(r===t)return!1;if(r instanceof Element&&r.matches(e))return!0}return!1}function pi(n){const t=n.background;return n.walls.length>0||n.rooms.length>0||n.bindings.length>0||(n.furniture?.length??0)>0||!!(t&&t.visible&&(t.imageUrl||t.assetId))}var _t;const P=(_t=class extends ue{constructor(){super(),this.project={id:"default",name:"Plan sans titre",created_at:new Date().toISOString(),updated_at:new Date().toISOString(),pixelsPerMeter:50,grid:{size:.5,subdivisions:2,snapToGrid:!0,snapToAngles:!0,snapToElements:!0},walls:[],openings:[],rooms:[],bindings:[]},this.activeTool="wall",this.currentWallThickness=.2,this.currentOpeningWidth=.9,this.is3DMode=!1,this.selectedElements=pt(),this.isDashboardMode=!1,this.interactive=!0,this.readOnly=!1,this.modalOpen=!1,this.hasToast=!1,this.ghostProject=null,this.showDimensions=!0,this.showThermalHeatmap=!1,this.openingFlipSide=!1,this.openingFlipDirection=!1,this.windowSashCount=1,this.showControls=!0,this.animations=!0,this.theme="auto",this.shadows=!0,this.viewport={x:300,y:300,zoom:1},this.interaction=fi,this.marqueeStart=null,this.marqueeCurrent=null,this.drawingWallStart=null,this.previewPoint=null,this.snapInfo=di,this.cursorCoords={x:0,y:0},this.roomDraft=[],this.rectStart=null,this.rectCurrent=null,this.wallSnap=null,this.openingFit=null,this.calibrateStart=null,this.calibrateCurrent=null,this.rescaleStart=null,this.rescaleCurrent=null,this.viewRotation=0,this.orbitPitch=45,this.orbitYaw=-35,this.view3d="idle",this.view3dZoom=1,this.cutWalls=!1,this.walkthrough3D=!1,this.lightingMode3D="auto",this.nightMode3D=!1,this.canvasHudDrag=new Pe(()=>this.renderRoot.querySelector(".canvas-hud"),()=>this.renderRoot.querySelector(".canvas-container")||this,{storageKey:"home_architect_canvas_hud_pos",onPositionChanged:()=>this.requestUpdate()}),this.coordsHudDrag=new Pe(()=>this.renderRoot.querySelector(".coords-hud"),()=>this.renderRoot.querySelector(".canvas-container")||this,{storageKey:"home_architect_coords_hud_pos",onPositionChanged:()=>this.requestUpdate()}),this.helpHudDrag=new Pe(()=>this.renderRoot.querySelector(".help-hud"),()=>this.renderRoot.querySelector(".canvas-container")||this,{storageKey:"home_architect_help_hud_pos",onPositionChanged:()=>this.requestUpdate()}),this.compassHudDrag=new Pe(()=>this.renderRoot.querySelector(".compass-hud"),()=>this.renderRoot.querySelector(".canvas-container")||this,{storageKey:"home_architect_compass_hud_pos",onPositionChanged:()=>this.requestUpdate()}),this.view3dIntro=null,this.hint=null,this.hintTimer=null,this.pointers=new Oc,this.gestureOccurred=!1,this.canvasSize={width:0,height:0},this.resizeObserver=null,this.viewTouched=!1,this.pendingFitPadding=null,this.lastEmittedProject=null,this.localProject=null,this.selectionPruned=!1,this.keyboardBound=!1,this.entityRevision=0,this.colorScheme="dark",this.intersectionObserver=null,this.cameraAnimation=null,this.cameraTarget=null,this.onKeyDown=t=>this.handleKeyDown(t),this.pinGestures=new Ul({onTap:t=>this.runPinAction(t,"tap"),onDoubleTap:t=>this.runPinAction(t,"double_tap"),onHold:t=>this.runPinAction(t,"hold"),waitsForDoubleTap:t=>{const e=this.project.bindings.find(r=>r.id===t);return!!e&&wo(e,"tap").kind!=="more-info"}}),this.watchedEntityIds=wt((t,e)=>Rl(t,e)),this.displayableBindings=wt(t=>t.filter(e=>typeof e.entityId=="string")),this.wallPolygons=wt(t=>Oe(t)),this.wallHeights=wt((t,e,r)=>nh(t,e,r)),this.roomLooks=wt((t,e,r,i)=>new Map(t.map(o=>[o.id,Ml(o,e,this.hass,r)]))),this.pinViews=wt((t,e)=>new Map(t.map(r=>[r.id,Cl(r,this.hass)]))),this.planBounds=wt(t=>Ir.contentBounds(t)),this.wallScene=wt((t,e,r,i,o,s,a,c,l,h)=>{const u=s*o.zoom;return ih({walls:t,openings:e,polygons:this.wallPolygons(t),heights:this.wallHeights(t,r,i),toView:f=>({x:f.x*u+o.x,y:f.y*u+o.y}),scale:u,heightScale:ph,basis:ni({pitchDeg:a,yawDeg:c}),center:{x:l/2,y:h/2}})}),this.addEventListener("pointerdown",t=>this.handlePointerDownCapture(t),{capture:!0}),this.addEventListener("pointermove",t=>{this.pointers.move(t.pointerId,t.clientX,t.clientY),this.pinGestures.move(t.clientX,t.clientY)},{capture:!0}),this.addEventListener("pointerup",t=>{this.pointers.delete(t.pointerId),this.pinGestures.up()},{capture:!0}),this.addEventListener("pointercancel",t=>{this.pointers.delete(t.pointerId),this.pinGestures.cancel()},{capture:!0})}cycleLightingMode3D(){this.lightingMode3D==="auto"?(this.lightingMode3D="day",this.nightMode3D=!1,this.flashHint("Éclairage : Jour forcé ☀️")):this.lightingMode3D==="day"?(this.lightingMode3D="night",this.nightMode3D=!0,this.flashHint("Éclairage : Nuit forcée 🌙")):(this.lightingMode3D="auto",this.nightMode3D=!1,this.flashHint("Éclairage : Auto ⛅ (synchro sun.sun)"))}get lightingModeIcon(){switch(this.lightingMode3D){case"day":return"☀️";case"night":return"🌙";default:return"⛅"}}get lightingModeTitle(){switch(this.lightingMode3D){case"day":return"Éclairage : Jour forcé (soleil de midi) — Cliquer pour forcer la Nuit (🌙)";case"night":return"Éclairage : Nuit forcée (lampes allumées) — Cliquer pour mode Auto (⛅)";default:return"Éclairage : Automatique (synchro soleil sun.sun) — Cliquer pour forcer le Jour (☀️)"}}setCameraPreset(t,e){const r=this.view3dElement;r?r.setCamera({pitchDeg:t,yawDeg:e}):this.animateCamera({pitchDeg:t,yawDeg:e})}get webgl3D(){return this.is3DMode&&this.view3d==="ready"}get view3dElement(){return this.webgl3D?this.renderRoot.querySelector("home-architect-3d-view"):null}get canSelect(){return this.interactive&&!this.isDashboardMode}get canEdit(){return this.canSelect&&!this.readOnly}get canEdit2D(){return this.canEdit&&!this.is3DMode}get selectsElements(){return this.canSelect&&(this.activeTool==="select"||!this.canEdit)}get ppm(){const t=this.project.pixelsPerMeter;return Number.isFinite(t)&&t>0?t:ro}get screenPpm(){return this.ppm*this.viewport.zoom}measuredSize(){if(this.canvasSize.width>0&&this.canvasSize.height>0)return this.canvasSize;const t=this.getBoundingClientRect();return t.width>0&&t.height>0?{width:t.width,height:t.height}:null}sizeOrFallback(){return this.measuredSize()??{width:this.clientWidth||800,height:this.clientHeight||600}}get geometry(){return{viewport:this.viewport,pixelsPerMeter:this.ppm,rotationDeg:this.is3DMode?0:this.viewRotation,size:this.sizeOrFallback()}}get camera(){return ni({pitchDeg:this.orbitPitch,yawDeg:this.orbitYaw})}localToPlanView(t,e=this.geometry){return this.is3DMode?Kl(t,this.camera,zt(e.size)):so(t,e)}clientToWorld(t,e){const r=this.getBoundingClientRect();if(!this.is3DMode)return Ec(t,e,r,this.geometry);const i=this.geometry;return ao(this.localToPlanView(Dt(t,e,r),i),i)}screenToWorld(t,e){return this.clientToWorld(t,e)}worldToClient(t){const e=this.getBoundingClientRect();if(!this.is3DMode)return Sc(t,e,this.geometry);const r=this.geometry;return oo(dt(co(t,r),0,this.camera,zt(r.size)),e)}worldToScreen(t){const e=this.screenPpm;return{x:t.x*e+this.viewport.x,y:t.y*e+this.viewport.y}}clientToView(t,e){return this.localToPlanView(Dt(t,e,this.getBoundingClientRect()))}pannedViewport(t,e){if(!this.is3DMode)return Pc(t,e,this.viewRotation);const r=_o(e,this.camera);return{x:t.x+r.x,y:t.y+r.y}}handleWheel(t){if(this.webgl3D)return;const e=t.ctrlKey||t.metaKey;if(this.isDashboardMode&&!e){this.flashHint(Eh);return}t.preventDefault();const r=this.sizeOrFallback(),i=Ar(t.deltaY,t.deltaMode,r.height),o=Ar(t.deltaX,t.deltaMode,r.width);if(this.viewTouched=!0,!e&&o!==0){const a=this.pannedViewport(this.viewport,{x:-o,y:-i});this.viewport={...this.viewport,x:a.x,y:a.y};return}const s=gn(this.viewport.zoom*Ac(i,e),this.ppm);s!==this.viewport.zoom&&(this.viewport=Dr(this.viewport,this.clientToView(t.clientX,t.clientY),s))}zoomBy(t){const e=this.view3dElement;if(e){e.zoomBy(t);return}const r=gn(this.viewport.zoom*t,this.ppm);this.viewport=Dr(this.viewport,zt(this.sizeOrFallback()),r),this.viewTouched=!0}zoomIn(){this.zoomBy(1.25)}zoomOut(){this.zoomBy(1/1.25)}beginInteraction(t){this.interaction=t;try{t.captureEl?.setPointerCapture(t.pointerId)}catch{}}endInteraction(){const t=this.interaction;if(this.interaction=fi,!(t.kind==="none"||t.kind==="gesture"||!t.captureEl))try{t.captureEl.hasPointerCapture(t.pointerId)&&t.captureEl.releasePointerCapture(t.pointerId)}catch{}}cancelInteraction(){const t=this.interaction;t.kind!=="none"&&("base"in t&&this.project!==t.base&&this.setLocalProject(t.base),t.kind==="marquee"?(this.marqueeStart=null,this.marqueeCurrent=null):t.kind==="rect-room"&&(this.rectStart=null,this.rectCurrent=null),"base"in t&&this.clearPreview(),this.endInteraction())}handlePointerDownCapture(t){if(!(this.webgl3D||ln(t,this,ci))){if(t.isPrimary&&(this.pointers.clear(),this.gestureOccurred=!1),this.pointers.set(t.pointerId,t.clientX,t.clientY,t.pointerType),this.pointers.size>=2){(this.interaction.kind==="gesture"||this.startGesture())&&t.stopPropagation();return}this.pendingPlacement&&this.canEdit2D&&t.isPrimary&&t.button===0&&this.interaction.kind==="none"&&(t.stopPropagation(),this.beginInteraction({kind:"placement",pointerId:t.pointerId,captureEl:this.renderRoot.querySelector(".canvas-container"),startClient:{x:t.clientX,y:t.clientY},startViewport:{x:this.viewport.x,y:this.viewport.y},pointerType:t.pointerType}))}}startGesture(){const t=this.pointers.pair();if(!t||t.types.includes("mouse"))return!1;this.cancelInteraction(),this.pinGestures.cancel(),this.stopCameraAnimation();const e=this.getBoundingClientRect(),r=Dt(t.points[0].x,t.points[0].y,e),i=Dt(t.points[1].x,t.points[1].y,e);return this.interaction={kind:"gesture",ids:t.ids,startDistance:Math.max(ie(r,i),1),startMidLocal:Rr(r,i),startViewport:{...this.viewport}},this.gestureOccurred=!0,!0}updateGesture(t){const e=this.pointers.get(t.ids[0]),r=this.pointers.get(t.ids[1]);if(!e||!r)return;const i=this.getBoundingClientRect(),o=Dt(e.x,e.y,i),s=Dt(r.x,r.y,i),a=Rr(o,s),c=ie(o,s)/t.startDistance,l=this.geometry;this.viewport=Nc(t.startViewport,this.localToPlanView(t.startMidLocal,l),this.localToPlanView(a,l),c,this.ppm),this.viewTouched=!0}beginPan(t,e){this.beginInteraction({kind:"pan",pointerId:t.pointerId,captureEl:e,startClient:{x:t.clientX,y:t.clientY},startViewport:{x:this.viewport.x,y:this.viewport.y}})}beginOrbit(t,e){this.stopCameraAnimation(),this.beginInteraction({kind:"orbit",pointerId:t.pointerId,captureEl:e,startClient:{x:t.clientX,y:t.clientY},startPitch:this.orbitPitch,startYaw:this.orbitYaw})}updatePan(t,e){const r=this.pannedViewport(t.startViewport,{x:e.clientX-t.startClient.x,y:e.clientY-t.startClient.y});this.viewport={...this.viewport,x:r.x,y:r.y},this.viewTouched=!0}convertToPan(t,e){this.interaction={kind:"pan",pointerId:t.pointerId,captureEl:t.captureEl,startClient:t.startClient,startViewport:t.startViewport},this.updatePan(t,e)}convertToMarquee(t,e){this.interaction={kind:"marquee",pointerId:t.pointerId,captureEl:t.captureEl},this.marqueeStart=t.startWorld,this.marqueeCurrent=this.clientToWorld(e.clientX,e.clientY)}convertToOrbit(t,e){this.stopCameraAnimation(),this.interaction={kind:"orbit",pointerId:t.pointerId,captureEl:t.captureEl,startClient:t.startClient,startPitch:this.orbitPitch,startYaw:this.orbitYaw},this.updateOrbit(this.interaction,e)}updateOrbit(t,e){this.orbitYaw=(t.startYaw+(e.clientX-t.startClient.x)*.55)%360,this.orbitPitch=Math.max(15,Math.min(85,t.startPitch-(e.clientY-t.startClient.y)*.38))}handlePointerDown(t){if(this.webgl3D||ln(t,this,ci)||this.interaction.kind!=="none"||!t.isPrimary)return;const e=t.currentTarget;if(this.is3DMode){t.button===1||t.button===0&&t.shiftKey?this.beginPan(t,e):t.button===2||t.button===0&&t.altKey?this.beginOrbit(t,e):t.button===0&&!ln(t,this,fh)&&(this.canSelect&&this.setSelection(pt()),this.beginOrbit(t,e));return}if(t.button===1){this.beginPan(t,e);return}if(t.button===0){if(!this.canSelect){t.pointerType==="mouse"&&this.beginPan(t,e);return}if(this.activeTool==="select"||!this.canEdit){if(t.shiftKey){const r=this.clientToWorld(t.clientX,t.clientY);this.marqueeStart=r,this.marqueeCurrent=r,this.beginInteraction({kind:"marquee",pointerId:t.pointerId,captureEl:e});return}this.setSelection(pt()),this.beginPan(t,e);return}if(t.shiftKey){this.beginPan(t,e);return}if(this.activeTool==="rect_room"){this.beginRectRoom(t,e);return}this.beginInteraction({kind:"tool-tap",pointerId:t.pointerId,captureEl:e,startClient:{x:t.clientX,y:t.clientY},startViewport:{x:this.viewport.x,y:this.viewport.y},pointerType:t.pointerType}),this.updateHover(t)}}handlePointerMove(t){if(this.webgl3D)return;const e=this.interaction;if(e.kind==="gesture"){e.ids.includes(t.pointerId)&&this.updateGesture(e);return}if(e.kind==="none"){this.updateHover(t);return}if(e.pointerId===t.pointerId)switch(e.kind){case"pan":this.updatePan(e,t);return;case"orbit":this.updateOrbit(e,t);return;case"marquee":this.marqueeCurrent=this.clientToWorld(t.clientX,t.clientY);return;case"tool-tap":case"placement":Ae(e.startClient,{x:t.clientX,y:t.clientY},e.pointerType)?this.convertToPan(e,t):e.kind==="tool-tap"&&this.updateHover(t);return;case"rect-room":this.updateRectRoom(t);return;case"press":this.updatePress(e,t);return;case"furniture-rotate":this.updateFurnitureRotation(e,t);return;case"furniture-resize":this.updateFurnitureResize(e,t);return;case"wall-endpoint":this.updateWallEndpoint(e,t);return;case"room-vertex":this.updateRoomVertex(e,t);return}}handlePointerUp(t){const e=this.interaction;if(e.kind==="gesture"){e.ids.includes(t.pointerId)&&this.endInteraction();return}if(!(e.kind==="none"||e.pointerId!==t.pointerId)){switch(e.kind){case"marquee":this.finishMarquee();break;case"tool-tap":this.applyToolTap(t);break;case"placement":this.placePending(t);break;case"rect-room":this.finishRectRoom(e,t);break;case"press":this.finishPress(e);break;case"furniture-rotate":this.furnitureChanged(e.base,e.itemId,["rotation"])&&this.dispatchProjectChanged();break;case"furniture-resize":this.furnitureChanged(e.base,e.itemId,["width","length"])&&this.dispatchProjectChanged();break;case"wall-endpoint":case"room-vertex":this.clearPreview(),this.project!==e.base&&this.dispatchProjectChanged();break}this.endInteraction()}}handlePointerCancel(t){const e=this.interaction;e.kind!=="none"&&(e.kind==="gesture"?e.ids.includes(t.pointerId):e.pointerId===t.pointerId)&&this.cancelInteraction()}handleLostPointerCapture(t){const e=this.interaction;e.kind==="none"||e.kind==="gesture"||e.pointerId===t.pointerId&&e.captureEl===t.target&&this.cancelInteraction()}handlePointerLeave(){this.interaction.kind==="none"&&(this.clearPreview(),this.wallSnap=null,this.openingFit=null)}handleDoubleClick(t){this.canEdit2D&&(this.activeTool==="room"&&this.roomDraft.length>=3?(t.preventDefault(),this.closeRoomDraft()):this.activeTool==="wall"&&this.drawingWallStart&&(this.drawingWallStart=null,this.clearPreview()))}setPreview(t){this.previewPoint=t.point,this.snapInfo={snappedTo:t.snappedTo,guideAngle:t.guideAngle,smartGuideX:t.smartGuideX,smartGuideY:t.smartGuideY,wallId:t.wallId}}clearPreview(){this.previewPoint=null,this.snapInfo=di}get effectiveGrid(){const t=this.project.grid;return!!(this.project.background&&this.project.background.visible!==!1)&&t.snapToGrid&&(t.size||.5)>.02?{...t,snapToGrid:!1}:t}snapDraw(t,e,r){return Ee(t,this.effectiveGrid,this.project.walls,e,this.screenPpm,r)}snapRoomVertex(t,e){const r=this.roomDraft;return r.length>=3&&ie(t,r[0])*this.screenPpm<=hi?{point:{...r[0]},snappedTo:"vertex",constraints:["vertex"]}:this.snapDraw(t,r[r.length-1],e)}updateHover(t){if(this.isDashboardMode)return;const e=this.clientToWorld(t.clientX,t.clientY);if(this.cursorCoords={x:A.roundMeters(e.x),y:A.roundMeters(e.y)},this.paintCoords(),!this.canEdit2D){this.clearPreview();return}const r=t.altKey;switch(this.activeTool){case"wall":this.setPreview(this.snapDraw(e,this.drawingWallStart??void 0,r));break;case"room":this.setPreview(this.snapRoomVertex(e,r));break;case"rect_room":{const i=this.snapDraw(e,void 0,r);this.setPreview(i),this.rectStart&&(this.rectCurrent=i.point);break}case"door":case"garage_door":case"window":case"french_window":this.clearPreview(),this.updateOpeningPreview(e);break;case"calibrate":this.clearPreview(),this.calibrateStart&&(this.calibrateCurrent=e);break;case"rescale":{const i=Ur(e,this.project.walls,this.screenPpm,r);this.setPreview(i),this.rescaleStart&&(this.rescaleCurrent=i.point);break}default:this.clearPreview();break}}currentOpeningType(){switch(this.activeTool){case"door":return"door";case"garage_door":return"garage_door";case"window":return"window";case"french_window":return"french_window";default:return null}}requestedOpeningWidth(t){const e=t==="door"?.9:t==="garage_door"?2.4:t==="french_window"?2:this.windowSashCount===2?1.4:.9;return this.currentOpeningWidth||e}computeOpeningPlacement(t){const e=this.currentOpeningType();if(!e)return null;const r=mo(t,this.project.walls,this.screenPpm);if(!r)return null;const i=A.fitOpening(r.wall,r.offset,this.requestedOpeningWidth(e),{walls:this.project.walls,openings:this.project.openings});return{snap:r,fit:i}}updateOpeningPreview(t){const e=this.computeOpeningPlacement(t);this.wallSnap=e?.snap??null,this.openingFit=e?.fit??null}applyToolTap(t){if(!this.canEdit2D)return;const e=this.clientToWorld(t.clientX,t.clientY),r=t.altKey;switch(this.activeTool){case"wall":this.tapWall(e,r);break;case"room":this.tapRoomVertex(e,r);break;case"door":case"garage_door":case"window":case"french_window":this.tapOpening(e);break;case"calibrate":this.tapCalibrate(e);break;case"rescale":this.tapRescale(e,r);break}}tapWall(t,e){const r=this.snapDraw(t,this.drawingWallStart??void 0,e).point;if(!this.drawingWallStart){this.drawingWallStart=r;return}const i=this.drawingWallStart;if(A.distance(i,r)<bh)return;const o={id:Gt("wall"),start:{...i},end:{...r},thickness:this.currentWallThickness,type:"standard"};this.commitProject({...this.project,walls:[...this.project.walls,o]}),this.drawingWallStart=r}tapRoomVertex(t,e){const r=this.roomDraft;if(r.length>=3&&ie(t,r[0])*this.screenPpm<=hi){this.closeRoomDraft();return}const i=this.snapRoomVertex(t,e).point,o=r[r.length-1];o&&ie(i,o)*this.screenPpm<=$h||(this.roomDraft=[...r,i])}closeRoomDraft(){const t=po(this.roomDraft);if(t){this.flashHint(ui[t]);return}const e=zr(this.roomDraft,this.project.rooms);this.roomDraft=[],this.clearPreview(),this.addRoom(e)}addRoom(t){this.commitProject(xe({...this.project,rooms:[...this.project.rooms,t]})),this.setSelection(ut({kind:"room",id:t.id})),this.emitRoomSelected(t)}emitRoomSelected(t){this.dispatchEvent(new CustomEvent("room-selected",{detail:{room:t},bubbles:!0,composed:!0}))}beginRectRoom(t,e){const r=this.snapDraw(this.clientToWorld(t.clientX,t.clientY),void 0,t.altKey).point;this.rectStart||(this.rectStart=r),this.rectCurrent=r,this.beginInteraction({kind:"rect-room",pointerId:t.pointerId,captureEl:e,startClient:{x:t.clientX,y:t.clientY},pointerType:t.pointerType})}updateRectRoom(t){const e=this.snapDraw(this.clientToWorld(t.clientX,t.clientY),void 0,t.altKey);this.setPreview(e),this.rectCurrent=e.point}finishRectRoom(t,e){const r=this.rectStart,i=this.rectCurrent;if(!r||!i)return;const o=Ae(t.startClient,{x:e.clientX,y:e.clientY},t.pointerType);if(Math.abs(i.x-r.x)>=li&&Math.abs(i.y-r.y)>=li){this.rectStart=null,this.rectCurrent=null,this.clearPreview(),this.addRoom(zr(Wr(r,i),this.project.rooms));return}!o&&A.distance(r,i)<1e-9||(this.rectStart=null,this.rectCurrent=null,this.flashHint(ui["too-small"]))}tapOpening(t){const e=this.currentOpeningType(),r=this.computeOpeningPlacement(t);if(this.wallSnap=r?.snap??null,this.openingFit=r?.fit??null,!e||!r)return;const{snap:i,fit:o}=r;if(!o.fits){this.flashHint("Mur trop court pour cette ouverture.");return}if(o.overlaps.length>0){this.flashHint("Une ouverture occupe déjà cet emplacement.");return}const s={id:Gt("op"),wallId:i.wall.id,type:e,offset:o.offset,width:o.width,flipSide:this.openingFlipSide,flipDirection:this.openingFlipDirection,sashCount:this.sashCountFor(e)};this.commitProject({...this.project,openings:[...this.project.openings,s]}),this.updateOpeningPreview(t)}tapCalibrate(t){if(!this.calibrateStart){this.calibrateStart=t,this.calibrateCurrent=t;return}const e=A.distance(this.calibrateStart,t);e*this.screenPpm<vh||(this.dispatchEvent(new CustomEvent("request-calibration",{detail:{worldDistance:e,defaultMeters:A.roundMeters(e)},bubbles:!0,composed:!0})),this.calibrateStart=null,this.calibrateCurrent=null)}tapRescale(t,e){const r=Ur(t,this.project.walls,this.screenPpm,e).point;if(!this.rescaleStart){this.rescaleStart=r,this.rescaleCurrent=r;return}const i=A.distance(this.rescaleStart,r);i<wh||(this.dispatchEvent(new CustomEvent("request-rescale",{detail:{measuredMeters:i},bubbles:!0,composed:!0})),this.rescaleStart=null,this.rescaleCurrent=null,this.clearPreview())}resetToolState(){this.drawingWallStart=null,this.roomDraft=[],this.rectStart=null,this.rectCurrent=null,this.calibrateStart=null,this.calibrateCurrent=null,this.rescaleStart=null,this.rescaleCurrent=null,this.wallSnap=null,this.openingFit=null,this.clearPreview()}setSelection(t){Fc(t,this.selectedElements)||(this.selectedElements=t,this.dispatchSelectionChanged())}dispatchSelectionChanged(){this.dispatchEvent(new CustomEvent("selection-changed",{detail:{selectedElements:this.selectedElements},bubbles:!0,composed:!0}))}handleElementPointerDown(t,e){if(e.button!==0||!e.isPrimary||!this.selectsElements||this.interaction.kind!=="none")return;e.stopPropagation();const r=e.shiftKey||e.ctrlKey||e.metaKey,i=en(this.selectedElements,t);t.kind!=="room"&&!i&&this.setSelection(r?nn(this.selectedElements,t):ut(t));const o=this.clientToWorld(e.clientX,e.clientY);this.beginInteraction({kind:"press",ref:t,pointerId:e.pointerId,captureEl:e.currentTarget,startClient:{x:e.clientX,y:e.clientY},startWorld:o,startViewport:{x:this.viewport.x,y:this.viewport.y},pointerType:e.pointerType,modifier:r,wasSelected:i,mode:"pending",base:this.project,moveSet:null,anchor:o,snap:"free"})}updatePress(t,e){if(t.mode==="pending"){if(!Ae(t.startClient,{x:e.clientX,y:e.clientY},t.pointerType))return;if(this.is3DMode){this.convertToOrbit(t,e);return}if(t.ref.kind==="room"&&t.modifier){this.convertToMarquee(t,e);return}if(t.ref.kind==="room"&&!t.wasSelected||!this.canEdit2D){this.convertToPan(t,e);return}if(t.ref.kind==="opening")t.mode="slide";else{const r=Nr(t.base,this.selectedElements);if(Or(r)){t.mode="idle";return}t.moveSet=r,Object.assign(t,this.dragAnchor(t.ref,t.startWorld,t.base)),t.mode="move"}}t.mode==="move"?this.dragSelection(t,e):t.mode==="slide"&&this.dragOpening(t,e)}dragAnchor(t,e,r){const i=o=>o.reduce((s,a)=>A.distance(a,e)<A.distance(s,e)?a:s);switch(t.kind){case"wall":{const o=r.walls.find(s=>s.id===t.id);if(o)return{anchor:i([o.start,o.end]),snap:"structure"};break}case"room":{const o=r.rooms.find(s=>s.id===t.id);if(o&&o.polygon.length>0)return{anchor:i(o.polygon),snap:"structure"};break}case"furniture":{const o=(r.furniture||[]).find(s=>s.id===t.id);if(o)return{anchor:o.position,snap:"furniture"};break}case"binding":{const o=r.bindings.find(s=>s.id===t.id);if(o)return{anchor:o.position,snap:"free"};break}}return{anchor:e,snap:"free"}}dragSelection(t,e){const r=t.moveSet;if(!r)return;const i=this.clientToWorld(e.clientX,e.clientY),o={x:t.anchor.x+i.x-t.startWorld.x,y:t.anchor.y+i.y-t.startWorld.y};let s;if(t.snap==="structure"){const c=new Set(r.wallIds),l=Ee(o,this.effectiveGrid,t.base.walls,void 0,this.screenPpm,e.altKey,{excludeWallIds:r.wallIds,excludePoints:t.base.walls.filter(h=>c.has(h.id)).flatMap(h=>[h.start,h.end])});this.setPreview(l),s=l.point}else if(t.snap==="furniture"&&this.effectiveGrid.snapToGrid&&e.altKey){const c=this.effectiveGrid.size||.5;s={x:A.quantize(o.x,c),y:A.quantize(o.y,c)}}else s=A.roundPoint(o);const a=Fr(t.base,r,{x:s.x-t.anchor.x,y:s.y-t.anchor.y});a&&this.setLocalProject(a)}dragOpening(t,e){const r=t.base.openings.find(l=>l.id===t.ref.id),i=r?t.base.walls.find(l=>l.id===r.wallId):void 0;if(!r||!i)return;const o=this.clientToWorld(e.clientX,e.clientY),s=r.offset+jr(i,o)-jr(i,t.startWorld),a=e.altKey?s:A.quantize(s,kh),c=Gc(t.base,r.id,a);c&&this.setLocalProject(c)}finishPress(t){if(t.mode!=="pending"){this.clearPreview(),this.project!==t.base&&this.dispatchProjectChanged();return}const e=this.selectedElements,r=t.ref;let i=e;r.kind==="room"?i=t.modifier?t.wasSelected?rn(e,r):nn(e,r):ut(r):t.modifier?t.wasSelected&&(i=rn(e,r)):(on(e)>1||!en(e,r))&&(i=ut(r)),this.setSelection(i)}finishMarquee(){const t=this.marqueeStart,e=this.marqueeCurrent;if(this.marqueeStart=null,this.marqueeCurrent=null,!t||!e)return;const r=Math.min(t.x,e.x),i=Math.max(t.x,e.x),o=Math.min(t.y,e.y),s=Math.max(t.y,e.y);if(i-r<=.05&&s-o<=.05)return;const a=d=>d.x>=r&&d.x<=i&&d.y>=o&&d.y<=s,c=this.project.walls.filter(d=>a({x:(d.start.x+d.end.x)/2,y:(d.start.y+d.end.y)/2})).map(d=>d.id),l=this.project.openings.filter(d=>{const m=this.project.walls.find(b=>b.id===d.wallId);if(!m)return!1;const p=m.end.x-m.start.x,x=m.end.y-m.start.y,y=Math.sqrt(p*p+x*x);return y===0?!1:a({x:m.start.x+d.offset/y*p,y:m.start.y+d.offset/y*x})}).map(d=>d.id),h=this.project.rooms.filter(d=>d.polygon&&d.polygon.length>=3&&a(V.labelPoint(d.polygon))).map(d=>d.id),u=this.project.bindings.filter(d=>a(d.position)).map(d=>d.id),f=(this.project.furniture||[]).filter(d=>a(d.position)).map(d=>d.id),g=this.selectedElements;this.setSelection({wallIds:Array.from(new Set([...g.wallIds,...c])),openingIds:Array.from(new Set([...g.openingIds,...l])),roomIds:Array.from(new Set([...g.roomIds,...h])),bindingIds:Array.from(new Set([...g.bindingIds,...u])),furnitureIds:Array.from(new Set([...g.furnitureIds||[],...f]))})}selectFurniture(t){this.selectedElements.furnitureIds?.includes(t)||this.setSelection(ut({kind:"furniture",id:t}))}furnitureChanged(t,e,r){const i=(t.furniture||[]).find(s=>s.id===e),o=(this.project.furniture||[]).find(s=>s.id===e);return!!i&&!!o&&r.some(s=>i[s]!==o[s])}replaceFurniture(t,e,r){this.setLocalProject({...t,furniture:(t.furniture||[]).map(i=>i.id===e?{...i,...r}:i)})}handleFurnitureRotatePointerDown(t,e){if(!this.canEdit2D||e.button!==0||this.interaction.kind!=="none")return;e.stopPropagation();const r=this.clientToWorld(e.clientX,e.clientY),i=Math.atan2(r.y-t.position.y,r.x-t.position.x)*(180/Math.PI);this.selectFurniture(t.id),this.beginInteraction({kind:"furniture-rotate",pointerId:e.pointerId,captureEl:e.currentTarget,itemId:t.id,startAngle:i,initialAngle:t.rotation||0,base:this.project})}updateFurnitureRotation(t,e){const r=(t.base.furniture||[]).find(a=>a.id===t.itemId);if(!r)return;const i=this.clientToWorld(e.clientX,e.clientY),o=Math.atan2(i.y-r.position.y,i.x-r.position.x)*(180/Math.PI);let s=Math.round(t.initialAngle+o-t.startAngle);s=(s%360+360)%360,this.replaceFurniture(t.base,t.itemId,{rotation:s})}handleFurnitureResizePointerDown(t,e){if(!this.canEdit2D||e.button!==0||this.interaction.kind!=="none")return;e.stopPropagation();const r=nt(t.type);this.selectFurniture(t.id),this.beginInteraction({kind:"furniture-resize",pointerId:e.pointerId,captureEl:e.currentTarget,itemId:t.id,startClient:{x:e.clientX,y:e.clientY},initialWidth:t.width||r?.width||1,initialLength:t.length||r?.length||1,base:this.project})}updateFurnitureResize(t,e){const r=(t.base.furniture||[]).find(m=>m.id===t.itemId);if(!r)return;const i=this.clientToWorld(e.clientX,e.clientY),o=this.clientToWorld(t.startClient.x,t.startClient.y),s=i.x-o.x,a=i.y-o.y,c=(r.rotation||0)*Math.PI/180,l=Math.cos(c),h=Math.sin(c),u=s*l+a*h,f=-s*h+a*l;let g=Math.max(Ie,t.initialWidth+u),d=Math.max(Ie,t.initialLength+f);if(e.shiftKey&&t.initialWidth>0&&t.initialLength>0){const m=t.initialLength/t.initialWidth,p=Math.max(g/t.initialWidth,d/t.initialLength);g=Math.max(Ie,t.initialWidth*p),d=Math.max(Ie,g*m)}this.replaceFurniture(t.base,t.itemId,{width:Math.round(g*1e3)/1e3,length:Math.round(d*1e3)/1e3})}handleWallEndpointPointerDown(t,e,r){!this.canEdit2D||r.button!==0||this.interaction.kind!=="none"||(r.stopPropagation(),this.beginInteraction({kind:"wall-endpoint",pointerId:r.pointerId,captureEl:r.currentTarget,wallId:t.id,which:e,base:this.project}))}updateWallEndpoint(t,e){const r=t.base.walls.find(a=>a.id===t.wallId);if(!r)return;const i=t.which==="start"?r.end:r.start,o=Ee(this.clientToWorld(e.clientX,e.clientY),this.effectiveGrid,t.base.walls,i,this.screenPpm,e.altKey,{excludeWallIds:[r.id],excludePoints:[r[t.which]]});if(this.setPreview(o),A.distance(o.point,i)<lo)return;const s=Xc(t.base,r.id,t.which,o.point);s&&this.setLocalProject(s)}handleRoomVertexPointerDown(t,e,r){!this.canEdit2D||r.button!==0||this.interaction.kind!=="none"||(r.stopPropagation(),this.beginInteraction({kind:"room-vertex",pointerId:r.pointerId,captureEl:r.currentTarget,roomId:t.id,index:e,base:this.project}))}updateRoomVertex(t,e){const r=Ee(this.clientToWorld(e.clientX,e.clientY),this.effectiveGrid,t.base.walls,void 0,this.screenPpm,e.altKey);this.setPreview(r);const i=qc(t.base,t.roomId,t.index,r.point);i&&this.setLocalProject(i)}static carriesFiles(t){return Array.from(t.dataTransfer?.types??[]).includes("Files")}handleDragOver(t){if(!this.canEdit2D){if(!_t.carriesFiles(t))return;t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="none");return}t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect="copy")}handleDrop(t){if(!this.canEdit2D){_t.carriesFiles(t)&&t.preventDefault();return}t.preventDefault();const e=t.dataTransfer?.files?.[0];if(e&&(e.type.startsWith("image/")||e.name.toLowerCase().endsWith(".svg"))){fc(e).then(o=>this.dispatchEvent(new CustomEvent("background-image-loaded",{detail:{dataUrl:o},bubbles:!0,composed:!0})),o=>{console.error("[home-architect] Lecture de l'image déposée impossible :",o),this.flashHint("Image illisible.")});return}const r=t.dataTransfer?.getData("application/json");if(!r)return;let i;try{i=Zc(JSON.parse(r))}catch{i=null}i&&this.placeDrawerItem(i,this.clientToWorld(t.clientX,t.clientY))&&this.focus({preventScroll:!0})}placePending(t){const e=this.pendingPlacement;!e||!this.canEdit2D||this.placeDrawerItem(e,this.clientToWorld(t.clientX,t.clientY))&&this.dispatchPlacementDone(!0)}dispatchPlacementDone(t){this.dispatchEvent(new CustomEvent("placement-done",{detail:{placed:t},bubbles:!0,composed:!0}))}placeDrawerItem(t,e){if(t.kind==="furniture"){const o=Qc(t.furnitureType,e,this.project.rooms,t.customTemplate);return o?(this.commitProject({...this.project,furniture:[...this.project.furniture||[],o]}),this.setSelection(ut({kind:"furniture",id:o.id})),!0):(this.flashHint("Meuble inconnu du catalogue."),!1)}if(this.hass?.states&&!this.hass.states[t.entityId])return this.flashHint(`Entité introuvable : ${t.entityId}`),!1;const r=this.project.openings.find(o=>{const s=this.project.walls.find(f=>f.id===o.wallId);if(!s)return!1;const a=s.end.x-s.start.x,c=s.end.y-s.start.y,l=Math.hypot(a,c);if(l===0)return!1;const h=s.start.x+o.offset/l*a,u=s.start.y+o.offset/l*c;return Math.hypot(e.x-h,e.y-u)<=Math.max(o.width/2,.45)});if(r){const o=this.project.openings.map(a=>a.id===r.id?{...a,entityId:t.entityId}:a);this.commitProject({...this.project,openings:o});const s=this.hass?.states?.[t.entityId]?.attributes?.friendly_name||t.entityId;return this.flashHint(`Capteur « ${s} » lié à l'ouvrant`),this.setSelection(ut({kind:"opening",id:r.id})),!0}const i=Jc(t.entityId,e,this.project.rooms);return this.commitProject({...this.project,bindings:[...this.project.bindings,i]}),!0}runPinAction(t,e){const r=this.project.bindings.find(i=>i.id===t);!r||!this.isDashboardMode||ei(r,e,{host:this,hass:this.hass,onError:i=>this.flashHint(i)})}openMoreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}handlePinPointerDown(t,e){if(!this.isDashboardMode){this.handleElementPointerDown({kind:"binding",id:t.id},e);return}if(e.stopPropagation(),!(e.button!==0||!e.isPrimary||this.pointers.size>1)){try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}this.pinGestures.down(t.id,e.clientX,e.clientY,e.pointerType)}}handlePinClick(t,e){this.isDashboardMode&&(e.stopPropagation(),!this.gestureOccurred&&this.pinGestures.click(t.id))}handlePinDblClick(t,e){this.isDashboardMode||!this.selectsElements||(e.stopPropagation(),this.openMoreInfo(t.entityId))}handlePinKeyDown(t,e){const r=e.key==="ContextMenu"||e.key==="Enter"&&e.shiftKey||e.key==="F10"&&e.shiftKey;!(!r&&(e.key==="Enter"||e.key===" "||e.key==="Spacebar"))&&!r||!this.isDashboardMode&&!this.canSelect||(e.preventDefault(),e.stopPropagation(),!e.repeat&&(this.isDashboardMode?ei(t,r?"hold":"tap",{host:this,hass:this.hass,onError:o=>this.flashHint(o)}):r?this.openMoreInfo(t.entityId):this.setSelection(ut({kind:"binding",id:t.id}))))}handlePinContextMenu(t){this.isDashboardMode&&t.preventDefault()}handleRoomDblClick(t,e){this.canSelect&&(t.stopPropagation(),this.emitRoomSelected(e))}rotateSelectedFurniture(){const t=this.selectedElements.furnitureIds;if(!this.canEdit||!t||t.length===0)return;const e=(this.project.furniture||[]).map(r=>t.includes(r.id)?{...r,rotation:((r.rotation||0)+90)%360}:r);this.commitProject({...this.project,furniture:e})}nudgeSelection(t,e){const i={ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1}}[t];if(!i)return!1;const o=Nr(this.project,this.selectedElements);if(Or(o))return!1;const s=e?this.project.grid.size>0?this.project.grid.size:.5:_h,a=Be(i,-this.viewRotation),c=Fr(this.project,o,{x:a.x*s,y:a.y*s});return c&&c!==this.project&&this.commitProject(c),!0}handleKeyDown(t){if(this.isDashboardMode||!this.canSelect||t.defaultPrevented||!ic(t,{host:this,modalOpen:this.modalOpen}))return;const e=t.key;if(e==="Escape"){this.pendingPlacement&&this.dispatchPlacementDone(!1),this.cancelInteraction(),this.resetToolState(),this.setSelection(pt()),this.dispatchEvent(new CustomEvent("tool-change",{detail:{tool:"select"},bubbles:!0,composed:!0}));return}if(!rc(t))if(e==="Enter"&&this.activeTool==="room"&&this.roomDraft.length>=3&&this.canEdit2D)t.preventDefault(),this.closeRoomDraft();else if((e===" "||e==="Spacebar"||e.toLowerCase()==="f")&&this.wallSnap&&this.currentOpeningType()){if(t.preventDefault(),t.repeat)return;const r=e.toLowerCase()==="f"?this.openingFlipSide:!this.openingFlipSide,i=e.toLowerCase()==="f"?!this.openingFlipDirection:this.openingFlipDirection;this.dispatchEvent(new CustomEvent("opening-config-changed",{detail:{flipSide:r,flipDirection:i},bubbles:!0,composed:!0}))}else e.toLowerCase()==="r"?this.selectedElements.furnitureIds&&this.selectedElements.furnitureIds.length>0&&this.canEdit&&(t.preventDefault(),t.repeat||this.rotateSelectedFurniture()):e.startsWith("Arrow")&&this.canEdit2D&&this.interaction.kind==="none"&&this.nudgeSelection(e,t.shiftKey)&&t.preventDefault()}syncKeyboardSupport(){const t=this.isConnected&&!this.isDashboardMode;t&&!this.keyboardBound?(window.addEventListener("keydown",this.onKeyDown),this.keyboardBound=!0):!t&&this.keyboardBound&&(window.removeEventListener("keydown",this.onKeyDown),this.keyboardBound=!1),this.isDashboardMode?this.removeAttribute("tabindex"):this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1")}flashHint(t){this.hint=t,this.hintTimer&&clearTimeout(this.hintTimer),this.hintTimer=setTimeout(()=>{this.hint=null,this.hintTimer=null},Mh)}connectedCallback(){super.connectedCallback(),this.syncKeyboardSupport(),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(t=>this.handleResize(t[t.length-1]?.contentRect)),this.resizeObserver.observe(this)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(t=>{const e=t[t.length-1];e&&this.toggleAttribute("offscreen",!e.isIntersecting)}),this.intersectionObserver.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this.syncKeyboardSupport(),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.hintTimer&&clearTimeout(this.hintTimer),this.hintTimer=null,this.hint=null,this.cancelInteraction(),this.pointers.clear(),this.pinGestures.dispose(),this.finishCameraAnimation()}shouldUpdate(t){return t.size===1&&t.has("hass")?Qr(t.get("hass"),this.hass,this.watchedEntities()):!0}handleResize(t){if(!t)return;const e=this.canvasSize,r=t.width!==e.width||t.height!==e.height;this.canvasSize={width:t.width,height:t.height},this.toggleAttribute("compact",t.width>0&&t.width<gh),r&&(t.width>0&&t.height>0&&(this.pendingFitPadding!==null||!this.viewTouched)?this.fitPlanView(this.pendingFitPadding??void 0):this.requestUpdate("canvasSize",e))}willUpdate(t){if(super.willUpdate(t),t.has("project")&&(this.project!==this.localProject&&this.handleExternalProjectDuringGesture(t.get("project")),this.handleProjectReplaced(t.get("project"))),t.has("hass")&&Qr(t.get("hass"),this.hass,this.watchedEntities())&&this.entityRevision++,(t.has("hass")||t.has("theme"))&&this.applyColorScheme(),t.has("animations")&&this.toggleAttribute("no-animations",!this.animations),t.has("is3DMode")&&t.get("is3DMode")!==void 0)if(this.is3DMode){const e={pitchDeg:this.orbitPitch,yawDeg:this.orbitYaw};this.orbitPitch=0,this.orbitYaw=this.viewRotation,this.animateCamera(e)}else this.finishCameraAnimation();if(t.has("is3DMode")&&this.is3DMode&&this.enterView3D(),t.has("activeTool")&&this.resetToolState(),(t.has("is3DMode")||t.has("interactive")||t.has("readOnly")||t.has("isDashboardMode"))&&!this.canEdit2D&&(this.interaction.kind!=="gesture"&&this.interaction.kind!=="pan"&&this.interaction.kind!=="orbit"&&this.cancelInteraction(),this.resetToolState()),t.has("project")||t.has("selectedElements")){const e=jc(this.selectedElements,this.project);e!==this.selectedElements&&(this.selectedElements=e,this.selectionPruned=!0)}}updated(t){super.updated(t),this.selectionPruned&&(this.selectionPruned=!1,this.dispatchSelectionChanged()),t.has("isDashboardMode")&&this.syncKeyboardSupport(),this.paintCoords(),this.canvasHudDrag.applyStoredPosition(),this.coordsHudDrag.applyStoredPosition(),this.helpHudDrag.applyStoredPosition(),this.compassHudDrag.applyStoredPosition()}applyColorScheme(){const t=this.hass?.themes?.darkMode,e=this.theme!=="light"&&this.theme!=="dark"&&typeof t=="boolean";this.colorScheme=this.theme==="light"||e&&t===!1?"light":"dark",this.setAttribute("scheme",this.colorScheme),this.toggleAttribute("follow-theme",e)}paintCoords(){const t=this.renderRoot;if(!t?.querySelector)return;const e=t.querySelector(".coords-x"),r=t.querySelector(".coords-y");e&&(e.textContent=`${this.cursorCoords.x.toFixed(2)} m`),r&&(r.textContent=`${this.cursorCoords.y.toFixed(2)} m`)}animateCamera(t){if(this.stopCameraAnimation(),!this.animations||xh()||typeof requestAnimationFrame!="function"){this.orbitPitch=t.pitchDeg,this.orbitYaw=t.yawDeg;return}const e=this.orbitPitch,r=this.orbitYaw,i=Jl(r,t.yawDeg),o=performance.now(),s=a=>{const c=Math.min(1,(a-o)/mh),l=1-Math.pow(1-c,3);this.orbitPitch=e+(t.pitchDeg-e)*l,this.orbitYaw=c<1?r+i*l:t.yawDeg,c<1?this.cameraAnimation=requestAnimationFrame(s):(this.cameraAnimation=null,this.cameraTarget=null)};this.cameraTarget=t,this.cameraAnimation=requestAnimationFrame(s)}stopCameraAnimation(){this.cameraAnimation!==null&&cancelAnimationFrame(this.cameraAnimation),this.cameraAnimation=null,this.cameraTarget=null}finishCameraAnimation(){const t=this.cameraTarget;this.stopCameraAnimation(),t&&(this.orbitPitch=t.pitchDeg,this.orbitYaw=t.yawDeg)}enterView3D(){if(ch()){this.activateView3D();return}this.view3d!=="loading"&&(this.view3d="loading",hh().then(()=>{this.view3d==="loading"&&(this.is3DMode?this.activateView3D():this.view3d="idle")},t=>{this.view3d="fallback",t instanceof Error&&this.is3DMode&&this.flashHint(t.message)}))}activateView3D(){const t=this.cameraTarget??{pitchDeg:this.orbitPitch,yawDeg:this.orbitYaw},e=this.cameraAnimation!==null?{pitchDeg:this.orbitPitch,yawDeg:this.orbitYaw}:null;this.stopCameraAnimation(),this.orbitPitch=t.pitchDeg,this.orbitYaw=t.yawDeg,this.view3dIntro={from:e,to:t},this.view3d="ready"}handleView3DError(t){lh(t.detail.message),this.view3d="fallback",this.flashHint(t.detail.message)}handleView3DCamera(t){this.orbitPitch=t.detail.pitchDeg,this.orbitYaw=t.detail.yawDeg,this.view3dZoom=t.detail.zoom}handleView3DHover(t){this.cursorCoords={x:A.roundMeters(t.detail.point.x),y:A.roundMeters(t.detail.point.y)},this.paintCoords()}handleView3DHint(t){this.flashHint(t.detail.message)}handleView3DPick(t){const{ref:e,modifier:r,double:i}=t.detail;if(!e){this.canSelect&&!r&&this.setSelection(pt());return}if(!this.selectsElements)return;if(i){if(e.kind==="binding"){const s=this.project.bindings.find(a=>a.id===e.id);s&&this.openMoreInfo(s.entityId)}else if(e.kind==="room"&&this.activeTool==="select"){const s=this.project.rooms.find(a=>a.id===e.id);s&&this.emitRoomSelected(s)}return}const o=this.selectedElements;this.setSelection(r?en(o,e)?rn(o,e):nn(o,e):ut(e))}handleProjectReplaced(t){const e=this.project;if(!t||t.id!==e.id){this.endInteraction(),this.resetToolState(),this.viewTouched=!1,this.fitPlanView();return}if(this.viewTouched||this.isOwnEdit(e))return;(e.walls!==t.walls||e.rooms!==t.rooms||e.bindings!==t.bindings||e.furniture!==t.furniture||e.background!==t.background)&&(e.revision!==t.revision||!pi(t))&&this.fitPlanView()}handleExternalProjectDuringGesture(t){const e=this.interaction;if("base"in e){if(t===e.base){e.base=this.project;return}this.clearPreview(),this.endInteraction()}}isOwnEdit(t){const e=this.lastEmittedProject;if(!e)return!1;const r=t.furniture===e.furniture||(t.furniture?.length??0)===0&&(e.furniture?.length??0)===0;return t.walls===e.walls&&t.rooms===e.rooms&&t.bindings===e.bindings&&t.openings===e.openings&&r}dispatchProjectChanged(){this.lastEmittedProject=this.project,this.dispatchEvent(new CustomEvent("project-changed",{detail:{project:this.project},bubbles:!0,composed:!0}))}commitProject(t){this.setLocalProject(t),this.dispatchProjectChanged()}setLocalProject(t){this.localProject=t,this.project=t}watchedEntities(){const t=this.watchedEntityIds(this.project.bindings,this.project.openings);return this.is3DMode?[...t,"sun.sun"]:t}renderBackgroundLayer(){const t=this.project.background,e=this.backgroundSrc||t?.imageUrl;if(!t||!e||!t.visible)return $;const r=this.screenPpm,i=t.offset||{x:0,y:0},o=t.scale||1;return w`
      <g
        class="background-image-layer"
        transform="translate(${i.x*r}, ${i.y*r}) scale(${this.viewport.zoom*o})"
        opacity=${t.opacity}
      >
        <image href=${e} x="0" y="0" width=${t.widthPx||1200} height=${t.heightPx||900} />
      </g>
    `}renderGhostLayer(){const t=this.ghostProject;if(!t?.walls?.length)return $;const e=this.screenPpm;return w`
      <g class="ghost-layer" opacity="0.45" pointer-events="none">
        ${t.walls.map(r=>w`
          <line class="ghost-wall" x1=${r.start.x*e} y1=${r.start.y*e} x2=${r.end.x*e} y2=${r.end.y*e} />
        `)}
      </g>
    `}renderGrid(){if(this.is3DMode)return this.renderGround3D();const e=(this.project.grid.size>0?this.project.grid.size:.5)*this.screenPpm;if(e<12)return $;const r=e*2;return w`
      <defs>
        <pattern id="grid-sub" width=${e} height=${e} patternUnits="userSpaceOnUse"
          patternTransform="translate(${this.viewport.x%e}, ${this.viewport.y%e})">
          <line class="grid-line" x1="0" y1="0" x2=${e} y2="0" />
          <line class="grid-line" x1="0" y1="0" x2="0" y2=${e} />
        </pattern>
        <pattern id="grid-major" width=${r} height=${r} patternUnits="userSpaceOnUse"
          patternTransform="translate(${this.viewport.x%r}, ${this.viewport.y%r})">
          <line class="grid-line-major" x1="0" y1="0" x2=${r} y2="0" />
          <line class="grid-line-major" x1="0" y1="0" x2="0" y2=${r} />
        </pattern>
      </defs>
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#grid-sub)" />
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#grid-major)" />
    `}renderGround3D(){const{x:t,y:e}=this.viewport,r=this.screenPpm,i=this.planBounds(this.project),o=i?{cx:(i.minX+i.maxX)/2*r+t,cy:(i.minY+i.maxY)/2*r+e,rx:((i.maxX-i.minX)/2+1.5)*r,ry:((i.maxY-i.minY)/2+1.5)*r}:{cx:t+300,cy:e+200,rx:900,ry:550};return w`
      <defs>
        <radialGradient id="ground-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" class="ground-shadow-core" />
          <stop offset="65%" class="ground-shadow-mid" />
          <stop offset="100%" class="ground-shadow-edge" />
        </radialGradient>
        <pattern id="grid-dots-3d" width="40" height="40" patternUnits="userSpaceOnUse"
          patternTransform="translate(${t%40}, ${e%40})">
          <circle class="grid-dot" cx="20" cy="20" r="1.2" />
        </pattern>
      </defs>
      <rect x="-10000" y="-10000" width="20000" height="20000" fill="url(#grid-dots-3d)" />
      <ellipse cx=${o.cx} cy=${o.cy} rx=${o.rx} ry=${o.ry} fill="url(#ground-shadow)" />
    `}renderRooms(t){const e=this.screenPpm,r=new Set(this.selectedElements.roomIds);return this.project.rooms.map(i=>{if(!i.polygon||i.polygon.length<3)return $;const o=ot(i.polygon.map(h=>({x:h.x*e,y:h.y*e}))),s=t.get(i.id),a=s?.fill??i.color,c=r.has(i.id),l=i.texture&&i.texture!=="none"?i.texture:null;return w`
        <g
          class="room-group ${c?"selected":""}"
          data-room-id=${i.id}
          @pointerdown=${h=>this.handleElementPointerDown({kind:"room",id:i.id},h)}
          @dblclick=${h=>this.handleRoomDblClick(h,i)}
        >
          ${s?.illuminated?w`<polygon class="room-glow" points=${o} />`:$}
          <polygon
            class="room-polygon ${s?.illuminated?"illuminated":""}"
            points=${o}
            style=${nr(a?{"--room-fill":a}:{})}
          />
          ${l?w`
            <polygon
              class="room-texture-overlay"
              points=${o}
              fill="url(#arch-tex-floor-${l})"
              pointer-events="none"
            />
          `:$}
        </g>
      `})}renderRoomLabels(t){const e=this.screenPpm;return this.project.rooms.map(r=>{if(!r.polygon||r.polygon.length<3)return $;const i=V.labelPoint(r.polygon),o=t.get(r.id)?.temperature??null;return w`
        <g class="room-label-group" transform="translate(${i.x*e}, ${i.y*e})">
          <text class="room-label-name" y=${o?-10:-6}>${r.name}</text>
          <text class="room-label-area" y=${o?6:12}>${r.areaM2.toFixed(1)} m²</text>
          ${o?w`<text class="room-label-temp" y="21">🌡️ ${Rn(o,this.hass)}</text>`:$}
        </g>
      `})}renderRoomBadges3D(t,e){const r=new Set(this.selectedElements.roomIds),i=this.project.defaultCeilingHeight||2.5;return this.project.rooms.map(o=>{if(!o.polygon||o.polygon.length<3)return $;const s=dt(this.worldToScreen(V.labelPoint(o.polygon)),0,t,e),a=o.height||i;return w`
        <g
          class="room-3d-badge-group ${r.has(o.id)?"selected":""}"
          transform="translate(${s.x}, ${s.y})"
          @pointerdown=${c=>this.handleElementPointerDown({kind:"room",id:o.id},c)}
          @dblclick=${c=>this.handleRoomDblClick(c,o)}
        >
          <rect class="room-badge-bg" x="-62" y="-30" width="124" height="60" rx="10" ry="10" />
          <text class="room-label-name" y="-12">${o.name}</text>
          <text class="room-label-area" y="6">${o.areaM2.toFixed(1)} m²</text>
          <text class="room-label-height" y="21">H: ${a.toFixed(2)}m · ${(o.areaM2*a).toFixed(1)} m³</text>
        </g>
      `})}renderFurniture(){const t=this.screenPpm,e=new Set(this.selectedElements.furnitureIds??[]),r=this.canEdit?" – Touche R pour pivoter":"";return(this.project.furniture||[]).map(i=>{const o=nt(i.type),s=i.width||o?.width||1,a=i.length||o?.length||1,c=e.has(i.id);return w`
        <g
          class="furniture-group ${c?"selected":""}"
          data-furniture-id=${i.id}
          transform="translate(${i.position.x*t}, ${i.position.y*t}) rotate(${i.rotation||0})"
          @pointerdown=${l=>this.handleElementPointerDown({kind:"furniture",id:i.id},l)}
        >
          <title>${Us(i)} (${s.toFixed(2)} × ${a.toFixed(2)} m)${r}</title>
          ${Vs(i,{pixelsPerMeter:t,selected:c})}
        </g>
      `})}renderWalls2D(){const t=this.screenPpm,e=this.wallPolygons(this.project.walls),r=new Set(this.selectedElements.wallIds),i=o=>ot(o.map(s=>({x:s.x*t,y:s.y*t})));return w`
      <g class="walls-outline">
        ${this.project.walls.map(o=>{const s=e.get(o.id);return s?w`<polygon class="wall-outline" points=${i(s)} />`:$})}
      </g>
      ${this.project.walls.map(o=>{const s=e.get(o.id),a={x:o.start.x*t,y:o.start.y*t},c={x:o.end.x*t,y:o.end.y*t},l=A.distance(o.start,o.end),h=Math.hypot(c.x-a.x,c.y-a.y)||1,u=-(c.y-a.y)/h,f=(c.x-a.x)/h,g={x:(a.x+c.x)/2,y:(a.y+c.y)/2},d=o.texture&&o.texture!=="paint"?o.texture:null;return w`
          <g
            class="wall-element ${r.has(o.id)?"selected":""}"
            data-wall-id=${o.id}
            @pointerdown=${m=>this.handleElementPointerDown({kind:"wall",id:o.id},m)}
          >
            ${s?w`<polygon class="wall-rect" points=${i(s)} />`:$}
            ${s&&d?w`<polygon class="wall-texture-overlay" points=${i(s)} fill="url(#arch-tex-wall-${d})" pointer-events="none" />`:$}
            <line class="wall-centerline" x1=${a.x} y1=${a.y} x2=${c.x} y2=${c.y} />
            ${this.showDimensions&&l>=.4?w`
              <g class="wall-dim-badge" transform="translate(${g.x+u*14}, ${g.y+f*14})">
                <rect x="-24" y="-9" width="48" height="18" />
                <text>${A.roundMeters(l).toFixed(2)} m</text>
              </g>
            `:$}
          </g>
        `})}
    `}faceColors(t,e){const r=this.colorScheme==="light";if(e)return{fill:`hsl(192, 85%, ${Math.round((r?52:42)+t*14)}%)`,stroke:r?"#0891b2":"#38bdf8"};const i=r?16:22,o=Math.round(r?70+t*12:34+t*16);return{fill:`hsl(215, ${i}%, ${o}%)`,stroke:`hsl(215, ${i}%, ${o+(r?-12:6)}%)`}}renderWalls3D(t){const e=this.project,r=this.wallScene(e.walls,e.openings,e.rooms,e.defaultCeilingHeight,this.viewport,this.ppm,this.orbitPitch,this.orbitYaw,t.width,t.height),i=new Set(this.selectedElements.wallIds),o=new Set(this.selectedElements.openingIds);return w`
      <g class="walls-3d">
        ${r.map(s=>{const a=i.has(s.wallId),c=h=>this.handleElementPointerDown({kind:"wall",id:s.wallId},h);if(s.kind==="cap")return w`<polygon class="wall-cap-3d ${a?"selected":""}" points=${ot(s.points)} @pointerdown=${c} />`;const l=this.faceColors(s.shade,a);return w`
            <polygon
              class="wall-face-3d ${a?"selected":""}"
              points=${ot(s.points)}
              fill=${l.fill}
              stroke=${l.stroke}
              @pointerdown=${c}
            />
            ${s.panels.map(h=>w`
              <polygon
                class="opening-3d ${h.type} ${o.has(h.openingId)?"selected":""}"
                points=${ot(h.points)}
                @pointerdown=${u=>this.handleElementPointerDown({kind:"opening",id:h.openingId},u)}
              />
            `)}
          `})}
      </g>
    `}sashCountFor(t){return t==="window"?this.windowSashCount||1:t==="french_window"?2:1}renderOpenings(){const t=this.screenPpm,e=new Map(this.project.walls.map(i=>[i.id,i])),r=new Set(this.selectedElements.openingIds);return this.project.openings.map(i=>{const o=e.get(i.wallId);if(!o)return $;const s=o.end.x-o.start.x,a=o.end.y-o.start.y,c=Math.hypot(s,a);if(c===0)return $;const l=(o.start.x+i.offset/c*s)*t,h=(o.start.y+i.offset/c*a)*t,u=Math.atan2(a,s)*180/Math.PI,f=i.entityId||i.coverEntityId?Ll(i,this.hass):null,g=f?f.open:void 0,d=f?f.status==="unavailable"||f.status==="missing"?"state-unavailable":f.open?"state-open":"state-closed":"",m=f?.cover?f.cover.status==="unavailable"||f.cover.status==="missing"?"cover-unavailable":f.cover.closed?"cover-closed":f.cover.open&&f.cover.position!==null&&f.cover.position<95?"cover-partial":f.cover.open?"cover-open":"cover-closed":"",p=i.entityId||i.coverEntityId?"has-entity":"";let x;if(this.isDashboardMode&&(i.entityId||i.coverEntityId)){const y=[];if(i.entityId){const b=this.hass?.states?.[i.entityId]?.attributes?.friendly_name||i.entityId;y.push(`${b} : ${f?.open?"Ouvert":"Fermé"}`)}if(i.coverEntityId){const b=this.hass?.states?.[i.coverEntityId]?.attributes?.friendly_name||i.coverEntityId,k=f?.cover?.position!==null&&f?.cover?.position!==void 0?` (${f.cover.position}%)`:"",_=f?.cover?.closed?"Fermé":f?.cover?.open?"Ouvert":f?.cover?.state||"";y.push(`Volet ${b} : ${_}${k}`)}x=y.join(" · ")}return w`
        <g
          class="opening-element ${r.has(i.id)?"selected":""} ${p} ${d} ${m}"
          transform="translate(${l}, ${h}) rotate(${u})"
          title=${x??$}
          @pointerdown=${y=>{if(this.isDashboardMode&&(i.entityId||i.coverEntityId)){y.stopPropagation();const b=y.target;b?.classList.contains("opening-shutter")&&i.coverEntityId?this.openMoreInfo(i.coverEntityId):i.entityId&&(b?.classList.contains("opening-leaf")||b?.classList.contains("opening-swing")||!i.coverEntityId)?this.openMoreInfo(i.entityId):i.coverEntityId?this.openMoreInfo(i.coverEntityId):i.entityId&&this.openMoreInfo(i.entityId);return}this.handleElementPointerDown({kind:"opening",id:i.id},y)}}
        >
          ${this.renderOpeningSymbol(i,o.thickness,t,!0,g,f?.cover)}
        </g>
      `})}renderOpeningSymbol(t,e,r,i,o,s){return Bl(t,e,1/r,o,s).filter(a=>i||a.role!=="cutout").map(a=>{switch(a.kind){case"rect":return w`<rect class="opening-${a.role}" x=${a.x*r} y=${a.y*r} width=${a.w*r} height=${a.h*r} />`;case"line":return w`<line class="opening-${a.role}" x1=${a.x1*r} y1=${a.y1*r} x2=${a.x2*r} y2=${a.y2*r} />`;case"arc":return w`<path class="opening-${a.role}" d="M ${a.x1*r} ${a.y1*r} A ${a.r*r} ${a.r*r} 0 0 ${a.sweep} ${a.x2*r} ${a.y2*r}" />`}})}renderPins2D(t){const e=this.screenPpm,r=this.displayableBindings(this.project.bindings),i=r.map(h=>{const u=h.radarConfig;if(!u||!u.enabled||!u.showCone)return $;const f=(u.maxRangeMeters||6)*e,g=ol(h.position.x*e,h.position.y*e,f,u.orientationDeg,u.fovDeg);return g?w`
        <g class="radar-cone-group" pointer-events="none">
          <path class="radar-cone-sweep" d=${g} />
        </g>
      `:$}),o=r.map(h=>{const u=t.get(h.id);return u?this.renderPin(h,u,h.position.x*e,h.position.y*e):$}),s=r.map(h=>({bindingId:h.id,targets:rl(h,this.hass?.states,{applySmoothing:!0})})),a=il(s),l=Array.from(a.values()).flat().map(h=>{const u=h.planPosition.x*e,f=h.planPosition.y*e,g=h.kind==="human",d=`${h.icon} ${h.label}`,m=`${(h.distanceMm/1e3).toFixed(2)}m`;return w`
        <g class="radar-live-target ${g?"human":"animal"}" transform="translate(${u}, ${f})" pointer-events="none">
          <circle class="radar-target-halo" cx="0" cy="0" r="18" style="stroke: ${h.color};" />
          <circle class="radar-target-dot" cx="0" cy="0" r="10" style="fill: ${h.color};" />
          <text class="radar-target-icon" x="0" y="3.5">${h.icon}</text>
          <g class="radar-target-pill" transform="translate(0, -18)">
            <rect x="-30" y="-8" width="60" height="15" rx="4" />
            <text x="0" y="3.5">${d} · ${m}</text>
          </g>
        </g>
      `});return w`
      <g class="radar-cones-layer">${i}</g>
      <g class="pins-layer">${o}</g>
      <g class="radar-targets-layer">${l}</g>
    `}renderPins3D(t,e,r){return this.displayableBindings(this.project.bindings).map(i=>({binding:i,at:dt(this.worldToScreen(i.position),0,e,r)})).sort((i,o)=>i.at.y-o.at.y).map(({binding:i,at:o})=>{const s=t.get(i.id);return s?this.renderPin(i,s,o.x,o.y):$})}renderPin(t,e,r,i){const o=this.isDashboardMode||this.canSelect,s=`${e.name} : ${e.stateText}`,a={"entity-pin":!0,selected:this.selectedElements.bindingIds.includes(t.id),"active-light":e.lightOn,"active-radar":e.radar,orphan:e.orphan},c=e.badge?Math.max(28,e.badge.length*5.6+8):0;return w`
      <g
        class=${er(a)}
        transform="translate(${r}, ${i})"
        role=${o?"button":$}
        tabindex=${o?0:$}
        aria-label=${s}
        @pointerdown=${l=>this.handlePinPointerDown(t,l)}
        @click=${l=>this.handlePinClick(t,l)}
        @dblclick=${l=>this.handlePinDblClick(t,l)}
        @keydown=${l=>this.handlePinKeyDown(t,l)}
        @contextmenu=${l=>this.handlePinContextMenu(l)}
      >
        <title>${s}</title>
        ${e.lightOn?w`<circle class="pin-glow" cx="0" cy="0" r="22" />`:$}
        <!-- Anneau animé si mouvement ou présence détectés ; ondes pour un lecteur multimédia actif -->
        ${e.radar?w`<circle class="radar-pulse-ring" cx="0" cy="0" r="16" />`:$}
        ${e.playing?w`<circle class="soundwave-pulse" cx="0" cy="0" r="16" />`:$}
        <circle class="entity-pin-bg" cx="0" cy="0" r="16" />
        <text class="entity-pin-icon ${e.fanOn?"fan-spin":""}" x="0" y="0">${e.icon}</text>
        <text class="entity-pin-label" x="0" y="27">${e.name}</text>
        <text class="entity-pin-state state-${e.status}" x="0" y="38">${e.stateText}</text>
        ${e.badge&&!e.unavailable?w`
          <g class="entity-pin-value-badge" transform="translate(${14+(c-28)/2}, -14)">
            <rect x=${-c/2} y="-8" width=${c} height="16" />
            <text>${e.badge}</text>
          </g>
        `:$}
      </g>
    `}renderOpeningPreview(){const t=this.wallSnap,e=this.openingFit,r=this.currentOpeningType();if(!t||!e||!r||!this.canEdit2D)return $;const i=this.screenPpm,o=t.wall,s=A.wallLength(o)||1,a={x:o.start.x+(o.end.x-o.start.x)*e.offset/s,y:o.start.y+(o.end.y-o.start.y)*e.offset/s},c=this.worldToScreen(a),l=t.angleRad*180/Math.PI,h=!e.fits||e.overlaps.length>0,u=e.width*i,f=o.thickness*i,g={type:r,width:e.width,flipSide:this.openingFlipSide,flipDirection:this.openingFlipDirection,sashCount:this.sashCountFor(r)};return w`
      <g
        class="opening-preview ${h?"invalid":""}"
        transform="translate(${c.x}, ${c.y}) rotate(${l})"
      >
        <rect class="opening-preview-body" x=${-u/2} y=${-f/2} width=${u} height=${f} stroke-dasharray="4, 2" />
        ${this.renderOpeningSymbol(g,o.thickness,i,!1)}
      </g>
    `}renderPreviewWall(){if(!this.drawingWallStart||!this.previewPoint||this.activeTool!=="wall")return $;const t=this.drawingWallStart,e=this.previewPoint,r=Oe([{id:"preview",start:t,end:e,thickness:this.currentWallThickness,type:"standard"}]).get("preview"),i=this.worldToScreen(t),o=this.worldToScreen(e),s=A.distance(t,e),a={x:(i.x+o.x)/2,y:(i.y+o.y)/2};return w`
      <g class="preview-wall-group">
        ${r?w`<polygon points=${ot(r.map(c=>this.worldToScreen(c)))} class="preview-wall-rect" />`:$}
        <line x1=${i.x} y1=${i.y} x2=${o.x} y2=${o.y} class="preview-wall-line" />

        ${this.snapInfo.guideAngle!==void 0?w`
          <line x1=${i.x} y1=${i.y} x2=${o.x} y2=${o.y} class="angle-guide-line" />
        `:$}

        <g class="dimension-badge" transform="translate(${a.x}, ${a.y-16})">
          <rect x="-30" y="-11" width="60" height="22" />
          <text>${A.roundMeters(s).toFixed(2)} m</text>
        </g>
      </g>
    `}renderRoomDraft(){const t=this.roomDraft;if(this.activeTool!=="room"||t.length===0)return $;const e=t.map(c=>this.worldToScreen(c)),r=this.previewPoint?this.worldToScreen(this.previewPoint):null,i=[...e,...r?[r]:[]],o=e[0],s=t.length>=3,a=s?V.computeArea(this.previewPoint?[...t,this.previewPoint]:t):0;return w`
      <g class="room-draft-group" pointer-events="none">
        ${s?w`<polygon class="room-draft-fill" points=${ot(i)} />`:$}
        <polyline class="room-draft-line" points=${ot(i)} />
        ${r&&s?w`
          <line class="room-draft-closing" x1=${r.x} y1=${r.y} x2=${o.x} y2=${o.y} />
        `:$}
        ${e.map((c,l)=>w`<circle class="room-draft-vertex ${l===0?"first":""}" cx=${c.x} cy=${c.y} r=${l===0&&s?7:4.5} />`)}
        ${s?w`
          <g class="dimension-badge" transform="translate(${o.x}, ${o.y-20})">
            <rect x="-34" y="-11" width="68" height="22" />
            <text>${a.toFixed(2)} m²</text>
          </g>
        `:$}
      </g>
    `}renderRectRoomPreview(){if(this.activeTool!=="rect_room"||!this.rectStart||!this.rectCurrent)return $;const t=Wr(this.rectStart,this.rectCurrent).map(o=>this.worldToScreen(o)),e=Math.abs(this.rectCurrent.x-this.rectStart.x),r=Math.abs(this.rectCurrent.y-this.rectStart.y),i={x:(t[0].x+t[2].x)/2,y:(t[0].y+t[2].y)/2};return w`
      <g class="room-draft-group" pointer-events="none">
        <polygon class="room-draft-fill" points=${ot(t)} />
        <polygon class="room-draft-line" points=${ot(t)} />
        ${e>0||r>0?w`
          <g class="dimension-badge" transform="translate(${i.x}, ${i.y})">
            <rect x="-48" y="-11" width="96" height="22" />
            <text>${e.toFixed(2)} × ${r.toFixed(2)} m</text>
          </g>
        `:$}
      </g>
    `}renderCalibrationLine(){if(!this.calibrateStart||!this.calibrateCurrent)return $;const t=this.worldToScreen(this.calibrateStart),e=this.worldToScreen(this.calibrateCurrent),r=A.distance(this.calibrateStart,this.calibrateCurrent),i={x:(t.x+e.x)/2,y:(t.y+e.y)/2};return w`
      <g class="calibration-preview-group">
        <line x1=${t.x} y1=${t.y} x2=${e.x} y2=${e.y} class="calibration-line" />
        <circle cx=${t.x} cy=${t.y} r="6" class="calibration-endpoint" />
        <circle cx=${e.x} cy=${e.y} r="6" class="calibration-endpoint" />

        <g class="dimension-badge calibration" transform="translate(${i.x}, ${i.y-18})">
          <rect x="-35" y="-11" width="70" height="22" />
          <text>${r.toFixed(2)} m</text>
        </g>
      </g>
    `}renderRescaleLine(){if(!this.rescaleStart||!this.rescaleCurrent)return $;const t=this.worldToScreen(this.rescaleStart),e=this.worldToScreen(this.rescaleCurrent),r=A.distance(this.rescaleStart,this.rescaleCurrent),i={x:(t.x+e.x)/2,y:(t.y+e.y)/2};return w`
      <g class="rescale-preview-group">
        <line class="rescale-line" x1=${t.x} y1=${t.y} x2=${e.x} y2=${e.y} />
        <circle class="rescale-start" cx=${t.x} cy=${t.y} r="6" />
        <circle class="rescale-end" cx=${e.x} cy=${e.y} r="6" />

        <g class="dimension-badge rescale" transform="translate(${i.x}, ${i.y-18})">
          <rect x="-48" y="-13" width="96" height="26" />
          <text>📐 ${r.toFixed(3)} m</text>
        </g>
      </g>
    `}renderSmartGuides(){const{smartGuideX:t,smartGuideY:e}=this.snapInfo;if(t===void 0&&e===void 0)return $;const r=t!==void 0?this.worldToScreen({x:t,y:0}).x:0,i=e!==void 0?this.worldToScreen({x:0,y:e}).y:0;return w`
      <g class="smart-guides-group" pointer-events="none">
        ${t!==void 0?w`<line x1=${r} y1="-10000" x2=${r} y2="10000" class="smart-guide-line" />`:$}
        ${e!==void 0?w`<line x1="-10000" y1=${i} x2="10000" y2=${i} class="smart-guide-line" />`:$}
      </g>
    `}renderFurnitureHandles(){if(!this.canEdit2D)return null;const t=this.screenPpm,e=new Set(this.selectedElements.furnitureIds??[]);return(this.project.furniture||[]).filter(r=>e.has(r.id)).map(r=>{const i=nt(r.type),o=this.worldToScreen(r.position),s=r.width||i?.width||1,a=r.length||i?.length||1,c=s*t,l=a*t,h=r.rotation||0,u=`${s.toFixed(2)}×${a.toFixed(2)}m`;return w`
        <g class="furniture-handles" transform="translate(${o.x}, ${o.y}) rotate(${h})">
          <!-- Ligne de rappel vers la poignée de rotation -->
          <line class="handle-guide" x1="0" y1="${-l/2}" x2="0" y2="${-l/2-18}" />
          <!-- Poignée interactive de rotation degré par degré -->
          <g
            class="furniture-rotate-handle"
            @pointerdown=${f=>this.handleFurnitureRotatePointerDown(r,f)}
          >
            <!-- Zone cliquable invisible élargie -->
            <circle class="handle-hit" cx="0" cy="${-l/2-18}" r="12" />
            <!-- Petit rond bleu clair visible avec contour blanc -->
            <circle class="handle-knob" cx="0" cy="${-l/2-18}" r="6.5" stroke-width="2" />
            <!-- Indicateur d'angle en direct quand le meuble est sélectionné -->
            <text class="handle-angle" x="0" y="${-l/2-28}">${Math.round(h)}°</text>
          </g>

          <!-- Poignée interactive d'étirement / redimensionnement en bas à droite -->
          <g
            class="furniture-resize-handle"
            @pointerdown=${f=>this.handleFurnitureResizePointerDown(r,f)}
          >
            <!-- Zone cliquable invisible élargie -->
            <rect class="handle-hit" x="${c/2-6}" y="${l/2-6}" width="20" height="20" />
            <!-- Poignée carrée aux coins légèrement arrondis avec bordure blanche -->
            <rect class="handle-knob" x="${c/2-2}" y="${l/2-2}" width="11" height="11" rx="2.5" stroke-width="1.8" />
            <!-- 2 stries diagonales symbolisant le grip de redimensionnement -->
            <line class="handle-grip" x1="${c/2+2}" y1="${l/2+7}" x2="${c/2+7}" y2="${l/2+2}" />
            <line class="handle-grip" x1="${c/2+5}" y1="${l/2+7}" x2="${c/2+7}" y2="${l/2+5}" />

            <!-- Badge des dimensions actuelles en bas à droite -->
            <g class="handle-size-badge" transform="translate(${c/2+14}, ${l/2+16})">
              <rect x="-2" y="-9" width="${u.length*6.5+8}" height="14" rx="3" />
              <text class="handle-size-text" x="2" y="1.5">${u}</text>
            </g>
          </g>
        </g>
      `})}renderSelectionHandles(){if(!this.canEdit2D||this.activeTool!=="select")return null;const t=this.selectedElements;if(on(t)!==1)return null;if(t.wallIds.length===1){const r=this.project.walls.find(i=>i.id===t.wallIds[0]);return r?w`
        <g class="selection-handles">
          ${["start","end"].map(i=>{const o=this.worldToScreen(r[i]);return w`
              <g class="wall-endpoint-handle" @pointerdown=${s=>this.handleWallEndpointPointerDown(r,i,s)}>
                <circle cx="${o.x}" cy="${o.y}" r="12" fill="transparent" />
                <circle class="handle-dot" cx="${o.x}" cy="${o.y}" r="6" />
              </g>
            `})}
        </g>
      `:null}if(t.roomIds.length===1){const r=this.project.rooms.find(i=>i.id===t.roomIds[0]);return r?w`
        <g class="selection-handles">
          ${r.polygon.map((i,o)=>{const s=this.worldToScreen(i);return w`
              <g class="room-vertex-handle" @pointerdown=${a=>this.handleRoomVertexPointerDown(r,o,a)}>
                <circle cx="${s.x}" cy="${s.y}" r="11" fill="transparent" />
                <rect class="handle-dot" x="${s.x-5}" y="${s.y-5}" width="10" height="10" rx="2" />
              </g>
            `})}
        </g>
      `:null}return null}renderSnapIndicator(){if(!this.previewPoint||this.snapInfo.snappedTo==="none")return null;const t=this.worldToScreen(this.previewPoint),e=this.snapInfo.snappedTo;if(e==="midpoint")return w`
        <g transform="translate(${t.x}, ${t.y})" pointer-events="none">
          <polygon points="0,-7 7,5 -7,5" class="snap-indicator" />
        </g>
      `;if(e==="wall")return w`
        <g transform="translate(${t.x}, ${t.y})" pointer-events="none">
          <rect x="-5.5" y="-5.5" width="11" height="11" class="snap-indicator" />
        </g>
      `;const r=e==="vertex";return w`
      <g transform="translate(${t.x}, ${t.y})" pointer-events="none">
        <circle r="${r?7:5}" class="snap-indicator" />
        ${r?w`<circle r="2" class="snap-indicator-dot" />`:null}
      </g>
    `}renderMarqueeBox(){if(!this.marqueeStart||!this.marqueeCurrent)return null;const t=this.worldToScreen(this.marqueeStart),e=this.worldToScreen(this.marqueeCurrent),r=Math.min(t.x,e.x),i=Math.min(t.y,e.y),o=Math.abs(t.x-e.x),s=Math.abs(t.y-e.y);return w`
      <rect
        class="marquee-selection-box"
        x="${r}"
        y="${i}"
        width="${o}"
        height="${s}"
      />
    `}rotateQuarterTurn(){const t=this.view3dElement;if(t)t.rotateQuarterTurn();else if(this.is3DMode){const e=this.cameraTarget??{pitchDeg:this.orbitPitch,yawDeg:this.orbitYaw};this.animateCamera({pitchDeg:e.pitchDeg,yawDeg:(e.yawDeg-90)%360})}else this.viewRotation-=90,this.fitPlanView()}fitToScreen(t=60){this.fitPlanView(t),this.view3dElement?.fitToView()}fitPlanView(t=60){const e=this.measuredSize();if(!e){this.pendingFitPadding=t;return}if(this.pendingFitPadding=null,this.viewTouched=!1,!pi(this.project)){this.viewport={x:e.width/2,y:e.height/2,zoom:Tc(this.ppm)};return}const r=Ir.calculateBoundingBox(this.project,.6);this.viewport=Cc(r,this.ppm,e,this.is3DMode?0:this.viewRotation,t)}resetView(){this.viewRotation=0,this.fitPlanView(),this.view3dElement?.resetView()}fitView(){const t=this.view3dElement;t?t.fitToView():this.fitPlanView(40)}toggle3DMode(){this.dispatchEvent(new CustomEvent("toggle-3d",{detail:{is3DMode:!this.is3DMode},bubbles:!0,composed:!0}))}getHelpMessage(){return this.isDashboardMode||!this.interactive?null:this.pendingPlacement&&this.canEdit2D?"Touchez le plan à l'endroit voulu pour placer l'élément (Échap pour annuler).":this.webgl3D?this.walkthrough3D?"Visite virtuelle : Touches ZQSD / Flèches pour vous déplacer, glisser pour regarder à 360°, Shift pour courir. Cliquez sur 🚶 pour revenir en vue aérienne.":"Vue 3D : glisser pour pivoter, clic droit ou Maj+glisser pour déplacer, molette pour zoomer. 🚶 : Visite virtuelle, ✂️ : Couper les murs, ☀️/🌙 : Ambiance lumineuse.":this.is3DMode?`${this.view3d==="fallback"?"Vue 3D simplifiée":"Vue 3D Interactive"} : Glisser (clic gauche/droit) pour pivoter 360°, Molette pour zoomer, Shift+glisser pour déplacer. Édition en vue 2D.`:this.readOnly?"Lecture seule : vous pouvez parcourir et sélectionner, mais pas modifier le plan.":this.activeTool==="select"?"Mode Sélection : Cliquez sur un élément pour le sélectionner (Shift pour multi-sélection, Shift+glisser pour cadre). Glissez pour déplacer, flèches pour ajuster au cm. Suppr pour effacer.":this.activeTool==="wall"?this.drawingWallStart?"Cliquez pour terminer le mur (double-clic ou Échap pour arrêter). Alt : sans accrochage.":"Cliquez pour démarrer un mur. Alt : sans accrochage.":this.activeTool==="room"?this.roomDraft.length>=3?"Cliquez l'angle suivant. Double-clic, Entrée ou clic sur le 1er angle pour fermer la pièce.":"Pièce libre : cliquez chaque angle de la pièce. Alt : sans accrochage.":this.activeTool==="rect_room"?this.rectStart?"Cliquez ou relâchez sur l'angle opposé de la pièce.":"Pièce rectangulaire : glissez d'un angle à l'angle opposé (ou cliquez les deux angles).":this.activeTool==="door"?"Survolez un mur. Espace = inverser intérieur/extérieur. F = gauche/droite.":this.activeTool==="window"||this.activeTool==="french_window"?"Survolez un mur pour insérer la fenêtre.":this.activeTool==="calibrate"?this.calibrateStart?"Cliquez sur la 2ème extrémité du mur mesuré.":"Tracez un segment sur un mur pour étalonner l'échelle.":this.activeTool==="rescale"?this.rescaleStart?"Tracez la ligne jusqu'au 2ème point (autre extrémité du mur ou point de référence).":"Mettre à l'échelle : Sélectionnez un mur ou cliquez sur le 1er point de mesure.":null}renderControls(){const t=this.is3DMode;return et`
      <div
        class="canvas-hud"
        role="toolbar"
        aria-label="Contrôles de la vue"
        style=${this.canvasHudDrag.styleString}
        @pointerdown=${this.canvasHudDrag.handlePointerDown}
        @pointermove=${this.canvasHudDrag.handlePointerMove}
        @pointerup=${this.canvasHudDrag.handlePointerUp}
        @pointercancel=${this.canvasHudDrag.handlePointerUp}
      >
        ${cn(this.canvasHudDrag,"Déplacer les contrôles de la vue")}
        <button
          class="hud-btn ${t?"active":""}"
          @click=${this.toggle3DMode}
          title="Basculer Vue 2D / 3D Isométrique"
          aria-label="Vue 3D"
          aria-pressed=${t?"true":"false"}
        >
          ${t?"🧊":"📐"}
        </button>

        ${this.webgl3D?et`
          <button
            class="hud-btn ${this.cutWalls?"active":""}"
            @click=${()=>{this.cutWalls=!this.cutWalls}}
            title="Couper les murs à mi-hauteur pour voir l'intérieur"
            aria-label="Couper les murs à mi-hauteur"
            aria-pressed=${this.cutWalls?"true":"false"}
          >
            ✂️
          </button>

          <button
            class="hud-btn ${this.walkthrough3D?"active":""}"
            @click=${()=>{this.walkthrough3D=!this.walkthrough3D}}
            title="Visite virtuelle à la première personne (hauteur d'yeux, ZQSD / flèches)"
            aria-label="Visite virtuelle 3D"
            aria-pressed=${this.walkthrough3D?"true":"false"}
          >
            🚶
          </button>

          <button
            class="hud-btn ${this.lightingMode3D!=="auto"?"active":""}"
            @click=${()=>this.cycleLightingMode3D()}
            title=${this.lightingModeTitle}
            aria-label=${this.lightingModeTitle}
            aria-pressed=${this.lightingMode3D!=="auto"?"true":"false"}
          >
            ${this.lightingModeIcon}
          </button>
        `:$}

        ${t?et`
          <div class="hud-preset-group" role="group" aria-label="Préréglages de la caméra 3D">
            <span class="hud-angle-badge" aria-hidden="true">${Math.round(this.orbitYaw)}° / ${Math.round(this.orbitPitch)}°</span>
            ${yh.map(e=>et`
              <button
                class="hud-preset-btn"
                @click=${()=>this.setCameraPreset(e.camera.pitchDeg,e.camera.yawDeg)}
                title=${e.title}
                aria-label=${e.title}
              >${e.label}</button>
            `)}
          </div>
        `:$}

        <!-- Rotation du plan d'un quart de tour à gauche (90°) -->
        <button
          class="hud-btn"
          @click=${this.rotateQuarterTurn}
          title="Pivoter le plan d'un quart de tour à gauche (↺ 90°)"
          aria-label="Pivoter le plan d'un quart de tour à gauche"
        >
          ↺
        </button>

        <!-- Zoom automatique et centrage sur l'écran -->
        <button
          class="hud-btn"
          @click=${this.fitView}
          title="Ajuster automatiquement à la page (zoom auto et centrage)"
          aria-label="Ajuster le plan à l'écran"
        >
          ⛶
        </button>

        <button class="hud-btn" @click=${this.zoomOut} title="Zoom Arrière" aria-label="Zoom arrière">−</button>
        <div class="hud-zoom-label">${Math.round((this.webgl3D?this.view3dZoom:Dc(this.viewport.zoom,this.ppm))*100)}%</div>
        <button class="hud-btn" @click=${this.zoomIn} title="Zoom Avant" aria-label="Zoom avant">+</button>
        <button class="hud-btn" @click=${this.resetView} title="Recentrer" aria-label="Recentrer la vue">⌖</button>
      </div>
    `}renderScene2D(t,e,r){const i=this.screenPpm,o=`translate(${this.viewport.x}, ${this.viewport.y})`,s=this.displayableBindings(this.project.bindings);return w`
      ${e}
      ${r}
      ${this.renderOpeningPreview()}
      ${this.renderPreviewWall()}
      ${this.renderRoomDraft()}
      ${this.renderRectRoomPreview()}
      ${this.renderCalibrationLine()}
      ${this.renderRescaleLine()}
      ${this.renderSmartGuides()}
      ${this.renderSnapIndicator()}
      <g class="plan-layer" transform=${o}>
        ${ht([s,i,t,this.entityRevision,this.selectedElements,this.isDashboardMode,this.canSelect],()=>this.renderPins2D(t))}
      </g>
      ${this.renderFurnitureHandles()}
      ${this.renderSelectionHandles()}
      ${this.renderMarqueeBox()}
    `}renderScene3D(t,e,r,i){const o=this.camera,s=zt(i),[a,c,l,h,u,f]=Vl(o,s);return w`
      <g class="camera-3d" transform="matrix(${a} ${c} ${l} ${h} ${u} ${f})">
        ${e}
        ${r}
      </g>
      ${this.renderWalls3D(i)}
      ${this.renderRoomBadges3D(o,s)}
      ${this.renderPins3D(t,o,s)}
    `}renderView3D(){return et`
      <home-architect-3d-view
        .project=${this.project}
        .hass=${this.hass}
        .ghostProject=${this.ghostProject??null}
        .showThermalHeatmap=${this.showThermalHeatmap}
        .interactive=${this.canSelect}
        .readOnly=${this.readOnly}
        .dashboard=${this.isDashboardMode}
        .selectedElements=${this.selectedElements}
        .scheme=${this.colorScheme}
        .animations=${this.animations}
        .shadows=${this.shadows}
        .cutWalls=${this.cutWalls}
        .walkthrough=${this.walkthrough3D}
        .lightingMode=${this.lightingMode3D}
        .nightMode=${this.lightingMode3D==="night"}
        .intro=${this.view3dIntro}
        @view3d-pick=${this.handleView3DPick}
        @view3d-camera=${this.handleView3DCamera}
        @view3d-hover=${this.handleView3DHover}
        @view3d-hint=${this.handleView3DHint}
        @view3d-error=${this.handleView3DError}
      ></home-architect-3d-view>
    `}renderSvgViewport(t){const e=t.width/2,r=t.height/2,i=this.is3DMode,o=this.project,s=this.screenPpm,a=this.selectedElements,c=`translate(${this.viewport.x}, ${this.viewport.y})`,l=this.displayableBindings(o.bindings),h=this.roomLooks(o.rooms,l,this.showThermalHeatmap,this.entityRevision),u=this.pinViews(l,this.entityRevision),f=w`
      <g class="plan-layer" transform=${c}>
        ${ht([o.background,this.backgroundSrc,s,this.viewport.zoom],()=>this.renderBackgroundLayer())}
        ${ht([this.ghostProject,s],()=>this.renderGhostLayer())}
      </g>
      ${this.renderGrid()}
    `,g=w`
      <g class="plan-layer" transform=${c}>
        ${ht([o.rooms,s,h,a],()=>this.renderRooms(h))}
        ${ht([o.furniture,s,a,this.canEdit],()=>this.renderFurniture())}
        ${i?$:ht([o.walls,s,a,this.showDimensions],()=>this.renderWalls2D())}
        ${i?$:ht([o.openings,o.walls,s,a,this.entityRevision],()=>this.renderOpenings())}
        ${i?$:ht([o.rooms,s,h],()=>this.renderRoomLabels(h))}
      </g>
    `;return et`
      <div class="viewport-3d-wrapper ${i?"mode-3d":""}">
        <svg class="main-viewport">
          <defs>
            ${ht([s],()=>ql(s))}
          </defs>
          <!-- Rotation de vue 2D autour du centre du canevas ; transform-box et transition (0,35 s, coupée
               si les animations sont réduites) portés par la classe -->
          <g
            class="viewport-2d-rotator"
            style=${nr(i?{}:{transform:`rotate(${this.viewRotation}deg)`,"transform-origin":`${e}px ${r}px`})}
          >
            ${i?this.renderScene3D(u,f,g,t):this.renderScene2D(u,f,g)}
          </g>
        </svg>
      </div>
    `}handleCompassClick(t){t.stopPropagation(),!this.compassHudDrag.hasMoved&&this.dispatchEvent(new CustomEvent("open-orientation",{bubbles:!0,composed:!0}))}renderCompassWidget(){if(this.project.showCompass===!1)return $;const t=(Math.round(this.project.northAngle??0)%360+360)%360,e=Rc(t);return et`
      <div
        class="compass-hud"
        style=${this.compassHudDrag.styleString}
        @pointerdown=${this.compassHudDrag.handlePointerDown}
        @pointermove=${this.compassHudDrag.handlePointerMove}
        @pointerup=${this.compassHudDrag.handlePointerUp}
        @pointercancel=${this.compassHudDrag.handlePointerUp}
        @dblclick=${this.compassHudDrag.reset}
        @click=${this.handleCompassClick}
        title="Orientation du Nord : ${t}° (${e}) — Cliquer pour modifier, glisser pour déplacer"
        aria-label="Orientation du Nord géographique (${t}°)"
        role="button"
        tabindex="0"
      >
        <div class="compass-hud-dial">
          <svg viewBox="0 0 44 44" class="compass-hud-svg" aria-hidden="true" style="transform: rotate(${t}deg)">
            <circle cx="22" cy="22" r="19" class="compass-hud-bg" />
            <!-- Repère Nord (Aiguille rouge vif) -->
            <polygon points="22,5 18,22 22,20" fill="#ef4444" />
            <polygon points="22,5 26,22 22,20" fill="#dc2626" />
            <circle cx="22" cy="9" r="2.5" fill="#ef4444" />
            <!-- Repère Sud (Aiguille argentée / gris clair) -->
            <polygon points="22,39 18,22 22,24" fill="#94a3b8" />
            <polygon points="22,39 26,22 22,24" fill="#64748b" />
            <!-- Pivot central -->
            <circle cx="22" cy="22" r="3" fill="#ffffff" />
            <circle cx="22" cy="22" r="1.5" fill="#3b82f6" />
          </svg>
          <span class="compass-hud-n-fixed">N</span>
        </div>
        <span class="compass-hud-badge">${t}°</span>
      </div>
    `}render(){const t=this.getHelpMessage(),e=this.sizeOrFallback(),r=this.interaction,i=this.is3DMode,o=this.selectedElements,s={"canvas-container":!0,"is-panning":r.kind==="pan","is-orbiting":r.kind==="orbit","dashboard-mode":this.isDashboardMode,"mode-3d":i,"read-only":!this.canEdit,placing:!!this.pendingPlacement&&this.canEdit2D};return et`
      <div
        class=${er(s)}
        @wheel=${this.handleWheel}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @pointerup=${this.handlePointerUp}
        @pointercancel=${this.handlePointerCancel}
        @lostpointercapture=${this.handleLostPointerCapture}
        @pointerleave=${this.handlePointerLeave}
        @dblclick=${this.handleDoubleClick}
        @contextmenu=${a=>{this.is3DMode&&a.preventDefault()}}
        @dragover=${this.handleDragOver}
        @drop=${this.handleDrop}
      >
        ${this.webgl3D?this.renderView3D():this.renderSvgViewport(e)}
      </div>

      <!-- HUD hors du conteneur interactif : un clic sur le HUD n'atteint jamais les outils du plan -->
      ${t&&!this.hasToast?et`
        <div
          class="help-hud"
          style=${this.helpHudDrag.styleString}
          @pointerdown=${this.helpHudDrag.handlePointerDown}
          @pointermove=${this.helpHudDrag.handlePointerMove}
          @pointerup=${this.helpHudDrag.handlePointerUp}
          @pointercancel=${this.helpHudDrag.handlePointerUp}
        >
          ${cn(this.helpHudDrag,"Déplacer le message d'aide")}
          <span>${t}</span>
        </div>
      `:$}

      <div class="canvas-hint" role="status" ?hidden=${!this.hint}>${this.hint??""}</div>

      ${this.renderCompassWidget()}

      ${!this.isDashboardMode&&!this.webgl3D?et`
        <div
          class="coords-hud ${on(o)>0?"selection-active":""}"
          style=${this.coordsHudDrag.styleString}
          @pointerdown=${this.coordsHudDrag.handlePointerDown}
          @pointermove=${this.coordsHudDrag.handlePointerMove}
          @pointerup=${this.coordsHudDrag.handlePointerUp}
          @pointercancel=${this.coordsHudDrag.handlePointerUp}
          aria-hidden="true"
        >
          ${cn(this.coordsHudDrag,"Déplacer les coordonnées")}
          <span class="coords-key">X:</span>
          <span class="coords-x"></span>
          <span class="coords-sep">|</span>
          <span class="coords-key">Y:</span>
          <span class="coords-y"></span>
          <span class="coords-sep">|</span>
          <span class="coords-tool-key">Outil:</span>
          <span class="coords-tool">${this.activeTool.toUpperCase()}</span>
        </div>
      `:$}

      ${this.showControls?this.renderControls():$}
    `}},_t.styles=ds,_t);I([H({type:Object})],P.prototype,"hass");I([H({type:Object})],P.prototype,"project");I([H({type:String})],P.prototype,"activeTool");I([H({type:Number})],P.prototype,"currentWallThickness");I([H({type:Number})],P.prototype,"currentOpeningWidth");I([H({type:Boolean})],P.prototype,"is3DMode");I([H({type:Object})],P.prototype,"selectedElements");I([H({type:Boolean,reflect:!0,attribute:"dashboard"})],P.prototype,"isDashboardMode");I([H({type:Boolean})],P.prototype,"interactive");I([H({type:Boolean})],P.prototype,"readOnly");I([H({type:Boolean})],P.prototype,"modalOpen");I([H({type:Boolean,attribute:"has-toast"})],P.prototype,"hasToast");I([H({attribute:!1})],P.prototype,"backgroundSrc");I([H({attribute:!1})],P.prototype,"pendingPlacement");I([H({type:Object})],P.prototype,"ghostProject");I([H({type:Boolean})],P.prototype,"showDimensions");I([H({type:Boolean})],P.prototype,"showThermalHeatmap");I([H({type:Boolean})],P.prototype,"openingFlipSide");I([H({type:Boolean})],P.prototype,"openingFlipDirection");I([H({type:Number})],P.prototype,"windowSashCount");I([H({type:Boolean})],P.prototype,"showControls");I([H({type:Boolean})],P.prototype,"animations");I([H({type:String})],P.prototype,"theme");I([H({type:Boolean})],P.prototype,"shadows");I([U()],P.prototype,"viewport");I([U()],P.prototype,"interaction");I([U()],P.prototype,"marqueeStart");I([U()],P.prototype,"marqueeCurrent");I([U()],P.prototype,"drawingWallStart");I([U()],P.prototype,"previewPoint");I([U()],P.prototype,"snapInfo");I([U()],P.prototype,"roomDraft");I([U()],P.prototype,"rectStart");I([U()],P.prototype,"rectCurrent");I([U()],P.prototype,"wallSnap");I([U()],P.prototype,"openingFit");I([U()],P.prototype,"calibrateStart");I([U()],P.prototype,"calibrateCurrent");I([U()],P.prototype,"rescaleStart");I([U()],P.prototype,"rescaleCurrent");I([U()],P.prototype,"viewRotation");I([U()],P.prototype,"orbitPitch");I([U()],P.prototype,"orbitYaw");I([U()],P.prototype,"view3d");I([U()],P.prototype,"view3dZoom");I([U()],P.prototype,"cutWalls");I([U()],P.prototype,"walkthrough3D");I([U()],P.prototype,"lightingMode3D");I([U()],P.prototype,"nightMode3D");I([U()],P.prototype,"hint");let Sh=P;Va("home-architect-canvas",Sh);class F extends Error{constructor(t,e){super(e),this.name="HaApiError",this.code=t}}class Ph extends F{constructor(t,e){super("conflict",t),this.name="ConflictError",this.serverRevision=e}}class Eo extends F{constructor(t){super("unauthorized",t),this.name="PermissionDeniedError"}}class Kt extends F{constructor(t,e,r){super("payload_too_large",t),this.name="PayloadTooLargeError",this.bytes=e,this.limit=r}}const Ih=3,So="home_architect_",Th=new Set(["home_architect_toolbar_pos"]);function rt(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}function mt(n){return typeof n=="string"&&n!==""?n:void 0}function be(n){return typeof n=="number"&&Number.isInteger(n)&&n>=0?n:void 0}function mi(n){const t=Ei(n/1048576,{minimumFractionDigits:1,maximumFractionDigits:1});return R("ui.api.size_mib",{value:t})}function qe(n,t,e){return R(n,{size:mi(t),limit:mi(e)})}function Po(n,t){if(n instanceof F)return n;const e=rt(n)?rt(n.error)?n.error:n:null,r=e?.code;let i;typeof r=="string"&&r!==""?i=r:r===Ih?i="connection_lost":typeof r=="number"?i=`error_${r}`:i="unknown_error";const o=typeof e?.message=="string"&&e.message!==""?e.message:n instanceof Error?n.message:String(n);switch(i){case"conflict":{const s=/conflict:(\d+)/.exec(o),a=s?Number(s[1]):void 0;return new Ph(a===void 0?R("ui.api.conflict"):R("ui.api.conflict_revision",{revision:a}),a)}case"unauthorized":return new Eo(R("ui.api.unauthorized"));case"connection_lost":return new F(i,R("ui.api.connection_lost"));case"payload_too_large":{const s=/payload_too_large:(\d+):(\d+)/.exec(o),a=s?Number(s[1]):t?.bytes??0,c=s?Number(s[2]):t?.limit??0;return new Kt(c>0?qe("ui.api.payload_too_large_size",a,c):R("ui.api.payload_too_large"),a,c)}case"not_found":return new F(i,R("ui.api.project_not_found"));case"not_ready":return new F(i,R("ui.api.not_ready"));case"save_failed":case"write_failed":return new F(i,R("ui.api.write_failed"));case"unknown_command":return new F(i,R("ui.api.unknown_command"));default:return new F(i,o)}}async function bt(n,t,e){if(!n||typeof n.callWS!="function")throw new F("not_connected",R("ui.api.not_connected"));try{return await n.callWS(t)}catch(r){throw Po(r,e)}}function St(n){if(typeof n!="string"||!Jt.test(n))throw new F("invalid_project_id",R("ui.api.invalid_project_id",{id:String(n)}))}function Dh(n){if(typeof n!="string"||!We.test(n))throw new F("invalid_asset_id",R("ui.api.invalid_asset_id",{id:String(n)}))}async function Io(n,t,e){if(!n||typeof n.fetchWithAuth!="function")throw new F("not_connected",R("ui.api.not_connected"));try{return await n.fetchWithAuth(t,e)}catch(r){throw new F("network_error",r instanceof Error?r.message:String(r))}}function To(n,t){switch(n){case 401:case 403:return new Eo(R("ui.api.unauthorized"));case 404:return new F("not_found",R("ui.api.not_found"));case 413:return new Kt(R("ui.api.file_too_large"),t?.bytes??0,t?.limit??0);case 415:return new F("unsupported_media_type",R("ui.api.unsupported_media_type"));case 400:return new F("invalid_image",R("ui.api.invalid_image"));case 503:return new F("not_ready",R("ui.api.not_ready"));default:return new F("http_error",R("ui.api.http_error",{status:n}))}}function Ah(n){if(!rt(n)||typeof n.id!="string"||!Jt.test(n.id))return null;const t=rt(n.counts)?n.counts:{},e=r=>be(r)??0;return{id:n.id,name:typeof n.name=="string"&&n.name!==""?n.name:n.id,category:mt(n.category)??Ji(n.id),created_at:mt(n.created_at),updated_at:mt(n.updated_at),revision:be(n.revision)??0,has_background:n.has_background===!0,publish:Pn(n.publish)??null,counts:{walls:e(t.walls),rooms:e(t.rooms),bindings:e(t.bindings),furniture:e(t.furniture)}}}function Ch(n){return{id:n.id,name:n.name,category:n.category,created_at:n.created_at,updated_at:n.updated_at,revision:n.revision??0,has_background:!!(n.background&&(n.background.assetId||n.background.imageUrl)),publish:n.publish??null,counts:{walls:n.walls.length,rooms:n.rooms.length,bindings:n.bindings.length,furniture:(n.furniture??[]).length}}}async function Do(n){const t=await bt(n,{type:"home_architect/get_projects"});return(Array.isArray(t?.projects)?t.projects:[]).filter(e=>rt(e)&&typeof e.id=="string"&&Jt.test(e.id)).map(In)}function hu(n){return n?.user?.is_admin===!0}async function uu(n){try{const t=await bt(n,{type:"home_architect/list_projects"});return(Array.isArray(t?.projects)?t.projects:[]).map(Ah).filter(e=>e!==null)}catch(t){if(t instanceof F&&t.code==="unknown_command")return(await Do(n)).map(Ch);throw t}}async function du(n,t){St(t);try{const e=await bt(n,{type:"home_architect/get_project",project_id:t});return rt(e?.project)?In(e.project):null}catch(e){if(e instanceof F&&e.code==="not_found")return null;if(e instanceof F&&e.code==="unknown_command")return(await Do(n)).find(r=>r.id===t)??null;throw e}}async function fu(n,t,e={}){St(t.id);const r=Ra(t),i=r.background?.imageUrl;if(typeof i=="string"&&i.startsWith("data:")&&i.length>xr)throw new Kt(R("ui.api.background_not_uploaded"),i.length,xr);const o=La(r);if(o>_e)throw new Kt(qe("ui.api.project_too_large",o,_e),o,_e);const s={type:"home_architect/save_project",project:r};e.expectedRevision!==void 0&&(s.expected_revision=e.expectedRevision),e.force&&(s.force=!0);const a=await bt(n,s,{bytes:o,limit:_e}),c={id:typeof a?.id=="string"?a.id:t.id,revision:be(a?.revision)??0,updated_at:typeof a?.updated_at=="string"?a.updated_at:new Date().toISOString()};return typeof a?.asset_id=="string"&&We.test(a.asset_id)&&(c.assetId=a.asset_id),c}async function pu(n,t){St(t);try{await bt(n,{type:"home_architect/delete_project",project_id:t})}catch(e){if(e instanceof F&&e.code==="not_found")return;throw e}}async function mu(n,t,e){St(t);const r={bytes:e.size,limit:Me};if(e.size>Me)throw new Kt(qe("ui.api.image_too_large",e.size,Me),e.size,Me);const i=await Io(n,`/api/home_architect/background/${encodeURIComponent(t)}`,{method:"POST",body:e,headers:{"Content-Type":e.type||"application/octet-stream"}});if(!i.ok)throw To(i.status,r);let o;try{o=await i.json()}catch{o=null}if(!rt(o)||typeof o.asset_id!="string"||!We.test(o.asset_id))throw new F("invalid_response",R("ui.api.invalid_upload_response"));return{assetId:o.asset_id,mimeType:typeof o.mime_type=="string"?o.mime_type:e.type,size:be(o.size)??e.size}}function Rh(n){const t=/^([A-Za-z0-9_-]{1,64})-[A-Za-z0-9]{6,64}\.[A-Za-z0-9]{2,5}$/.exec(n);return t&&Jt.test(t[1])?t[1]:null}async function Lh(n,t,e){St(t),Dh(e);const r=Rh(e)??t,i=await Io(n,`/api/home_architect/background/${encodeURIComponent(r)}/${encodeURIComponent(e)}`);if(!i.ok)throw To(i.status);return i.blob()}const Ht=new Map;function gu(n,t,e){const r=Ht.get(e);if(r)return r.refs+=1,r.promise;const i=Lh(n,t,e).then(s=>URL.createObjectURL(s)),o={promise:i,refs:1};return Ht.set(e,o),i.catch(()=>{Ht.get(e)===o&&Ht.delete(e)}),i}function yu(n){const t=Ht.get(n);t&&(t.refs-=1,!(t.refs>0)&&(Ht.delete(n),t.promise.then(e=>URL.revokeObjectURL(e),()=>{})))}async function xu(n,t,e,r){St(t);const i=new TextEncoder().encode(e).length;if(i>ke)throw new Kt(qe("ui.api.svg_too_large",i,ke),i,ke);const o=await bt(n,{type:"home_architect/publish_svg",project_id:t,svg_content:e,include_background:r.includeBackground===!0},{bytes:i,limit:ke}),s=Pn(o);if(!s)throw new F("invalid_response",R("ui.api.invalid_publish_response"));return s}async function bu(n,t){St(t),await bt(n,{type:"home_architect/unpublish",project_id:t})}async function vu(n,t={}){const e={type:"home_architect/check_updates"};t.force&&(e.force=!0);const r=await bt(n,e),i=rt(r)?r:{},o=mt(i.release_url);return{installed_version:mt(i.installed_version)??"",latest_version:mt(i.latest_version)??null,update_available:i.update_available===!0,skipped_version:mt(i.skipped_version)??null,release_url:o&&/^https?:\/\//i.test(o)?o:null,release_notes:typeof i.release_notes=="string"?i.release_notes:"",update_entity_id:mt(i.update_entity_id)??null}}async function wu(n,t){const e={type:"home_architect/install_update"};t&&(e.version=t);const r=await bt(n,e),i=rt(r)?r:{};return{success:i.success===!0,installed_version:mt(i.installed_version)??"",requires_restart:i.requires_restart!==!1}}async function $u(n,t,e){St(t);const r=n?.connection?.subscribeMessage;if(typeof r!="function")throw new F("not_connected",R("ui.api.not_connected"));const i=a=>{if(!rt(a)||a.project_id!==void 0&&a.project_id!==t)return;const c={project_id:t,revision:be(a.revision)??0};a.deleted===!0&&(c.deleted=!0),e(c)};let o;try{o=await r.call(n.connection,i,{type:"home_architect/subscribe_project",project_id:t})}catch(a){throw Po(a)}let s=!0;return()=>{if(s){s=!1;try{const a=typeof o=="function"?o():void 0;a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}}}}function Ao(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}function Co(n){return n.startsWith(So)&&!Th.has(n)}function _u(){const n=Ao();if(!n)return[];const t=[];try{const e=[];for(let r=0;r<n.length;r++){const i=n.key(r);i&&Co(i)&&e.push(i)}for(const r of e){let i;try{const a=n.getItem(r);if(!a)continue;i=JSON.parse(a)}catch{continue}if(!rt(i)||!(Array.isArray(i.walls)||Array.isArray(i.rooms)||Array.isArray(i.bindings)))continue;const o=r.slice(So.length),s=typeof i.id=="string"&&Jt.test(i.id)?i:{...i,id:o};t.push({key:r,project:In(s)})}}catch{}return t}function ku(n){if(typeof n!="string"||!Co(n))return;const t=Ao();if(t)try{t.removeItem(n)}catch{}}const Mu=bn`
  :host {
    --arch-ui-bg-fallback: #0f172a;
    --arch-ui-surface-fallback: #1e293b;
    --arch-ui-surface-2-fallback: #273449;
    --arch-ui-text-fallback: #f8fafc;
    --arch-ui-text-muted-fallback: #94a3b8;
    --arch-ui-border-fallback: rgba(148, 163, 184, 0.25);
    --arch-ui-overlay-fallback: rgba(2, 6, 23, 0.6);

    --arch-ui-bg: var(--ha-arch-ui-bg, var(--primary-background-color, var(--arch-ui-bg-fallback)));
    --arch-ui-surface: var(--ha-arch-ui-surface, var(--card-background-color, var(--ha-card-background, var(--arch-ui-surface-fallback))));
    --arch-ui-surface-2: var(--ha-arch-ui-surface-2, var(--secondary-background-color, var(--arch-ui-surface-2-fallback)));
    --arch-ui-text: var(--ha-arch-ui-text, var(--primary-text-color, var(--arch-ui-text-fallback)));
    --arch-ui-text-muted: var(--ha-arch-ui-text-muted, var(--secondary-text-color, var(--arch-ui-text-muted-fallback)));
    --arch-ui-border: var(--ha-arch-ui-border, var(--divider-color, var(--arch-ui-border-fallback)));
    --arch-ui-accent: var(--ha-arch-ui-accent, var(--primary-color, #38bdf8));
    --arch-ui-accent-text: var(--ha-arch-ui-accent-text, var(--text-primary-color, #ffffff));
    --arch-ui-danger: var(--ha-arch-ui-danger, var(--error-color, #ef4444));
    --arch-ui-warning: var(--ha-arch-ui-warning, var(--warning-color, #f59e0b));
    --arch-ui-success: var(--ha-arch-ui-success, var(--success-color, #22c55e));
    --arch-ui-info: var(--ha-arch-ui-info, var(--info-color, #0ea5e9));
    --arch-ui-overlay: var(--ha-arch-ui-overlay, var(--arch-ui-overlay-fallback));
    --arch-ui-radius: var(--ha-arch-ui-radius, var(--ha-card-border-radius, 12px));
    --arch-ui-font: var(--ha-arch-ui-font, var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif)));
    --arch-ui-focus-ring: 0 0 0 2px var(--arch-ui-accent);
  }

  :host([scheme='light']) {
    --arch-ui-bg-fallback: #f8fafc;
    --arch-ui-surface-fallback: #ffffff;
    --arch-ui-surface-2-fallback: #f1f5f9;
    --arch-ui-text-fallback: #0f172a;
    --arch-ui-text-muted-fallback: #475569;
    --arch-ui-border-fallback: rgba(15, 23, 42, 0.14);
    --arch-ui-overlay-fallback: rgba(15, 23, 42, 0.35);
  }

  :focus-visible {
    outline: none;
    box-shadow: var(--arch-ui-focus-ring);
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;function Eu(n,t){const e=t?.themes?.darkMode;n.setAttribute("scheme",e===!1?"light":"dark")}const le="3.4.0",gi="legacy",Oh={card:"home-architect-card",panel:"home-architect-panel"};function Ln(){const n=window.__homeArchitectBundles;return typeof n=="object"&&n!==null?n:window.__homeArchitectBundles={}}function yi(n){return n.trim().replace(/^v/i,"")}function Su(n){const t=Ln(),e=n==="card"?"panel":"card";t[e]===void 0&&customElements.get(Oh[e])&&(t[e]=gi,t[n]??=gi),t[n]??=le,console.info(`%c 📐 HOME ARCHITECT %c v${le} · ${n==="card"?"carte":"studio"} `,"background: #0284c7; color: #fff; font-weight: bold; border-radius: 4px 0 0 4px; padding: 2px 6px;","background: #1e293b; color: #38bdf8; font-weight: bold; border-radius: 0 4px 4px 0; padding: 2px 6px;");const r=Object.entries(t).filter(([,i])=>i!==le);r.length>0&&console.warn(`[home-architect] Versions différentes chargées dans la page (${n} v${le} évalué, actifs : `+r.map(([i,o])=>`${i} ${o}`).join(", ")+") : rechargez la page pour utiliser la nouvelle version.")}function Pu(){return{...Ln()}}function Iu(n){if(typeof n!="string"||n.trim()==="")return!1;const t=yi(n),e=Object.values(Ln()).filter(r=>typeof r=="string");return[le,...e].some(r=>yi(r)!==t)}export{In as $,$ as A,ki as B,Ci as C,Gh as D,at as E,Ii as F,Uh as G,Et as H,ru as I,qh as J,Vs as K,Bh as L,Ws as M,Qs as N,Xh as O,Jt as P,tc as Q,V as R,Is as S,Gt as T,nu as U,tu as V,Me as W,Vh as X,ec as Y,Zi as Z,Wo as _,bn as a,pt as a$,Ir as a0,Fa as a1,hu as a2,Lh as a3,eu as a4,F as a5,ke as a6,fc as a7,Kt as a8,Je as a9,le as aA,va as aB,Pn as aC,_u as aD,ku as aE,Zh as aF,fu as aG,Ph as aH,A as aI,Pe as aJ,wu as aK,nc as aL,Kh as aM,eo as aN,Us as aO,ic as aP,Qh as aQ,rc as aR,cn as aS,ou as aT,nt as aU,Oe as aV,nh as aW,xt as aX,Ml as aY,Xl as aZ,Yl as a_,xu as aa,bu as ab,Ra as ac,Ji as ad,En as ae,ta as af,ea as ag,Wi as ah,pu as ai,ze as aj,Rc as ak,iu as al,bo as am,nl as an,su as ao,au as ap,Wt as aq,ol as ar,ce as as,cu as at,lu as au,mu as av,vu as aw,Eo as ax,Iu as ay,Pu as az,Ss as b,Ul as b0,wo as b1,wt as b2,Rl as b3,Ae as b4,Qr as b5,Ll as b6,Rn as b7,Cl as b8,Jl as b9,ei as ba,Eu as c,Jh as d,$u as e,gu as f,du as g,yu as h,ue as i,R as j,et as k,uu as l,Ei as m,H as n,U as o,Va as p,Su as q,je as r,Hh as s,Po as t,Mu as u,Yh as v,w,jh as x,kn as y,Mn as z};
