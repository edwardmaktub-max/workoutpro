(()=>{var ff=Object.create;var So=Object.defineProperty;var pf=Object.getOwnPropertyDescriptor;var mf=Object.getOwnPropertyNames;var gf=Object.getPrototypeOf,xf=Object.prototype.hasOwnProperty;var _l=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Ss=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Me=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},wo=(n,t)=>{for(var e in t)So(n,e,{get:t[e],enumerable:!0})},_f=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of mf(t))!xf.call(n,s)&&s!==e&&So(n,s,{get:()=>t[s],enumerable:!(i=pf(t,s))||i.enumerable});return n};var vf=(n,t,e)=>(e=n!=null?ff(gf(n)):{},_f(t||!n||!n.__esModule?So(e,"default",{value:n,enumerable:!0}):e,n));var jl=Me((Qv,Uo)=>{var Lo=(function(n){"use strict";var t=Object.prototype,e=t.hasOwnProperty,i=Object.defineProperty||function(H,U,j){H[U]=j.value},s,r=typeof Symbol=="function"?Symbol:{},a=r.iterator||"@@iterator",o=r.asyncIterator||"@@asyncIterator",c=r.toStringTag||"@@toStringTag";function l(H,U,j){return Object.defineProperty(H,U,{value:j,enumerable:!0,configurable:!0,writable:!0}),H[U]}try{l({},"")}catch{l=function(U,j,dt){return U[j]=dt}}function u(H,U,j,dt){var mt=U&&U.prototype instanceof p?U:p,yt=Object.create(mt.prototype),Xt=new rt(dt||[]);return i(yt,"_invoke",{value:M(H,j,Xt)}),yt}n.wrap=u;function h(H,U,j){try{return{type:"normal",arg:H.call(U,j)}}catch(dt){return{type:"throw",arg:dt}}}var d="suspendedStart",f="suspendedYield",v="executing",_="completed",g={};function p(){}function C(){}function L(){}var E={};l(E,a,function(){return this});var N=Object.getPrototypeOf,w=N&&N(N(q([])));w&&w!==t&&e.call(w,a)&&(E=w);var P=L.prototype=p.prototype=Object.create(E);C.prototype=L,i(P,"constructor",{value:L,configurable:!0}),i(L,"constructor",{value:C,configurable:!0}),C.displayName=l(L,c,"GeneratorFunction");function k(H){["next","throw","return"].forEach(function(U){l(H,U,function(j){return this._invoke(U,j)})})}n.isGeneratorFunction=function(H){var U=typeof H=="function"&&H.constructor;return U?U===C||(U.displayName||U.name)==="GeneratorFunction":!1},n.mark=function(H){return Object.setPrototypeOf?Object.setPrototypeOf(H,L):(H.__proto__=L,l(H,c,"GeneratorFunction")),H.prototype=Object.create(P),H},n.awrap=function(H){return{__await:H}};function S(H,U){function j(yt,Xt,zt,$t){var lt=h(H[yt],H,Xt);if(lt.type==="throw")$t(lt.arg);else{var _t=lt.arg,At=_t.value;return At&&typeof At=="object"&&e.call(At,"__await")?U.resolve(At.__await).then(function(Ut){j("next",Ut,zt,$t)},function(Ut){j("throw",Ut,zt,$t)}):U.resolve(At).then(function(Ut){_t.value=Ut,zt(_t)},function(Ut){return j("throw",Ut,zt,$t)})}}var dt;function mt(yt,Xt){function zt(){return new U(function($t,lt){j(yt,Xt,$t,lt)})}return dt=dt?dt.then(zt,zt):zt()}i(this,"_invoke",{value:mt})}k(S.prototype),l(S.prototype,o,function(){return this}),n.AsyncIterator=S,n.async=function(H,U,j,dt,mt){mt===void 0&&(mt=Promise);var yt=new S(u(H,U,j,dt),mt);return n.isGeneratorFunction(U)?yt:yt.next().then(function(Xt){return Xt.done?Xt.value:yt.next()})};function M(H,U,j){var dt=d;return function(yt,Xt){if(dt===v)throw new Error("Generator is already running");if(dt===_){if(yt==="throw")throw Xt;return ut()}for(j.method=yt,j.arg=Xt;;){var zt=j.delegate;if(zt){var $t=z(zt,j);if($t){if($t===g)continue;return $t}}if(j.method==="next")j.sent=j._sent=j.arg;else if(j.method==="throw"){if(dt===d)throw dt=_,j.arg;j.dispatchException(j.arg)}else j.method==="return"&&j.abrupt("return",j.arg);dt=v;var lt=h(H,U,j);if(lt.type==="normal"){if(dt=j.done?_:f,lt.arg===g)continue;return{value:lt.arg,done:j.done}}else lt.type==="throw"&&(dt=_,j.method="throw",j.arg=lt.arg)}}}function z(H,U){var j=U.method,dt=H.iterator[j];if(dt===s)return U.delegate=null,j==="throw"&&H.iterator.return&&(U.method="return",U.arg=s,z(H,U),U.method==="throw")||j!=="return"&&(U.method="throw",U.arg=new TypeError("The iterator does not provide a '"+j+"' method")),g;var mt=h(dt,H.iterator,U.arg);if(mt.type==="throw")return U.method="throw",U.arg=mt.arg,U.delegate=null,g;var yt=mt.arg;if(!yt)return U.method="throw",U.arg=new TypeError("iterator result is not an object"),U.delegate=null,g;if(yt.done)U[H.resultName]=yt.value,U.next=H.nextLoc,U.method!=="return"&&(U.method="next",U.arg=s);else return yt;return U.delegate=null,g}k(P),l(P,c,"Generator"),l(P,a,function(){return this}),l(P,"toString",function(){return"[object Generator]"});function X(H){var U={tryLoc:H[0]};1 in H&&(U.catchLoc=H[1]),2 in H&&(U.finallyLoc=H[2],U.afterLoc=H[3]),this.tryEntries.push(U)}function K(H){var U=H.completion||{};U.type="normal",delete U.arg,H.completion=U}function rt(H){this.tryEntries=[{tryLoc:"root"}],H.forEach(X,this),this.reset(!0)}n.keys=function(H){var U=Object(H),j=[];for(var dt in U)j.push(dt);return j.reverse(),function mt(){for(;j.length;){var yt=j.pop();if(yt in U)return mt.value=yt,mt.done=!1,mt}return mt.done=!0,mt}};function q(H){if(H){var U=H[a];if(U)return U.call(H);if(typeof H.next=="function")return H;if(!isNaN(H.length)){var j=-1,dt=function mt(){for(;++j<H.length;)if(e.call(H,j))return mt.value=H[j],mt.done=!1,mt;return mt.value=s,mt.done=!0,mt};return dt.next=dt}}return{next:ut}}n.values=q;function ut(){return{value:s,done:!0}}return rt.prototype={constructor:rt,reset:function(H){if(this.prev=0,this.next=0,this.sent=this._sent=s,this.done=!1,this.delegate=null,this.method="next",this.arg=s,this.tryEntries.forEach(K),!H)for(var U in this)U.charAt(0)==="t"&&e.call(this,U)&&!isNaN(+U.slice(1))&&(this[U]=s)},stop:function(){this.done=!0;var H=this.tryEntries[0],U=H.completion;if(U.type==="throw")throw U.arg;return this.rval},dispatchException:function(H){if(this.done)throw H;var U=this;function j($t,lt){return yt.type="throw",yt.arg=H,U.next=$t,lt&&(U.method="next",U.arg=s),!!lt}for(var dt=this.tryEntries.length-1;dt>=0;--dt){var mt=this.tryEntries[dt],yt=mt.completion;if(mt.tryLoc==="root")return j("end");if(mt.tryLoc<=this.prev){var Xt=e.call(mt,"catchLoc"),zt=e.call(mt,"finallyLoc");if(Xt&&zt){if(this.prev<mt.catchLoc)return j(mt.catchLoc,!0);if(this.prev<mt.finallyLoc)return j(mt.finallyLoc)}else if(Xt){if(this.prev<mt.catchLoc)return j(mt.catchLoc,!0)}else if(zt){if(this.prev<mt.finallyLoc)return j(mt.finallyLoc)}else throw new Error("try statement without catch or finally")}}},abrupt:function(H,U){for(var j=this.tryEntries.length-1;j>=0;--j){var dt=this.tryEntries[j];if(dt.tryLoc<=this.prev&&e.call(dt,"finallyLoc")&&this.prev<dt.finallyLoc){var mt=dt;break}}mt&&(H==="break"||H==="continue")&&mt.tryLoc<=U&&U<=mt.finallyLoc&&(mt=null);var yt=mt?mt.completion:{};return yt.type=H,yt.arg=U,mt?(this.method="next",this.next=mt.finallyLoc,g):this.complete(yt)},complete:function(H,U){if(H.type==="throw")throw H.arg;return H.type==="break"||H.type==="continue"?this.next=H.arg:H.type==="return"?(this.rval=this.arg=H.arg,this.method="return",this.next="end"):H.type==="normal"&&U&&(this.next=U),g},finish:function(H){for(var U=this.tryEntries.length-1;U>=0;--U){var j=this.tryEntries[U];if(j.finallyLoc===H)return this.complete(j.completion,j.afterLoc),K(j),g}},catch:function(H){for(var U=this.tryEntries.length-1;U>=0;--U){var j=this.tryEntries[U];if(j.tryLoc===H){var dt=j.completion;if(dt.type==="throw"){var mt=dt.arg;K(j)}return mt}}throw new Error("illegal catch attempt")},delegateYield:function(H,U,j){return this.delegate={iterator:q(H),resultName:U,nextLoc:j},this.method==="next"&&(this.arg=s),g}},n})(typeof Uo=="object"?Uo.exports:{});try{regeneratorRuntime=Lo}catch{typeof globalThis=="object"?globalThis.regeneratorRuntime=Lo:Function("r","regeneratorRuntime = r")(Lo)}});var Ar=Me((tb,Zl)=>{"use strict";Zl.exports=(n,t)=>`${n}-${t}-${Math.random().toString(16).slice(3,8)}`});var No=Me((eb,Jl)=>{"use strict";var kf=Ar(),Kl=0;Jl.exports=({id:n,action:t,payload:e={}})=>{let i=n;return typeof i>"u"&&(i=kf("Job",Kl),Kl+=1),{id:i,action:t,payload:e}}});var Rr=Me(Ds=>{"use strict";var Oo=!1;Ds.logging=Oo;Ds.setLogging=n=>{Oo=n};Ds.log=(...n)=>Oo?console.log.apply(Ds,n):null});var nu=Me((tu,eu)=>{"use strict";var Bf=No(),{log:Cr}=Rr(),zf=Ar(),Ql=0;eu.exports=()=>{let n=zf("Scheduler",Ql),t={},e={},i=[];Ql+=1;let s=()=>i.length,r=()=>Object.keys(t).length,a=()=>{if(i.length!==0){let h=Object.keys(t);for(let d=0;d<h.length;d+=1)if(typeof e[h[d]]>"u"){i[0](t[h[d]]);break}}},o=(h,d)=>new Promise((f,v)=>{let _=Bf({action:h,payload:d});i.push(async g=>{i.shift(),e[g.id]=_;try{f(await g[h].apply(tu,[...d,_.id]))}catch(p){v(p)}finally{delete e[g.id],a()}}),Cr(`[${n}]: Add ${_.id} to JobQueue`),Cr(`[${n}]: JobQueue length=${i.length}`),a()});return{addWorker:h=>(t[h.id]=h,Cr(`[${n}]: Add ${h.id}`),Cr(`[${n}]: Number of workers=${r()}`),a(),h.id),addJob:async(h,...d)=>{if(r()===0)throw Error(`[${n}]: You need to have at least one worker before adding jobs`);return o(h,d)},terminate:async()=>{Object.keys(t).forEach(async h=>{await t[h].terminate()}),i=[]},getQueueLen:s,getNumWorkers:r}}});var su=Me((ib,iu)=>{"use strict";iu.exports=n=>{let t={};return typeof WorkerGlobalScope<"u"?t.type="webworker":typeof document=="object"?t.type="browser":typeof process=="object"&&typeof _l=="function"&&(t.type="node"),typeof n>"u"?t:t[n]}});var au=Me((rb,ru)=>{"use strict";var Vf=su()("type")==="browser",Hf=Vf?n=>new URL(n,window.location.href).href:n=>n;ru.exports=n=>{let t={...n};return["corePath","workerPath","langPath"].forEach(e=>{n[e]&&(t[e]=Hf(t[e]))}),t}});var Fo=Me((ab,ou)=>{"use strict";ou.exports={TESSERACT_ONLY:0,LSTM_ONLY:1,TESSERACT_LSTM_COMBINED:2,DEFAULT:3}});var cu=Me((ob,Gf)=>{Gf.exports={name:"tesseract.js",version:"7.0.0",description:"Pure Javascript Multilingual OCR",main:"src/index.js",type:"commonjs",types:"src/index.d.ts",unpkg:"dist/tesseract.min.js",jsdelivr:"dist/tesseract.min.js",scripts:{start:"node scripts/server.js",build:"rimraf dist && webpack --config scripts/webpack.config.prod.js && rollup -c scripts/rollup.esm.mjs","profile:tesseract":"webpack-bundle-analyzer dist/tesseract-stats.json","profile:worker":"webpack-bundle-analyzer dist/worker-stats.json",prepublishOnly:"npm run build",wait:"rimraf dist && wait-on http://localhost:3000/dist/tesseract.min.js",test:"npm-run-all -p -r start test:all","test:all":"npm-run-all wait test:browser test:node:all","test:browser":"karma start karma.conf.js","test:node":"nyc mocha --exit --bail --require ./scripts/test-helper.mjs","test:node:all":"npm run test:node -- ./tests/*.test.mjs",lint:"eslint src","lint:fix":"eslint --fix src",postinstall:"opencollective-postinstall || true"},browser:{"./src/worker/node/index.js":"./src/worker/browser/index.js"},author:"",contributors:["jeromewu"],license:"Apache-2.0",devDependencies:{"@babel/core":"^7.21.4","@babel/eslint-parser":"^7.21.3","@babel/preset-env":"^7.21.4","@rollup/plugin-commonjs":"^24.1.0",acorn:"^8.8.2","babel-loader":"^9.1.2",buffer:"^6.0.3",cors:"^2.8.5",eslint:"^7.32.0","eslint-config-airbnb-base":"^14.2.1","eslint-plugin-import":"^2.27.5","expect.js":"^0.3.1",express:"^4.18.2",mocha:"^10.2.0","npm-run-all":"^4.1.5",karma:"^6.4.2","karma-chrome-launcher":"^3.2.0","karma-firefox-launcher":"^2.1.2","karma-mocha":"^2.0.1","karma-webpack":"^5.0.0",nyc:"^15.1.0",rimraf:"^5.0.0",rollup:"^3.20.7","wait-on":"^7.0.1",webpack:"^5.79.0","webpack-bundle-analyzer":"^4.8.0","webpack-cli":"^5.0.1","webpack-dev-middleware":"^6.0.2","rollup-plugin-sourcemaps":"^0.6.3"},dependencies:{"bmp-js":"^0.1.0","idb-keyval":"^6.2.0","is-url":"^1.2.4","node-fetch":"^2.6.9","opencollective-postinstall":"^2.0.3","regenerator-runtime":"^0.13.3","tesseract.js-core":"^7.0.0","wasm-feature-detect":"^1.8.0",zlibjs:"^0.3.1"},overrides:{"@rollup/pluginutils":"^5.0.2"},repository:{type:"git",url:"https://github.com/naptha/tesseract.js.git"},bugs:{url:"https://github.com/naptha/tesseract.js/issues"},homepage:"https://github.com/naptha/tesseract.js",collective:{type:"opencollective",url:"https://opencollective.com/tesseractjs"}}});var uu=Me((cb,lu)=>{"use strict";lu.exports={workerBlobURL:!0,logger:()=>{}}});var du=Me((lb,hu)=>{"use strict";var $f=cu().version,Wf=uu();hu.exports={...Wf,workerPath:`https://cdn.jsdelivr.net/npm/tesseract.js@v${$f}/dist/worker.min.js`}});var pu=Me((ub,fu)=>{"use strict";fu.exports=({workerPath:n,workerBlobURL:t})=>{let e;if(Blob&&URL&&t){let i=new Blob([`importScripts("${n}");`],{type:"application/javascript"});e=new Worker(URL.createObjectURL(i))}else e=new Worker(n);return e}});var gu=Me((hb,mu)=>{"use strict";mu.exports=n=>{n.terminate()}});var _u=Me((db,xu)=>{"use strict";xu.exports=(n,t)=>{n.onmessage=({data:e})=>{t(e)}}});var bu=Me((fb,vu)=>{"use strict";vu.exports=async(n,t)=>{n.postMessage(t)}});var Mu=Me((pb,yu)=>{"use strict";var ko=n=>new Promise((t,e)=>{let i=new FileReader;i.onload=()=>{t(i.result)},i.onerror=({target:{error:{code:s}}})=>{e(Error(`File could not be read! Code=${s}`))},i.readAsArrayBuffer(n)}),Bo=async n=>{let t=n;if(typeof n>"u")return"undefined";if(typeof n=="string")/data:image\/([a-zA-Z]*);base64,([^"]*)/.test(n)?t=atob(n.split(",")[1]).split("").map(e=>e.charCodeAt(0)):t=await(await fetch(n)).arrayBuffer();else if(typeof HTMLElement<"u"&&n instanceof HTMLElement)n.tagName==="IMG"&&(t=await Bo(n.src)),n.tagName==="VIDEO"&&(t=await Bo(n.poster)),n.tagName==="CANVAS"&&await new Promise(e=>{n.toBlob(async i=>{t=await ko(i),e()})});else if(typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas){let e=await n.convertToBlob();t=await ko(e)}else(n instanceof File||n instanceof Blob)&&(t=await ko(n));return new Uint8Array(t)};yu.exports=Bo});var wu=Me((mb,Su)=>{"use strict";var qf=du(),Xf=pu(),Yf=gu(),jf=_u(),Zf=bu(),Kf=Mu();Su.exports={defaultOptions:qf,spawnWorker:Xf,terminateWorker:Yf,onMessage:jf,send:Zf,loadImage:Kf}});var zo=Me((gb,Ru)=>{"use strict";var Jf=au(),Sn=No(),{log:Eu}=Rr(),Qf=Ar(),mi=Fo(),{defaultOptions:tp,spawnWorker:ep,terminateWorker:np,onMessage:ip,loadImage:Tu,send:sp}=wu(),Au=0;Ru.exports=async(n="eng",t=mi.LSTM_ONLY,e={},i={})=>{let s=Qf("Worker",Au),{logger:r,errorHandler:a,...o}=Jf({...tp,...e}),c={},l=typeof n=="string"?n.split("+"):n,u=t,h=i,d=[mi.DEFAULT,mi.LSTM_ONLY].includes(t)&&!o.legacyCore,f,v,_=new Promise((H,U)=>{v=H,f=U}),g=H=>{f(H.message)},p=ep(o);p.onerror=g,Au+=1;let C=({id:H,action:U,payload:j})=>new Promise((dt,mt)=>{Eu(`[${s}]: Start ${H}, action=${U}`);let yt=`${U}-${H}`;c[yt]={resolve:dt,reject:mt},sp(p,{workerId:s,jobId:H,action:U,payload:j})}),L=()=>console.warn("`load` is depreciated and should be removed from code (workers now come pre-loaded)"),E=H=>C(Sn({id:H,action:"load",payload:{options:{lstmOnly:d,corePath:o.corePath,logging:o.logging}}})),N=(H,U,j)=>C(Sn({id:j,action:"FS",payload:{method:"writeFile",args:[H,U]}})),w=(H,U)=>C(Sn({id:U,action:"FS",payload:{method:"readFile",args:[H,{encoding:"utf8"}]}})),P=(H,U)=>C(Sn({id:U,action:"FS",payload:{method:"unlink",args:[H]}})),k=(H,U,j)=>C(Sn({id:j,action:"FS",payload:{method:H,args:U}})),S=(H,U)=>C(Sn({id:U,action:"loadLanguage",payload:{langs:H,options:{langPath:o.langPath,dataPath:o.dataPath,cachePath:o.cachePath,cacheMethod:o.cacheMethod,gzip:o.gzip,lstmOnly:[mi.DEFAULT,mi.LSTM_ONLY].includes(u)&&!o.legacyLang}}})),M=(H,U,j,dt)=>C(Sn({id:dt,action:"initialize",payload:{langs:H,oem:U,config:j}})),z=(H="eng",U,j,dt)=>{if(d&&[mi.TESSERACT_ONLY,mi.TESSERACT_LSTM_COMBINED].includes(U))throw Error("Legacy model requested but code missing.");let mt=U||u;u=mt;let yt=j||h;h=yt;let zt=(typeof H=="string"?H.split("+"):H).filter($t=>!l.includes($t));return l.push(...zt),zt.length>0?S(zt,dt).then(()=>M(H,mt,yt,dt)):M(H,mt,yt,dt)},X=(H={},U)=>C(Sn({id:U,action:"setParameters",payload:{params:H}})),K=async(H,U={},j={text:!0},dt)=>C(Sn({id:dt,action:"recognize",payload:{image:await Tu(H),options:U,output:j}})),rt=async(H,U)=>{if(d)throw Error("`worker.detect` requires Legacy model, which was not loaded.");return C(Sn({id:U,action:"detect",payload:{image:await Tu(H)}}))},q=async()=>(p!==null&&(np(p),p=null),Promise.resolve());ip(p,({workerId:H,jobId:U,status:j,action:dt,data:mt})=>{let yt=`${dt}-${U}`;if(j==="resolve")Eu(`[${H}]: Complete ${U}`),c[yt].resolve({jobId:U,data:mt}),delete c[yt];else if(j==="reject")if(c[yt].reject(mt),delete c[yt],dt==="load"&&f(mt),a)a(mt);else throw Error(mt);else j==="progress"&&r({...mt,userJobId:U})});let ut={id:s,worker:p,load:L,writeText:N,readText:w,removeFile:P,FS:k,reinitialize:z,setParameters:X,recognize:K,detect:rt,terminate:q};return E().then(()=>S(n)).then(()=>M(n,t,i)).then(()=>v(ut)).catch(()=>{}),_}});var Pu=Me((xb,Iu)=>{"use strict";var Cu=zo(),rp=async(n,t,e)=>{let i=await Cu(t,1,e);return i.recognize(n).finally(async()=>{await i.terminate()})},ap=async(n,t)=>{let e=await Cu("osd",0,t);return e.detect(n).finally(async()=>{await e.terminate()})};Iu.exports={recognize:rp,detect:ap}});var Lu=Me((_b,Du)=>{"use strict";Du.exports={AFR:"afr",AMH:"amh",ARA:"ara",ASM:"asm",AZE:"aze",AZE_CYRL:"aze_cyrl",BEL:"bel",BEN:"ben",BOD:"bod",BOS:"bos",BUL:"bul",CAT:"cat",CEB:"ceb",CES:"ces",CHI_SIM:"chi_sim",CHI_TRA:"chi_tra",CHR:"chr",CYM:"cym",DAN:"dan",DEU:"deu",DZO:"dzo",ELL:"ell",ENG:"eng",ENM:"enm",EPO:"epo",EST:"est",EUS:"eus",FAS:"fas",FIN:"fin",FRA:"fra",FRK:"frk",FRM:"frm",GLE:"gle",GLG:"glg",GRC:"grc",GUJ:"guj",HAT:"hat",HEB:"heb",HIN:"hin",HRV:"hrv",HUN:"hun",IKU:"iku",IND:"ind",ISL:"isl",ITA:"ita",ITA_OLD:"ita_old",JAV:"jav",JPN:"jpn",KAN:"kan",KAT:"kat",KAT_OLD:"kat_old",KAZ:"kaz",KHM:"khm",KIR:"kir",KOR:"kor",KUR:"kur",LAO:"lao",LAT:"lat",LAV:"lav",LIT:"lit",MAL:"mal",MAR:"mar",MKD:"mkd",MLT:"mlt",MSA:"msa",MYA:"mya",NEP:"nep",NLD:"nld",NOR:"nor",ORI:"ori",PAN:"pan",POL:"pol",POR:"por",PUS:"pus",RON:"ron",RUS:"rus",SAN:"san",SIN:"sin",SLK:"slk",SLV:"slv",SPA:"spa",SPA_OLD:"spa_old",SQI:"sqi",SRP:"srp",SRP_LATN:"srp_latn",SWA:"swa",SWE:"swe",SYR:"syr",TAM:"tam",TEL:"tel",TGK:"tgk",TGL:"tgl",THA:"tha",TIR:"tir",TUR:"tur",UIG:"uig",UKR:"ukr",URD:"urd",UZB:"uzb",UZB_CYRL:"uzb_cyrl",VIE:"vie",YID:"yid"}});var Nu=Me((vb,Uu)=>{"use strict";Uu.exports={OSD_ONLY:"0",AUTO_OSD:"1",AUTO_ONLY:"2",AUTO:"3",SINGLE_COLUMN:"4",SINGLE_BLOCK_VERT_TEXT:"5",SINGLE_BLOCK:"6",SINGLE_LINE:"7",SINGLE_WORD:"8",CIRCLE_WORD:"9",SINGLE_CHAR:"10",SPARSE_TEXT:"11",SPARSE_TEXT_OSD:"12",RAW_LINE:"13"}});var Fu=Me((bb,Ou)=>{"use strict";jl();var op=nu(),cp=zo(),lp=Pu(),up=Lu(),hp=Fo(),dp=Nu(),{setLogging:fp}=Rr();Ou.exports={languages:up,OEM:hp,PSM:dp,createScheduler:op,createWorker:cp,setLogging:fp,...lp}});var ys,mr,xv,_v,vv,gr,$n,yn,Hd,Gd,cl,iw,bv,yv,Mv,hl,ll,sw,$d,Wd,ul,rw,hi=Ss(()=>{(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(ys||(ys={}));mr=class extends Error{constructor(t,e,i){super(t),this.message=t,this.code=e,this.data=i}},xv=n=>{var t,e;return n!=null&&n.androidBridge?"android":!((e=(t=n==null?void 0:n.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||e===void 0)&&e.bridge?"ios":"web"},_v=n=>{let t=n.CapacitorCustomPlatform||null,e=n.Capacitor||{},i=e.Plugins=e.Plugins||{},s=()=>t!==null?t.name:xv(n),r=()=>s()!=="web",a=h=>{let d=l.get(h);return!!(d!=null&&d.platforms.has(s())||o(h))},o=h=>{var d;return(d=e.PluginHeaders)===null||d===void 0?void 0:d.find(f=>f.name===h)},c=h=>n.console.error(h),l=new Map,u=(h,d={})=>{let f=l.get(h);if(f)return console.warn(`Capacitor plugin "${h}" already registered. Cannot register plugins twice.`),f.proxy;let v=s(),_=o(h),g,p=async()=>(!g&&v in d?g=typeof d[v]=="function"?g=await d[v]():g=d[v]:t!==null&&!g&&"web"in d&&(g=typeof d.web=="function"?g=await d.web():g=d.web),g),C=(k,S)=>{var M,z;if(_){let X=_==null?void 0:_.methods.find(K=>S===K.name);if(X)return X.rtype==="promise"?K=>e.nativePromise(h,S.toString(),K):(K,rt)=>e.nativeCallback(h,S.toString(),K,rt);if(k)return(M=k[S])===null||M===void 0?void 0:M.bind(k)}else{if(k)return(z=k[S])===null||z===void 0?void 0:z.bind(k);throw new mr(`"${h}" plugin is not implemented on ${v}`,ys.Unimplemented)}},L=k=>{let S,M=(...z)=>{let X=p().then(K=>{let rt=C(K,k);if(rt){let q=rt(...z);return S=q==null?void 0:q.remove,q}else throw new mr(`"${h}.${k}()" is not implemented on ${v}`,ys.Unimplemented)});return k==="addListener"&&(X.remove=async()=>S()),X};return M.toString=()=>`${k.toString()}() { [capacitor code] }`,Object.defineProperty(M,"name",{value:k,writable:!1,configurable:!1}),M},E=L("addListener"),N=L("removeListener"),w=(k,S)=>{let M=E({eventName:k},S).then(K=>K),z=async()=>{let K=await M;await N({eventName:k,callbackId:K})},X=new Promise(K=>M.then(()=>K({remove:z})));return X.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await z()},X},P=new Proxy({},{get(k,S){switch(S){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return _?w:E;case"removeListener":return N;default:return L(S)}}});return i[h]=P,l.set(h,{name:h,proxy:P,platforms:new Set([...Object.keys(d),..._?[v]:[]])}),P};return e.convertFileSrc||(e.convertFileSrc=h=>h),e.getPlatform=s,e.handleError=c,e.isNativePlatform=r,e.isPluginAvailable=a,e.registerPlugin=u,e.Exception=mr,e.DEBUG=!!e.DEBUG,e.isLoggingEnabled=!!e.isLoggingEnabled,e},vv=n=>n.Capacitor=_v(n),gr=vv(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),$n=gr.registerPlugin,yn=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,e){let i=!1;this.listeners[t]||(this.listeners[t]=[],i=!0),this.listeners[t].push(e);let r=this.windowListeners[t];r&&!r.registered&&this.addWindowListener(r),i&&this.sendRetainedArgumentsForEvent(t);let a=async()=>this.removeListener(t,e);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(let t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,e,i){let s=this.listeners[t];if(!s){if(i){let r=this.retainedEventArguments[t];r||(r=[]),r.push(e),this.retainedEventArguments[t]=r}return}s.forEach(r=>r(e))}hasListeners(t){var e;return!!(!((e=this.listeners[t])===null||e===void 0)&&e.length)}registerWindowListener(t,e){this.windowListeners[e]={registered:!1,windowEventName:t,pluginEventName:e,handler:i=>{this.notifyListeners(e,i)}}}unimplemented(t="not implemented"){return new gr.Exception(t,ys.Unimplemented)}unavailable(t="not available"){return new gr.Exception(t,ys.Unavailable)}async removeListener(t,e){let i=this.listeners[t];if(!i)return;let s=i.indexOf(e);s!==-1&&this.listeners[t].splice(s,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){let e=this.retainedEventArguments[t];e&&(delete this.retainedEventArguments[t],e.forEach(i=>{this.notifyListeners(t,i)}))}},Hd=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Gd=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),cl=class extends yn{async getCookies(){let t=document.cookie,e={};return t.split(";").forEach(i=>{if(i.length<=0)return;let[s,r]=i.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=Gd(s).trim(),r=Gd(r).trim(),e[s]=r}),e}async setCookie(t){try{let e=Hd(t.key),i=Hd(t.value),s=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",r=(t.path||"/").replace("path=",""),a=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${e}=${i||""}${s}; path=${r}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let t=document.cookie.split(";")||[];for(let e of t)document.cookie=e.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}},iw=$n("CapacitorCookies",{web:()=>new cl}),bv=async n=>new Promise((t,e)=>{let i=new FileReader;i.onload=()=>{let s=i.result;t(s.indexOf(",")>=0?s.split(",")[1]:s)},i.onerror=s=>e(s),i.readAsDataURL(n)}),yv=(n={})=>{let t=Object.keys(n);return Object.keys(n).map(s=>s.toLocaleLowerCase()).reduce((s,r,a)=>(s[r]=n[t[a]],s),{})},Mv=(n,t=!0)=>n?Object.entries(n).reduce((i,s)=>{let[r,a]=s,o,c;return Array.isArray(a)?(c="",a.forEach(l=>{o=t?encodeURIComponent(l):l,c+=`${r}=${o}&`}),c.slice(0,-1)):(o=t?encodeURIComponent(a):a,c=`${r}=${o}`),`${i}&${c}`},"").substr(1):null,hl=(n,t={})=>{let e=Object.assign({method:n.method||"GET",headers:n.headers},t),s=yv(n.headers)["content-type"]||"";if(typeof n.data=="string")e.body=n.data;else if(s.includes("application/x-www-form-urlencoded")){let r=new URLSearchParams;for(let[a,o]of Object.entries(n.data||{}))r.set(a,o);e.body=r.toString()}else if(s.includes("multipart/form-data")||n.data instanceof FormData){let r=new FormData;if(n.data instanceof FormData)n.data.forEach((o,c)=>{r.append(c,o)});else for(let o of Object.keys(n.data))r.append(o,n.data[o]);e.body=r;let a=new Headers(e.headers);a.delete("content-type"),e.headers=a}else(s.includes("application/json")||typeof n.data=="object")&&(e.body=JSON.stringify(n.data));return e},ll=class extends yn{async request(t){let e=hl(t,t.webFetchExtra),i=Mv(t.params,t.shouldEncodeUrlParams),s=i?`${t.url}?${i}`:t.url,r=await fetch(s,e),a=r.headers.get("content-type")||"",{responseType:o="text"}=r.ok?t:{};a.includes("application/json")&&(o="json");let c,l;switch(o){case"arraybuffer":case"blob":l=await r.blob(),c=await bv(l);break;case"json":c=await r.json();break;default:c=await r.text()}let u={};return r.headers.forEach((h,d)=>{u[d]=h}),{data:c,headers:u,status:r.status,url:r.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}},sw=$n("CapacitorHttp",{web:()=>new ll});(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})($d||($d={}));(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(Wd||(Wd={}));ul=class extends yn{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}},rw=$n("SystemBars",{web:()=>new ul})});var qd={};wo(qd,{AppWeb:()=>dl});var dl,Xd=Ss(()=>{hi();dl=class extends yn{constructor(){super(),this.handleVisibilityChange=()=>{let t={isActive:document.hidden!==!0};this.notifyListeners("appStateChange",t),document.hidden?this.notifyListeners("pause",null):this.notifyListeners("resume",null)},document.addEventListener("visibilitychange",this.handleVisibilityChange,!1)}exitApp(){throw this.unimplemented("Not implemented on web.")}async getInfo(){throw this.unimplemented("Not implemented on web.")}async getLaunchUrl(){return{url:""}}async getState(){return{isActive:document.hidden!==!0}}async minimizeApp(){throw this.unimplemented("Not implemented on web.")}async toggleBackButtonHandler(){throw this.unimplemented("Not implemented on web.")}async getAppLanguage(){return{value:navigator.language.split("-")[0].toLowerCase()}}}});var Yd={};wo(Yd,{ShareWeb:()=>pl});var pl,jd=Ss(()=>{hi();pl=class extends yn{async canShare(){return typeof navigator>"u"||!navigator.share?{value:!1}:{value:!0}}async share(t){if(typeof navigator>"u"||!navigator.share)throw this.unavailable("Share API not available in this browser");return await navigator.share({title:t.title,text:t.text,url:t.url}),{}}}});var Ui,_o,ml=Ss(()=>{(function(n){n.Documents="DOCUMENTS",n.Data="DATA",n.Library="LIBRARY",n.Cache="CACHE",n.External="EXTERNAL",n.ExternalStorage="EXTERNAL_STORAGE",n.ExternalCache="EXTERNAL_CACHE",n.LibraryNoCloud="LIBRARY_NO_CLOUD",n.Temporary="TEMPORARY"})(Ui||(Ui={}));(function(n){n.UTF8="utf8",n.ASCII="ascii",n.UTF16="utf16"})(_o||(_o={}))});var Qd={};wo(Qd,{FilesystemWeb:()=>vo});function Jd(n){let t=n.split("/").filter(i=>i!=="."),e=[];return t.forEach(i=>{i===".."&&e.length>0&&e[e.length-1]!==".."?e.pop():e.push(i)}),e.join("/")}function Ev(n,t){n=Jd(n),t=Jd(t);let e=n.split("/"),i=t.split("/");return n!==t&&e.every((s,r)=>s===i[r])}var vo,tf=Ss(()=>{hi();ml();vo=class n extends yn{constructor(){super(...arguments),this.DB_VERSION=1,this.DB_NAME="Disc",this._writeCmds=["add","put","delete"],this.downloadFile=async t=>{var e,i;let s=hl(t,t.webFetchExtra),r=await fetch(t.url,s),a;if(!t.progress)a=await r.blob();else if(!(r!=null&&r.body))a=new Blob;else{let c=r.body.getReader(),l=0,u=[],h=r.headers.get("content-type"),d=parseInt(r.headers.get("content-length")||"0",10);for(;;){let{done:_,value:g}=await c.read();if(_)break;u.push(g),l+=(g==null?void 0:g.length)||0;let p={url:t.url,bytes:l,contentLength:d};this.notifyListeners("progress",p)}let f=new Uint8Array(l),v=0;for(let _ of u)typeof _>"u"||(f.set(_,v),v+=_.length);a=new Blob([f.buffer],{type:h||void 0})}return{path:(await this.writeFile({path:t.path,directory:(e=t.directory)!==null&&e!==void 0?e:void 0,recursive:(i=t.recursive)!==null&&i!==void 0?i:!1,data:a})).uri,blob:a}}}readFileInChunks(t,e){throw this.unavailable("Method not implemented.")}async initDb(){if(this._db!==void 0)return this._db;if(!("indexedDB"in window))throw this.unavailable("This browser doesn't support IndexedDB");return new Promise((t,e)=>{let i=indexedDB.open(this.DB_NAME,this.DB_VERSION);i.onupgradeneeded=n.doUpgrade,i.onsuccess=()=>{this._db=i.result,t(i.result)},i.onerror=()=>e(i.error),i.onblocked=()=>{console.warn("db blocked")}})}static doUpgrade(t){let i=t.target.result;switch(t.oldVersion){default:i.objectStoreNames.contains("FileStorage")&&i.deleteObjectStore("FileStorage"),i.createObjectStore("FileStorage",{keyPath:"path"}).createIndex("by_folder","folder")}}async dbRequest(t,e){let i=this._writeCmds.indexOf(t)!==-1?"readwrite":"readonly";return this.initDb().then(s=>new Promise((r,a)=>{let l=s.transaction(["FileStorage"],i).objectStore("FileStorage")[t](...e);l.onsuccess=()=>r(l.result),l.onerror=()=>a(l.error)}))}async dbIndexRequest(t,e,i){let s=this._writeCmds.indexOf(e)!==-1?"readwrite":"readonly";return this.initDb().then(r=>new Promise((a,o)=>{let h=r.transaction(["FileStorage"],s).objectStore("FileStorage").index(t)[e](...i);h.onsuccess=()=>a(h.result),h.onerror=()=>o(h.error)}))}getPath(t,e){let i=e!==void 0?e.replace(/^[/]+|[/]+$/g,""):"",s="";return t!==void 0&&(s+="/"+t),e!==""&&(s+="/"+i),s}async clear(){(await this.initDb()).transaction(["FileStorage"],"readwrite").objectStore("FileStorage").clear()}async readFile(t){let e=this.getPath(t.directory,t.path),i=await this.dbRequest("get",[e]);if(i===void 0)throw Error("File does not exist.");return{data:i.content?i.content:""}}async writeFile(t){let e=this.getPath(t.directory,t.path),i=t.data,s=t.encoding,r=t.recursive,a=await this.dbRequest("get",[e]);if(a&&a.type==="directory")throw Error("The supplied path is a directory.");let o=e.substr(0,e.lastIndexOf("/"));if(await this.dbRequest("get",[o])===void 0){let h=o.indexOf("/",1);if(h!==-1){let d=o.substr(h);await this.mkdir({path:d,directory:t.directory,recursive:r})}}if(!s&&!(i instanceof Blob)&&(i=i.indexOf(",")>=0?i.split(",")[1]:i,!this.isBase64String(i)))throw Error("The supplied data is not valid base64 content.");let l=Date.now(),u={path:e,folder:o,type:"file",size:i instanceof Blob?i.size:i.length,ctime:l,mtime:l,content:i};return await this.dbRequest("put",[u]),{uri:u.path}}async appendFile(t){let e=this.getPath(t.directory,t.path),i=t.data,s=t.encoding,r=e.substr(0,e.lastIndexOf("/")),a=Date.now(),o=a,c=await this.dbRequest("get",[e]);if(c&&c.type==="directory")throw Error("The supplied path is a directory.");if(await this.dbRequest("get",[r])===void 0){let h=r.indexOf("/",1);if(h!==-1){let d=r.substr(h);await this.mkdir({path:d,directory:t.directory,recursive:!0})}}if(!s&&!this.isBase64String(i))throw Error("The supplied data is not valid base64 content.");if(c!==void 0){if(c.content instanceof Blob)throw Error("The occupied entry contains a Blob object which cannot be appended to.");c.content!==void 0&&!s?i=btoa(atob(c.content)+atob(i)):i=c.content+i,o=c.ctime}let u={path:e,folder:r,type:"file",size:i.length,ctime:o,mtime:a,content:i};await this.dbRequest("put",[u])}async deleteFile(t){let e=this.getPath(t.directory,t.path);if(await this.dbRequest("get",[e])===void 0)throw Error("File does not exist.");if((await this.dbIndexRequest("by_folder","getAllKeys",[IDBKeyRange.only(e)])).length!==0)throw Error("Folder is not empty.");await this.dbRequest("delete",[e])}async mkdir(t){let e=this.getPath(t.directory,t.path),i=t.recursive,s=e.substr(0,e.lastIndexOf("/")),r=(e.match(/\//g)||[]).length,a=await this.dbRequest("get",[s]),o=await this.dbRequest("get",[e]);if(r===1)throw Error("Cannot create Root directory");if(o!==void 0)throw Error("Current directory does already exist.");if(!i&&r!==2&&a===void 0)throw Error("Parent directory must exist");if(i&&r!==2&&a===void 0){let u=s.substr(s.indexOf("/",1));await this.mkdir({path:u,directory:t.directory,recursive:i})}let c=Date.now(),l={path:e,folder:s,type:"directory",size:0,ctime:c,mtime:c};await this.dbRequest("put",[l])}async rmdir(t){let{path:e,directory:i,recursive:s}=t,r=this.getPath(i,e),a=await this.dbRequest("get",[r]);if(a===void 0)throw Error("Folder does not exist.");if(a.type!=="directory")throw Error("Requested path is not a directory");let o=await this.readdir({path:e,directory:i});if(o.files.length!==0&&!s)throw Error("Folder is not empty");for(let c of o.files){let l=`${e}/${c.name}`;(await this.stat({path:l,directory:i})).type==="file"?await this.deleteFile({path:l,directory:i}):await this.rmdir({path:l,directory:i,recursive:s})}await this.dbRequest("delete",[r])}async readdir(t){let e=this.getPath(t.directory,t.path),i=await this.dbRequest("get",[e]);if(t.path!==""&&i===void 0)throw Error("Folder does not exist.");let s=await this.dbIndexRequest("by_folder","getAllKeys",[IDBKeyRange.only(e)]);return{files:await Promise.all(s.map(async a=>{let o=await this.dbRequest("get",[a]);return o===void 0&&(o=await this.dbRequest("get",[a+"/"])),{name:a.substring(e.length+1),type:o.type,size:o.size,ctime:o.ctime,mtime:o.mtime,uri:o.path}}))}}async getUri(t){let e=this.getPath(t.directory,t.path),i=await this.dbRequest("get",[e]);return i===void 0&&(i=await this.dbRequest("get",[e+"/"])),{uri:(i==null?void 0:i.path)||e}}async stat(t){let e=this.getPath(t.directory,t.path),i=await this.dbRequest("get",[e]);if(i===void 0&&(i=await this.dbRequest("get",[e+"/"])),i===void 0)throw Error("Entry does not exist.");return{name:i.path.substring(e.length+1),type:i.type,size:i.size,ctime:i.ctime,mtime:i.mtime,uri:i.path}}async rename(t){await this._copy(t,!0)}async copy(t){return this._copy(t,!1)}async requestPermissions(){return{publicStorage:"granted"}}async checkPermissions(){return{publicStorage:"granted"}}async _copy(t,e=!1){let{toDirectory:i}=t,{to:s,from:r,directory:a}=t;if(!s||!r)throw Error("Both to and from must be provided");i||(i=a);let o=this.getPath(a,r),c=this.getPath(i,s);if(o===c)return{uri:c};if(Ev(o,c))throw Error("To path cannot contain the from path");let l;try{l=await this.stat({path:s,directory:i})}catch{let v=s.split("/");v.pop();let _=v.join("/");if(v.length>0&&(await this.stat({path:_,directory:i})).type!=="directory")throw new Error("Parent directory of the to path is a file")}if(l&&l.type==="directory")throw new Error("Cannot overwrite a directory with a file");let u=await this.stat({path:r,directory:a}),h=async(f,v,_)=>{let g=this.getPath(i,f),p=await this.dbRequest("get",[g]);p.ctime=v,p.mtime=_,await this.dbRequest("put",[p])},d=u.ctime?u.ctime:Date.now();switch(u.type){case"file":{let f=await this.readFile({path:r,directory:a});e&&await this.deleteFile({path:r,directory:a});let v;!(f.data instanceof Blob)&&!this.isBase64String(f.data)&&(v=_o.UTF8);let _=await this.writeFile({path:s,directory:i,data:f.data,encoding:v});return e&&await h(s,d,u.mtime),_}case"directory":{if(l)throw Error("Cannot move a directory over an existing object");try{await this.mkdir({path:s,directory:i,recursive:!1}),e&&await h(s,d,u.mtime)}catch{}let f=(await this.readdir({path:r,directory:a})).files;for(let v of f)await this._copy({from:`${r}/${v.name}`,to:`${s}/${v.name}`,directory:a,toDirectory:i},e);e&&await this.rmdir({path:r,directory:a})}}return{uri:c}}isBase64String(t){try{return btoa(atob(t))==t}catch{return!1}}};vo._debug=!0});var Fi=["sys_exercicios","sys_treinos","sys_versoes","sys_ficha_itens","log_treinos","log_series","log_checkin","log_cardio","log_corporal","log_avaliacoes"];function vl(n="workoutpro"){let t,e=()=>t||(t=new Promise((s,r)=>{let a=indexedDB.open(n,1);a.onupgradeneeded=()=>a.result.createObjectStore("kv"),a.onsuccess=()=>s(a.result),a.onerror=()=>r(a.error)})),i=async(s,r)=>{let a=await e();return new Promise((o,c)=>{let l=a.transaction("kv",s),u=l.objectStore("kv"),h;try{h=r(u)}catch(d){c(d);return}l.oncomplete=()=>o(h&&h.result!==void 0?h.result:void 0),l.onerror=()=>c(l.error),l.onabort=()=>c(l.error)})};return{async load(){let s=await e();return new Promise((r,a)=>{let o=s.transaction("kv","readonly"),c=o.objectStore("kv"),l=c.getAllKeys(),u=c.getAll();o.oncomplete=()=>{let h={};l.result.forEach((d,f)=>{h[d]=u.result[f]}),r(h)},o.onerror=()=>a(o.error)})},save(s,r){return i("readwrite",a=>a.put(r,s))},async clear(){return i("readwrite",s=>s.clear())}}}function bl(n){let t={},e={},i=!1,s=new Set,r=null,a=Promise.resolve();function o(){let u=[...s];s.clear(),clearTimeout(r),r=null;let h=a.catch(()=>{}).then(async()=>{for(let d=0;d<u.length;d++)try{await n.save(u[d],u[d]==="_settings"?e:t[u[d]])}catch(f){throw u.slice(d).forEach(v=>s.add(v)),r||(r=setTimeout(o,2e3)),f}});return a=h,h}function c(u){s.add(u),r||(r=setTimeout(o,150))}let l={async init(){let u=await n.load();for(let h of Fi)t[h]=Array.isArray(u[h])?u[h]:[];return Object.assign(e,u._settings||{}),i=!0,l},isReady:()=>i,t:u=>{if(!t[u])throw new Error("Tabela desconhecida: "+u);return t[u]},add(u,h){return l.t(u).push(h),c(u),h},addMany(u,h){if(h.length){let d=l.t(u);for(let f of h)d.push(f);c(u)}return h},update(u,h,d){let f=l.t(u).find(v=>v.id===h);return f&&(Object.assign(f,d),c(u)),f||null},replace(u,h){t[u]=h,c(u)},changed(u){c(u)},getSetting:(u,h=null)=>u in e?e[u]:h,setSetting(u,h){e[u]=h,c("_settings")},flush:o,exportAll(){let u={};for(let h of Fi)u[h]=t[h];return{app:"WorkoutPro",schema:3,exportedAt:new Date().toISOString(),data:u,settings:{...e,geminiKey:void 0}}},importAll(u,h="replace"){if(!u||u.app!=="WorkoutPro"||!u.data)throw new Error("Arquivo n\xE3o \xE9 um backup do WorkoutPro.");if(h==="replace")for(let f of Fi)t[f]=[];let d=0;for(let f of Fi){let v=Array.isArray(u.data[f])?u.data[f]:[],_=new Set(t[f].map(g=>g.id));for(let g of v)_.has(g.id)||(t[f].push(g),_.add(g.id),d++);c(f)}return{added:d}},async wipe(){for(let u of Fi)t[u]=[];for(let u of Object.keys(e))delete e[u];s.clear(),clearTimeout(r),r=null,await a,await n.clear()},counts(){let u={};for(let h of Fi)u[h]=t[h].length;return u}};return l}function Gt(n){return n?String(n).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim():""}function De(n=""){let t=globalThis.crypto,e=t&&t.randomUUID?t.randomUUID():Math.random().toString(16).slice(2)+Date.now().toString(16);return n+e.replace(/-/g,"").substring(0,8)}function $(n){return String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}var Ze=n=>Math.round(n*10)/10,yl=(n,t,e)=>Math.max(t,Math.min(e,n)),St=(n,t=0)=>{let e=parseFloat(String(n??"").replace(",","."));return Number.isFinite(e)?e:t},Ot=(n,t=0)=>{let e=parseInt(n,10);return Number.isFinite(e)?e:t},_r=1440*60*1e3;function Mn(n){if(n==null||n==="")return null;if(n instanceof Date)return isNaN(n.getTime())?null:n;if(typeof n=="number"){let s=new Date(n);return isNaN(s.getTime())?null:s}let t=String(n).trim(),e=t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);if(e){let s=new Date(+e[3],+e[2]-1,+e[1],+(e[4]||0),+(e[5]||0),+(e[6]||0));return isNaN(s.getTime())?null:s}if(e=t.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})[ ](\d{1,2}):(\d{2})(?::(\d{2}))?$/),e){let s=new Date(+e[1],+e[2]-1,+e[3],+e[4],+e[5],+(e[6]||0));return isNaN(s.getTime())?null:s}let i=new Date(t);return isNaN(i.getTime())?null:i}var ws=n=>{let t=new Date(n);return t.setHours(0,0,0,0),t},Ne=n=>{let t=Mn(n);return t?`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`:""},ki=n=>{let t=Mn(n);return t?`${String(t.getDate()).padStart(2,"0")}/${String(t.getMonth()+1).padStart(2,"0")}`:""};function vr(n,t){return Math.round((ws(t).getTime()-ws(n).getTime())/_r)}function Ie(n){return String(n||"").toUpperCase().includes("AQUEC")}function Es(n){if(!n)return 100;let t=parseFloat(n.sono)||7,e=parseFloat(n.dor)||1,i=parseFloat(n.estresse)||1,s=parseFloat(n.humor)||3,r=parseFloat(n.alim)||2,a=100-((e-1)*7+(i-1)*6+(r===1?10:0)+(s<3?5:0));return a+=t<6?-15:t>=8?5:0,yl(Math.round(a),10,100)}var Dn={calcE1RM(n,t){return!n||!t||t<=0?0:t===1?n:n*(1+t/30)},filtrarTrabalho(n){return n.filter(t=>!Ie(t.tipo)&&t.carga>0&&t.reps>0)},analisarHistorico(n){let t=this.filtrarTrabalho(n),e=0,i=0,s=0;return t.forEach(r=>{let a=this.calcE1RM(r.carga,r.reps),o=r.carga*r.reps;r.carga>e&&(e=r.carga),a>i&&(i=a),o>s&&(s=o)}),{maxCarga:e,maxE1RM:i,maxVol:s}},avaliarSessaoAtual(n,t,e){let i=this.filtrarTrabalho(n);if(i.length===0)return{error:"Sem dados de trabalho"};let s=i.every(_=>_.reps>=e),r=0,a=this.calcE1RM(i[0].carga,i[0].reps),o=this.calcE1RM(i[i.length-1].carga,i[i.length-1].reps);i.length>1&&a>0&&(r=Math.max(0,1-o/a));let c=[],l=0,u=0,h=0,d=0,f=0;i.forEach(_=>{let g=this.calcE1RM(_.carga,_.reps),p=_.carga*_.reps;l+=g,_.carga>d&&(d=_.carga),g>f&&(f=g),_.rir!==null&&_.rir!==void 0&&_.rir!==""&&!isNaN(_.rir)&&(u+=parseInt(_.rir,10),h++),t.maxCarga>0&&_.carga>t.maxCarga&&!c.includes("CARGA")&&c.push("CARGA"),t.maxE1RM>0&&g>t.maxE1RM&&!c.includes("1RM")&&c.push("1RM"),t.maxVol>0&&p>t.maxVol&&!c.includes("VOLUME")&&c.push("VOLUME")}),l=l/i.length;let v=h>0?u/h:null;return{doubleProgressionHit:s,dropOff:r,avgE1RM:l,avgRIR:v,prsBatidos:c,maxCargaSessao:d,maxE1RMSessao:f}},calcularConfidence(n,t){if(n.error)return{score:0,text:"Dados insuficientes",cor:"text-neutral-500"};let e=0,i=[];n.doubleProgressionHit?(e+=40,i.push("Alvo de reps atingido")):i.push("Buscando topo das reps"),n.avgRIR!==null?n.avgRIR>=2?(e+=20,i.push("RIR excelente")):n.avgRIR>=1?(e+=10,i.push("RIR moderado")):i.push("Fadiga alta (Falha)"):e+=10;let s=100;t&&t.avgE1RM>0?(s=n.avgE1RM/t.avgE1RM*100,s>102?(e+=20,i.push("For\xE7a subiu")):s>=98?(e+=10,i.push("For\xE7a est\xE1vel")):i.push("For\xE7a caiu hoje")):e+=10,n.dropOff<=.05?(e+=20,i.push("Drop-off nulo/baixo")):n.dropOff<=.15?(e+=10,i.push("Drop-off normal")):i.push("Drop-off acentuado (>15%)"),e=Math.min(100,Math.max(0,e));let r="MUITO ALTA",a="text-green-500";return e<40?(r="BAIXA",a="text-red-500"):e<65?(r="MODERADA",a="text-yellow-500"):e<85&&(r="ALTA",a="text-blue-400"),{score:e,text:r,cor:a,explicacao:i,perfIndex:s,dropOffPerc:Math.round(n.dropOff*100)}}},Pn={WEIGHT_PRIMARY:1,WEIGHT_SECONDARY:.4,REGIONS:{PEITO:["Peitoral","Peitoral Superior"],COSTAS:["Dorsal","Lombares"],OMBROS:["Ombro Anterior","Deltoide Lateral","Posterior Ombro"],BRA\u00C7OS:["Tr\xEDceps","B\xEDceps"],PERNAS:["Quadr\xEDceps","Posterior Coxa","Gl\xFAteos","Panturrilha"],CORE:["Abd\xF4men","Obl\xEDquo"]},VOLUME_LANDMARKS:{Peitoral:{MV:6,MEV:10,MAV:16,MRV:22},"Peitoral Superior":{MV:4,MEV:8,MAV:14,MRV:20},Dorsal:{MV:6,MEV:10,MAV:18,MRV:24},Lombares:{MV:4,MEV:6,MAV:12,MRV:16},"Deltoide Lateral":{MV:6,MEV:8,MAV:18,MRV:26},"Ombro Anterior":{MV:0,MEV:0,MAV:8,MRV:12},"Posterior Ombro":{MV:6,MEV:8,MAV:16,MRV:22},Quadr\u00EDceps:{MV:6,MEV:8,MAV:16,MRV:20},"Posterior Coxa":{MV:4,MEV:6,MAV:14,MRV:18},Gl\u00FAteos:{MV:0,MEV:4,MAV:12,MRV:16},Panturrilha:{MV:6,MEV:8,MAV:16,MRV:22},B\u00EDceps:{MV:4,MEV:8,MAV:14,MRV:20},Tr\u00EDceps:{MV:4,MEV:6,MAV:14,MRV:18},Abd\u00F4men:{MV:0,MEV:4,MAV:12,MRV:18}},DEFAULT_LANDMARK:{MV:4,MEV:8,MAV:14,MRV:20},EXERCISE_PROFILES:{"supino reto":{pri:["Peitoral"],sec:["Tr\xEDceps","Ombro Anterior"]},"supino inclinando":{pri:["Peitoral Superior"],sec:["Tr\xEDceps","Ombro Anterior"]},"supino inclinado":{pri:["Peitoral Superior"],sec:["Tr\xEDceps","Ombro Anterior"]},"peck deck voador":{pri:["Peitoral"],sec:["Ombro Anterior"]},desenvolvimento:{pri:["Ombro Anterior"],sec:["Tr\xEDceps","Deltoide Lateral"]},"elevacao lateral":{pri:["Deltoide Lateral"],sec:[]},"crucifixo invertido":{pri:["Posterior Ombro"],sec:["Dorsal"]},"puxada alta neutra":{pri:["Dorsal"],sec:["B\xEDceps","Posterior Ombro"]},"remada maquina":{pri:["Dorsal"],sec:["B\xEDceps","Posterior Ombro"]},"pull down":{pri:["Dorsal"],sec:["Tr\xEDceps"]},"rosca direta w":{pri:["B\xEDceps"],sec:[]},"rosca scott":{pri:["B\xEDceps"],sec:[]},"rosca direta inclinada no banco":{pri:["B\xEDceps"],sec:[]},"triceps na polia":{pri:["Tr\xEDceps"],sec:[]},"triceps testa polia ou barra":{pri:["Tr\xEDceps"],sec:[]},"triceps frances":{pri:["Tr\xEDceps"],sec:[]},"agachamento no smith":{pri:["Quadr\xEDceps"],sec:["Gl\xFAteos","Posterior Coxa"]},"leg press":{pri:["Quadr\xEDceps"],sec:["Gl\xFAteos"]},"cadeira extensora":{pri:["Quadr\xEDceps"],sec:[]},afundo:{pri:["Quadr\xEDceps"],sec:["Gl\xFAteos"]},"mesa flexora":{pri:["Posterior Coxa"],sec:[]},"cadeira flexora":{pri:["Posterior Coxa"],sec:[]},stiff:{pri:["Posterior Coxa"],sec:["Lombares","Gl\xFAteos"]},"panturrilha em pe":{pri:["Panturrilha"],sec:[]},"panturrilha sentado":{pri:["Panturrilha"],sec:[]},"abd supra curtinho":{pri:["Abd\xF4men"],sec:[]},"abd obliquo":{pri:["Abd\xF4men"],sec:[]},"banco romano":{pri:["Lombares"],sec:["Gl\xFAteos","Posterior Coxa"]},"super man":{pri:["Lombares"],sec:["Gl\xFAteos"]}}};function Ml(n){let t=Pn.EXERCISE_PROFILES;if(t[n])return t[n];let e=n.replace(/\s+/g,"");for(let s in t)if(s.replace(/\s+/g,"")===e)return t[s];let i=null;for(let s in t)n.startsWith(s+" ")&&(!i||s.length>i.length)&&(i=s);return i?t[i]:null}var Eo={calcEffectiveSetScore(n){if(Ie(n.tipo))return 0;if(n.rir===null||n.rir===void 0||n.rir==="")return 1;let t=parseInt(n.rir,10);return isNaN(t)||t<=1?1:t===2?.8:t===3?.6:.4},getActivationProfile(n,t){return Ml(n)||{pri:[t||"Outros"],sec:[]}},processWeeklyHypertrophy(n,t){let e={muscles:{},exercises:{},regions:{},confianca:{totalSeries:n.length,seriesComRIR:0}};for(let r in Pn.REGIONS)e.regions[r]=0;let i=r=>(e.muscles[r]||(e.muscles[r]={priVol:0,secVol:0,total:0,freqDays:new Set}),e.muscles[r]),s=(r,a)=>{for(let o in Pn.REGIONS)Pn.REGIONS[o].includes(r)&&(e.regions[o]+=a)};return n.forEach(r=>{let a=Gt(r.nomeEx),o=t[r.idExercicio]||t[a]||"Outros",c=this.calcEffectiveSetScore(r);if(c<=0)return;r.rir!==null&&r.rir!==void 0&&r.rir!==""&&e.confianca.seriesComRIR++;let l=this.getActivationProfile(a,o),u;if(r.timestamp){let d=new Date(r.timestamp);u=isNaN(d)?String(r.idSessao||"Legado"):`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`}else u=String(r.idSessao||"Legado");let h=r.idExercicio||a;e.exercises[h]||(e.exercises[h]={nome:r.nomeEx,volEf:0}),e.exercises[h].volEf+=c,l.pri.forEach(d=>{let f=i(d),v=c*Pn.WEIGHT_PRIMARY;f.priVol+=v,f.total+=v,f.freqDays.add(u),s(d,v)}),l.sec.forEach(d=>{let f=i(d),v=c*Pn.WEIGHT_SECONDARY;f.secVol+=v,f.total+=v,f.secVol>=2&&f.freqDays.add(u),s(d,v)})}),e}},In={MathUtils:{average(n){return!n||n.length===0?0:n.reduce((t,e)=>t+e,0)/n.length},linearRegression(n){let t=n.length;if(t<2)return{slope:0,intercept:n[0]||0};let e=0,i=0,s=0,r=0;for(let c=0;c<t;c++)e+=c,i+=n[c],s+=c*n[c],r+=c*c;let a=(t*s-e*i)/(t*r-e*e),o=(i-a*e)/t;return{slope:a,intercept:o}}},ConfidenceEngine:{evaluate(n,t,e){let i=0;return n<3?{score:0,level:"INSUFICIENTE"}:(n>=12?i+=50:n>=6?i+=30:i+=10,t&&(i+=30),e&&(i+=20),i<30?{score:i,level:"BAIXA"}:i<60?{score:i,level:"MODERADA"}:i<85?{score:i,level:"ALTA"}:{score:i,level:"MUITO ALTA"})}},PredictionEngine:{predict(n,t){if(n.length<4)return null;let e=In.MathUtils,i=e.linearRegression(n),s=n.length-1+t,r=i.intercept+i.slope*s,a=e.average(n),c=n.reduce((u,h)=>u+Math.abs(h-a),0)/n.length*.5,l=u=>Math.round(u*10)/10;return{value:l(r),min:l(r-c),max:l(r+c),trend:i.slope>.1?"POSITIVA":i.slope<-.1?"NEGATIVA":"EST\xC1VEL"}}},PlateauDetector:{analyze(n,t){if(n.length<5)return{status:"\u{1F7E2} Amostra insuficiente",code:0};let i=In.MathUtils,s=n.slice(-6),r=i.linearRegression(s),a=i.average(s),o=a>0?r.slope/a*100:0;return o>1.2?{status:"\u{1F7E2} Em evolu\xE7\xE3o consistente",code:0}:o>=-1&&o<=1.2?t<60?{status:"\u{1F7E1} Poss\xEDvel estagna\xE7\xE3o induzida por fadiga sist\xEAmica/m\xE1 recupera\xE7\xE3o.",code:1}:{status:"\u{1F7E0} Plat\xF4 Prov\xE1vel (Estagna\xE7\xE3o confirmada com recupera\xE7\xE3o adequada).",code:2}:t<60?{status:"\u{1F534} Regress\xE3o por exaust\xE3o (Fadiga alta detectada).",code:3}:{status:"\u{1F534} Regress\xE3o t\xE9cnica confirmada.",code:4}}},InsightEngine:{generateGlobalInsights(n,t,e){let i=[],s=0,r=0;for(let a in n.muscles)s+=n.muscles[a].total;if(t)for(let a in t.muscles)r+=t.muscles[a].total;return r>0&&s>r*1.25&&e<60&&i.push({type:"ALERTA",recommendation:"Considere reduzir o volume de treino na pr\xF3xima semana (Deload).",reason:`Seu volume efetivo subiu mais de 25% abruptamente, coincidindo com um Readiness baixo (${e}%).`,evidence:"Volume Efetivo vs. Recovery Score (Check-in).",confidence:"ALTA",period:"Per\xEDodo anterior vs. atual"}),r>0&&s<r*.9&&e>=85&&i.push({type:"OPORTUNIDADE",recommendation:"Margem segura para aumentar volume ou carga.",reason:`Seu volume caiu, mas sua recupera\xE7\xE3o est\xE1 excelente (${e}%). O corpo est\xE1 supercompensado.`,evidence:"Redu\xE7\xE3o de Volume vs. Prontid\xE3o Alta.",confidence:"MODERADA",period:"Per\xEDodo anterior vs. atual"}),i.length===0&&i.push({type:"EST\xC1VEL",recommendation:"Mantenha a progress\xE3o planejada da ficha.",reason:"Nenhuma anomalia de estagna\xE7\xE3o sist\xEAmica ou excesso de volume foi detectada.",evidence:"Equil\xEDbrio entre Volume Efetivo e Recupera\xE7\xE3o.",confidence:"ALTA",period:"Per\xEDodo selecionado"}),i},generateExerciseInsight(n,t,e){let i=Dn.filtrarTrabalho(t);if(i.length<5)return null;let s={};i.forEach(o=>{(s[o.idSessao]=s[o.idSessao]||[]).push(Dn.calcE1RM(o.carga,o.reps))});let r=In.MathUtils,a=Object.keys(s).map(o=>r.average(s[o]));return{nomeExercicio:n,platInfo:In.PlateauDetector.analyze(a,e),prediction:In.PredictionEngine.predict(a,2),confidence:In.ConfidenceEngine.evaluate(a.length,i.some(o=>o.rir!==null&&o.rir!==void 0),!0)}}}},Sl={auditDatabase(n){let t=n.sys_exercicios,e=n.log_series,i={healthScore:100,issues:[],stats:{totalSeries:e.length,totalSessoes:n.log_treinos.length,orfansSeries:0,invalidRIR:0,invalidReps:0,missingTaxonomy:0}},s=new Set(t.map(c=>String(c.id))),r=new Set(t.map(c=>Gt(c.nome)));for(let c of e){!s.has(String(c.idExercicio))&&!r.has(Gt(c.ex))&&i.stats.orfansSeries++;let l=parseInt(c.reps,10);(isNaN(l)||l<0||l>200)&&i.stats.invalidReps++,c.rir!==null&&c.rir!==void 0&&c.rir!==""&&(isNaN(c.rir)||c.rir<0||c.rir>10)&&i.stats.invalidRIR++}let a=t.filter(c=>String(c.status||"ATIVO").toUpperCase()==="ATIVO");for(let c of a)Ml(Gt(c.nome))||i.stats.missingTaxonomy++;if(i.stats.totalSeries>0){let c=(i.stats.orfansSeries+i.stats.invalidReps+i.stats.invalidRIR)/i.stats.totalSeries;i.healthScore-=Math.round(c*500)}a.length>0&&(i.healthScore-=Math.round(i.stats.missingTaxonomy/a.length*20)),i.healthScore=Math.max(0,Math.min(100,i.healthScore));let o=i.stats;return o.orfansSeries>0&&i.issues.push(`${o.orfansSeries} s\xE9ries referenciam exerc\xEDcios exclu\xEDdos/inexistentes.`),o.invalidReps>0&&i.issues.push(`${o.invalidReps} s\xE9ries possuem repeti\xE7\xF5es negativas ou absurdas.`),o.invalidRIR>0&&i.issues.push(`${o.invalidRIR} s\xE9ries possuem RIR fora da escala (0-10).`),o.missingTaxonomy>0&&i.issues.push(`${o.missingTaxonomy} exerc\xEDcios ativos usam o grupo da ficha como m\xFAsculo prim\xE1rio (sem perfil de sinergia).`),i.issues.length===0&&i.issues.push("Nenhuma anomalia cr\xEDtica detectada."),i}};var bf=80,br=(n,t)=>ws(new Date(n.getTime()-(t-1)*_r)),yf=48*3600*1e3;function Mf(n){let t=String(n??"").trim().match(/^(\d+)\s*[xX×]\s*(\d+)(?:\s*[-–]\s*(\d+))?/);if(!t)return{sets:3,repsMin:8,repsMax:10};let e=Ot(t[1],3)||3,i=Ot(t[2],10)||10,s=t[3]?Ot(t[3],i):i;return{sets:e,repsMin:Math.min(i,s),repsMax:Math.max(i,s)}}function yr(n,t=()=>new Date){let e=F=>n.t(F),i=F=>F.filter(b=>String(b.status||"ATIVO").toUpperCase()==="ATIVO"),s=(F,b="data")=>F.map(x=>({r:x,d:Mn(x[b])})).filter(x=>x.d).sort((x,I)=>x.d-I.d);function r(){let F=s(e("log_checkin"));return F.length?F[F.length-1].r:null}function a(){let F=r();return F&&t()-Mn(F.data)<=yf?F:null}function o(){let F=s(e("log_corporal")).filter(b=>St(b.r.peso)>0);return F.length?St(F[F.length-1].r.peso):bf}function c(){let F={};for(let b of e("sys_exercicios"))F[b.id]=b.grupo,F[Gt(b.nome)]=b.grupo;return F}function l(){let F={};for(let b of e("log_treinos")){let x=Mn(b.data);x&&(F[b.id]={...b,d:x})}return F}let u=F=>({idSerie:F.id,idSessao:F.idSessao,nomeEx:String(F.ex||"").trim(),carga:St(F.carga),reps:Ot(F.reps),rir:F.rir===""||F.rir===void 0?null:F.rir,idExercicio:F.idExercicio,timestamp:F.timestamp||null,tipo:F.tipo||"TRABALHO"});function h(){return i(e("sys_treinos")).map(F=>String(F.letra).trim().toUpperCase()).sort()}function d(){let F=t(),b=h(),x=c(),I=l(),D=br(F,7),W=br(F,30),G=a(),ot=Es(G),ht=G&&parseFloat(G.sono)||7,J=new Set,pt=new Set,ft={},vt=null;for(let Q in I){let it=I[Q];it.d>=D&&J.add(Q),it.d>=W&&pt.add(Ne(it.d));let et=String(it.tr||"").toUpperCase().trim();et&&(!ft[et]||it.d>ft[et])&&(ft[et]=it.d),(!vt||it.d>vt.d)&&(vt=it)}let m=0,y={};for(let Q of e("log_series")){if(Ie(Q.tipo))continue;let it=I[Q.idSessao];if(!it)continue;J.has(Q.idSessao)&&(m+=St(Q.carga)*St(Q.reps));let et=x[Q.idExercicio]||x[Gt(Q.ex)]||"Outros";(!y[et]||it.d>y[et])&&(y[et]=it.d)}let A={};for(let Q in y){let it=Math.max(0,Math.round((F-y[Q])/36e5));it>240||(A[Q]={horas:it,classe:it<24?"bg-red-950/60 text-red-400 border-red-500/50":it<48?"bg-yellow-950/60 text-yellow-400 border-yellow-500/50":"bg-green-950/60 text-green-400 border-green-500/50",estado:it<24?"Fadiga Aguda":it<48?"Recuperando":"Pronto"})}let O=vt?String(vt.tr||"").toUpperCase().trim():null,R=b[0]||null;O&&b.includes(O)&&(R=b[(b.indexOf(O)+1)%b.length]);let V=b.map(Q=>{let it=ft[Q],et=null,nt="Nunca executada";return it&&(et=vr(it,F),nt=et<=0?"Hoje":et===1?"Ontem":`H\xE1 ${et} dias`),{letra:Q,isProximo:Q===R,diasAtras:et,textoStatus:nt}});return{volume:Math.round(m).toLocaleString("pt-BR"),foco:pt.size,treinos:b,fichasInfo:V,semFichas:b.length===0,readiness:ot,checkinRecente:!!G,missoes:{treinosSemana:J.size,ultimoSono:ht},descansoMuscular:A}}function f(F){return n.add("log_checkin",{id:De("CK_"),data:t().toISOString(),sono:St(F.sono,7),dor:Ot(F.dor,1),estresse:Ot(F.estresse,1),humor:Ot(F.humor,3),alim:Ot(F.alimentacao??F.alim,2)}),!0}function v(F){try{return n.add("log_cardio",{id:De("CAR_"),data:t().toISOString(),tipo:String(F.tipo||"Corrida"),dist:St(F.distancia),tempo:St(F.tempo),kcal:St(F.kcal),paceMedio:String(F.paceMedio||""),paceMax:String(F.paceMax||""),vo2:St(F.vo2)}),{sucesso:!0}}catch(b){return{sucesso:!1,erro:b.message}}}function _(F){return n.add("log_corporal",{id:De("CP_"),data:t().toISOString(),peso:St(F.peso),foto:F.linkFoto||""}),!0}let g=["SUPINO","AGACHAMENTO","TERRA","LEG PRESS"];function p(F){let b=F!=null?Ot(F,7):7,x=t(),I=b>0?br(x,b):new Date(0),D=b>0?br(x,2*b):null,W=c(),G=l(),ot={};for(let Nt of e("sys_exercicios"))ot[Nt.id]=Nt,ot[Gt(Nt.nome)]=Nt;let ht=0,J=0,pt=null,ft=new Set,vt=new Set,m=0,y=new Date(x.getTime()-14*_r);for(let Nt in G){let Dt=G[Nt];(!pt||Dt.d<pt)&&(pt=Dt.d);let be=/Falha|Pesado/.test(String(Dt.rpe));Dt.d>=y&&be&&m++,Dt.d>=I?(ft.add(Nt),ht+=St(Dt.dur),J+=St(Dt.kcal)):D&&Dt.d>=D&&vt.add(Nt)}let A=[],O=[],R={};for(let Nt of e("log_series")){let Dt=u(Nt);if(ft.has(Dt.idSessao)?A.push(Dt):vt.has(Dt.idSessao)&&O.push(Dt),Ie(Dt.tipo)||Dt.carga<=0||Dt.reps<=0)continue;let be=Dt.nomeEx.toUpperCase(),me=ot[Dt.idExercicio]||ot[Gt(Dt.nomeEx)];if(me&&String(me.tipo).toLowerCase().startsWith("composto")||g.some(Ue=>be.includes(Ue))){let Ue=R[be]||(R[be]={max:0,porSessao:{}}),hn=Dn.calcE1RM(Dt.carga,Dt.reps);hn>Ue.max&&(Ue.max=hn),Ue.porSessao[Dt.idSessao]=Math.max(Ue.porSessao[Dt.idSessao]||0,hn)}}let V=o(),Q=s(e("log_corporal")).filter(Nt=>St(Nt.r.peso)>0).map(Nt=>({data:ki(Nt.d),peso:St(Nt.r.peso)})),it=Eo.processWeeklyHypertrophy(A,W),et=b>0?Eo.processWeeklyHypertrophy(O,W):null,nt=Es(a()),xt=In.InsightEngine.generateGlobalInsights(it,et,nt),bt=Object.keys(R).map(Nt=>{let Dt=Object.keys(R[Nt].porSessao).sort((me,Ve)=>(G[me]&&G[me].d||0)-(G[Ve]&&G[Ve].d||0)).map(me=>R[Nt].porSessao[me]),be=Dt.slice(-10);return{nome:Nt,max:Math.round(R[Nt].max),last:Math.round(Dt[Dt.length-1]||0),avg:be.length?Math.round(be.reduce((me,Ve)=>me+Ve,0)/be.length):0,ratio:V>0?(R[Nt].max/V).toFixed(2):"0"}}).sort((Nt,Dt)=>Dt.max-Nt.max).slice(0,10),kt=pt?vr(pt,x)+1:1,Ht=Math.max(1,(b>0?Math.min(b,kt):kt)/7),he=0,gt=[];for(let Nt in it.muscles){let Dt=it.muscles[Nt];he+=Dt.total;let be=Pn.VOLUME_LANDMARKS[Nt]||Pn.DEFAULT_LANDMARK,me=Dt.total/Ht,Ve="Ideal",Ue="text-green-500",hn="bg-green-500";me<be.MEV?(Ve="Baixo",Ue="text-yellow-500",hn="bg-yellow-500"):me>be.MRV?(Ve="Risco",Ue="neon-red-text",hn="neon-red-bg"):me>be.MAV&&(Ve="Alto",Ue="text-orange-500",hn="bg-orange-500");let Ni=yo=>Math.min(100,Math.round(yo/Ht/be.MRV*100));gt.push({grupo:Nt,setsEf:Ze(Dt.total),semanal:Ze(me),mev:be.MEV,mrv:be.MRV,priVol:Ze(Dt.priVol),secVol:Ze(Dt.secVol),freq:Dt.freqDays.size,corText:Ue,bgClass:hn,status:Ve,pctPri:Ni(Dt.priVol),pctSec:Math.min(Ni(Dt.secVol),100-Ni(Dt.priVol))})}gt.sort((Nt,Dt)=>Dt.setsEf-Nt.setsEf);let ct=Object.keys(it.regions).filter(Nt=>it.regions[Nt]>0).map(Nt=>({regiao:Nt,vol:Ze(it.regions[Nt])})).sort((Nt,Dt)=>Dt.vol-Nt.vol),Et=it.confianca;return{periodoSelecionado:b,totalTreinos:ft.size,volTotalEf:Ze(he),pesos:Q.slice(-6),horas:Math.floor(ht/60),minutos:Math.round(ht),kcal:Math.round(J).toLocaleString("pt-BR"),mapaMuscular:gt,regioes:ct,confiancaHyper:Et.totalSeries>0?Math.round(Et.seriesComRIR/Et.totalSeries*100):0,periodizacao:{titulo:m>=5?"ALERTA: DELOAD SUGERIDO":ft.size===0?"READAPTA\xC7\xC3O":"AC\xDAMULO",cor:m>=5?"neon-red-text":ft.size===0?"text-yellow-500":"text-green-500",desc:b===0?"Volume Efetivo Total Acumulado":`Volume Efetivo (\xDAltimos ${b} dias)`},prs:bt,pesoAtual:V,insights:xt}}function C(){let F=t(),b=l(),x=Object.keys(b).sort((gt,ct)=>b[gt].d-b[ct].d),I=gt=>{let ct=ws(gt);return ct.setDate(ct.getDate()-(ct.getDay()+6)%7),ct},D={};for(let gt of e("log_series"))b[gt.idSessao]&&(D[gt.idSessao]||=[]).push(gt);let W=gt=>(D[gt]||[]).filter(ct=>!Ie(ct.tipo)&&St(ct.carga)>=0&&Ot(ct.reps)>0),G=gt=>W(gt).reduce((ct,Et)=>ct+St(Et.carga)*Ot(Et.reps),0),ot=I(F),ht=[];for(let gt=11;gt>=0;gt--){let ct=new Date(ot);ct.setDate(ct.getDate()-7*gt),ht.push({ini:Ne(ct),t:ct.getTime(),treinos:0,ton:0,series:0,min:0})}let J=[0,0,0,0,0,0,0],pt={F\u00E1cil:0,Bom:0,Pesado:0,Falha:0},ft={},vt=new Set,m=0,y=0,A=0,O=0,R=0;for(let gt of x){let ct=b[gt],Et=G(gt),Nt=W(gt).length;m+=Nt,y+=Et,A+=St(ct.dur),O+=St(ct.kcal),St(ct.dur)>0&&R++,J[(ct.d.getDay()+6)%7]++,vt.add(Ne(ct.d)),ct.rpe in pt&&pt[ct.rpe]++;let Dt=ht.find(Ve=>Ve.ini===Ne(I(ct.d)));Dt&&(Dt.treinos++,Dt.ton+=Et,Dt.series+=Nt,Dt.min+=St(ct.dur));let be=String(ct.tr||"?").toUpperCase(),me=ft[be]||={letra:be,sessoes:0,ton:0,min:0,ultima:null};me.sessoes++,me.ton+=Et,me.min+=St(ct.dur),me.ultima=ct.d}let V=0;for(let gt=ht.length-1;gt>=0;gt--)if(ht[gt].treinos>=2)V++;else{if(gt===ht.length-1)continue;break}let Q=[];for(let gt=7;gt>=0;gt--){let ct=new Date(ot);ct.setDate(ct.getDate()-7*gt),Q.push(Array.from({length:7},(Et,Nt)=>{let Dt=new Date(ct);return Dt.setDate(Dt.getDate()+Nt),{dia:Ne(Dt),treinou:vt.has(Ne(Dt)),futuro:Dt>F}}))}let it=[];for(let gt of x){let ct=W(gt).filter(Et=>Et.timestamp).map(Et=>({ex:Et.ex,t:Mn(Et.timestamp)})).filter(Et=>Et.t).sort((Et,Nt)=>Et.t-Nt.t);for(let Et=1;Et<ct.length;Et++)if(ct[Et].ex===ct[Et-1].ex){let Nt=(ct[Et].t-ct[Et-1].t)/1e3;Nt>=15&&Nt<=600&&it.push(Nt)}}let et={};for(let gt of x)for(let ct of W(gt)){let Et=Gt(ct.ex)+"|"+Gt(ct.equip),Nt=et[Et]||={nome:String(ct.ex).trim(),equip:String(ct.equip||"").trim(),sess:{}},Dt=Dn.calcE1RM(St(ct.carga),Ot(ct.reps));Dt>(Nt.sess[gt]||0)&&(Nt.sess[gt]=Dt)}let nt=Object.values(et).map(gt=>{let ct=x.filter(Et=>gt.sess[Et]).map(Et=>gt.sess[Et]);return ct.length>=3?{nome:gt.nome,equip:gt.equip,de:Math.round(ct[0]),para:Math.round(ct[ct.length-1]),sessoes:ct.length,pct:Math.round((ct[ct.length-1]-ct[0])/ct[0]*100)}:null}).filter(Boolean).sort((gt,ct)=>ct.pct-gt.pct),xt=s(e("log_checkin")).slice(-20).map(gt=>({x:Ne(gt.d),sono:gt.r.sono===null||gt.r.sono===""?null:St(gt.r.sono),dor:Ot(gt.r.dor),estresse:Ot(gt.r.estresse),humor:Ot(gt.r.humor),readiness:Es(gt.r)})),bt=gt=>gt.length?Ze(gt.reduce((ct,Et)=>ct+Et,0)/gt.length):null,kt=x.length,Ht=kt?b[x[0]].d:null,he=kt?b[x[kt-1]].d:null;return{totais:{sessoes:kt,series:m,toneladas:Ze(y/1e3),horas:Ze(A/60),kcal:Math.round(O),desde:Ht?ki(Ht):"",diasSemTreinar:he?vr(he,F):null},medias:{duracao:R?Math.round(A/R):0,kcal:kt?Math.round(O/kt):0,ton:kt?Math.round(y/kt):0,series:kt?Ze(m/kt):0,descanso:it.length?Math.round(it.reduce((gt,ct)=>gt+ct,0)/it.length):null,treinosSemana:Ze(ht.slice(-4).reduce((gt,ct)=>gt+ct.treinos,0)/4)},semanas:ht,sequencia:V,diasSemana:J,rpe:pt,calendario:Q,porFicha:Object.values(ft).sort((gt,ct)=>gt.letra.localeCompare(ct.letra)).map(gt=>({letra:gt.letra,sessoes:gt.sessoes,tonMedia:Math.round(gt.ton/gt.sessoes),durMedia:Math.round(gt.min/gt.sessoes),ultima:ki(gt.ultima)})),progressoes:nt,checkins:xt,sonoMedio:bt(xt.map(gt=>gt.sono).filter(gt=>gt!==null)),pesos:s(e("log_corporal")).filter(gt=>St(gt.r.peso)>0).map(gt=>({x:Ne(gt.d),y:St(gt.r.peso)}))}}function L(){let F={},b={};for(let x of e("log_series")){x.idExercicio&&(F[x.idExercicio]=F[x.idExercicio]||[]).push(x);let I=Gt(x.ex);I&&(b[I]=b[I]||[]).push(x)}return{porId:F,porNome:b}}function E(F,b,x){let I=b&&F.porId[b]||[],D=F.porNome[Gt(x)]||[];if(!I.length)return D;if(!D.length)return I;let W=new Set(I),G=[...I];for(let ht of D)W.has(ht)||G.push(ht);let ot=new Map(e("log_series").map((ht,J)=>[ht,J]));return G.sort((ht,J)=>ot.get(ht)-ot.get(J))}function N(F){let b={melhorE1RM:0,perfIndex:100,dropOffUltimo:0,confiancaScore:50,confiancaTexto:"INICIAL",confiancaCor:"text-neutral-400",explicacao:["Sem dados."]},x=[];if(F.forEach((pt,ft)=>{if(Ie(pt.tipo))return;let vt=St(pt.carga),m=Ot(pt.reps);vt>0&&m>0&&x.push({idSessao:String(pt.idSessao||""),numSerie:St(pt.set,ft+1),carga:vt,reps:m,e1rm:m===1?vt:vt*(1+m/30)})}),!x.length)return b;let I=Math.max(...x.map(pt=>pt.e1rm)),D=[];x.forEach(pt=>{D.includes(pt.idSessao)||D.push(pt.idSessao)});let W=x.filter(pt=>pt.idSessao===D[D.length-1]).sort((pt,ft)=>pt.numSerie-ft.numSerie),G=0;if(W.length>=2){let pt=W[0],ft=W[W.length-1];pt.e1rm>0&&ft.e1rm>0&&(G=Math.max(0,Math.round((pt.e1rm-ft.e1rm)/pt.e1rm*100)))}let ot=Math.max(...W.map(pt=>pt.e1rm)),ht=I>0?Math.round(ot/I*100):100,J=x.length>=6;return{melhorE1RM:Math.round(I),perfIndex:ht,dropOffUltimo:G,confiancaScore:Math.min(100,50+x.length*5),confiancaTexto:J?"ALTA":"M\xC9DIA",confiancaCor:J?"text-green-500":"text-yellow-500",explicacao:G>0?[`\xDAltimo Drop-off real: -${G}%`]:["Rendimento mantido."]}}function w(F){let b=String(F||"A").trim().toUpperCase(),x=o(),I=i(e("sys_treinos")).find(J=>String(J.letra).trim().toUpperCase()===b);if(!I)return{idTreino:null,idVersao:null,pesoCorporal:x,lista:[]};let D=e("sys_versoes").find(J=>J.idTreino===I.id&&String(J.status).toUpperCase()==="ATIVO");if(!D)return{idTreino:I.id,idVersao:null,pesoCorporal:x,lista:[]};let W={};for(let J of e("sys_exercicios"))W[J.id]=J;let G=i(e("sys_ficha_itens")).filter(J=>J.idVersao===D.id).sort((J,pt)=>St(J.ordem)-St(pt.ordem)),ot=L(),ht=[];for(let J of G){let pt=W[J.idExercicio];if(!pt)continue;let{sets:ft,repsMin:vt,repsMax:m}=Mf(J.setsxreps),y=E(ot,J.idExercicio,pt.nome),A=0,O=0,R=null,V=null,Q=[],it={};for(let nt=y.length-1;nt>=0;nt--){let xt=y[nt],bt=String(xt.equip||"").trim(),kt=Gt(bt);if(R===null&&(R=bt),Ie(xt.tipo))continue;let Ht=St(xt.carga);Ht>A&&(A=Ht,O=Ot(xt.reps)),V||(V=xt.idSessao),xt.idSessao===V&&Q.unshift({carga:Ht,reps:Ot(xt.reps)});let he=it[kt]||={nome:bt,ultSessao:xt.idSessao,ultimoTreino:[],prCarga:0};xt.idSessao===he.ultSessao&&he.ultimoTreino.unshift({carga:Ht,reps:Ot(xt.reps)}),Ht>he.prCarga&&(he.prCarga=Ht)}let et=Object.values(it).filter(nt=>nt.nome).map(({nome:nt,ultimoTreino:xt,prCarga:bt})=>({nome:nt,ultimoTreino:xt,prCarga:bt}));ht.push({idExercicio:J.idExercicio,idItemFicha:J.id,nome:pt.nome,grupo:pt.grupo,setsTarget:ft,repsMin:vt,repsMax:m,descanso:Ot(J.descanso,90)||90,prCarga:A,prReps:O,ultimoTreino:Q,gifUrl:pt.gif||"",ultimoEquipamento:R||"",equipamentos:et,cargaAlvo:J.carga??null,obs:J.obs||"",engine:N(y)})}return{idTreino:I.id,idVersao:D.id,pesoCorporal:x,lista:ht,aerobico:I.aerobico||null}}function P(F,b){let x=F.id||"SES_"+De();if(e("log_treinos").some(ot=>ot.id===x))return{sucesso:!0,idSessao:x,jaGravado:!0};let I=t(),D=F.inicio?new Date(F.inicio):I,W=r();n.add("log_treinos",{id:x,data:D.toISOString(),tr:F.treino,fim:I.toISOString(),rpe:F.rpe,sono:W?St(W.sono,7):"",peso:St(F.pesoCorporal)||o(),dur:St(F.duracao),kcal:St(F.calorias),idTreino:F.idTreino||"",idVersao:F.idVersao||""});let G=(b||[]).map(ot=>{let ht=St(ot.carga),J=Ot(ot.reps),pt=ot.rir===""||ot.rir===void 0||ot.rir===null?null:Ot(ot.rir);return{id:"SR_"+De(),idSessao:x,ex:ot.nomeExercicio,set:ot.numSerie||"",carga:ht,reps:J,vol:ht*J,e1rm:J===1?ht:Math.round(ht*(1+J/30)),rir:pt,idExercicio:ot.idExercicio||"",idTreino:F.idTreino||"",idVersao:F.idVersao||"",idItem:ot.idItemFicha||"",timestamp:ot.timestamp||I.toISOString(),tipo:ot.tipo||"TRABALHO",descanso:ot.descansoReal||0,obs:ot.observacao||"",equip:ot.equipamento||""}});return n.addMany("log_series",G),{sucesso:!0,idSessao:x}}function k(){let F={};for(let D of e("sys_exercicios"))F[D.id]=D;let b={};for(let D of e("sys_treinos"))b[D.id]=D.letra;let x={};for(let D of e("sys_versoes"))String(D.status).toUpperCase()==="ATIVO"&&(x[D.id]=b[D.idTreino]);let I=[];for(let D of i(e("sys_ficha_itens"))){let W=x[D.idVersao],G=F[D.idExercicio];W&&G&&I.push({idItem:D.id,idExercicio:D.idExercicio,idTreino:W,treino:W,ordem:St(D.ordem),nome:G.nome,grupo:G.grupo,tipo:G.tipo,sets:D.setsxreps,descanso:D.descanso,gifUrl:G.gif||""})}return I.sort((D,W)=>String(D.treino).localeCompare(String(W.treino))||D.ordem-W.ordem),{lista:I,health:Sl.auditDatabase({sys_exercicios:e("sys_exercicios"),log_series:e("log_series"),log_treinos:e("log_treinos")})}}function S(F){let b=e("sys_versoes"),x=e("sys_ficha_itens"),I=b.find(ot=>ot.idTreino===F&&String(ot.status).toUpperCase()==="ATIVO"),D="VR_"+De(),W=0,G=[];return I&&(I.status="ARQUIVADO",W=Ot(I.num,0),G=i(x).filter(ot=>ot.idVersao===I.id).sort((ot,ht)=>St(ot.ordem)-St(ht.ordem)).map(ot=>({...ot,id:"IT_"+De(),idVersao:D}))),b.push({id:D,idTreino:F,num:W+1,data:t().toISOString(),status:"ATIVO"}),{newId:D,copiados:G}}function M(F,b){let x=e("sys_ficha_itens");b.forEach((I,D)=>{I.ordem=D+1,x.push(I)}),n.changed("sys_versoes"),n.changed("sys_ficha_itens")}function z(F){let b=Gt(F.nome),x=e("sys_exercicios").find(D=>Gt(D.nome)===b);if(x)return x.id;let I="EX_"+De();return n.add("sys_exercicios",{id:I,nome:String(F.nome).trim(),grupo:String(F.grupo||"Geral").trim(),tipo:F.tipo||"Composto",gif:F.gifUrl||"",status:"ATIVO"}),I}function X(F){let b=i(e("sys_treinos")).find(I=>String(I.letra).toUpperCase()===F);if(b)return b.id;let x="TR_"+De();return n.add("sys_treinos",{id:x,letra:F,status:"ATIVO"}),n.add("sys_versoes",{id:"VR_"+De(),idTreino:x,num:1,data:t().toISOString(),status:"ATIVO"}),x}function K(F){if(!F||!String(F.treino||"").trim())throw new Error("Informe a ficha (ex.: A).");if(!String(F.nome||"").trim())throw new Error("Informe o nome do exerc\xEDcio.");if(!/^\d+\s*[xX×]\s*\d+(\s*[-–]\s*\d+)?$/.test(String(F.sets||"").trim()))throw new Error('S\xE9ries x Reps inv\xE1lido. Use o formato "3x10" ou "4x8-12".')}function rt(F){K(F);let b=String(F.treino).toUpperCase().trim(),x=X(b),I=z(F),{newId:D,copiados:W}=S(x);return W.push({id:"IT_"+De(),idVersao:D,idExercicio:I,ordem:0,setsxreps:String(F.sets).trim(),descanso:Ot(F.descanso,90)||90,status:"ATIVO"}),M(D,W),!0}function q(F,b,x=null){F=String(F).toUpperCase().trim();for(let G of b)K({...G,treino:F});let I=X(F),D=e("sys_treinos").find(G=>G.id===I);D.aerobico=x,n.changed("sys_treinos");let{newId:W}=S(I);return M(W,b.map(G=>({id:"IT_"+De(),idVersao:W,idExercicio:z(G),setsxreps:String(G.sets).trim(),descanso:Ot(G.descanso,90)||90,carga:G.carga??null,obs:G.obs||"",status:"ATIVO"}))),!0}function ut(F,b){return!!n.update("sys_ficha_itens",F,{carga:St(b)})}function H(F){K({...F,treino:F.treino||"-"});let b=e("sys_ficha_itens").find(G=>G.id===F.idItem);if(!b)return!1;let x=e("sys_versoes").find(G=>G.id===b.idVersao);if(!x)return!1;let I=e("sys_exercicios").find(G=>G.id===b.idExercicio);I&&(I.nome=String(F.nome).trim(),I.grupo=String(F.grupo||I.grupo).trim(),I.tipo=F.tipo||I.tipo,I.gif=F.gifUrl||I.gif||"",n.changed("sys_exercicios"));let{newId:D,copiados:W}=S(x.idTreino);for(let G of W)G.idExercicio===b.idExercicio&&(G.setsxreps=String(F.sets).trim(),G.descanso=Ot(F.descanso,90)||90);return M(D,W),!0}function U(F){let b=e("sys_ficha_itens").find(W=>W.id===F);if(!b)return!1;let x=e("sys_versoes").find(W=>W.id===b.idVersao);if(!x)return!1;let{newId:I,copiados:D}=S(x.idTreino);return M(I,D.filter(W=>W.idExercicio!==b.idExercicio)),!0}function j(){let F=l(),b={},x={};for(let J of e("sys_exercicios"))x[Gt(J.nome)]=J.id;for(let J of e("log_series")){if(Ie(J.tipo))continue;let pt=F[J.idSessao],ft=St(J.carga);if(!pt||ft<=0)continue;let vt=String(J.ex||"").trim(),m=J.idExercicio||x[Gt(vt)]||Gt(vt),y=Ne(pt.d),A=b[m]||(b[m]={nome:vt,dias:{},ultimo:0});A.dias[y]=Math.max(A.dias[y]||0,ft),A.ultimo=Math.max(A.ultimo,pt.d.getTime())}let I={},D={},W={},G={};for(let J of e("sys_exercicios"))I[J.id]=J.grupo;for(let J of i(e("sys_treinos")))W[J.id]=String(J.letra).toUpperCase();for(let J of e("sys_versoes"))String(J.status).toUpperCase()==="ATIVO"&&W[J.idTreino]&&(G[J.id]=W[J.idTreino]);for(let J of i(e("sys_ficha_itens")))G[J.idVersao]&&(D[J.idExercicio]||=new Set).add(G[J.idVersao]);let ot=Object.entries(b).map(([J,pt])=>({k:J,nome:pt.nome,ultimo:pt.ultimo,grupo:I[J]||"Outros",fichas:[...D[J]||[]].sort(),pontos:Object.keys(pt.dias).sort().map(ft=>({dia:ft,carga:pt.dias[ft]}))}));return ot.sort((J,pt)=>pt.ultimo-J.ultimo),{datas:[...new Set(ot.flatMap(J=>J.pontos.map(pt=>pt.dia)))].sort(),exercicios:ot}}function dt(F,b){let x=l(),I={};for(let D of e("sys_exercicios"))I[Gt(D.nome)]=D.id;return e("log_series").filter(D=>{let W=x[D.idSessao];return W&&Ne(W.d)===b&&(D.idExercicio||I[Gt(D.ex)]||Gt(D.ex))===F}).map(D=>({id:D.id,ex:D.ex,carga:St(D.carga),reps:Ot(D.reps),tipo:D.tipo||"TRABALHO",equip:D.equip||""}))}function mt(F,{carga:b,reps:x}){let I=St(b,NaN),D=Ot(x,NaN);if(!(I>=0&&I<=600))throw new Error("Carga inv\xE1lida (0 a 600 kg).");if(!(D>=1&&D<=100))throw new Error("Repeti\xE7\xF5es inv\xE1lidas (1 a 100).");return!!n.update("log_series",F,{carga:I,reps:D,vol:I*D,e1rm:Math.round(Dn.calcE1RM(I,D)*10)/10})}function yt(F){let b=e("log_series"),x=b.findIndex(I=>I.id===F);return x<0?!1:(b.splice(x,1),n.changed("log_series"),!0)}function Xt(F){if(!F||!/^\d{4}-\d{2}-\d{2}$/.test(F.data||""))throw new Error("Informe a data da avalia\xE7\xE3o.");if(!(St(F.peso)>0))throw new Error("Informe o peso.");let b={id:F.id||De("AV_"),...F,protocolo:String(F.protocolo||"").trim()},x=e("log_avaliacoes"),I=x.findIndex(D=>D.id===b.id||D.data===b.data&&D.protocolo===b.protocolo);return I>=0?(b.id=x[I].id,n.update("log_avaliacoes",b.id,b),b.id):(n.add("log_avaliacoes",b),n.add("log_corporal",{id:De("CP_"),data:new Date(F.data+"T12:00:00").toISOString(),peso:St(F.peso),foto:""}),b.id)}let zt=()=>[...e("log_avaliacoes")].sort((F,b)=>String(b.data).localeCompare(String(F.data)));function $t(F){n.replace("log_avaliacoes",e("log_avaliacoes").filter(b=>b.id!==F))}function lt(F){let b=Gt(F),x=l(),I={};for(let D of e("log_series")){if(Gt(D.ex)!==b)continue;let W=I[D.idSessao]||(I[D.idSessao]={data:x[D.idSessao]?ki(x[D.idSessao].d):"Treino",maxCarga:0,setsStr:[]}),G=St(D.carga),ot=Ot(D.reps);!Ie(D.tipo)&&G>W.maxCarga&&(W.maxCarga=G),W.setsStr.push(`${Ie(D.tipo)?"\u{1F525} ":""}${G}kg x ${ot}`)}return Object.keys(I).map(D=>I[D]).reverse().slice(0,5)}function _t(){let F=s(e("log_checkin")).slice(-10);return F.length?F.reduce((b,x)=>b+Es(x.r),0)/F.length:100}function At(F){let b=Gt(F),x=e("log_series").filter(I=>Gt(I.ex)===b).map(u);return In.InsightEngine.generateExerciseInsight(F,x,_t())}function Ut(F,b){let x=e(F),I=x.findIndex(D=>D.id===b);return I<0?!1:(x.splice(I,1),n.changed(F),!0)}function Pt(){return s(e("log_cardio")).map(({r:F,d:b})=>({...F,d:b,dia:Ne(b),km:St(F.dist),min:St(F.tempo),kcal:St(F.kcal)})).reverse()}function te(){let F=l(),b={};for(let x of e("log_series"))if(F[x.idSessao]){let I=b[x.idSessao]||={n:0,ton:0};I.n++,I.ton+=St(x.carga)*Ot(x.reps)}return Object.values(F).sort((x,I)=>I.d-x.d).map(x=>{var I,D;return{id:x.id,dia:Ne(x.d),tr:x.tr||"",n:((I=b[x.id])==null?void 0:I.n)||0,ton:Math.round(((D=b[x.id])==null?void 0:D.ton)||0)}})}function we(){return s(e("log_checkin")).map(({r:F,d:b})=>({...F,dia:Ne(b),sono:F.sono===""||F.sono==null?null:St(F.sono)})).reverse()}function B(F,b){let x=e("log_cardio").find(I=>I.id===F);if(!x)return!1;if(b.data){let I=Mn(b.data+"T12:00:00");I&&(x.data=I.toISOString())}return Object.assign(x,{tipo:String(b.tipo||x.tipo||"Corrida"),dist:St(b.distancia),tempo:St(b.tempo),kcal:St(b.kcal),paceMedio:String(b.paceMedio||"")}),n.changed("log_cardio"),!0}function re(F){return Ut("log_cardio",F)}function Ft(F){return Ut("log_checkin",F)}function Vt(F){let b=e("log_series"),x=b.filter(I=>I.idSessao!==F);return x.length!==b.length&&(b.length=0,b.push(...x),n.changed("log_series")),Ut("log_treinos",F)}function Rt(){let F=l(),b={},x={};for(let D of e("sys_exercicios"))b[Gt(D.nome)]=D.id,x[D.id]=D.grupo;let I=[];for(let D of e("log_series")){let W=F[D.idSessao];if(!W||Ot(D.reps)<=0)continue;let G=D.idExercicio||b[Gt(D.ex)];I.push({nome:String(D.ex||"").trim(),grupo:x[G]||"",data:W.d,carga:St(D.carga),reps:Ot(D.reps),sessao:D.idSessao,tipo:D.tipo||"TRABALHO"})}return I}function ae(){let F=l(),b=Object.keys(F).sort((ot,ht)=>F[ht].d-F[ot].d);if(!b.length)return null;let x=b[0],I=F[x],D=e("log_series").filter(ot=>ot.idSessao===x&&!Ie(ot.tipo)&&Ot(ot.reps)>0),W=D.reduce((ot,ht)=>ot+St(ht.carga)*Ot(ht.reps),0),G=[...new Set(D.map(ot=>String(ot.ex||"").trim()).filter(Boolean))];return{id:x,treino:I.tr||"",data:ki(I.d)+"/"+I.d.getFullYear(),duracao:St(I.dur),volume:Math.round(W),series:D.length,rpe:I.rpe||"",exercicios:G}}function Ct(F){let b=s(e("log_checkin")).map(({r:I,d:D})=>({t:D.getTime(),h:Number(String(I.sono).replace(",","."))})).filter(I=>I.h>0),x={};for(let I of Object.keys(F)){let D=Number(String(F[I].sono).replace(",",".")),W=F[I].d.getTime(),G=null;for(let ot of b)ot.t<=W&&W-ot.t<=48*36e5&&(G=ot);x[I]=D>0?D:G?G.h:null}return x}function Zt(F=30){let b=l(),x=F*864e5,I=t().getTime(),D={},W=Ct(b);for(let ot of e("log_series"))b[ot.idSessao]&&!Ie(ot.tipo)&&Ot(ot.reps)>0&&(D[ot.idSessao]||=[]).push(ot);let G=(ot,ht)=>{let J=Object.keys(b).filter(m=>{let y=b[m].d.getTime();return y>=ot&&y<ht}),pt=J.reduce((m,y)=>m+(D[y]||[]).reduce((A,O)=>A+St(O.carga)*Ot(O.reps),0),0),ft=J.reduce((m,y)=>m+(D[y]||[]).length,0),vt=J.map(m=>W[m]).filter(m=>m>0);return{treinos:J.length,ton:Math.round(pt),series:ft,sono:vt.length?Math.round(vt.reduce((m,y)=>m+y,0)/vt.length*10)/10:null}};return{atual:G(I-x,I+1),anterior:G(I-2*x,I-x)}}function ve(){let F=l(),b={},x=[["< 6 h",0,6],["6\u20137 h",6,7],["7\u20138 h",7,8],["\u2265 8 h",8,99]],I=Ct(F);for(let W of e("log_series"))F[W.idSessao]&&!Ie(W.tipo)&&Ot(W.reps)>0&&(b[W.idSessao]||=[]).push(W);let D=x.map(([W])=>({rot:W,ton:0,n:0}));for(let W of Object.keys(F)){let G=I[W]??0,ot=(b[W]||[]).reduce((J,pt)=>J+St(pt.carga)*Ot(pt.reps),0),ht=x.findIndex(([,J,pt])=>G>0&&G>=J&&G<pt);ht>=0&&ot>0&&(D[ht].ton+=ot,D[ht].n++)}return D.map(W=>({rot:W.rot,n:W.n,media:W.n?Math.round(W.ton/W.n):0}))}return{getDashboard:d,getProgress:p,getEstatisticas:C,getFicha:w,getAdmin:k,getHistorico:lt,getExerciseInsight:At,getEvolucao:j,listAvaliacoes:zt,listCardio:Pt,listSessoes:te,listCheckins:we,compararPeriodos:Zt,sonoVsDesempenho:ve,seriesParaMusculos:Rt,resumoUltimoTreino:ae,atualizarCardio:B,excluirCardio:re,excluirCheckin:Ft,excluirSessao:Vt,saveCheckin:f,saveCardio:v,saveBody:_,saveSession:P,setCargaFicha:ut,seriesDoDia:dt,editarSerie:mt,excluirSerie:yt,saveAvaliacao:Xt,deleteAvaliacao:$t,addExercicio:rt,updateExercicio:H,deleteExercicio:U,importarFicha:q,_h:{lastCheckin:r,pesoAtual:o,dictMusculo:c,sessoesMap:l,serieView:u,readinessMedio:_t,letrasAtivas:h,serieViewsDe:F=>e("log_series").filter(b=>Gt(b.ex)===Gt(F)).map(u)}}}function Sf(n){let t=n.getDashboard(),e=n._h.lastCheckin();return{readiness:t.readiness,comCheckin:t.checkinRecente,sono:t.missoes.ultimoSono,treinosSemana:t.missoes.treinosSemana,proximo:(t.fichasInfo.find(i=>i.isProximo)||{}).letra||null,dor:e?Ot(e.dor,1):null,estresse:e?Ot(e.estresse,1):null,musculosFadigados:Object.keys(t.descansoMuscular).filter(i=>t.descansoMuscular[i].horas<24)}}function To(n){let t=Sf(n);if(t.proximo===null)return{titulo:"Bem-vindo",texto:"Crie sua primeira ficha na aba Dados para come\xE7ar.",intensidade:"\u2014"};let e,i;return t.comCheckin?t.readiness>=85?(e="ALTA",i="Recupera\xE7\xE3o excelente. Dia bom para buscar progress\xE3o de carga ou reps."):t.readiness>=60?(e="NORMAL",i="Recupera\xE7\xE3o adequada. Siga a ficha e priorize t\xE9cnica e RIR 1\u20132."):(e="REDUZIDA",i="Recupera\xE7\xE3o baixa. Considere reduzir 1 s\xE9rie por exerc\xEDcio e evitar falha."):(e="NORMAL",i="Sem check-in recente, n\xE3o d\xE1 para medir a recupera\xE7\xE3o. Siga a ficha com RIR 1\u20132."),t.comCheckin&&t.sono<6&&(i+=" Sono curto: aque\xE7a mais e evite cargas m\xE1ximas."),t.musculosFadigados.length&&(i+=` Aten\xE7\xE3o a: ${t.musculosFadigados.join(", ")} (fadiga aguda).`),{titulo:`Ficha ${t.proximo}`,texto:i,intensidade:e,readiness:t.readiness}}function wl(n,t,e){let i=(e||[]).filter(u=>u.tipo!=="AQUECIMENTO"&&St(u.carga)>0&&Ot(u.reps)>0);if(!i.length)return{titulo:"Treino registrado",texto:"Nenhuma s\xE9rie de trabalho v\xE1lida para analisar.",prs:[]};let s={};i.forEach(u=>(s[u.nomeExercicio]=s[u.nomeExercicio]||[]).push(u));let r=[];for(let u in s){let h=n._h.serieViewsDe?n._h.serieViewsDe(u):[],d=Dn.analisarHistorico(h.filter(v=>v.idSessao!==t.idSessao)),f=Dn.avaliarSessaoAtual(s[u].map(v=>({...v,carga:St(v.carga),reps:Ot(v.reps)})),d,99);f.prsBatidos&&f.prsBatidos.length&&r.push({nome:u,tipos:f.prsBatidos})}let a=i.reduce((u,h)=>u+St(h.carga)*Ot(h.reps),0),o=i.filter(u=>u.rir!==null&&u.rir!==void 0&&u.rir!==""),c=o.length?o.reduce((u,h)=>u+Ot(h.rir),0)/o.length:null,l=`${i.length} s\xE9ries de trabalho, ${Math.round(a).toLocaleString("pt-BR")} kg de volume.`;return c!==null&&(l+=c<1?" Esfor\xE7o muito alto (RIR m\xE9dio < 1): cuide da recupera\xE7\xE3o.":c>=3?" RIR m\xE9dio alto: h\xE1 margem para mais carga.":" Esfor\xE7o bem calibrado."),r.length&&(l+=` Recordes: ${r.map(u=>`${u.nome} (${u.tipos.join("/")})`).join("; ")}.`),{titulo:r.length?"Treino com recorde!":"Treino conclu\xEDdo",texto:l,prs:r,volume:Math.round(a)}}function El(n){let t=n.getProgress(7),e=n.getEstatisticas(),i=[];for(let c of t.insights)c.type!=="EST\xC1VEL"&&i.push({tipo:c.type==="ALERTA"?"alerta":"acao",titulo:c.recommendation,texto:c.reason});/DELOAD/.test(t.periodizacao.titulo)&&i.push({tipo:"alerta",titulo:"Semana leve recomendada (deload)",texto:"5+ treinos \u201CPesado/Falha\u201D nos \xFAltimos 14 dias. Reduza 1 s\xE9rie por exerc\xEDcio ou ~10% da carga por uma semana."});let s=t.mapaMuscular.filter(c=>c.status==="Risco");s.length&&i.push({tipo:"alerta",titulo:"Volume acima do recuper\xE1vel",texto:"S\xE9ries efetivas na semana acima do m\xE1ximo recomendado.",chips:s.map(c=>`${c.grupo} ${c.semanal}/${c.mrv}`)});let r=[],a=[];for(let c of n.getDashboard().fichasInfo)for(let l of n.getFicha(c.letra).lista){let u=l.ultimoTreino;!u.length||!(l.repsMax>1)||(u.every(h=>h.reps>=l.repsMax)?r.push(`${c.letra} \xB7 ${l.nome}`):u.some(h=>h.reps<l.repsMin)&&a.push(`${c.letra} \xB7 ${l.nome}`))}r.length&&i.push({tipo:"acao",titulo:`Subir a carga em ${r.length} exerc\xEDcio(s)`,texto:"No \xFAltimo treino voc\xEA chegou ao topo da faixa de reps em todas as s\xE9ries. Na pr\xF3xima vez, aumente a carga.",chips:r}),a.length&&i.push({tipo:"info",titulo:`Abaixo da faixa em ${a.length} exerc\xEDcio(s)`,texto:"Alguma s\xE9rie ficou abaixo do m\xEDnimo de reps. Se repetir, reduza a carga.",chips:a});let o=e.progressoes.filter(c=>c.pct<=-10);return o.length&&i.push({tipo:"info",titulo:"For\xE7a estimada em queda",texto:"1RM estimado do \xFAltimo treino abaixo do primeiro, no mesmo equipamento. Confira t\xE9cnica, sono e se a carga foi trocada pela faixa de reps.",chips:o.slice(0,6).map(c=>`${c.nome} ${c.pct}%`)}),e.sonoMedio!==null&&e.sonoMedio<6.5&&i.push({tipo:"alerta",titulo:`Sono m\xE9dio de ${String(e.sonoMedio).replace(".",",")} h`,texto:"Abaixo de 7 h a recupera\xE7\xE3o e o ganho de for\xE7a caem. \xC9 o ajuste de maior retorno agora."}),e.totais.diasSemTreinar!==null&&e.totais.diasSemTreinar>=4&&i.push({tipo:"info",titulo:`${e.totais.diasSemTreinar} dias sem treinar`,texto:"Retome pela ficha verde (pr\xF3xima da sequ\xEAncia), com RIR 2 nas primeiras s\xE9ries."}),i.length||i.push({tipo:"ok",titulo:"Tudo dentro do plano",texto:"Volume, recupera\xE7\xE3o e progress\xE3o sem sinais de alerta. Mantenha a ficha."}),i}var Ts={sys_exercicios:["id","nome","grupo","tipo","gif","status"],sys_treinos:["id","letra","status"],sys_versoes:["id","idTreino","num","data","status"],sys_ficha_itens:["id","idVersao","idExercicio","ordem","setsxreps","descanso","status"],log_treinos:["id","data","tr","fim","rpe","sono","peso","dur","kcal","idTreino","idVersao"],log_series:["id","idSessao","ex","set","carga","reps","vol","e1rm","rir","idExercicio","idTreino","idVersao","idItem","timestamp","tipo","descanso","obs","equip"],log_checkin:["id","data","sono","dor","estresse","humor","alim"],log_cardio:["id","data","tipo","dist","tempo","kcal","paceMedio","paceMax","vo2"],log_corporal:["id","data","peso","foto"]},Ef=new Set(["carga","reps","vol","e1rm","descanso","set","num","ordem","peso","dur","kcal","dor","estresse","humor","alim","dist","tempo","vo2"]);function Tf(n,t){let e={};return Ts[n].forEach((i,s)=>{let r=t[s];r==null&&(r=""),i==="rir"?r=r===""||isNaN(Number(r))?null:Number(r):Ef.has(i)&&r!==""&&!isNaN(Number(r))?r=Number(r):r instanceof Date&&(r=r.toISOString()),e[i]=r}),e}function Af(n){let t=[],e=[],i="",s=!1,r=n.split(`
`)[0].includes(";")&&!n.split(`
`)[0].includes(",")?";":",";for(let a=0;a<n.length;a++){let o=n[a];s?o==='"'?n[a+1]==='"'?(i+='"',a++):s=!1:i+=o:o==='"'?s=!0:o===r?(e.push(i),i=""):o===`
`||o==="\r"?(o==="\r"&&n[a+1]===`
`&&a++,e.push(i),t.push(e),e=[],i=""):i+=o}return(i!==""||e.length)&&(e.push(i),t.push(e)),t.filter(a=>a.some(o=>o!==""))}function Tl(n){let t=String(n??"").trim();if(!t)return null;if(/^\d{4}-\d{2}-\d{2}T/.test(t)){let r=Mn(t);if(!r)return null;t=`${r.getDate()}.${r.getMonth()+1}`}if(t=t.replace(",","."),!/^\d+(\.\d+)?$/.test(t))return null;if(Number(t)>24){let r=t.replace(".","");if(r.length<3||r.length>4)return null;t=r.slice(0,r.length-2)+"."+r.slice(-2)}let[e,i=""]=t.split("."),s=i.length===2&&+i<60?+e+ +i/60:Number(t);return s>0&&s<=16?Math.round(s*100)/100:null}function Rf(n){let t=[],e=0,i=0;for(let _ of n.log_checkin)if(_.alim===""&&_.humor!=="")[_.dor,_.estresse,_.humor,_.alim,_.sono]=[_.sono,_.dor,_.estresse,_.humor,null],e++;else{let g=Tl(_.sono);g===null&&_.sono!==""&&i++,_.sono=g}e&&t.push(`${e} check-in(s) sem campo de sono (vers\xE3o antiga): notas realinhadas.`),i&&t.push(`${i} sono(s) ileg\xEDvel(is) descartado(s).`);for(let _ of n.log_treinos)_.sono=Tl(_.sono),Number(_.peso)>0||(_.peso="");let s=new Set(n.log_treinos.map(_=>_.id)),r=n.log_series.length;n.log_series=n.log_series.filter(_=>s.has(_.idSessao)),r>n.log_series.length&&t.push(`${r-n.log_series.length} s\xE9rie(s) de sess\xF5es nunca finalizadas ignoradas.`);let a=_=>_.ex+"|"+Gt(_.equip).replace(/s$/,""),o=Object.fromEntries(n.log_treinos.map(_=>[_.id,String(_.data)])),c={};for(let _ of n.log_series)(c[_.idSessao+"\xA7"+a(_)]||=[]).push(_);let l={};for(let _ of Object.keys(c).sort((g,p)=>o[g.split("\xA7")[0]].localeCompare(o[p.split("\xA7")[0]])))(l[_.split("\xA7")[1]]||=[]).push(c[_]);let u=_=>Math.max(..._.map(g=>Number(g.carga)||0)),h={},d=new Set;for(let _ of Object.values(l)){let g=0;_.forEach((p,C)=>{let L=u(p);if(g>0&&L>2.5*g&&!(_[C+1]&&u(_[C+1])>2.5*g)){p.forEach(N=>d.add(N));let E=p[0];h[`${E.ex}${E.equip?" ("+E.equip+")":""} em ${o[E.idSessao].slice(0,10).split("-").reverse().join("/")}`]={m:g,c:p.map(N=>Number(N.carga))}}else L>0&&(g=L)})}n.log_series=n.log_series.filter(_=>!d.has(_));for(let _ in h)t.push(`${_}: ${h[_].c.join("/")} kg (treino anterior: ${h[_].m} kg) \u2014 parece erro de digita\xE7\xE3o; n\xE3o importado (confira no MFIT/caderno).`);let f=0,v={};for(let _ of n.log_series){let g=Number(_.carga)*Number(_.reps)||0,p=Number(_.reps)>0?Math.round(Number(_.carga)*(Number(_.reps)===1?1:1+Number(_.reps)/30)*10)/10:0;(_.vol!==g||Math.abs(Number(_.e1rm)-p)>1)&&f++,_.vol=g,_.e1rm=p;let C=_.idSessao+"|"+_.ex;v[C]=(v[C]||0)+1,Number(_.set)>0||(_.set=v[C]),_.tipo||(_.tipo="TRABALHO")}return f&&t.push(`${f} s\xE9rie(s) com volume/1RM errado na planilha: recalculado (Epley).`),t}function Ao(n){let t=n&&n.sheets||{},e={},i=0;for(let r of Object.keys(Ts)){let a=t[r.toUpperCase()]||t[r],o=Array.isArray(a)?a.slice(1).filter(c=>c.some(l=>l!==""&&l!=null)):[];e[r]=o.map(c=>Tf(r,c)).filter(c=>c.id!==""),i+=e[r].length}if(!i)throw new Error("Nenhuma linha reconhecida. Use o exportador tools/exportar_backup.gs.");let s=e.log_treinos.length?Rf(e):[];return{app:"WorkoutPro",schema:2,data:e,settings:{},avisos:s}}function Al(n,t){if(!Ts[n])throw new Error("Aba desconhecida: "+n);return Ao({sheets:{[n]:Af(t)}})}var Ro={A:[["Supino Reto","Peitoral","Composto","3x8-12",60,60],["Supino Inclinado","Peitoral Superior","Composto","3x8-12",24,60],["Triceps Frances","Tr\xEDceps","Isolador","3x10-12",20,60]],B:[["Puxada Alta Neutra","Dorsal","Composto","3x8-12",55,60],["Remada Maquina","Dorsal","Composto","3x8-12",50,60],["Rosca Scott","B\xEDceps","Isolador","3x10-12",25,60]],C:[["Leg Press","Quadr\xEDceps","Composto","4x10-15",160,90],["Mesa Flexora","Posterior Coxa","Isolador","3x10-12",40,60],["Panturrilha em Pe","Panturrilha","Isolador","4x12-15",60,45]]};async function Rl(n,t=new Date){let e=r=>{let a=new Date(t);return a.setDate(a.getDate()-r),a.setHours(18,0,0,0),a},i=e(0),s=yr(n,()=>i);i=e(28);for(let r in Ro)for(let[a,o,c,l,,u]of Ro[r])s.addExercicio({treino:r,nome:a,grupo:o,tipo:c,sets:l,descanso:u});s.saveBody({peso:85.1});for(let r=27,a=0;r>=1;r--){if(r%2===0&&r%7!==0)continue;let o="ABC"[a++%3];i=e(r),s.saveCheckin({sono:6+r%3,dor:1+r%3,estresse:1+r%2,humor:3,alimentacao:2});let c=s.getFicha(o),l=Math.floor((28-r)/7)*2.5,u=[];c.lista.forEach((h,d)=>{let f=Ro[o][d][4];for(let v=1;v<=h.setsTarget;v++)u.push({nomeExercicio:h.nome,idExercicio:h.idExercicio,idItemFicha:h.idItemFicha,numSerie:v,carga:f+l,reps:Math.max(h.repsMin,h.repsMax-(v-1)),rir:v===h.setsTarget?1:2,tipo:"TRABALHO"})}),s.saveSession({treino:o,rpe:r%5===0?"Pesado":"Moderado",idTreino:c.idTreino,idVersao:c.idVersao,duracao:55,calorias:330},u)}await n.flush()}var Il="A carga deve ser ajustada (se n\xE3o fizer 16 diminuir a carga, se fizer mais de 20 aumente a carga)",Cl={nome:"Esteira Trote",tempo:"20 a 30 MIN",obs:"Pode ser na esteira ou na rua, corrida leve a moderada"},As={A:{itens:[["Cadeira extensora","Quadr\xEDceps","Isolador","3x16-20",40,60],["Agachamento m\xE1quina","Quadr\xEDceps","Composto","3x16-20",40,60],["Agachamento sum\xF4 ta\xE7a","Quadr\xEDceps","Composto","3x16-20",16,60],["Cadeira adutora","Adutores","Isolador","3x16-20",50,60],["Panturrilha sentado","Panturrilha","Isolador","3x16-20",30,60],["Eleva\xE7\xE3o lateral com halteres","Deltoide Lateral","Isolador","3x16-20",7,60],["Desenvolvimento Sentado com Barra Reta","Ombro Anterior","Composto","3x16-20",14,60],["Prancha Isom\xE9trica na Bola Su\xED\xE7a","Abd\xF4men","Isolador","4x1",0,60,"Isometria: 4 s\xE9ries de 1 minuto (reps = minutos)."]],aerobico:{nome:"Bicicleta",tempo:"20 a 30 MIN",obs:""}},B:{itens:[["Crossover Polia Alta","Peitoral","Isolador","3x16-20",20,60],["Crucifixo M\xE1quina","Peitoral","Isolador","3x16-20",60,60],["Supino Reto no Smith","Peitoral","Composto","3x16-20",20,60],["Supino Inclinado com Halteres","Peitoral Superior","Composto","3x16-20",12,60],["Eleva\xE7\xE3o Frontal com Halteres","Ombro Anterior","Isolador","3x16-20",5,60],["Triceps corda","Tr\xEDceps","Isolador","3x16-20",35,60],["Triceps franc\xEAs com halter sentado","Tr\xEDceps","Isolador","3x16-20",12,60],["Abdominal m\xE1quina","Abd\xF4men","Isolador","3x20",0,60]],aerobico:Cl},C:{itens:[["Cadeira Flexora","Posterior Coxa","Isolador","3x16-20",50,60],["Mesa Flexora","Posterior Coxa","Isolador","3x16-20",25,60],["Stiff p\xE9s pr\xF3ximo com Barra Livre","Posterior Coxa","Composto","3x16-20",30,60],["Cadeira Abdutora","Gl\xFAteos","Isolador","3x16-20",60,60],["Panturrilha em p\xE9 (smith)","Panturrilha","Isolador","3x16-20",60,60],["Crucifixo invertido m\xE1quina","Posterior Ombro","Isolador","3x16-20",50,60],["Encolhimento de Ombros com Halteres","Trap\xE9zio","Isolador","3x16-20",20,60],["Abdominal cruzado","Abd\xF4men","Isolador","3x20",0,60,Il+" \u2014 20 cada lado"]],aerobico:{nome:"Bicicleta",tempo:"20 a 30 MIN",obs:""}},D:{itens:[["Puxada alta pronada","Dorsal","Composto","3x16-20",40,60],["Puxada alta tri\xE2ngulo","Dorsal","Composto","3x16-20",40,60],["Remada cavalinho","Dorsal","Composto","3x16-20",30,60],["Remada serrote","Dorsal","Composto","3x16-20",12,60],["Remada Alta com Barra W","Deltoide Lateral","Composto","3x16-20",30,60],["Rosca pronada barra","B\xEDceps","Isolador","3x16-20",14,60],["Rosca Simultaneo na Polia Alta","B\xEDceps","Isolador","3x16-20",20,60],["Banco romano (lombar/eretores da coluna)","Lombares","Isolador","3x15",0,60,"Observe que deve curvar a coluna neste exerc\xEDcio; caso fique muito f\xE1cil, abrace uma anilha junto ao peito."]],aerobico:Cl}};function Co(n,t=Object.keys(As)){for(let e of t){let i=As[e];n.importarFicha(e,i.itens.map(([s,r,a,o,c,l,u])=>({nome:s,grupo:r,tipo:a,sets:o,carga:c,descanso:l,obs:u??Il})),i.aerobico)}return t}var Rs=n=>(Math.round(n*10)/10).toLocaleString("pt-BR"),Ge=n=>{let[t,e,i]=String(n).split("-");return`${i}/${e}/${t}`};function Wn(n,{unidade:t="",area:e=!1}={}){if(!n.length)return"";let l=n.map(w=>w.y),u=Math.min(...l),h=Math.max(...l);u===h&&(u-=1,h+=1);let d=(h-u)*.15;u-=d,h+=d;let f=w=>34+(n.length===1?292/2:w*292/(n.length-1)),v=w=>14+(1-(w-u)/(h-u))*126,_=n.map((w,P)=>[f(P),v(w.y)]),g=_.map((w,P)=>`${P?"L":"M"}${w[0].toFixed(1)},${w[1].toFixed(1)}`).join(" "),p=[0,1,2,3].map(w=>{let P=u+(h-u)*w/3,k=v(P);return`<line x1="34" x2="326" y1="${k}" y2="${k}" stroke="#262626"/><text x="30" y="${k+3}" text-anchor="end" font-size="9" fill="#737373">${Rs(P)}</text>`}).join(""),C=n.length<=3?n.map((w,P)=>P):[0,Math.floor((n.length-1)/2),n.length-1],L=[...new Set(C)].map(w=>`<text x="${f(w)}" y="162" text-anchor="${w===0?"start":w===n.length-1?"end":"middle"}" font-size="9" fill="#737373">${$(Ge(n[w].x))}</text>`).join(""),E=_.map((w,P)=>`<circle cx="${w[0]}" cy="${w[1]}" r="3.5" fill="#ff2d3d"/><text x="${w[0]}" y="${w[1]-8}" text-anchor="middle" font-size="9" font-weight="700" fill="#e5e5e5">${Rs(n[P].y)}</text>`).join(""),N=e&&_.length>1?`<path d="${g} L${_[_.length-1][0]},140 L${_[0][0]},140 Z" fill="#ff2d3d" opacity=".15"/>`:"";return`<svg viewBox="0 0 340 170" class="w-full" role="img" aria-label="${$(t)}">${p}${N}<path d="${g}" fill="none" stroke="#ff2d3d" stroke-width="2" stroke-linejoin="round"/>${E}${L}</svg>`}function Pl(n){let e=2*Math.PI*46,i=Math.max(0,Math.min(100,n)),s=i/100*e;return`<svg viewBox="0 0 120 120" class="w-32 h-32 mx-auto"><circle cx="60" cy="60" r="46" fill="none" stroke="#2563eb" stroke-width="16"/><circle cx="60" cy="60" r="46" fill="none" stroke="#ff2d3d" stroke-width="16" stroke-dasharray="${s} ${e-s}" transform="rotate(-90 60 60)"/><text x="60" y="65" text-anchor="middle" font-size="16" font-weight="800" fill="#f5f5f5">${Rs(i)}%</text></svg>`}function qn(n,{cor:t="#ff2d3d",fmtY:e=Rs}={}){if(!n.length)return"";let i=340,s=150,r=16,a=22,o=4,c=(i-o*(n.length-1))/n.length,l=Math.max(...n.map(u=>u.y),1);return`<svg viewBox="0 0 ${i} ${s}" class="w-full" role="img">${n.map((u,h)=>{let d=u.y/l*(s-r-a),f=h*(c+o),v=s-a-d;return`<rect x="${f.toFixed(1)}" y="${v.toFixed(1)}" width="${c.toFixed(1)}" height="${Math.max(d,u.y?2:0).toFixed(1)}" rx="3" fill="${t}" opacity="${u.destaque?1:.75}"/>${u.y?`<text x="${(f+c/2).toFixed(1)}" y="${(v-4).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#e5e5e5">${$(e(u.y))}</text>`:""}<text x="${(f+c/2).toFixed(1)}" y="${s-8}" text-anchor="middle" font-size="8" fill="#737373">${$(u.rot)}</text>`}).join("")}</svg>`}function Mr(n,{normalizar:t=!1,unidade:e=""}={}){let l=n.filter(P=>P.pontos.length).map(P=>{let k=P.pontos[0].y;return{...P,pontos:P.pontos.map(S=>({x:S.x,y:t?k?S.y/k*100:100:S.y}))}});if(!l.length)return"";let u=[...new Set(l.flatMap(P=>P.pontos.map(k=>k.x)))].sort(),h=new Map(u.map((P,k)=>[P,k])),d=l.flatMap(P=>P.pontos.map(k=>k.y)),f=Math.min(...d),v=Math.max(...d);f===v&&(f-=1,v+=1);let _=(v-f)*.12;f-=_,v+=_;let g=P=>34+(u.length===1?292/2:h.get(P)*292/(u.length-1)),p=P=>14+(1-(P-f)/(v-f))*136,C=[0,1,2,3].map(P=>{let k=f+(v-f)*P/3,S=p(k);return`<line x1="34" x2="326" y1="${S}" y2="${S}" stroke="#262626"/><text x="30" y="${S+3}" text-anchor="end" font-size="9" fill="#737373">${Rs(k)}</text>`}).join(""),E=[u[0],u[u.length-1]].filter((P,k,S)=>S.indexOf(P)===k).map(P=>`<text x="${g(P)}" y="172" text-anchor="${P===u[0]?"start":"end"}" font-size="9" fill="#737373">${$(Ge(P))}</text>`).join(""),N=l.map(P=>{let k=P.pontos.map(M=>[g(M.x),p(M.y)]);return`<path d="${k.map((M,z)=>`${z?"L":"M"}${M[0].toFixed(1)},${M[1].toFixed(1)}`).join(" ")}" fill="none" stroke="${$(P.cor)}" stroke-width="2" stroke-linejoin="round"/>`+k.map(M=>`<circle cx="${M[0].toFixed(1)}" cy="${M[1].toFixed(1)}" r="3" fill="${$(P.cor)}"/>`).join("")}).join(""),w=l.map(P=>`<span class="inline-flex items-center gap-1 text-[10px] font-bold mr-3 mt-1"><span class="w-3 h-1 rounded" style="background:${$(P.cor)}"></span>${$(P.nome)}</span>`).join("");return`<svg viewBox="0 0 340 180" class="w-full" role="img" aria-label="${$(e)}">${C}${E}${N}</svg><div class="text-center">${w}</div>`}var pi=[["peso","Peso","geral","kg",/^peso/],["estatura","Estatura","geral","cm",/^estatura/],["idade","Idade","geral","anos",/^idade/],["torax","T\xF3rax","perimetria","cm",/^torax/],["abdomen","Abd\xF4men","perimetria","cm",/^abdomen/],["cintura","Cintura","perimetria","cm",/^cintura/],["quadril","Quadril","perimetria","cm",/^quadril/],["bracoE","Bra\xE7o Esquerdo","perimetria","cm",/^braco esq/],["bracoD","Bra\xE7o Direito","perimetria","cm",/^braco dir/],["coxaE","Coxa Esquerda","perimetria","cm",/^coxa esq/],["coxaD","Coxa Direita","perimetria","cm",/^coxa dir/],["pernaE","Perna Esquerda","perimetria","cm",/^perna esq/],["pernaD","Perna Direita","perimetria","cm",/^perna dir/],["tricipital","Tricipital","antropometria","mm",/^tric/],["subescapular","Subescapular","antropometria","mm",/^subesc/],["supraIliaca","Supra-Il\xEDaca","antropometria","mm",/^supra/],["peitoral","Peitoral","antropometria","mm",/^peitoral/],["axilarMedia","Axilar M\xE9dia","antropometria","mm",/^axilar/],["abdominal","Abdominal","antropometria","mm",/^abdominal/],["coxaDobra","Coxa","antropometria","mm",/^coxa\b(?! ?(esq|dir))/],["percProposta","% Proposta","outros","%",/^% ?proposta/],["imc","IMC","resultados","",/^imc/],["rcq","RCQ","resultados","",/^r[cg]q|^rca/],["somaPerimetria","Soma perimetria","resultados","cm",/^soma perim/],["somaAntropometria","Soma antropometria","resultados","mm",/^soma antrop/]];var Do={geral:"Dados gerais",perimetria:"Perimetria",antropometria:"Antropometria",outros:"Outros",resultados:"Resultados"},Dl=n=>Gt(n).replace(/[|_]/g," ").replace(/\s+/g," ").trim();function Io(n){let t=String(n??"").replace(",",".").match(/\d+(?:\.\d+)?/);return t?parseFloat(t[0]):null}function Ll(n){let t=String(n??"").match(/(\d{1,2})\s*[\/.-]\s*(\d{1,2})\s*[\/.-]\s*(\d{4})/);if(!t)return null;let[e,i,s]=[+t[1],+t[2],+t[3]];return i>=1&&i<=12&&e>=1&&e<=31?`${s}-${String(i).padStart(2,"0")}-${String(e).padStart(2,"0")}`:null}var Cf=(n,t)=>{let e=Array.from({length:n.length+1},(i,s)=>[s,...Array(t.length).fill(0)]);for(let i=1;i<=t.length;i++)e[0][i]=i;for(let i=1;i<=n.length;i++)for(let s=1;s<=t.length;s++)e[i][s]=Math.min(e[i-1][s]+1,e[i][s-1]+1,e[i-1][s-1]+(n[i-1]===t[s-1]?0:1));return e[n.length][t.length]},Ul=(n,t)=>Cf(n,t)/Math.max(n.length,t.length,1),If=["perimetria","antropometria","outros","resultados","graficos"],Po={};for(let n of pi)(Po[n[2]]=Po[n[2]]||[]).push(n);var Pf=/dobra|polloc|jackson|petroski|guedes|faulkner|durnin/;async function Nl(n,t){let e={valores:{},avisos:[]},i=null;for(let r of n){let a=Dl(r.texto),o=a.replace(/[\d%].*$/,"").replace(/[^a-z ]/g,"").trim(),c=/\d/.test(a);if(!i){Pf.test(a)&&(i="geral",e.protocolo=r.texto.replace(/[|]/g,"").trim());continue}if(!c){let f=If.map(v=>[v,Ul(o,v)]).sort((v,_)=>v[1]-_[1])[0];f&&f[1]<=.4&&o.length>=4&&(i=f[0]);continue}if(i==="graficos")continue;if(/\d{1,2}\s*[\/.-]\s*\d{1,2}\s*[\/.-]\s*\d{4}/.test(r.texto)||/\d{2}\/\d{2}\/\d{4}/.test(await t(r))){let f=Ll(r.texto)||Ll(await t(r));f&&(e[i==="outros"?"proxima":"data"]=f);continue}let l=Po[i]||[];if(!l.length)continue;let u=l.filter(f=>!(f[0]in e.valores)),h=l.map(f=>[f,Ul(o,Dl(f[1]))]).filter(f=>f[1]<=.4).sort((f,v)=>f[1]-v[1]).map(f=>f[0]).find(f=>!(f[0]in e.valores));if(h=h||u[0],!h)continue;let d=Io(await t(r));d!==null&&(e.valores[h[0]]=d)}i||e.avisos.push("N\xE3o reconheci a tela de avalia\xE7\xE3o do MFIT. Use o print da avalia\xE7\xE3o completa.");let s=n.map(r=>r.texto).join(`
`);return e._kg=[...s.matchAll(/(\d{2,3}[.,]\d{1,2})\s*kg/gi)].map(r=>Io(r[1])),e._pc=[...s.matchAll(/(\d{1,2}[.,]\d{1,2})\s*%/g)].map(r=>Io(r[1])),e}function Ol(n){let t=[];for(let e of pi){let i=e[0],s=n[i];typeof s=="number"&&e[3]==="mm"&&i!=="somaAntropometria"&&s>60&&(n[i]=Math.floor(s/10),t.push(`${e[1]}: ${s} \u2192 ${n[i]} mm (unidade lida como d\xEDgito)`))}if(typeof n.peso=="number"&&typeof n.estatura=="number"&&n.estatura>100){let e=Math.round(n.peso/Math.pow(n.estatura/100,2)*10)/10;(typeof n.imc!="number"||Math.abs(n.imc-e)>.3)&&(typeof n.imc=="number"&&t.push(`IMC: ${n.imc} \u2192 ${e} (recalculado de peso e altura)`),n.imc=e)}return t}function Fl(n){let t=[],e=r=>r.every(a=>typeof n[a]=="number")?r.reduce((a,o)=>a+n[o],0):null,i=e(["torax","abdomen","cintura","quadril","bracoE","bracoD","coxaE","coxaD","pernaE","pernaD"]),s=e(["tricipital","subescapular","supraIliaca","peitoral","axilarMedia","abdominal","coxaDobra"]);if(i!==null&&typeof n.somaPerimetria=="number"&&Math.abs(i-n.somaPerimetria)>.6&&t.push(`Perimetria: a soma dos campos (${i.toFixed(1)}) n\xE3o bate com "Soma perimetria" (${n.somaPerimetria}). Confira os valores.`),s!==null&&typeof n.somaAntropometria=="number"&&Math.abs(s-n.somaAntropometria)>.6&&t.push(`Dobras: a soma dos campos (${s}) n\xE3o bate com "Soma antropometria" (${n.somaAntropometria}). Confira os valores.`),typeof n.peso=="number"&&typeof n.estatura=="number"&&typeof n.imc=="number"){let r=n.peso/Math.pow(n.estatura/100,2);Math.abs(r-n.imc)>.3&&t.push(`IMC lido (${n.imc}) difere do calculado (${r.toFixed(1)}).`)}return typeof n.massaMagra=="number"&&typeof n.massaGorda=="number"&&typeof n.peso=="number"&&Math.abs(n.massaMagra+n.massaGorda-n.peso)>.6&&t.push("Massa magra + massa gorda n\xE3o bate com o peso."),t}function kl(n){let t=n.valores,e=n._kg||[],i=n._pc||[];for(let s=0;s<i.length;s++)for(let r=0;r<i.length;r++)s!==r&&Math.abs(i[s]+i[r]-100)<.1&&i[r]<=60&&(t.percMassaMagra=i[s],t.percGordura=i[r],s=r=i.length);if(typeof t.peso=="number")for(let s=0;s<e.length;s++)for(let r=0;r<e.length;r++)s!==r&&Math.abs(e[s]+e[r]-t.peso)<.6&&e[s]>e[r]&&(t.massaMagra=e[s],t.massaGorda=e[r],s=r=e.length);return t.percGordura===void 0&&typeof t.massaGorda=="number"&&typeof t.peso=="number"&&(t.percGordura=Math.round(t.massaGorda/t.peso*1e4)/100),delete n._kg,delete n._pc,n}var Is=(n,t,e)=>`<div class="flex gap-2 mb-3">${e.map(([i,s])=>`<button data-action="${n}" data-v="${i}" class="btn ${t===i?"bg-red-600":"bg-neutral-800"} !py-2 flex-1">${s}</button>`).join("")}</div>`,oe=n=>n==null||n===""?"\u2014":(Math.round(Number(n)*100)/100).toLocaleString("pt-BR"),Ps=n=>`<div class="card text-sm text-neutral-400 text-center">${n}</div>`,Bl=["#ff2d3d","#3b82f6","#22c55e","#eab308"],Df=[[30,"30 dias"],[90,"90 dias"],[0,"Tudo"]],Lf=n=>{let t=new Date(Date.now()-n*864e5);return[t.getFullYear(),String(t.getMonth()+1).padStart(2,"0"),String(t.getDate()).padStart(2,"0")].join("-")},Vl=n=>n===null?"":`<span class="text-[10px] font-black px-2 py-0.5 rounded ${n>0?"bg-green-950 text-green-400":n<0?"bg-red-950 text-red-400":"bg-neutral-800 text-neutral-400"}">${n>0?"\u25B2 +":n<0?"\u25BC ":"= "}${oe(n)}%</span>`;function Uf(n,t){let e=n.pontos.filter(r=>!t||r.dia>=t),i=e.length?e[0].carga:null,s=e.length?e[e.length-1].carga:null;return{...n,pontos:e,first:i,last:s,pct:e.length>=2&&i>0?(s-i)/i*100:null}}function Nf(n,t){return`<section class="card mb-3" data-nome-card="${$(n.nome)}">
    <div class="flex justify-between items-start gap-2 mb-1"><div class="min-w-0"><h3 class="font-black truncate">${$(n.nome)}</h3><p class="text-[10px] text-neutral-500">${$(n.grupo)}${n.fichas.length?" \xB7 Ficha "+$(n.fichas.join(" ")):""}</p></div><div class="text-right shrink-0"><div class="font-black text-lg tabular-nums">${$(oe(n.last))} kg</div>${Vl(n.pct)}</div></div>
    ${Wn(n.pontos.slice(-12).map(e=>({x:e.dia,y:e.carga})),{unidade:"kg"})}
    <p class="text-[10px] text-neutral-500 text-center">${n.pontos.length} dia(s) \xB7 come\xE7ou em ${$(oe(n.first))} kg</p>
    <div class="flex gap-1.5 overflow-x-auto mt-2 pb-1">${n.pontos.slice(-8).reverse().map(e=>`${t(n,e,"shrink-0 text-[10px] font-bold px-2 py-1 rounded-lg bg-[#050505] border border-neutral-800 text-neutral-300")}${$(Ge(e.dia).slice(0,5))} \xB7 ${$(oe(e.carga))}kg \u270E</button>`).join("")}</div>
  </section>`}function Of(n,t){let e=(t.cargasComp||[]).map(u=>n.find(h=>h.k===u)).filter(Boolean),i={};for(let u of n)(i[u.grupo||"Outros"]||=[]).push(u);let s='<input data-busca class="inp mb-3" placeholder="Buscar exerc\xEDcio\u2026" aria-label="Buscar exerc\xEDcio">'+Object.keys(i).sort().map(u=>`<div class="mb-2"><p class="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-1">${$(u)}</p><div class="flex flex-wrap gap-1.5">${i[u].map(h=>{let d=e.includes(h);return`<button data-nome-card="${$(h.nome)}" data-action="cargas-comp-toggle" data-k="${$(h.k)}" class="text-[11px] font-bold px-2.5 py-1.5 rounded-lg border ${d?"bg-red-600 border-red-500 text-white":"bg-[#0a0a0a] border-neutral-800 text-neutral-300"}">${d?"\u2713 ":""}${$(h.nome)}</button>`}).join("")}</div></div>`).join(""),r=e.length?`<section class="card mb-3"><h3 class="font-black mb-1">Compara\xE7\xE3o</h3><p class="text-[10px] text-neutral-500 mb-2">Carga em % da 1\xAA medida: m\xE1quinas diferentes ficam na mesma escala.</p>${Mr(e.map((u,h)=>({nome:u.nome,cor:Bl[h],pontos:u.pontos.map(d=>({x:d.dia,y:d.carga}))})),{normalizar:!0,unidade:"%"})}
    <div class="mt-3 rounded-lg overflow-hidden">${e.map((u,h)=>`<div class="flex justify-between items-center gap-2 px-3 py-2 text-sm ${h%2?"":"bg-neutral-800/60"}"><span class="flex items-center gap-2 min-w-0"><span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${Bl[h]}"></span><span class="truncate">${$(u.nome)}</span></span><span class="tabular-nums shrink-0">${$(oe(u.first))} \u2192 ${$(oe(u.last))} kg ${Vl(u.pct)}</span></div>`).join("")}</div></section>`:"",a=n.filter(u=>u.pct!==null).sort((u,h)=>h.pct-u.pct),o=a.filter(u=>u.pct>0).slice(0,8),c=a.filter(u=>u.pct<0).slice(-5).reverse(),l=a.length?`<section class="card mb-3"><h3 class="font-black mb-1">Quem mais evoluiu</h3><p class="text-[10px] text-neutral-500 mb-2">Varia\xE7\xE3o da 1\xAA para a \xFAltima carga no per\xEDodo.</p>${o.length?qn(o.map(u=>({rot:u.nome.slice(0,8),y:Math.round(u.pct*10)/10})),{cor:"#22c55e",fmtY:u=>"+"+oe(u)+"%"}):'<p class="text-xs text-neutral-500">Nenhum exerc\xEDcio subiu no per\xEDodo.</p>'}${c.length?`<p class="text-[10px] font-black uppercase text-red-400 mt-3 mb-1">Ca\xEDram</p>${c.map(u=>`<div class="flex justify-between text-xs py-1 border-b border-neutral-900"><span>${$(u.nome)}</span><span class="text-red-400 font-bold">${oe(u.pct)}%</span></div>`).join("")}`:""}</section>`:"";return`<h3 class="lbl mb-2">Escolha os exerc\xEDcios (at\xE9 4)</h3>${s}${r}${l}`}function Hl(n,t){let e=n.getEvolucao(),i=Is("cargas-aba",t.cargasAba,[["graficos","Gr\xE1ficos"],["comparar","Comparar"],["planilha","Planilha"]]);if(!e.exercicios.length)return i+Ps("Ainda n\xE3o h\xE1 cargas registradas. Finalize um treino para ver a evolu\xE7\xE3o.");let s=Is("cargas-periodo",t.cargasPeriodo??0,Df),r=t.cargasPeriodo?Lf(t.cargasPeriodo):"",a=e.exercicios.map(u=>Uf(u,r)).filter(u=>u.pontos.length);if(!a.length)return i+s+Ps("Nenhuma carga nesse per\xEDodo. Escolha outro per\xEDodo.");if(t.cargasAba==="comparar")return i+s+Of(a,t);let o=(u,h,d)=>`<button data-action="carga-dia" data-k="${$(u.k)}" data-dia="${$(h.dia)}" data-nome="${$(u.nome)}" class="${d}">`;if(t.cargasAba==="planilha"){let u=d=>`<div data-nome-card="${$(d.nome)}" class="flex items-center gap-3 px-3 py-3 border-t border-neutral-800 min-w-max"><div class="sticky left-0 bg-[#111] pr-3 w-32 shrink-0 text-sm font-semibold">${$(d.nome)}</div>${d.pontos.slice(-8).map(f=>`${o(d,f,"text-center shrink-0")}<div class="text-[10px] text-neutral-400">${$(Ge(f.dia))}</div><span class="inline-block bg-red-600/90 rounded-full px-2 py-1 text-xs font-bold mt-1">${$(oe(f.carga))}kg \u270E</span></button>`).join('<span class="text-neutral-600 shrink-0">\u2192</span>')}</div>`,h=zl(a,t);return i+s+'<input data-busca class="inp mb-3" placeholder="Buscar exerc\xEDcio\u2026" aria-label="Buscar exerc\xEDcio">'+Is("cargas-grupo",t.cargasGrupo||"ficha",[["ficha","Por ficha"],["musculo","Por m\xFAsculo"]])+h.map(([d,f])=>`<h3 class="titulo !text-lg mt-5 mb-2">${$(d)}</h3><div class="card !p-0 overflow-x-auto">${f.map(u).join("")}</div>`).join("")}let c=zl(a,t);return i+s+'<input data-busca class="inp mb-3" placeholder="Buscar exerc\xEDcio\u2026" aria-label="Buscar exerc\xEDcio">'+Is("cargas-grupo",t.cargasGrupo||"ficha",[["ficha","Por ficha"],["musculo","Por m\xFAsculo"]])+c.map(([u,h])=>`<h3 class="titulo !text-lg mt-5 mb-2">${$(u)}</h3>${h.map(d=>Nf(d,o)).join("")}`).join("")}function zl(n,t){let e=(t.cargasGrupo||"ficha")==="ficha",i={};for(let s of n)for(let r of e?s.fichas.length?s.fichas.map(a=>"Ficha "+a):["Fora das fichas atuais"]:[s.grupo])(i[r]||=[]).push(s);return Object.keys(i).sort((s,r)=>(s.startsWith("Fora")?1:0)-(r.startsWith("Fora")?1:0)||s.localeCompare(r)).map(s=>[s,i[s]])}var Sr=n=>{let t=Math.floor(n),e=Math.round((n-t)*60);return e===60&&(t++,e=0),`${t}:${String(e).padStart(2,"0")}/km`},wr=n=>n.km>0&&n.min>0?n.min/n.km:null;function Gl(n){let t='<button data-action="form-cardio" class="btn-primary w-full mb-4">+ REGISTRAR CARDIO</button>',e=n.listCardio();if(!e.length)return t+Ps("Nenhum cardio registrado ainda. Registre corrida, bike ou esteira para acompanhar sua evolu\xE7\xE3o.");let i=w=>({km:w.reduce((P,k)=>P+k.km,0),min:w.reduce((P,k)=>P+k.min,0),n:w.length}),s=Date.now(),r=s-30*864e5,a=s-60*864e5,o=i(e),c=i(e.filter(w=>w.d.getTime()>=r)),l=i(e.filter(w=>w.d.getTime()>=a&&w.d.getTime()<r)),u=(w,P,k="text-white")=>`<div class="bg-[#0a0a0a] p-3 rounded-xl border border-neutral-900"><p class="text-xl font-black ${k} tabular-nums">${$(w)}</p><p class="text-[8px] text-neutral-500 font-black uppercase tracking-widest mt-1">${$(P)}</p></div>`,h=(w,P,k,S,M=!1)=>{let z=P!=null&&k!=null,X=z?P-k:0,K=z&&X!==0?M?X<0:X>0:null;return`<div class="flex justify-between items-center py-2 border-b border-neutral-900 text-xs"><span class="text-neutral-400">${w}</span><span class="tabular-nums"><span class="text-neutral-500">${k==null?"\u2014":S(k)}</span> \u2192 <b class="text-white">${P==null?"\u2014":S(P)}</b>${K===null?"":` <span class="${K?"text-green-500":"text-red-500"} font-black">${K?"\u25B2":"\u25BC"}</span>`}</span></div>`},d=`<section class="card mb-3"><h3 class="lbl mb-1">\xDAltimos 30 dias x 30 anteriores</h3><div class="flex justify-between text-[9px] font-black uppercase text-neutral-500 pb-1"><span>Antes \u2192 agora</span><span></span></div>
    ${h("Treinos",c.n,l.n,w=>String(w))}${h("Dist\xE2ncia",c.km,l.km,w=>oe(w)+" km")}${h("Tempo",c.min,l.min,w=>oe(w)+" min")}${h("Pace m\xE9dio",wr(c),wr(l),Sr,!0)}</section>`,f=new Date;f.setHours(12,0,0,0);let v=w=>{let P=new Date(w);return P.setDate(P.getDate()-(P.getDay()+6)%7),[P.getFullYear(),String(P.getMonth()+1).padStart(2,"0"),String(P.getDate()).padStart(2,"0")].join("-")},_={};for(let w of e){let P=v(w.d);_[P]=(_[P]||0)+w.km}let g=Array.from({length:12},(w,P)=>{let k=new Date(f);return k.setDate(k.getDate()-7*(11-P)),v(k)}),p=`<section class="card mb-3"><h3 class="lbl mb-1">Km por semana (12 semanas)</h3>${qn(g.map((w,P)=>({rot:w.slice(8,10)+"/"+w.slice(5,7),y:Math.round((_[w]||0)*10)/10,destaque:P===11})),{cor:"#3b82f6",fmtY:w=>oe(w)})}</section>`,C=e.filter(w=>w.km>0&&w.min>0).slice().reverse(),L=C.length>1?`<section class="card mb-3"><h3 class="lbl mb-1">Pace (min por km)</h3><p class="text-[10px] text-neutral-500 mb-1">Quanto menor, mais r\xE1pido. \xDAltimo: ${$(Sr(C[C.length-1].min/C[C.length-1].km))}</p>${Wn(C.map(w=>({x:w.dia,y:Math.round(w.min/w.km*100)/100})),{unidade:"min/km"})}</section>`:"",E=`<div class="grid grid-cols-4 gap-2 mb-3">${u(o.n,"Sess\xF5es")}${u(oe(o.km),"km")}${u(oe(o.min),"min")}${u(wr(o)?Sr(wr(o)):"\u2014","Pace m\xE9dio","text-blue-400")}</div>`,N=e.map(w=>`<div class="flex items-center gap-2 py-2.5 border-b border-neutral-900"><div class="min-w-0 flex-1"><p class="text-sm font-bold truncate">${$(w.tipo)} <span class="text-neutral-500 font-normal text-xs">\xB7 ${$(Ge(w.dia))}</span></p><p class="text-[11px] text-neutral-400 tabular-nums">${w.km?oe(w.km)+" km":""}${w.min?" \xB7 "+oe(w.min)+" min":""}${w.km&&w.min?" \xB7 "+Sr(w.min/w.km):""}${w.kcal?" \xB7 "+oe(w.kcal)+" kcal":""}</p></div><button data-action="cardio-editar" data-id="${$(w.id)}" class="btn-ghost !py-1.5 !px-3 text-xs">Editar</button><button data-action="cardio-excluir" data-id="${$(w.id)}" aria-label="Excluir" class="btn bg-red-950 text-red-400 !py-1.5 !px-2.5 text-xs">\u{1F5D1}</button></div>`).join("");return t+E+d+p+L+`<section class="card mb-3"><h3 class="lbl mb-1">Registros</h3>${N}</section>`}function $l(n){let t=n.compararPeriodos(30),e=n.sonoVsDesempenho(),i=(o,c)=>o==null||c==null?"":o===c?'<span class="text-neutral-500 text-[10px]">=</span>':`<span class="${o>c?"text-green-500":"text-red-500"} text-[10px] font-black">${o>c?"\u25B2":"\u25BC"} ${oe(Math.abs(o-c))}</span>`,s=(o,c,l,u,h=u)=>`<div class="grid grid-cols-[1fr_auto_auto_auto] gap-3 items-center py-2 border-b border-neutral-900 text-xs"><span class="text-neutral-400">${o}</span><span class="text-right tabular-nums text-white font-black">${c==null?"\u2014":u(c)}</span><span class="text-right tabular-nums text-neutral-500">${l==null?"\u2014":u(l)}</span><span class="text-right w-16">${c==null||l==null?"":c===l?'<span class="text-neutral-500 text-[10px]">=</span>':`<span class="${c>l?"text-green-500":"text-red-500"} text-[10px] font-black">${c>l?"\u25B2":"\u25BC"} ${h(Math.abs(c-l))}</span>`}</span></div>`,r='<div class="grid grid-cols-[1fr_auto_auto_auto] gap-3 text-[9px] font-black uppercase text-neutral-500 pb-1"><span>Per\xEDodo</span><span class="text-right">\xDAltimos 30</span><span class="text-right">30 antes</span><span class="text-right">Dif.</span></div>',a=e.some(o=>o.n>0);return`<section class="card mb-3"><h3 class="lbl mb-2">Comparativo de per\xEDodos</h3>${r}
    ${s("Treinos",t.atual.treinos,t.anterior.treinos,o=>String(o))}${s("Tonelagem",t.atual.ton,t.anterior.ton,o=>oe(Math.round(o/100)/10)+" t",o=>oe(Math.round(o/100)/10)+" t")}${s("S\xE9ries",t.atual.series,t.anterior.series,o=>String(o))}${s("Sono m\xE9dio",t.atual.sono,t.anterior.sono,o=>oe(o)+" h")}</section>
    <section class="card mb-3"><h3 class="lbl mb-1">Sono x desempenho</h3><p class="text-[10px] text-neutral-500 mb-2">Kg por treino (carga \xD7 reps), agrupado pelo sono registrado. Entre par\xEAnteses: n\xBA de treinos.</p>${a?qn(e.map(o=>({rot:`${o.rot} (${o.n})`,y:o.media})),{cor:"#8b5cf6",fmtY:o=>oe(o)+" kg"}):'<p class="text-xs text-neutral-500">Fa\xE7a check-ins com o sono para ver como ele muda seu rendimento.</p>'}</section>`}function Wl(n){let t=(s,r,a,o)=>`<div class="flex items-center gap-2 py-2 border-b border-neutral-900"><div class="flex-1 min-w-0"><p class="text-sm font-bold">${s}</p><p class="text-[11px] text-neutral-500">${r}</p></div><button data-action="${o}" data-id="${$(a)}" aria-label="Excluir" class="btn bg-red-950 text-red-400 !py-1.5 !px-2.5 text-xs">\u{1F5D1}</button></div>`,e=n.listSessoes().slice(0,10),i=n.listCheckins().slice(0,10);return`<section class="card mb-3"><h3 class="lbl mb-1">Treinos recentes</h3><p class="text-[10px] text-neutral-600 mb-1">Apagar um treino remove tamb\xE9m as s\xE9ries dele. Para corrigir uma carga, toque na data no gr\xE1fico (\u270E).</p>${e.map(s=>t(`Ficha ${$(s.tr)} \xB7 ${$(Ge(s.dia))}`,`${s.n} s\xE9rie(s) \xB7 ${oe(s.ton)} kg`,s.id,"sessao-excluir")).join("")||'<p class="text-xs text-neutral-500">Nenhum treino.</p>'}</section>
    <section class="card mb-3"><h3 class="lbl mb-1">Check-ins recentes</h3>${i.map(s=>t(`Check-in \xB7 ${$(Ge(s.dia))}`,`sono ${s.sono==null?"\u2014":oe(s.sono)+" h"}`,s.id,"checkin-excluir")).join("")||'<p class="text-xs text-neutral-500">Nenhum check-in.</p>'}</section>`}function Er(n,t,e){let i=e.map(s=>`<div class="grid grid-cols-[1fr_1fr_auto] gap-2 items-end mb-2"><label><span class="lbl">${s.tipo==="AQUECIMENTO"?"\u{1F525} ":""}Carga (kg)${s.equip?` \xB7 ${$(s.equip)}`:""}</span><input id="ed-c-${$(s.id)}" class="inp !text-xl" inputmode="decimal" value="${$(s.carga)}"></label><label><span class="lbl">Reps</span><input id="ed-r-${$(s.id)}" class="inp !text-xl" inputmode="numeric" value="${$(s.reps)}"></label><button data-action="serie-excluir" data-id="${$(s.id)}" aria-label="Apagar s\xE9rie" class="h-12 w-12 rounded-xl bg-red-950 text-red-400 font-black">\u{1F5D1}</button></div>`).join("");return`<div class="bg-[#0a0a0a] w-full max-w-md max-h-[92vh] overflow-auto rounded-t-3xl border-t border-neutral-800 p-5"><p class="lbl">Corrigir \xB7 ${$(Ge(t))}</p><h3 class="font-black text-white text-lg uppercase mb-4">${$(n)}</h3>${i||'<p class="text-sm text-neutral-500">Nenhuma s\xE9rie.</p>'}<div class="grid grid-cols-2 gap-2 mt-3"><button data-action="fechar" class="btn-ghost">Cancelar</button><button data-action="series-salvar" class="btn-primary">Salvar</button></div></div>`}var ql=n=>pi.filter(t=>t[2]===n),Cs=(n,t)=>`<h4 class="font-bold mt-4 mb-1">${$(n)}</h4><div class="rounded-lg overflow-hidden">${t.map(([e,i],s)=>`<div class="flex justify-between px-3 py-2 text-sm ${s%2?"":"bg-neutral-800/60"}"><span class="text-neutral-400">${$(e)}</span><span class="font-semibold">${$(i)}</span></div>`).join("")}</div>`;function Ff(n,t,e){let i=o=>o[3]?" "+o[3]:"",s=o=>ql(o).filter(c=>n[c[0]]!==void 0&&n[c[0]]!=="").map(c=>{let l=oe(n[c[0]])+i(c);if(e&&t&&typeof t[c[0]]=="number"&&typeof n[c[0]]=="number"){let u=n[c[0]]-t[c[0]];Math.abs(u)>.001&&(l+=`  (${u>0?"+":""}${oe(u)})`)}return[c[1],l]}),r=[["Data de avalia\xE7\xE3o",Ge(n.data)],...n.proxima?[["Pr\xF3xima avalia\xE7\xE3o",Ge(n.proxima)]]:[]],a=n.percGordura!==void 0?`<h4 class="font-bold mt-4 mb-1">Composi\xE7\xE3o corporal</h4><div class="grid grid-cols-2 gap-2 text-center mb-2"><div><div class="lbl">Massa magra</div><div class="font-black">${$(oe(n.massaMagra))} kg</div></div><div><div class="lbl">Massa gorda</div><div class="font-black">${$(oe(n.massaGorda))} kg</div></div></div>${Pl(Number(n.percGordura))}<div class="lbl text-center mt-1">% de gordura</div>`:"";return`<section class="card mb-3"><div class="flex justify-between items-start"><h3 class="font-black">${$(n.protocolo||"Avalia\xE7\xE3o")}</h3><button data-action="av-fechar" class="text-xs text-neutral-500">voltar</button></div>
    ${e&&t?`<p class="text-xs text-neutral-500 mt-1">Comparando com ${$(Ge(t.data))} (varia\xE7\xE3o entre par\xEAnteses)</p>`:""}
    ${Cs("Dados",[...r,...s("geral")])}${Cs("Perimetria",s("perimetria"))}${Cs("Antropometria",s("antropometria"))}${Cs("Resultados",s("resultados"))}${n.percProposta!==void 0?Cs("Outros",[["% Proposta",oe(n.percProposta)+" %"]]):""}${a}
    <div class="grid grid-cols-2 gap-2 mt-4"><button data-action="av-editar" data-id="${$(n.id)}" class="btn-ghost">EDITAR</button><button data-action="av-excluir" data-id="${$(n.id)}" class="btn bg-red-950 text-red-400">EXCLUIR</button></div></section>`}function Xl(n,t){let e=n.listAvaliacoes(),i=Is("corpo-aba",t.corpoAba,[["lista","Avalia\xE7\xF5es"],["graficos","Gr\xE1ficos"]]),s='<div class="grid grid-cols-2 gap-2 mb-3"><button data-action="av-ler" class="btn-primary">\u{1F4F7} LER PRINT</button><button data-action="av-nova" class="btn-ghost">DIGITAR</button></div>';if(t.corpoAba==="graficos"){if(e.length<1)return i+s+Ps("Cadastre ao menos uma avalia\xE7\xE3o para ver os gr\xE1ficos.");let a=[...e].reverse(),o=(c,l)=>`<h3 class="font-black mt-4 mb-2">${$(c)}</h3>`+l.map(u=>{let h=pi.find(f=>f[0]===u)||[u,{percGordura:"% Gordura",massaMagra:"Massa magra",massaGorda:"Massa gorda"}[u],"",u==="percGordura"?"%":"kg"],d=a.filter(f=>typeof f[u]=="number").map(f=>({x:f.data,y:f[u]}));return d.length?`<section class="card mb-3"><h4 class="text-center font-bold mb-1">${$(h[1])}</h4>${Wn(d,{unidade:h[3],area:!0})}<div class="text-[10px] text-center text-neutral-500">${$(h[3]||"")}</div></section>`:""}).join("");return i+s+o("Composi\xE7\xE3o",["peso","percGordura","massaMagra","massaGorda"])+o("Perimetria",ql("perimetria").map(c=>c[0]))}if(t.avSel){let a=e.findIndex(o=>o.id===t.avSel);if(a>=0)return Ff(e[a],e[a+1],t.avCmp)}let r=e.map(a=>`<section class="card mb-3"><button data-action="av-abrir" data-id="${$(a.id)}" class="w-full text-left flex justify-between items-center"><div><div class="font-black">${$(a.protocolo||"Avalia\xE7\xE3o")}</div><div class="text-xs text-neutral-400">Realizada em: ${$(Ge(a.data))}</div></div><span class="text-neutral-500">\u203A</span></button><button data-action="av-comparar" data-id="${$(a.id)}" class="text-xs text-red-400 mt-2">Comparar com a anterior</button></section>`).join("");return i+s+(r||Ps("Nenhuma avalia\xE7\xE3o ainda. Toque em <b>LER PRINT</b> e escolha o print da avalia\xE7\xE3o do MFIT."))}function Tr(n,t={}){let e=(a,o,c,l="")=>`<label class="block"><span class="lbl">${$(o)}</span><input id="${a}" class="inp !text-left" value="${$(c??"")}" ${l}></label>`,i=Object.keys(Do).map(a=>{let o=pi.filter(c=>c[2]===a);return`<h4 class="font-bold mt-3 mb-1">${$(Do[a])}</h4><div class="grid grid-cols-2 gap-2">${o.map(c=>e("av-"+c[0],c[1]+(c[3]?` (${c[3]})`:""),n[c[0]],'inputmode="decimal"')).join("")}</div>`}).join(""),s=`<h4 class="font-bold mt-3 mb-1">Composi\xE7\xE3o</h4><div class="grid grid-cols-2 gap-2">${[["percGordura","% gordura"],["massaMagra","Massa magra (kg)"],["massaGorda","Massa gorda (kg)"]].map(([a,o])=>e("av-"+a,o,n[a],'inputmode="decimal"')).join("")}</div>`,r=[...(t.correcoes||[]).map(a=>`<p class="text-xs text-yellow-400">\u270E ${$(a)}</p>`),...(t.avisos||[]).map(a=>`<p class="text-xs text-red-400">\u26A0 ${$(a)}</p>`)].join("");return`<div class="card w-full max-w-md max-h-[92vh] overflow-auto"><h3 class="font-black mb-1">${t.lido?"Confira os dados lidos":"Avalia\xE7\xE3o f\xEDsica"}</h3>${t.lido?'<p class="text-xs text-neutral-400 mb-2">Leitura autom\xE1tica do print. Corrija o que estiver errado antes de salvar.</p>':""}${r}
    <div class="grid grid-cols-2 gap-2 mt-2">${e("av-protocolo","Protocolo",n.protocolo??"Pollock, 1984 \u2014 7 Dobras")}${e("av-data","Data",n.data??"",'type="date"')}${e("av-proxima","Pr\xF3xima avalia\xE7\xE3o",n.proxima??"",'type="date"')}</div>
    ${i}${s}
    <div class="grid grid-cols-2 gap-2 mt-4"><button data-action="av-salvar" data-id="${$(t.id||"")}" class="btn-primary">SALVAR</button><button data-action="fechar" class="btn-ghost">CANCELAR</button></div></div>`}var Yl=[...pi.map(n=>n[0]),"percGordura","massaMagra","massaGorda"];var Bu=vf(Fu(),1);var Vo=new URL("ocr/",document.baseURI).href,Ho;function pp(){return Ho=Ho||(0,Bu.createWorker)("por",1,{workerPath:Vo+"worker.min.js",corePath:Vo+"core.wasm.js",langPath:Vo,gzip:!0,workerBlobURL:!1}),Ho}function mp(n){return new Promise((t,e)=>{let i=URL.createObjectURL(n),s=new Image;s.onload=()=>{URL.revokeObjectURL(i),t(s)},s.onerror=()=>e(new Error("Imagem inv\xE1lida")),s.src=i})}function ku(n,t,e,i=!0){let r=Math.max(0,t.x0-6),a=Math.max(0,t.y0-6),o=Math.min(n.width-r,t.x1-t.x0+12),c=Math.min(n.height-a,t.y1-t.y0+12),l=document.createElement("canvas");l.width=Math.max(8,Math.round(o*e)),l.height=Math.max(8,Math.round(c*e));let u=l.getContext("2d");if(u.imageSmoothingQuality="high",u.drawImage(n,r,a,o,c,0,0,l.width,l.height),!i)return l;let h=u.getImageData(0,0,l.width,l.height),d=h.data,f=0;for(let _=0;_<d.length;_+=4)d[_]=.3*d[_]+.59*d[_+1]+.11*d[_+2],f+=d[_];let v=f/(d.length/4);for(let _=0;_<d.length;_+=4){let p=(v>128?d[_]:255-d[_])<140?0:255;d[_]=d[_+1]=d[_+2]=p}return u.putImageData(h,0,0),l}async function zu(n,t=()=>{}){t("Carregando leitor offline\u2026");let e=await pp(),i=await mp(n),s=Math.max(1,1400/i.width),r=ku(i,{x0:0,y0:0,x1:i.width,y1:i.height},s,!1);t("Lendo a tela\u2026"),await e.setParameters({tessedit_char_whitelist:"",tessedit_pageseg_mode:"3"});let{data:a}=await e.recognize(r,{},{blocks:!0}),o=[];for(let h of a.blocks||[])for(let d of h.paragraphs||[])for(let f of d.lines||[]){let v=(f.words||[]).filter(_=>_.text.trim());v.length&&o.push({texto:f.text.trim(),bbox:{x0:f.bbox.x0/s,y0:f.bbox.y0/s,x1:f.bbox.x1/s,y1:f.bbox.y1/s},palavras:v.map(_=>({t:_.text,b:{x0:_.bbox.x0/s,y0:_.bbox.y0/s,x1:_.bbox.x1/s,y1:_.bbox.y1/s}}))})}let c=0;await e.setParameters({tessedit_char_whitelist:"0123456789.,/%kgcmnoa ",tessedit_pageseg_mode:"7"});let u=kl(await Nl(o,async h=>{t(`Conferindo valores\u2026 ${++c}`);let d=h.palavras,f=d.findIndex(p=>/\d/.test(p.t)),v=f>=0?d[f].b.x0:h.bbox.x0+(h.bbox.x1-h.bbox.x0)*.55,_={x0:Math.min(v,h.bbox.x1-20),y0:h.bbox.y0,x1:Math.min(i.width,h.bbox.x1+10),y1:h.bbox.y1};return(await e.recognize(ku(i,_,3))).data.text.trim()||h.texto}));return u.correcoes=Ol(u.valores),u.avisos=Fl(u.valores),u.linhas=o.map(h=>h.texto),u}var oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lh=0,bc=1,uh=2;var yc=1,hh=2,Tn=3,zn=0,We=1,An=2,Vn=0,yi=1,Mc=2,Sc=3,wc=4,dh=5,ei=100,fh=101,ph=102,mh=103,gh=104,xh=200,_h=201,vh=202,bh=203,jr=204,Zr=205,yh=206,Mh=207,Sh=208,wh=209,Eh=210,Th=211,Ah=212,Rh=213,Ch=214,xa=0,_a=1,va=2,Mi=3,ba=4,ya=5,Ma=6,Sa=7,Ec=0,Ih=1,Ph=2,Hn=0,Dh=1,Lh=2,Uh=3,Nh=4,Oh=5,Fh=6,kh=7;var Tc=300,Ai=301,Ri=302,wa=303,Ea=304,or=306,Kr=1e3,ti=1001,Jr=1002,cn=1003,Bh=1004;var cr=1005;var gn=1006,Ta=1007;var li=1008;var bn=1009,Ac=1010,Rc=1011,us=1012,Aa=1013,ui=1014,Rn=1015,hs=1016,Ra=1017,Ca=1018,ds=1020,Cc=35902,Ic=35899,Pc=1021,Dc=1022,un=1023,Qi=1026,fs=1027,Lc=1028,Ia=1029,Uc=1030,Pa=1031;var Da=1033,lr=33776,ur=33777,hr=33778,dr=33779,La=35840,Ua=35841,Na=35842,Oa=35843,Fa=36196,ka=37492,Ba=37496,za=37808,Va=37809,Ha=37810,Ga=37811,$a=37812,Wa=37813,qa=37814,Xa=37815,Ya=37816,ja=37817,Za=37818,Ka=37819,Ja=37820,Qa=37821,to=36492,eo=36494,no=36495,io=36283,so=36284,ro=36285,ao=36286;var Bs=2300,Qr=2301,Yr=2302,hc=2400,dc=2401,fc=2402;var zh=3200,Vh=3201;var Nc=0,Hh=1,Gn="",Qe="srgb",Si="srgb-linear",zs="linear",ce="srgb";var bi=7680;var pc=519,Gh=512,$h=513,Wh=514,Oc=515,qh=516,Xh=517,Yh=518,jh=519,mc=35044;var Fc="300 es",mn=2e3,Vs=2001;var wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,Fs=Math.PI/180,ts=180/Math.PI;function ps(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function kc(n,t){return(n%t+t)%t}function gp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function xp(n,t,e){return n!==t?(e-n)/(t-n):0}function ks(n,t,e){return(1-e)*n+e*t}function _p(n,t,e,i){return ks(n,t,1-Math.exp(-e*i))}function vp(n,t=1){return t-Math.abs(kc(n,t*2)-t)}function bp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function yp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Mp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Sp(n,t){return n+Math.random()*(t-n)}function wp(n){return n*(.5-Math.random())}function Ep(n){n!==void 0&&(Vu=n);let t=Vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tp(n){return n*Fs}function Ap(n){return n*ts}function Rp(n){return(n&n-1)===0&&n!==0}function Cp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ip(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":n.set(o*u,c*h,c*d,o*l);break;case"YZY":n.set(c*d,o*u,c*h,o*l);break;case"ZXZ":n.set(c*h,c*d,o*u,o*l);break;case"XZX":n.set(o*u,c*v,c*f,o*l);break;case"YXY":n.set(c*f,o*u,c*v,o*l);break;case"ZYZ":n.set(c*v,c*f,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bc={DEG2RAD:Fs,RAD2DEG:ts,generateUUID:ps,clamp:ee,euclideanModulo:kc,mapLinear:gp,inverseLerp:xp,lerp:ks,damp:_p,pingpong:vp,smoothstep:bp,smootherstep:yp,randInt:Mp,randFloat:Sp,randFloatSpread:wp,seededRandom:Ep,degToRad:Tp,radToDeg:Ap,isPowerOfTwo:Rp,ceilPowerOfTwo:Cp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Pp,normalize:$e,denormalize:Ki},jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],v=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=_;return}if(h!==_||c!==d||l!==f||u!==v){let g=1-o,p=c*d+l*f+u*v+h*_,C=p>=0?1:-1,L=1-p*p;if(L>Number.EPSILON){let N=Math.sqrt(L),w=Math.atan2(N,p*C);g=Math.sin(g*w)/N,o=Math.sin(o*w)/N}let E=o*C;if(c=c*g+d*E,l=l*g+f*E,u=u*g+v*E,h=h*g+_*E,g===1-o){let N=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=N,l*=N,u*=N,h*=N}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+u*h+c*f-l*d,t[e+1]=c*v+u*d+l*h-o*f,t[e+2]=l*v+u*f+o*d-c*h,t[e+3]=u*v-o*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),d=c(i/2),f=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*v,this._y=l*f*h-d*u*v,this._z=l*u*v+d*f*h,this._w=l*u*h-d*f*v;break;case"YXZ":this._x=d*u*h+l*f*v,this._y=l*f*h-d*u*v,this._z=l*u*v-d*f*h,this._w=l*u*h+d*f*v;break;case"ZXY":this._x=d*u*h-l*f*v,this._y=l*f*h+d*u*v,this._z=l*u*v+d*f*h,this._w=l*u*h-d*f*v;break;case"ZYX":this._x=d*u*h-l*f*v,this._y=l*f*h+d*u*v,this._z=l*u*v-d*f*h,this._w=l*u*h+d*f*v;break;case"YZX":this._x=d*u*h+l*f*v,this._y=l*f*h+d*u*v,this._z=l*u*v-d*f*h,this._w=l*u*h-d*f*v;break;case"XZY":this._x=d*u*h-l*f*v,this._y=l*f*h-d*u*v,this._z=l*u*v+d*f*h,this._w=l*u*h+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Go=new tt,Hu=new ln,Kt=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],v=i[8],_=s[0],g=s[3],p=s[6],C=s[1],L=s[4],E=s[7],N=s[2],w=s[5],P=s[8];return r[0]=a*_+o*C+c*N,r[3]=a*g+o*L+c*w,r[6]=a*p+o*E+c*P,r[1]=l*_+u*C+h*N,r[4]=l*g+u*L+h*w,r[7]=l*p+u*E+h*P,r[2]=d*_+f*C+v*N,r[5]=d*g+f*L+v*w,r[8]=d*p+f*E+v*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,v=e*h+i*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=h*_,t[1]=(s*l-u*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($o.makeScale(t,e)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,e){return this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$o=new Kt;function zc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Hs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zh(){let n=Hs("canvas");return n.style.display="block",n}var Gu={};function es(n){n in Gu||(Gu[n]=!0,console.warn(n))}function Kh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $u=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let n={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Si]:{primaries:t,whitePoint:i,transfer:zs,toXYZ:$u,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:$u,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),n}var ie=Dp();function Bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ji(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bi,ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bi===void 0&&(Bi=Hs("canvas")),Bi.width=t.width,Bi.height=t.height;let s=Bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Bi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bn(e[i]/255)*255):e[i]=Bn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,ns=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wo(s[a].image)):r.push(Wo(s[a]))}else r=Wo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ta.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Up=0,qo=new tt,en=class n extends wn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ti,s=ti,r=gn,a=li,o=un,c=bn,l=n.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ps(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qo).x}get height(){return this.source.getSize(qo).y}get depth(){return this.source.getSize(qo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kr:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kr:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Tc;en.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],v=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(v+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(l+1)/2,E=(f+1)/2,N=(p+1)/2,w=(u+d)/4,P=(h+_)/4,k=(v+g)/4;return L>E&&L>N?L<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(L),s=w/i,r=P/i):E>N?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=w/s,r=k/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=P/r,s=k/r),this.set(i,s,r,e),this}let C=Math.sqrt((g-v)*(g-v)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(C)<.001&&(C=1),this.x=(g-v)/C,this.y=(h-_)/C,this.z=(d-u)/C,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends wn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new en(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends ea{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Gs=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),Pr.subVectors(this.max,Ls),zi.subVectors(t.a,Ls),Vi.subVectors(t.b,Ls),Hi.subVectors(t.c,Ls),Xn.subVectors(Vi,zi),Yn.subVectors(Hi,Vi),gi.subVectors(zi,Hi);let e=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-gi.z,gi.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,gi.z,0,-gi.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-gi.y,gi.x,0];return!Xo(e,zi,Vi,Hi,Pr)||(e=[1,0,0,0,1,0,0,0,1],!Xo(e,zi,Vi,Hi,Pr))?!1:(Dr.crossVectors(Xn,Yn),e=[Dr.x,Dr.y,Dr.z],Xo(e,zi,Vi,Hi,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ln=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],dn=new tt,Ir=new ni,zi=new tt,Vi=new tt,Hi=new tt,Xn=new tt,Yn=new tt,gi=new tt,Ls=new tt,Pr=new tt,Dr=new tt,xi=new tt;function Xo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xi.fromArray(n,r);let o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=t.dot(xi),l=e.dot(xi),u=i.dot(xi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Np=new ni,Us=new tt,Yo=new tt,is=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Np.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);let e=Us.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Us,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Yo)),this.expandByPoint(Us.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Un=new tt,jo=new tt,Lr=new tt,jn=new tt,Zo=new tt,Ur=new tt,Ko=new tt,wi=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jo.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(jo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Lr),o=jn.dot(this.direction),c=-jn.dot(Lr),l=jn.lengthSq(),u=Math.abs(1-a*a),h,d,f,v;if(u>0)if(h=a*c-o,d=a*o-c,v=r*u,h>=0)if(d>=-v)if(d<=v){let _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-v?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=v?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(jo).addScaledVector(Lr,d),f}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let i=Un.dot(this.direction),s=Un.dot(Un)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,i,s,r){Zo.subVectors(e,t),Ur.subVectors(i,t),Ko.crossVectors(Zo,Ur);let a=this.direction.dot(Ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,t);let c=o*this.direction.dot(Ur.crossVectors(jn,Ur));if(c<0)return null;let l=o*this.direction.dot(Zo.cross(jn));if(l<0||c+l>a)return null;let u=-o*jn.dot(Ko);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class n{constructor(t,e,i,s,r,a,o,c,l,u,h,d,f,v,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,u,h,d,f,v,_,g)}set(t,e,i,s,r,a,o,c,l,u,h,d,f,v,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=v,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,v=o*u,_=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+v*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=v+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*u,f=c*h,v=l*u,_=l*h;e[0]=d+_*o,e[4]=v*o-f,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-v,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*u,f=c*h,v=l*u,_=l*h;e[0]=d-_*o,e[4]=-a*h,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*u,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*u,f=a*h,v=o*u,_=o*h;e[0]=c*u,e[4]=v*l-f,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=f*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,v=o*c,_=o*l;e[0]=c*u,e[4]=_-d*h,e[8]=v*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*h+v,e[10]=d-_*h}else if(t.order==="XZY"){let d=a*c,f=a*l,v=o*c,_=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+_,e[5]=a*u,e[9]=f*h-v,e[2]=v*h-f,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Fp)}lookAt(t,e,i){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Zn.crossVectors(i,Ke),Zn.lengthSq()===0&&(Math.abs(i.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Zn.crossVectors(i,Ke)),Zn.normalize(),Nr.crossVectors(Ke,Zn),s[0]=Zn.x,s[4]=Nr.x,s[8]=Ke.x,s[1]=Zn.y,s[5]=Nr.y,s[9]=Ke.y,s[2]=Zn.z,s[6]=Nr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],v=i[2],_=i[6],g=i[10],p=i[14],C=i[3],L=i[7],E=i[11],N=i[15],w=s[0],P=s[4],k=s[8],S=s[12],M=s[1],z=s[5],X=s[9],K=s[13],rt=s[2],q=s[6],ut=s[10],H=s[14],U=s[3],j=s[7],dt=s[11],mt=s[15];return r[0]=a*w+o*M+c*rt+l*U,r[4]=a*P+o*z+c*q+l*j,r[8]=a*k+o*X+c*ut+l*dt,r[12]=a*S+o*K+c*H+l*mt,r[1]=u*w+h*M+d*rt+f*U,r[5]=u*P+h*z+d*q+f*j,r[9]=u*k+h*X+d*ut+f*dt,r[13]=u*S+h*K+d*H+f*mt,r[2]=v*w+_*M+g*rt+p*U,r[6]=v*P+_*z+g*q+p*j,r[10]=v*k+_*X+g*ut+p*dt,r[14]=v*S+_*K+g*H+p*mt,r[3]=C*w+L*M+E*rt+N*U,r[7]=C*P+L*z+E*q+N*j,r[11]=C*k+L*X+E*ut+N*dt,r[15]=C*S+L*K+E*H+N*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],v=t[3],_=t[7],g=t[11],p=t[15];return v*(+r*c*h-s*l*h-r*o*d+i*l*d+s*o*f-i*c*f)+_*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*u-r*c*u)+g*(+e*l*h-e*o*f-r*a*h+i*a*f+r*o*u-i*l*u)+p*(-s*o*u-e*c*h+e*o*d+s*a*h-i*a*d+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],v=t[12],_=t[13],g=t[14],p=t[15],C=h*g*l-_*d*l+_*c*f-o*g*f-h*c*p+o*d*p,L=v*d*l-u*g*l-v*c*f+a*g*f+u*c*p-a*d*p,E=u*_*l-v*h*l+v*o*f-a*_*f-u*o*p+a*h*p,N=v*h*c-u*_*c-v*o*d+a*_*d+u*o*g-a*h*g,w=e*C+i*L+s*E+r*N;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return t[0]=C*P,t[1]=(_*d*r-h*g*r-_*s*f+i*g*f+h*s*p-i*d*p)*P,t[2]=(o*g*r-_*c*r+_*s*l-i*g*l-o*s*p+i*c*p)*P,t[3]=(h*c*r-o*d*r-h*s*l+i*d*l+o*s*f-i*c*f)*P,t[4]=L*P,t[5]=(u*g*r-v*d*r+v*s*f-e*g*f-u*s*p+e*d*p)*P,t[6]=(v*c*r-a*g*r-v*s*l+e*g*l+a*s*p-e*c*p)*P,t[7]=(a*d*r-u*c*r+u*s*l-e*d*l-a*s*f+e*c*f)*P,t[8]=E*P,t[9]=(v*h*r-u*_*r-v*i*f+e*_*f+u*i*p-e*h*p)*P,t[10]=(a*_*r-v*o*r+v*i*l-e*_*l-a*i*p+e*o*p)*P,t[11]=(u*o*r-a*h*r-u*i*l+e*h*l+a*i*f-e*o*f)*P,t[12]=N*P,t[13]=(u*_*s-v*h*s+v*i*d-e*_*d-u*i*g+e*h*g)*P,t[14]=(v*o*s-a*_*s-v*i*c+e*_*c+a*i*g-e*o*g)*P,t[15]=(a*h*s-u*o*s+u*i*c-e*h*c-a*i*d+e*o*d)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,v=r*h,_=a*u,g=a*h,p=o*h,C=c*l,L=c*u,E=c*h,N=i.x,w=i.y,P=i.z;return s[0]=(1-(_+p))*N,s[1]=(f+E)*N,s[2]=(v-L)*N,s[3]=0,s[4]=(f-E)*w,s[5]=(1-(d+p))*w,s[6]=(g+C)*w,s[7]=0,s[8]=(v+L)*P,s[9]=(g-C)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Gi.set(s[0],s[1],s[2]).length(),a=Gi.set(s[4],s[5],s[6]).length(),o=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);let l=1/r,u=1/a,h=1/o;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=h,fn.elements[9]*=h,fn.elements[10]*=h,e.setFromRotationMatrix(fn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=mn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),v,_;if(c)v=r/(a-r),_=a*r/(a-r);else if(o===mn)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Vs)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=mn,c=!1){let l=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),v,_;if(c)v=1/(a-r),_=a/(a-r);else if(o===mn)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===Vs)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gi=new tt,fn=new Se,Op=new tt(0,0,0),Fp=new tt(1,1,1),Zn=new tt,Nr=new tt,Ke=new tt,qu=new Se,Xu=new ln,xn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kp=0,Yu=new tt,$i=new ln,Nn=new Se,Or=new tt,Ns=new tt,Bp=new tt,zp=new ln,ju=new tt(1,0,0),Zu=new tt(0,1,0),Ku=new tt(0,0,1),Ju={type:"added"},Vp={type:"removed"},Wi={type:"childadded",child:null},Jo={type:"childremoved",child:null},Be=class n extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new tt,e=new xn,i=new ln,s=new tt(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Kt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,e){return Yu.copy(t).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Or.copy(t):Or.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Ns,Or,this.up):Nn.lookAt(Or,Ns,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Nn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Be.DEFAULT_UP=new tt(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new tt,On=new tt,Qo=new tt,Fn=new tt,qi=new tt,Xi=new tt,Qu=new tt,tc=new tt,ec=new tt,nc=new tt,ic=new _e,sc=new _e,rc=new _e,Qn=class n{constructor(t=new tt,e=new tt,i=new tt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pn.subVectors(s,e),On.subVectors(i,e),Qo.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(On),c=pn.dot(Qo),l=On.dot(On),u=On.dot(Qo),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,v=(a*u-o*c)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(a,Fn.y),c.addScaledVector(o,Fn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,i),rc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ic,r.x),a.addScaledVector(sc,r.y),a.addScaledVector(rc,r.z),a}static isFrontFacing(t,e,i,s){return pn.subVectors(i,e),On.subVectors(t,e),pn.cross(On).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),pn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;qi.subVectors(s,i),Xi.subVectors(r,i),tc.subVectors(t,i);let c=qi.dot(tc),l=Xi.dot(tc);if(c<=0&&l<=0)return e.copy(i);ec.subVectors(t,s);let u=qi.dot(ec),h=Xi.dot(ec);if(u>=0&&h<=u)return e.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(qi,a);nc.subVectors(t,r);let f=qi.dot(nc),v=Xi.dot(nc);if(v>=0&&f<=v)return e.copy(r);let _=f*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(i).addScaledVector(Xi,o);let g=u*v-f*h;if(g<=0&&h-u>=0&&f-v>=0)return Qu.subVectors(r,s),o=(h-u)/(h-u+(f-v)),e.copy(s).addScaledVector(Qu,o);let p=1/(g+_+d);return a=_*p,o=d*p,e.copy(i).addScaledVector(qi,a).addScaledVector(Xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function ac(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=kc(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ac(a,r,t+1/3),this.g=ac(a,r,t),this.b=ac(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let i=Jh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return ie.workingToColorSpace(Fe.copy(this),t),Math.round(ee(Fe.r*255,0,255))*65536+Math.round(ee(Fe.g*255,0,255))*256+Math.round(ee(Fe.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Fe.copy(this),e);let i=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Qe){ie.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,i=Fe.g,s=Fe.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(Fr);let i=ks(Kn.h,Fr.h,e),s=ks(Kn.s,Fr.s,e),r=ks(Kn.l,Fr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Jt;Jt.NAMES=Jh;var Hp=0,ii=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=yi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=Zr,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(i.blending=this.blending),this.side!==zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jr&&(i.blendSrc=this.blendSrc),this.blendDst!==Zr&&(i.blendDst=this.blendDst),this.blendEquation!==ei&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$s=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new tt,kr=new jt,Gp=0,tn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}};var Ws=class extends tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qs=class extends tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Te=class extends tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},$p=0,an=new Se,oc=new Be,Yi=new tt,Je=new ni,Os=new ni,Pe=new tt,_n=class n extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zc(t)?qs:Ws)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,i){return an.makeTranslation(t,e,i),this.applyMatrix4(an),this}scale(t,e,i){return an.makeScale(t,e,i),this.applyMatrix4(an),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(Je.min,Os.min),Je.expandByPoint(Pe),Pe.addVectors(Je.max,Os.max),Je.expandByPoint(Pe)):(Je.expandByPoint(Os.min),Je.expandByPoint(Os.max))}Je.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Pe.fromBufferAttribute(o,l),c&&(Yi.fromBufferAttribute(t,l),Pe.add(Yi)),s=Math.max(s,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let k=0;k<i.count;k++)o[k]=new tt,c[k]=new tt;let l=new tt,u=new tt,h=new tt,d=new jt,f=new jt,v=new jt,_=new tt,g=new tt;function p(k,S,M){l.fromBufferAttribute(i,k),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,M),d.fromBufferAttribute(r,k),f.fromBufferAttribute(r,S),v.fromBufferAttribute(r,M),u.sub(l),h.sub(l),f.sub(d),v.sub(d);let z=1/(f.x*v.y-v.x*f.y);isFinite(z)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(h,-f.y).multiplyScalar(z),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(z),o[k].add(_),o[S].add(_),o[M].add(_),c[k].add(g),c[S].add(g),c[M].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let k=0,S=C.length;k<S;++k){let M=C[k],z=M.start,X=M.count;for(let K=z,rt=z+X;K<rt;K+=3)p(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let L=new tt,E=new tt,N=new tt,w=new tt;function P(k){N.fromBufferAttribute(s,k),w.copy(N);let S=o[k];L.copy(S),L.sub(N.multiplyScalar(N.dot(S))).normalize(),E.crossVectors(w,S);let z=E.dot(c[k])<0?-1:1;a.setXYZW(k,L.x,L.y,L.z,z)}for(let k=0,S=C.length;k<S;++k){let M=C[k],z=M.start,X=M.count;for(let K=z,rt=z+X;K<rt;K+=3)P(t.getX(K+0)),P(t.getX(K+1)),P(t.getX(K+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new tt,r=new tt,a=new tt,o=new tt,c=new tt,l=new tt,u=new tt,h=new tt;if(t)for(let d=0,f=t.count;d<f;d+=3){let v=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,v=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)d[v++]=l[f++]}return new tn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new Se,_i=new wi,Br=new is,eh=new tt,zr=new tt,Vr=new tt,Hr=new tt,cc=new tt,Gr=new tt,nh=new tt,$r=new tt,Le=class extends Be{constructor(t=new _n,e=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(cc.fromBufferAttribute(h,t),a?Gr.addScaledVector(cc,u):Gr.addScaledVector(cc.sub(e),u))}e.add(Gr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Br.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Br,eh)===null||_i.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(r).invert(),_i.copy(t.ray).applyMatrix4(th),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){let g=d[v],p=a[g.materialIndex],C=Math.max(g.start,f.start),L=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let E=C,N=L;E<N;E+=3){let w=o.getX(E),P=o.getX(E+1),k=o.getX(E+2);s=Wr(this,p,t,i,l,u,h,w,P,k),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=v,p=_;g<p;g+=3){let C=o.getX(g),L=o.getX(g+1),E=o.getX(g+2);s=Wr(this,a,t,i,l,u,h,C,L,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){let g=d[v],p=a[g.materialIndex],C=Math.max(g.start,f.start),L=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let E=C,N=L;E<N;E+=3){let w=E,P=E+1,k=E+2;s=Wr(this,p,t,i,l,u,h,w,P,k),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=v,p=_;g<p;g+=3){let C=g,L=g+1,E=g+2;s=Wr(this,a,t,i,l,u,h,C,L,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Wp(n,t,e,i,s,r,a,o){let c;if(t.side===We?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===zn,o),c===null)return null;$r.copy(o),$r.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo($r);return l<e.near||l>e.far?null:{distance:l,point:$r.clone(),object:n}}function Wr(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,zr),n.getVertexPosition(c,Vr),n.getVertexPosition(l,Hr);let u=Wp(n,t,e,i,zr,Vr,Hr,nh);if(u){let h=new tt;Qn.getBarycoord(nh,zr,Vr,Hr,h),s&&(u.uv=Qn.getInterpolatedAttribute(s,o,c,l,h,new jt)),r&&(u.uv1=Qn.getInterpolatedAttribute(r,o,c,l,h,new jt)),a&&(u.normal=Qn.getInterpolatedAttribute(a,o,c,l,h,new tt),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new tt,materialIndex:0};Qn.getNormal(zr,Vr,Hr,d.normal),u.face=d,u.barycoord=h}return u}var si=class n extends _n{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(h,2));function v(_,g,p,C,L,E,N,w,P,k,S){let M=E/P,z=N/k,X=E/2,K=N/2,rt=w/2,q=P+1,ut=k+1,H=0,U=0,j=new tt;for(let dt=0;dt<ut;dt++){let mt=dt*z-K;for(let yt=0;yt<q;yt++){let Xt=yt*M-X;j[_]=Xt*C,j[g]=mt*L,j[p]=rt,l.push(j.x,j.y,j.z),j[_]=0,j[g]=0,j[p]=w>0?1:-1,u.push(j.x,j.y,j.z),h.push(yt/P),h.push(1-dt/k),H+=1}}for(let dt=0;dt<k;dt++)for(let mt=0;mt<P;mt++){let yt=d+mt+q*dt,Xt=d+mt+q*(dt+1),zt=d+(mt+1)+q*(dt+1),$t=d+(mt+1)+q*dt;c.push(yt,Xt,$t),c.push(Xt,zt,$t),U+=6}o.addGroup(f,U,S),f+=U,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ci(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ze(n){let t={};for(let e=0;e<n.length;e++){let i=Ci(n[e]);for(let s in i)t[s]=i[s]}return t}function qp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Vc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Qh={clone:Ci,merge:ze},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Xs=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new tt,ih=new jt,sh=new jt,ke=class extends Xs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,ih,sh),e.subVectors(sh,ih)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ji=-90,Zi=1,ia=class extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(ji,Zi,t,e);s.layers=this.layers,this.add(s);let r=new ke(ji,Zi,t,e);r.layers=this.layers,this.add(r);let a=new ke(ji,Zi,t,e);a.layers=this.layers,this.add(a);let o=new ke(ji,Zi,t,e);o.layers=this.layers,this.add(o);let c=new ke(ji,Zi,t,e);c.layers=this.layers,this.add(c);let l=new ke(ji,Zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ys=class extends en{constructor(t=[],e=Ai,i,s,r,a,o,c,l,u){super(t,e,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sa=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ys(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Ci(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:Vn});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=gn),new ia(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},kn=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},jp={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,v=.005;l.inputState.pinching&&d>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new kn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var js=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var lc=new tt,Zp=new tt,Kp=new Kt,on=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=lc.subVectors(i,e).cross(Zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(lc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(lc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vi=new is,Jp=new jt(.5,.5),qr=new tt,as=class{constructor(t=new on,e=new on,i=new on,s=new on,r=new on,a=new on){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],v=r[8],_=r[9],g=r[10],p=r[11],C=r[12],L=r[13],E=r[14],N=r[15];if(s[0].setComponents(l-a,f-u,p-v,N-C).normalize(),s[1].setComponents(l+a,f+u,p+v,N+C).normalize(),s[2].setComponents(l+o,f+h,p+_,N+L).normalize(),s[3].setComponents(l-o,f-h,p-_,N-L).normalize(),i)s[4].setComponents(c,d,g,E).normalize(),s[5].setComponents(l-c,f-d,p-g,N-E).normalize();else if(s[4].setComponents(l-c,f-d,p-g,N-E).normalize(),e===mn)s[5].setComponents(l+c,f+d,p+g,N+E).normalize();else if(e===Vs)s[5].setComponents(c,d,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){vi.center.set(0,0,0);let e=Jp.distanceTo(t.center);return vi.radius=.7071067811865476+e,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zs=class extends en{constructor(t,e,i=ui,s,r,a,o=cn,c=cn,l,u=Qi,h=1){if(u!==Qi&&u!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ks=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class n extends _n{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,v=i*2+r,_=s+1,g=new tt,p=new tt;for(let C=0;C<=v;C++){let L=0,E=0,N=0,w=0;if(C<=i){let S=C/i,M=S*Math.PI/2;E=-u-t*Math.cos(M),N=t*Math.sin(M),w=-t*Math.cos(M),L=S*h}else if(C<=i+r){let S=(C-i)/r;E=-u+S*e,N=t,w=0,L=h+S*d}else{let S=(C-i-r)/i,M=S*Math.PI/2;E=u+t*Math.sin(M),N=t*Math.cos(M),w=t*Math.sin(M),L=h+d+S*h}let P=Math.max(0,Math.min(1,L/f)),k=0;C===0?k=.5/s:C===v&&(k=-.5/s);for(let S=0;S<=s;S++){let M=S/s,z=M*Math.PI*2,X=Math.sin(z),K=Math.cos(z);p.x=-N*K,p.y=E,p.z=N*X,o.push(p.x,p.y,p.z),g.set(-N*K,w,N*X),g.normalize(),c.push(g.x,g.y,g.z),l.push(M+k,P)}if(C>0){let S=(C-1)*_;for(let M=0;M<s;M++){let z=S+M,X=S+M+1,K=C*_+M,rt=C*_+M+1;a.push(z,X,K),a.push(X,rt,K)}}}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Js=class n extends _n{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],v=0,_=[],g=i/2,p=0;C(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(u),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2));function C(){let E=new tt,N=new tt,w=0,P=(e-t)/i;for(let k=0;k<=r;k++){let S=[],M=k/r,z=M*(e-t)+t;for(let X=0;X<=s;X++){let K=X/s,rt=K*c+o,q=Math.sin(rt),ut=Math.cos(rt);N.x=z*q,N.y=-M*i+g,N.z=z*ut,h.push(N.x,N.y,N.z),E.set(q,P,ut).normalize(),d.push(E.x,E.y,E.z),f.push(K,1-M),S.push(v++)}_.push(S)}for(let k=0;k<s;k++)for(let S=0;S<r;S++){let M=_[S][k],z=_[S+1][k],X=_[S+1][k+1],K=_[S][k+1];(t>0||S!==0)&&(u.push(M,z,K),w+=3),(e>0||S!==r-1)&&(u.push(z,X,K),w+=3)}l.addGroup(p,w,0),p+=w}function L(E){let N=v,w=new jt,P=new tt,k=0,S=E===!0?t:e,M=E===!0?1:-1;for(let X=1;X<=s;X++)h.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),v++;let z=v;for(let X=0;X<=s;X++){let rt=X/s*c+o,q=Math.cos(rt),ut=Math.sin(rt);P.x=S*ut,P.y=g*M,P.z=S*q,h.push(P.x,P.y,P.z),d.push(0,M,0),w.x=q*.5+.5,w.y=ut*.5*M+.5,f.push(w.x,w.y),v++}for(let X=0;X<s;X++){let K=N+X,rt=z+X;E===!0?u.push(rt,rt+1,K):u.push(rt+1,rt,K),k+=3}l.addGroup(p,k,E===!0?1:2),p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Qs=class n extends _n{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=t/o,d=e/c,f=[],v=[],_=[],g=[];for(let p=0;p<u;p++){let C=p*d-a;for(let L=0;L<l;L++){let E=L*h-r;v.push(E,-C,0),_.push(0,0,1),g.push(L/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<o;C++){let L=C+l*p,E=C+l*(p+1),N=C+1+l*(p+1),w=C+1+l*p;f.push(L,E,w),f.push(E,N,w)}this.setIndex(f),this.setAttribute("position",new Te(v,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ei=class n extends _n{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new tt,d=new tt,f=[],v=[],_=[],g=[];for(let p=0;p<=i;p++){let C=[],L=p/i,E=0;p===0&&a===0?E=.5/e:p===i&&c===Math.PI&&(E=-.5/e);for(let N=0;N<=e;N++){let w=N/e;h.x=-t*Math.cos(s+w*r)*Math.sin(a+L*o),h.y=t*Math.cos(a+L*o),h.z=t*Math.sin(s+w*r)*Math.sin(a+L*o),v.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(w+E,1-L),C.push(l++)}u.push(C)}for(let p=0;p<i;p++)for(let C=0;C<e;C++){let L=u[p][C+1],E=u[p][C],N=u[p+1][C],w=u[p+1][C+1];(p!==0||a>0)&&f.push(L,E,w),(p!==i-1||c<Math.PI)&&f.push(E,N,w)}this.setIndex(f),this.setAttribute("position",new Te(v,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cs=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ra=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},aa=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ti=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oa=class extends Ti{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:r=t,o=2*e-i;break;case fc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case dc:a=t,c=2*i-e;break;case fc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(i-e)/(s-e),_=v*v,g=_*v,p=-d*g+2*d*_-d*v,C=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*v+1,L=(-1-f)*g+(1.5+f)*_+.5*v,E=f*g-f*_;for(let N=0;N!==o;++N)r[N]=p*a[u+N]+C*a[l+N]+L*a[c+N]+E*a[h+N];return r}},ca=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(i-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},la=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case Qr:e=this.InterpolantFactoryMethodLinear;break;case Yr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return Yr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Qp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Yr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*i,d=h-i,f=h+i;for(let v=0;v!==i;++v){let _=e[h+v];if(_!==e[d+v]||_!==e[f+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Qr;var ri=class extends nn{constructor(t,e,i){super(t,e,i)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Bs;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}};ua.prototype.ValueTypeName="color";var ha=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}};ha.prototype.ValueTypeName="number";var da=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)ln.slerpFlat(r,0,a,l-o,a,l,c);return r}},tr=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}};tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends nn{constructor(t,e,i){super(t,e,i)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Bs;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends nn{constructor(t,e,i,s){super(t,e,i,s)}};fa.prototype.ValueTypeName="vector";var pa=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],v=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},td=new pa,ma=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},nr=class extends er{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},uc=new Se,rh=new tt,ah=new tt,gc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ah),e.updateMatrixWorld(),uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ir=class extends Xs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xc=class extends gc{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new xc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ga=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hc="\\[\\]\\.:\\/",tm=new RegExp("["+Hc+"]","g"),Gc="[^"+Hc+"]",em="[^"+Hc.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",Gc),im=/(WCOD+)?/.source.replace("WCOD",em),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),am=new RegExp("^"+nm+im+sm+rm+"$"),om=["material","materials","bones","map"],_c=class{constructor(t,e,i){let s=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(t){let e=am.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);om.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=_c;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sb=new Float32Array(1);var oh=new Se,rr=class{constructor(t,e,i=0,s=1/0){this.ray=new wi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return oh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oh),this}intersectObject(t,e=!0,i=[]){return vc(t,this,i,e),i.sort(ch),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)vc(t[s],this,i,e);return i.sort(ch),i}};function ch(n,t){return n.distance-t.distance}function vc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)vc(r[a],t,e,!0)}}var ls=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ar=class extends wn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function $c(n,t,e,i){let s=cm(i);switch(e){case Pc:return n*t;case Lc:return n*t/s.components*s.byteLength;case Ia:return n*t/s.components*s.byteLength;case Uc:return n*t*2/s.components*s.byteLength;case Pa:return n*t*2/s.components*s.byteLength;case Dc:return n*t*3/s.components*s.byteLength;case un:return n*t*4/s.components*s.byteLength;case Da:return n*t*4/s.components*s.byteLength;case lr:case ur:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hr:case dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Oa:return Math.max(n,16)*Math.max(t,8)/4;case La:case Na:return Math.max(n,8)*Math.max(t,8)/2;case Fa:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case to:case eo:case no:return Math.ceil(n/4)*Math.ceil(t/4)*16;case io:case so:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ro:case ao:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(n){switch(n){case bn:case Ac:return{byteLength:1,components:1};case us:case Rc:case hs:return{byteLength:2,components:1};case Ra:case Ca:return{byteLength:2,components:4};case ui:case Aa:case Rn:return{byteLength:4,components:1};case Cc:case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function wd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function um(n){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<h.length;f++){let v=h[d],_=h[f];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,v=h.length;f<v;f++){let _=h[f];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cg=`PhysicalMaterial material;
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
#endif`,lg=`struct PhysicalMaterial {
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
}`,ug=`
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,v0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`uniform float scale;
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
}`,S0=`uniform vec3 diffuse;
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
}`,w0=`#include <common>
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,R0=`#define MATCAP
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
}`,C0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,P0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,U0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,O0=`#define TOON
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
}`,F0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,V0=`uniform vec3 color;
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
}`,H0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:hm,alphahash_pars_fragment:dm,alphamap_fragment:fm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:xm,aomap_pars_fragment:_m,batching_pars_vertex:vm,batching_vertex:bm,begin_vertex:ym,beginnormal_vertex:Mm,bsdfs:Sm,iridescence_fragment:wm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Cm,color_fragment:Im,color_pars_fragment:Pm,color_pars_vertex:Dm,color_vertex:Lm,common:Um,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:Om,displacementmap_pars_vertex:Fm,displacementmap_vertex:km,emissivemap_fragment:Bm,emissivemap_pars_fragment:zm,colorspace_fragment:Vm,colorspace_pars_fragment:Hm,envmap_fragment:Gm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Wm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:ig,envmap_vertex:Xm,fog_vertex:Ym,fog_pars_vertex:jm,fog_fragment:Zm,fog_pars_fragment:Km,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:tg,lights_lambert_pars_fragment:eg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:ag,lights_phong_pars_fragment:og,lights_physical_fragment:cg,lights_physical_pars_fragment:lg,lights_fragment_begin:ug,lights_fragment_maps:hg,lights_fragment_end:dg,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:xg,map_pars_fragment:_g,map_particle_fragment:vg,map_particle_pars_fragment:bg,metalnessmap_fragment:yg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:Sg,morphcolor_vertex:wg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Ag,normal_fragment_begin:Rg,normal_fragment_maps:Cg,normal_pars_fragment:Ig,normal_pars_vertex:Pg,normal_vertex:Dg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Og,iridescence_pars_fragment:Fg,opaque_fragment:kg,packing:Bg,premultiplied_alpha_fragment:zg,project_vertex:Vg,dithering_fragment:Hg,dithering_pars_fragment:Gg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Xg,shadowmap_vertex:Yg,shadowmask_pars_fragment:jg,skinbase_vertex:Zg,skinning_pars_vertex:Kg,skinning_vertex:Jg,skinnormal_vertex:Qg,specularmap_fragment:t0,specularmap_pars_fragment:e0,tonemapping_fragment:n0,tonemapping_pars_fragment:i0,transmission_fragment:s0,transmission_pars_fragment:r0,uv_pars_fragment:a0,uv_pars_vertex:o0,uv_vertex:c0,worldpos_vertex:l0,background_vert:u0,background_frag:h0,backgroundCube_vert:d0,backgroundCube_frag:f0,cube_vert:p0,cube_frag:m0,depth_vert:g0,depth_frag:x0,distanceRGBA_vert:_0,distanceRGBA_frag:v0,equirect_vert:b0,equirect_frag:y0,linedashed_vert:M0,linedashed_frag:S0,meshbasic_vert:w0,meshbasic_frag:E0,meshlambert_vert:T0,meshlambert_frag:A0,meshmatcap_vert:R0,meshmatcap_frag:C0,meshnormal_vert:I0,meshnormal_frag:P0,meshphong_vert:D0,meshphong_frag:L0,meshphysical_vert:U0,meshphysical_frag:N0,meshtoon_vert:O0,meshtoon_frag:F0,points_vert:k0,points_frag:B0,shadow_vert:z0,shadow_frag:V0,sprite_vert:H0,sprite_frag:G0},wt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Cn={basic:{uniforms:ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ze([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ze([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ze([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ze([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ze([wt.points,wt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ze([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ze([wt.common,wt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ze([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ze([wt.sprite,wt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:ze([wt.common,wt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:ze([wt.lights,wt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Cn.physical={uniforms:ze([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var oo={r:0,b:0,g:0},Ii=new xn,$0=new Se;function W0(n,t,e,i,s,r,a){let o=new Jt(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function v(L){let E=L.isScene===!0?L.background:null;return E&&E.isTexture&&(E=(L.backgroundBlurriness>0?e:t).get(E)),E}function _(L){let E=!1,N=v(L);N===null?p(o,c):N&&N.isColor&&(p(N,1),E=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(L,E){let N=v(E);N&&(N.isCubeTexture||N.mapping===or)?(u===void 0&&(u=new Le(new si(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Ci(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,P,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ii.copy(E.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),u.material.uniforms.envMap.value=N,u.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(Ii)),u.material.toneMapped=ie.getTransfer(N.colorSpace)!==ce,(h!==N||d!==N.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=N,d=N.version,f=n.toneMapping),u.layers.enableAll(),L.unshift(u,u.geometry,u.material,0,0,null)):N&&N.isTexture&&(l===void 0&&(l=new Le(new Qs(2,2),new vn({name:"BackgroundMaterial",uniforms:Ci(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=N,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ie.getTransfer(N.colorSpace)!==ce,N.matrixAutoUpdate===!0&&N.updateMatrix(),l.material.uniforms.uvTransform.value.copy(N.matrix),(h!==N||d!==N.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=N,d=N.version,f=n.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function p(L,E){L.getRGB(oo,Vc(n)),i.buffers.color.setClear(oo.r,oo.g,oo.b,E,a)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(L,E=1){o.set(L),c=E,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(L){c=L,p(o,c)},render:_,addToRenderList:g,dispose:C}}function q0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(M,z,X,K,rt){let q=!1,ut=h(K,X,z);r!==ut&&(r=ut,l(r.object)),q=f(M,K,X,rt),q&&v(M,K,X,rt),rt!==null&&t.update(rt,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,E(M,z,X,K),rt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,z,X){let K=X.wireframe===!0,rt=i[M.id];rt===void 0&&(rt={},i[M.id]=rt);let q=rt[z.id];q===void 0&&(q={},rt[z.id]=q);let ut=q[K];return ut===void 0&&(ut=d(c()),q[K]=ut),ut}function d(M){let z=[],X=[],K=[];for(let rt=0;rt<e;rt++)z[rt]=0,X[rt]=0,K[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:X,attributeDivisors:K,object:M,attributes:{},index:null}}function f(M,z,X,K){let rt=r.attributes,q=z.attributes,ut=0,H=X.getAttributes();for(let U in H)if(H[U].location>=0){let dt=rt[U],mt=q[U];if(mt===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),dt===void 0||dt.attribute!==mt||mt&&dt.data!==mt.data)return!0;ut++}return r.attributesNum!==ut||r.index!==K}function v(M,z,X,K){let rt={},q=z.attributes,ut=0,H=X.getAttributes();for(let U in H)if(H[U].location>=0){let dt=q[U];dt===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));let mt={};mt.attribute=dt,dt&&dt.data&&(mt.data=dt.data),rt[U]=mt,ut++}r.attributes=rt,r.attributesNum=ut,r.index=K}function _(){let M=r.newAttributes;for(let z=0,X=M.length;z<X;z++)M[z]=0}function g(M){p(M,0)}function p(M,z){let X=r.newAttributes,K=r.enabledAttributes,rt=r.attributeDivisors;X[M]=1,K[M]===0&&(n.enableVertexAttribArray(M),K[M]=1),rt[M]!==z&&(n.vertexAttribDivisor(M,z),rt[M]=z)}function C(){let M=r.newAttributes,z=r.enabledAttributes;for(let X=0,K=z.length;X<K;X++)z[X]!==M[X]&&(n.disableVertexAttribArray(X),z[X]=0)}function L(M,z,X,K,rt,q,ut){ut===!0?n.vertexAttribIPointer(M,z,X,rt,q):n.vertexAttribPointer(M,z,X,K,rt,q)}function E(M,z,X,K){_();let rt=K.attributes,q=X.getAttributes(),ut=z.defaultAttributeValues;for(let H in q){let U=q[H];if(U.location>=0){let j=rt[H];if(j===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){let dt=j.normalized,mt=j.itemSize,yt=t.get(j);if(yt===void 0)continue;let Xt=yt.buffer,zt=yt.type,$t=yt.bytesPerElement,lt=zt===n.INT||zt===n.UNSIGNED_INT||j.gpuType===Aa;if(j.isInterleavedBufferAttribute){let _t=j.data,At=_t.stride,Ut=j.offset;if(_t.isInstancedInterleavedBuffer){for(let Pt=0;Pt<U.locationSize;Pt++)p(U.location+Pt,_t.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Pt=0;Pt<U.locationSize;Pt++)g(U.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let Pt=0;Pt<U.locationSize;Pt++)L(U.location+Pt,mt/U.locationSize,zt,dt,At*$t,(Ut+mt/U.locationSize*Pt)*$t,lt)}else{if(j.isInstancedBufferAttribute){for(let _t=0;_t<U.locationSize;_t++)p(U.location+_t,j.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _t=0;_t<U.locationSize;_t++)g(U.location+_t);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let _t=0;_t<U.locationSize;_t++)L(U.location+_t,mt/U.locationSize,zt,dt,mt*$t,mt/U.locationSize*_t*$t,lt)}}else if(ut!==void 0){let dt=ut[H];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(U.location,dt);break;case 3:n.vertexAttrib3fv(U.location,dt);break;case 4:n.vertexAttrib4fv(U.location,dt);break;default:n.vertexAttrib1fv(U.location,dt)}}}}C()}function N(){k();for(let M in i){let z=i[M];for(let X in z){let K=z[X];for(let rt in K)u(K[rt].object),delete K[rt];delete z[X]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let z=i[M.id];for(let X in z){let K=z[X];for(let rt in K)u(K[rt].object),delete K[rt];delete z[X]}delete i[M.id]}function P(M){for(let z in i){let X=i[z];if(X[M.id]===void 0)continue;let K=X[M.id];for(let rt in K)u(K[rt].object),delete K[rt];delete X[M.id]}}function k(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:w,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:C}}function X0(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let v=0;v<h;v++)f+=u[v];e.update(f,i,1)}function c(l,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<l.length;v++)a(l[v],u[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let v=0;for(let _=0;_<h;_++)v+=u[_]*d[_];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Y0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==un&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let k=P===hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==bn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Rn&&!k)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),L=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=v>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:C,maxVaryings:L,maxFragmentUniforms:E,vertexTextures:N,maxSamples:w}}function j0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new on,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let v=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||v===null||v.length===0||r&&!g)r?u(null):l();else{let C=r?0:i,L=C*4,E=p.clippingState||null;c.value=E,E=u(v,d,L,f);for(let N=0;N!==L;++N)E[N]=e[N];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,v){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=c.value,v!==!0||g===null){let p=f+_*4,C=d.matrixWorldInverse;o.getNormalMatrix(C),(g===null||g.length<p)&&(g=new Float32Array(p));for(let L=0,E=f;L!==_;++L,E+=4)a.copy(h[L]).applyMatrix4(C,o),a.normal.toArray(g,E),g[E+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Z0(n){let t=new WeakMap;function e(a,o){return o===wa?a.mapping=Ai:o===Ea&&(a.mapping=Ri),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===wa||o===Ea)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new sa(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var gs=4,ed=[.125,.215,.35,.446,.526,.582],Li=20,Wc=new ir,nd=new Jt,qc=null,Xc=0,Yc=0,jc=!1,Di=(1+Math.sqrt(5))/2,ms=1/Di,id=[new tt(-Di,ms,0),new tt(Di,ms,0),new tt(-ms,0,Di),new tt(ms,0,Di),new tt(0,Di,-ms),new tt(0,Di,ms),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],K0=new tt,uo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=K0}=r;qc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qc,Xc,Yc),this._renderer.xr.enabled=jc,t.scissorTest=!1,co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:hs,format:un,colorSpace:Si,depthBuffer:!1},s=sd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J0(r)),this._blurMaterial=Q0(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,Wc)}_sceneToCubeUV(t,e,i,s,r){let c=new ke(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(nd),h.toneMapping=Hn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new $s({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new Le(new si,_),p=!1,C=t.background;C?C.isColor&&(_.color.copy(C),t.background=null,p=!0):(_.color.copy(nd),p=!0);for(let L=0;L<6;L++){let E=L%3;E===0?(c.up.set(0,l[L],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[L],r.y,r.z)):E===1?(c.up.set(0,0,l[L]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[L],r.z)):(c.up.set(0,l[L],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[L]));let N=this._cubeSize;co(s,E*N,L>2?N:0,N,N),h.setRenderTarget(s),p&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=C}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ai||t.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;co(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Wc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=id[(s-r-1)%id.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Le(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Li-1),_=r/v,g=isFinite(r)?1+Math.floor(u*_):Li;g>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Li}`);let p=[],C=0;for(let P=0;P<Li;++P){let k=P/_,S=Math.exp(-k*k/2);p.push(S),P===0?C+=S:P<g&&(C+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/C;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:L}=this;d.dTheta.value=v,d.mipInt.value=L-i;let E=this._sizeLods[s],N=3*E*(s>L-gs?s-L+gs:0),w=4*(this._cubeSize-E);co(e,N,w,3*E,2*E),c.setRenderTarget(e),c.render(h,Wc)}};function J0(n){let t=[],e=[],i=[],s=n,r=n-gs+1+ed.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-gs?c=ed[a-n+gs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,v=6,_=3,g=2,p=1,C=new Float32Array(_*v*f),L=new Float32Array(g*v*f),E=new Float32Array(p*v*f);for(let w=0;w<f;w++){let P=w%3*2/3-1,k=w>2?0:-1,S=[P,k,0,P+2/3,k,0,P+2/3,k+1,0,P,k,0,P+2/3,k+1,0,P,k+1,0];C.set(S,_*v*w),L.set(d,g*v*w);let M=[w,w,w,w,w,w];E.set(M,p*v*w)}let N=new _n;N.setAttribute("position",new tn(C,_)),N.setAttribute("uv",new tn(L,g)),N.setAttribute("faceIndex",new tn(E,p)),t.push(N),s>gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function sd(n,t,e){let i=new En(n,t,e);return i.texture.mapping=or,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function co(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Q0(n,t,e){let i=new Float32Array(Li),s=new tt(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function rd(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function ad(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function tx(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===wa||c===Ea,u=c===Ai||c===Ri;if(l||u){let h=t.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new uo(n)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new uo(n)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function ex(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&es("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function nx(n,t,e,i){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,v=h.attributes.position,_=0;if(f!==null){let C=f.array;_=f.version;for(let L=0,E=C.length;L<E;L+=3){let N=C[L+0],w=C[L+1],P=C[L+2];d.push(N,w,w,P,P,N)}}else if(v!==void 0){let C=v.array;_=v.version;for(let L=0,E=C.length/3-1;L<E;L+=3){let N=L+0,w=L+1,P=L+2;d.push(N,w,w,P,P,N)}}else return;let g=new(zc(d)?qs:Ws)(d,1);g.version=_;let p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function ix(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function l(d,f,v){v!==0&&(n.drawElementsInstanced(i,f,r,d*a,v),e.update(f,i,v))}function u(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,v);let g=0;for(let p=0;p<v;p++)g+=f[p];e.update(g,i,1)}function h(d,f,v,_){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,v);let p=0;for(let C=0;C<v;C++)p+=f[C]*_[C];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function rx(n,t,e){let i=new WeakMap,s=new _e;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let S=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],L=0;f===!0&&(L=1),v===!0&&(L=2),_===!0&&(L=3);let E=o.attributes.position.count*L,N=1;E>t.maxTextureSize&&(N=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let w=new Float32Array(E*N*4*h),P=new Gs(w,E,N,h);P.type=Rn,P.needsUpdate=!0;let k=L*4;for(let M=0;M<h;M++){let z=g[M],X=p[M],K=C[M],rt=E*N*4*M;for(let q=0;q<z.count;q++){let ut=q*k;f===!0&&(s.fromBufferAttribute(z,q),w[rt+ut+0]=s.x,w[rt+ut+1]=s.y,w[rt+ut+2]=s.z,w[rt+ut+3]=0),v===!0&&(s.fromBufferAttribute(X,q),w[rt+ut+4]=s.x,w[rt+ut+5]=s.y,w[rt+ut+6]=s.z,w[rt+ut+7]=0),_===!0&&(s.fromBufferAttribute(K,q),w[rt+ut+8]=s.x,w[rt+ut+9]=s.y,w[rt+ut+10]=s.z,w[rt+ut+11]=K.itemSize===4?s.w:1)}}d={count:h,texture:P,size:new jt(E,N)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let v=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ax(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Ed=new en,od=new Zs(1,1),Td=new Gs,Ad=new na,Rd=new Ys,cd=[],ld=[],ud=new Float32Array(16),hd=new Float32Array(9),dd=new Float32Array(4);function _s(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=cd[s];if(r===void 0&&(r=new Float32Array(s),cd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ae(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fo(n,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;dd.set(i),n.uniformMatrix2fv(this.addr,!1,dd),Re(e,i)}}function dx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;hd.set(i),n.uniformMatrix3fv(this.addr,!1,hd),Re(e,i)}}function fx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;ud.set(i),n.uniformMatrix4fv(this.addr,!1,ud),Re(e,i)}}function px(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function _x(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function Mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(od.compareFunction=Oc,r=od):r=Ed,e.setTexture2D(t||r,s)}function Sx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ad,s)}function wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Rd,s)}function Ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Td,s)}function Tx(n){switch(n){case 5126:return ox;case 35664:return cx;case 35665:return lx;case 35666:return ux;case 35674:return hx;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return vx;case 36295:return bx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Ax(n,t){n.uniform1fv(this.addr,t)}function Rx(n,t){let e=_s(t,this.size,2);n.uniform2fv(this.addr,e)}function Cx(n,t){let e=_s(t,this.size,3);n.uniform3fv(this.addr,e)}function Ix(n,t){let e=_s(t,this.size,4);n.uniform4fv(this.addr,e)}function Px(n,t){let e=_s(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Dx(n,t){let e=_s(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Lx(n,t){let e=_s(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ux(n,t){n.uniform1iv(this.addr,t)}function Nx(n,t){n.uniform2iv(this.addr,t)}function Ox(n,t){n.uniform3iv(this.addr,t)}function Fx(n,t){n.uniform4iv(this.addr,t)}function kx(n,t){n.uniform1uiv(this.addr,t)}function Bx(n,t){n.uniform2uiv(this.addr,t)}function zx(n,t){n.uniform3uiv(this.addr,t)}function Vx(n,t){n.uniform4uiv(this.addr,t)}function Hx(n,t,e){let i=this.cache,s=t.length,r=fo(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ed,r[a])}function Gx(n,t,e){let i=this.cache,s=t.length,r=fo(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ad,r[a])}function $x(n,t,e){let i=this.cache,s=t.length,r=fo(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Rd,r[a])}function Wx(n,t,e){let i=this.cache,s=t.length,r=fo(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Td,r[a])}function qx(n){switch(n){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Ix;case 35674:return Px;case 35675:return Dx;case 35676:return Lx;case 5124:case 35670:return Ux;case 35667:case 35671:return Nx;case 35668:case 35672:return Ox;case 35669:case 35673:return Fx;case 5125:return kx;case 36294:return Bx;case 36295:return zx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Wx}}var Kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}},Jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qx(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function fd(n,t){n.seq.push(t),n.map[t.id]=t}function Xx(n,t,e){let i=n.name,s=i.length;for(Zc.lastIndex=0;;){let r=Zc.exec(i),a=Zc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){fd(e,l===void 0?new Kc(o,n,t):new Jc(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Qc(o),fd(e,h)),e=h}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Xx(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function pd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Yx=37297,jx=0;function Zx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var md=new Kt;function Kx(n){ie._getMatrix(md,ie.workingColorSpace,n);let t=`mat3( ${md.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case zs:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function gd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zx(n.getShaderSource(t),o)}else return r}function Jx(n,t){let e=Kx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qx(n,t){let e;switch(t){case Dh:e="Linear";break;case Lh:e="Reinhard";break;case Uh:e="Cineon";break;case Nh:e="ACESFilmic";break;case Fh:e="AgX";break;case kh:e="Neutral";break;case Oh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lo=new tt;function t_(){ie.getLuminanceCoefficients(lo);let n=lo.x.toFixed(4),t=lo.y.toFixed(4),e=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function n_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function i_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function fr(n){return n!==""}function xd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _d(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(n){return n.replace(s_,a_)}var r_=new Map;function a_(n,t){let e=Qt[t];if(e===void 0){let i=r_.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tl(e)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(n){return n.replace(o_,c_)}function c_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function l_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function u_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ai:case Ri:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ri&&(t="ENVMAP_MODE_REFRACTION"),t}function d_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ec:t="ENVMAP_BLENDING_MULTIPLY";break;case Ih:t="ENVMAP_BLENDING_MIX";break;case Ph:t="ENVMAP_BLENDING_ADD";break}return t}function f_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function p_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=l_(e),l=u_(e),u=h_(e),h=d_(e),d=f_(e),f=e_(e),v=n_(r),_=s.createProgram(),g,p,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(fr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(g=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Hn?Qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Jx("linearToOutputTexel",e.outputColorSpace),t_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),a=tl(a),a=xd(a,e),a=_d(a,e),o=tl(o),o=xd(o,e),o=_d(o,e),a=vd(a),o=vd(o),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let L=C+g+a,E=C+p+o,N=pd(s,s.VERTEX_SHADER,L),w=pd(s,s.FRAGMENT_SHADER,E);s.attachShader(_,N),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(z){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(_)||"",K=s.getShaderInfoLog(N)||"",rt=s.getShaderInfoLog(w)||"",q=X.trim(),ut=K.trim(),H=rt.trim(),U=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,N,w);else{let dt=gd(s,N,"vertex"),mt=gd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+q+`
`+dt+`
`+mt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(ut===""||H==="")&&(j=!1);j&&(z.diagnostics={runnable:U,programLog:q,vertexShader:{log:ut,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(N),s.deleteShader(w),k=new xs(s,_),S=i_(s,_)}let k;this.getUniforms=function(){return k===void 0&&P(this),k};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Yx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=w,this}var m_=0,el=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nl(t),e.set(t,i)),i}},nl=class{constructor(t){this.id=m_++,this.code=t,this.usedTimes=0}};function g_(n,t,e,i,s,r,a){let o=new ss,c=new el,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,z,X,K){let rt=X.fog,q=K.geometry,ut=S.isMeshStandardMaterial?X.environment:null,H=(S.isMeshStandardMaterial?e:t).get(S.envMap||ut),U=H&&H.mapping===or?H.image.height:null,j=v[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mt=dt!==void 0?dt.length:0,yt=0;q.morphAttributes.position!==void 0&&(yt=1),q.morphAttributes.normal!==void 0&&(yt=2),q.morphAttributes.color!==void 0&&(yt=3);let Xt,zt,$t,lt;if(j){let Ht=Cn[j];Xt=Ht.vertexShader,zt=Ht.fragmentShader}else Xt=S.vertexShader,zt=S.fragmentShader,c.update(S),$t=c.getVertexShaderID(S),lt=c.getFragmentShaderID(S);let _t=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Ut=K.isInstancedMesh===!0,Pt=K.isBatchedMesh===!0,te=!!S.map,we=!!S.matcap,B=!!H,re=!!S.aoMap,Ft=!!S.lightMap,Vt=!!S.bumpMap,Rt=!!S.normalMap,ae=!!S.displacementMap,Ct=!!S.emissiveMap,Zt=!!S.metalnessMap,ve=!!S.roughnessMap,F=S.anisotropy>0,b=S.clearcoat>0,x=S.dispersion>0,I=S.iridescence>0,D=S.sheen>0,W=S.transmission>0,G=F&&!!S.anisotropyMap,ot=b&&!!S.clearcoatMap,ht=b&&!!S.clearcoatNormalMap,J=b&&!!S.clearcoatRoughnessMap,pt=I&&!!S.iridescenceMap,ft=I&&!!S.iridescenceThicknessMap,vt=D&&!!S.sheenColorMap,m=D&&!!S.sheenRoughnessMap,y=!!S.specularMap,A=!!S.specularColorMap,O=!!S.specularIntensityMap,R=W&&!!S.transmissionMap,V=W&&!!S.thicknessMap,Q=!!S.gradientMap,it=!!S.alphaMap,et=S.alphaTest>0,nt=!!S.alphaHash,xt=!!S.extensions,bt=Hn;S.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(bt=n.toneMapping);let kt={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:Xt,fragmentShader:zt,defines:S.defines,customVertexShaderID:$t,customFragmentShaderID:lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&K._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&K.instanceColor!==null,instancingMorph:Ut&&K.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:_t===null?n.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Si,alphaToCoverage:!!S.alphaToCoverage,map:te,matcap:we,envMap:B,envMapMode:B&&H.mapping,envMapCubeUVHeight:U,aoMap:re,lightMap:Ft,bumpMap:Vt,normalMap:Rt,displacementMap:d&&ae,emissiveMap:Ct,normalMapObjectSpace:Rt&&S.normalMapType===Hh,normalMapTangentSpace:Rt&&S.normalMapType===Nc,metalnessMap:Zt,roughnessMap:ve,anisotropy:F,anisotropyMap:G,clearcoat:b,clearcoatMap:ot,clearcoatNormalMap:ht,clearcoatRoughnessMap:J,dispersion:x,iridescence:I,iridescenceMap:pt,iridescenceThicknessMap:ft,sheen:D,sheenColorMap:vt,sheenRoughnessMap:m,specularMap:y,specularColorMap:A,specularIntensityMap:O,transmission:W,transmissionMap:R,thicknessMap:V,gradientMap:Q,opaque:S.transparent===!1&&S.blending===yi&&S.alphaToCoverage===!1,alphaMap:it,alphaTest:et,alphaHash:nt,combine:S.combine,mapUv:te&&_(S.map.channel),aoMapUv:re&&_(S.aoMap.channel),lightMapUv:Ft&&_(S.lightMap.channel),bumpMapUv:Vt&&_(S.bumpMap.channel),normalMapUv:Rt&&_(S.normalMap.channel),displacementMapUv:ae&&_(S.displacementMap.channel),emissiveMapUv:Ct&&_(S.emissiveMap.channel),metalnessMapUv:Zt&&_(S.metalnessMap.channel),roughnessMapUv:ve&&_(S.roughnessMap.channel),anisotropyMapUv:G&&_(S.anisotropyMap.channel),clearcoatMapUv:ot&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:m&&_(S.sheenRoughnessMap.channel),specularMapUv:y&&_(S.specularMap.channel),specularColorMapUv:A&&_(S.specularColorMap.channel),specularIntensityMapUv:O&&_(S.specularIntensityMap.channel),transmissionMapUv:R&&_(S.transmissionMap.channel),thicknessMapUv:V&&_(S.thicknessMap.channel),alphaMapUv:it&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Rt||F),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!q.attributes.uv&&(te||it),fog:!!rt,useFog:S.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:At,skinning:K.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:yt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===ce,decodeVideoTextureEmissive:Ct&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===ce,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===An,flipSided:S.side===We,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&S.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)M.push(z),M.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(C(M,S),L(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function C(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function L(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function E(S){let M=v[S.type],z;if(M){let X=Cn[M];z=Qh.clone(X.uniforms)}else z=S.uniforms;return z}function N(S,M){let z;for(let X=0,K=u.length;X<K;X++){let rt=u[X];if(rt.cacheKey===M){z=rt,++z.usedTimes;break}}return z===void 0&&(z=new p_(n,M,S,r),u.push(z)),z}function w(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function P(S){c.remove(S)}function k(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:E,acquireProgram:N,releaseProgram:w,releaseShaderCache:P,programs:u,dispose:k}}function x_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function __(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function yd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Md(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h,d,f,v,_,g){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:v,renderOrder:h.renderOrder,z:_,group:g},n[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=_,p.group=g),t++,p}function o(h,d,f,v,_,g){let p=a(h,d,f,v,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(h,d,f,v,_,g){let p=a(h,d,f,v,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||__),i.length>1&&i.sort(d||yd),s.length>1&&s.sort(d||yd)}function u(){for(let h=t,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function v_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Md,n.set(i,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function b_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new tt,color:new Jt};break;case"SpotLight":e={position:new tt,direction:new tt,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return n[t.id]=e,e}}}function y_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var M_=0;function S_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function w_(n){let t=new b_,e=y_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new tt);let s=new tt,r=new Se,a=new Se;function o(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,v=0,_=0,g=0,p=0,C=0,L=0,E=0,N=0,w=0,P=0;l.sort(S_);for(let S=0,M=l.length;S<M;S++){let z=l[S],X=z.color,K=z.intensity,rt=z.distance,q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=X.r*K,h+=X.g*K,d+=X.b*K;else if(z.isLightProbe){for(let ut=0;ut<9;ut++)i.probe[ut].addScaledVector(z.sh.coefficients[ut],K);P++}else if(z.isDirectionalLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let H=z.shadow,U=e.get(z);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=z.shadow.matrix,C++}i.directional[f]=ut,f++}else if(z.isSpotLight){let ut=t.get(z);ut.position.setFromMatrixPosition(z.matrixWorld),ut.color.copy(X).multiplyScalar(K),ut.distance=rt,ut.coneCos=Math.cos(z.angle),ut.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ut.decay=z.decay,i.spot[_]=ut;let H=z.shadow;if(z.map&&(i.spotLightMap[N]=z.map,N++,H.updateMatrices(z),z.castShadow&&w++),i.spotLightMatrix[_]=H.matrix,z.castShadow){let U=e.get(z);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,i.spotShadow[_]=U,i.spotShadowMap[_]=q,E++}_++}else if(z.isRectAreaLight){let ut=t.get(z);ut.color.copy(X).multiplyScalar(K),ut.halfWidth.set(z.width*.5,0,0),ut.halfHeight.set(0,z.height*.5,0),i.rectArea[g]=ut,g++}else if(z.isPointLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),ut.distance=z.distance,ut.decay=z.decay,z.castShadow){let H=z.shadow,U=e.get(z);U.shadowIntensity=H.intensity,U.shadowBias=H.bias,U.shadowNormalBias=H.normalBias,U.shadowRadius=H.radius,U.shadowMapSize=H.mapSize,U.shadowCameraNear=H.camera.near,U.shadowCameraFar=H.camera.far,i.pointShadow[v]=U,i.pointShadowMap[v]=q,i.pointShadowMatrix[v]=z.shadow.matrix,L++}i.point[v]=ut,v++}else if(z.isHemisphereLight){let ut=t.get(z);ut.skyColor.copy(z.color).multiplyScalar(K),ut.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[p]=ut,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let k=i.hash;(k.directionalLength!==f||k.pointLength!==v||k.spotLength!==_||k.rectAreaLength!==g||k.hemiLength!==p||k.numDirectionalShadows!==C||k.numPointShadows!==L||k.numSpotShadows!==E||k.numSpotMaps!==N||k.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=L,i.pointShadowMap.length=L,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=L,i.spotLightMatrix.length=E+N-w,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=P,k.directionalLength=f,k.pointLength=v,k.spotLength=_,k.rectAreaLength=g,k.hemiLength=p,k.numDirectionalShadows=C,k.numPointShadows=L,k.numSpotShadows=E,k.numSpotMaps=N,k.numLightProbes=P,i.version=M_++)}function c(l,u){let h=0,d=0,f=0,v=0,_=0,g=u.matrixWorldInverse;for(let p=0,C=l.length;p<C;p++){let L=l[p];if(L.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(L.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(L.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(L.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(L.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(L.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(L.width*.5,0,0),E.halfHeight.set(0,L.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(L.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(L.matrixWorld),E.position.applyMatrix4(g),d++}else if(L.isHemisphereLight){let E=i.hemi[_];E.direction.setFromMatrixPosition(L.matrixWorld),E.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:i}}function Sd(n){let t=new w_(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function E_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Sd(n),t.set(s,[o])):r>=a.length?(o=new Sd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`;function R_(n,t,e){let i=new as,s=new jt,r=new jt,a=new _e,o=new ra({depthPacking:Vh}),c=new aa,l={},u=e.maxTextureSize,h={[zn]:We,[We]:zn,[An]:An},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:T_,fragmentShader:A_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new _n;v.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Le(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let p=this.type;this.render=function(w,P,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Vn),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let K=p!==Tn&&this.type===Tn,rt=p===Tn&&this.type!==Tn;for(let q=0,ut=w.length;q<ut;q++){let H=w[q],U=H.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let j=U.getFrameExtents();if(s.multiply(j),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,U.mapSize.y=r.y)),U.map===null||K===!0||rt===!0){let mt=this.type!==Tn?{minFilter:cn,magFilter:cn}:{};U.map!==null&&U.map.dispose(),U.map=new En(s.x,s.y,mt),U.map.texture.name=H.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let dt=U.getViewportCount();for(let mt=0;mt<dt;mt++){let yt=U.getViewport(mt);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),X.viewport(a),U.updateMatrices(H,mt),i=U.getFrustum(),E(P,k,U.camera,H,this.type)}U.isPointLightShadow!==!0&&this.type===Tn&&C(U,k),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,z)};function C(w,P){let k=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new En(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(P,null,k,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(P,null,k,f,_,null)}function L(w,P,k,S){let M=null,z=k.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)M=z;else if(M=k.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let X=M.uuid,K=P.uuid,rt=l[X];rt===void 0&&(rt={},l[X]=rt);let q=rt[K];q===void 0&&(q=M.clone(),rt[K]=q,P.addEventListener("dispose",N)),M=q}if(M.visible=P.visible,M.wireframe=P.wireframe,S===Tn?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:h[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,k.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let X=n.properties.get(M);X.light=k}return M}function E(w,P,k,S,M){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Tn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld);let K=t.update(w),rt=w.material;if(Array.isArray(rt)){let q=K.groups;for(let ut=0,H=q.length;ut<H;ut++){let U=q[ut],j=rt[U.materialIndex];if(j&&j.visible){let dt=L(w,j,S,M);w.onBeforeShadow(n,w,P,k,K,dt,U),n.renderBufferDirect(k,null,K,dt,w,U),w.onAfterShadow(n,w,P,k,K,dt,U)}}}else if(rt.visible){let q=L(w,rt,S,M);w.onBeforeShadow(n,w,P,k,K,q,null),n.renderBufferDirect(k,null,K,q,w,null),w.onAfterShadow(n,w,P,k,K,q,null)}}let X=w.children;for(let K=0,rt=X.length;K<rt;K++)E(X[K],P,k,S,M)}function N(w){w.target.removeEventListener("dispose",N);for(let k in l){let S=l[k],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var C_={[xa]:_a,[va]:Ma,[ba]:Sa,[Mi]:ya,[_a]:xa,[Ma]:va,[Sa]:ba,[ya]:Mi};function I_(n,t){function e(){let R=!1,V=new _e,Q=null,it=new _e(0,0,0,0);return{setMask:function(et){Q!==et&&!R&&(n.colorMask(et,et,et,et),Q=et)},setLocked:function(et){R=et},setClear:function(et,nt,xt,bt,kt){kt===!0&&(et*=bt,nt*=bt,xt*=bt),V.set(et,nt,xt,bt),it.equals(V)===!1&&(n.clearColor(et,nt,xt,bt),it.copy(V))},reset:function(){R=!1,Q=null,it.set(-1,0,0,0)}}}function i(){let R=!1,V=!1,Q=null,it=null,et=null;return{setReversed:function(nt){if(V!==nt){let xt=t.get("EXT_clip_control");nt?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),V=nt;let bt=et;et=null,this.setClear(bt)}},getReversed:function(){return V},setTest:function(nt){nt?_t(n.DEPTH_TEST):At(n.DEPTH_TEST)},setMask:function(nt){Q!==nt&&!R&&(n.depthMask(nt),Q=nt)},setFunc:function(nt){if(V&&(nt=C_[nt]),it!==nt){switch(nt){case xa:n.depthFunc(n.NEVER);break;case _a:n.depthFunc(n.ALWAYS);break;case va:n.depthFunc(n.LESS);break;case Mi:n.depthFunc(n.LEQUAL);break;case ba:n.depthFunc(n.EQUAL);break;case ya:n.depthFunc(n.GEQUAL);break;case Ma:n.depthFunc(n.GREATER);break;case Sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=nt}},setLocked:function(nt){R=nt},setClear:function(nt){et!==nt&&(V&&(nt=1-nt),n.clearDepth(nt),et=nt)},reset:function(){R=!1,Q=null,it=null,et=null,V=!1}}}function s(){let R=!1,V=null,Q=null,it=null,et=null,nt=null,xt=null,bt=null,kt=null;return{setTest:function(Ht){R||(Ht?_t(n.STENCIL_TEST):At(n.STENCIL_TEST))},setMask:function(Ht){V!==Ht&&!R&&(n.stencilMask(Ht),V=Ht)},setFunc:function(Ht,he,gt){(Q!==Ht||it!==he||et!==gt)&&(n.stencilFunc(Ht,he,gt),Q=Ht,it=he,et=gt)},setOp:function(Ht,he,gt){(nt!==Ht||xt!==he||bt!==gt)&&(n.stencilOp(Ht,he,gt),nt=Ht,xt=he,bt=gt)},setLocked:function(Ht){R=Ht},setClear:function(Ht){kt!==Ht&&(n.clearStencil(Ht),kt=Ht)},reset:function(){R=!1,V=null,Q=null,it=null,et=null,nt=null,xt=null,bt=null,kt=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],v=null,_=!1,g=null,p=null,C=null,L=null,E=null,N=null,w=null,P=new Jt(0,0,0),k=0,S=!1,M=null,z=null,X=null,K=null,rt=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ut=!1,H=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),ut=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),ut=H>=2);let j=null,dt={},mt=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),Xt=new _e().fromArray(mt),zt=new _e().fromArray(yt);function $t(R,V,Q,it){let et=new Uint8Array(4),nt=n.createTexture();n.bindTexture(R,nt),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xt=0;xt<Q;xt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(V+xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return nt}let lt={};lt[n.TEXTURE_2D]=$t(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=$t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=$t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=$t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),a.setFunc(Mi),Vt(!1),Rt(bc),_t(n.CULL_FACE),re(Vn);function _t(R){u[R]!==!0&&(n.enable(R),u[R]=!0)}function At(R){u[R]!==!1&&(n.disable(R),u[R]=!1)}function Ut(R,V){return h[R]!==V?(n.bindFramebuffer(R,V),h[R]=V,R===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=V),R===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=V),!0):!1}function Pt(R,V){let Q=f,it=!1;if(R){Q=d.get(V),Q===void 0&&(Q=[],d.set(V,Q));let et=R.textures;if(Q.length!==et.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,xt=et.length;nt<xt;nt++)Q[nt]=n.COLOR_ATTACHMENT0+nt;Q.length=et.length,it=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,it=!0);it&&n.drawBuffers(Q)}function te(R){return v!==R?(n.useProgram(R),v=R,!0):!1}let we={[ei]:n.FUNC_ADD,[fh]:n.FUNC_SUBTRACT,[ph]:n.FUNC_REVERSE_SUBTRACT};we[mh]=n.MIN,we[gh]=n.MAX;let B={[xh]:n.ZERO,[_h]:n.ONE,[vh]:n.SRC_COLOR,[jr]:n.SRC_ALPHA,[Eh]:n.SRC_ALPHA_SATURATE,[Sh]:n.DST_COLOR,[yh]:n.DST_ALPHA,[bh]:n.ONE_MINUS_SRC_COLOR,[Zr]:n.ONE_MINUS_SRC_ALPHA,[wh]:n.ONE_MINUS_DST_COLOR,[Mh]:n.ONE_MINUS_DST_ALPHA,[Th]:n.CONSTANT_COLOR,[Ah]:n.ONE_MINUS_CONSTANT_COLOR,[Rh]:n.CONSTANT_ALPHA,[Ch]:n.ONE_MINUS_CONSTANT_ALPHA};function re(R,V,Q,it,et,nt,xt,bt,kt,Ht){if(R===Vn){_===!0&&(At(n.BLEND),_=!1);return}if(_===!1&&(_t(n.BLEND),_=!0),R!==dh){if(R!==g||Ht!==S){if((p!==ei||E!==ei)&&(n.blendEquation(n.FUNC_ADD),p=ei,E=ei),Ht)switch(R){case yi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFunc(n.ONE,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}C=null,L=null,N=null,w=null,P.set(0,0,0),k=0,g=R,S=Ht}return}et=et||V,nt=nt||Q,xt=xt||it,(V!==p||et!==E)&&(n.blendEquationSeparate(we[V],we[et]),p=V,E=et),(Q!==C||it!==L||nt!==N||xt!==w)&&(n.blendFuncSeparate(B[Q],B[it],B[nt],B[xt]),C=Q,L=it,N=nt,w=xt),(bt.equals(P)===!1||kt!==k)&&(n.blendColor(bt.r,bt.g,bt.b,kt),P.copy(bt),k=kt),g=R,S=!1}function Ft(R,V){R.side===An?At(n.CULL_FACE):_t(n.CULL_FACE);let Q=R.side===We;V&&(Q=!Q),Vt(Q),R.blending===yi&&R.transparent===!1?re(Vn):re(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let it=R.stencilWrite;o.setTest(it),it&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ct(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):At(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(R){M!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),M=R)}function Rt(R){R!==lh?(_t(n.CULL_FACE),R!==z&&(R===bc?n.cullFace(n.BACK):R===uh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):At(n.CULL_FACE),z=R}function ae(R){R!==X&&(ut&&n.lineWidth(R),X=R)}function Ct(R,V,Q){R?(_t(n.POLYGON_OFFSET_FILL),(K!==V||rt!==Q)&&(n.polygonOffset(V,Q),K=V,rt=Q)):At(n.POLYGON_OFFSET_FILL)}function Zt(R){R?_t(n.SCISSOR_TEST):At(n.SCISSOR_TEST)}function ve(R){R===void 0&&(R=n.TEXTURE0+q-1),j!==R&&(n.activeTexture(R),j=R)}function F(R,V,Q){Q===void 0&&(j===null?Q=n.TEXTURE0+q-1:Q=j);let it=dt[Q];it===void 0&&(it={type:void 0,texture:void 0},dt[Q]=it),(it.type!==R||it.texture!==V)&&(j!==Q&&(n.activeTexture(Q),j=Q),n.bindTexture(R,V||lt[R]),it.type=R,it.texture=V)}function b(){let R=dt[j];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function D(){try{n.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function W(){try{n.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ht(){try{n.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{n.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function pt(){try{n.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ft(){try{n.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function vt(R){Xt.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),Xt.copy(R))}function m(R){zt.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),zt.copy(R))}function y(R,V){let Q=l.get(V);Q===void 0&&(Q=new WeakMap,l.set(V,Q));let it=Q.get(R);it===void 0&&(it=n.getUniformBlockIndex(V,R.name),Q.set(R,it))}function A(R,V){let it=l.get(V).get(R);c.get(V)!==it&&(n.uniformBlockBinding(V,it,R.__bindingPointIndex),c.set(V,it))}function O(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,dt={},h={},d=new WeakMap,f=[],v=null,_=!1,g=null,p=null,C=null,L=null,E=null,N=null,w=null,P=new Jt(0,0,0),k=0,S=!1,M=null,z=null,X=null,K=null,rt=null,Xt.set(0,0,n.canvas.width,n.canvas.height),zt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:At,bindFramebuffer:Ut,drawBuffers:Pt,useProgram:te,setBlending:re,setMaterial:Ft,setFlipSided:Vt,setCullFace:Rt,setLineWidth:ae,setPolygonOffset:Ct,setScissorTest:Zt,activeTexture:ve,bindTexture:F,unbindTexture:b,compressedTexImage2D:x,compressedTexImage3D:I,texImage2D:pt,texImage3D:ft,updateUBOMapping:y,uniformBlockBinding:A,texStorage2D:ht,texStorage3D:J,texSubImage2D:D,texSubImage3D:W,compressedTexSubImage2D:G,compressedTexSubImage3D:ot,scissor:vt,viewport:m,reset:O}}function P_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(b,x){return f?new OffscreenCanvas(b,x):Hs("canvas")}function _(b,x,I){let D=1,W=F(b);if((W.width>I||W.height>I)&&(D=I/Math.max(W.width,W.height)),D<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let G=Math.floor(D*W.width),ot=Math.floor(D*W.height);h===void 0&&(h=v(G,ot));let ht=x?v(G,ot):h;return ht.width=G,ht.height=ot,ht.getContext("2d").drawImage(b,0,0,G,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+G+"x"+ot+")."),ht}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),b;return b}function g(b){return b.generateMipmaps}function p(b){n.generateMipmap(b)}function C(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function L(b,x,I,D,W=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let G=x;if(x===n.RED&&(I===n.FLOAT&&(G=n.R32F),I===n.HALF_FLOAT&&(G=n.R16F),I===n.UNSIGNED_BYTE&&(G=n.R8)),x===n.RED_INTEGER&&(I===n.UNSIGNED_BYTE&&(G=n.R8UI),I===n.UNSIGNED_SHORT&&(G=n.R16UI),I===n.UNSIGNED_INT&&(G=n.R32UI),I===n.BYTE&&(G=n.R8I),I===n.SHORT&&(G=n.R16I),I===n.INT&&(G=n.R32I)),x===n.RG&&(I===n.FLOAT&&(G=n.RG32F),I===n.HALF_FLOAT&&(G=n.RG16F),I===n.UNSIGNED_BYTE&&(G=n.RG8)),x===n.RG_INTEGER&&(I===n.UNSIGNED_BYTE&&(G=n.RG8UI),I===n.UNSIGNED_SHORT&&(G=n.RG16UI),I===n.UNSIGNED_INT&&(G=n.RG32UI),I===n.BYTE&&(G=n.RG8I),I===n.SHORT&&(G=n.RG16I),I===n.INT&&(G=n.RG32I)),x===n.RGB_INTEGER&&(I===n.UNSIGNED_BYTE&&(G=n.RGB8UI),I===n.UNSIGNED_SHORT&&(G=n.RGB16UI),I===n.UNSIGNED_INT&&(G=n.RGB32UI),I===n.BYTE&&(G=n.RGB8I),I===n.SHORT&&(G=n.RGB16I),I===n.INT&&(G=n.RGB32I)),x===n.RGBA_INTEGER&&(I===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),I===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),I===n.UNSIGNED_INT&&(G=n.RGBA32UI),I===n.BYTE&&(G=n.RGBA8I),I===n.SHORT&&(G=n.RGBA16I),I===n.INT&&(G=n.RGBA32I)),x===n.RGB&&(I===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),I===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),x===n.RGBA){let ot=W?zs:ie.getTransfer(D);I===n.FLOAT&&(G=n.RGBA32F),I===n.HALF_FLOAT&&(G=n.RGBA16F),I===n.UNSIGNED_BYTE&&(G=ot===ce?n.SRGB8_ALPHA8:n.RGBA8),I===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),I===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function E(b,x){let I;return b?x===null||x===ui||x===ds?I=n.DEPTH24_STENCIL8:x===Rn?I=n.DEPTH32F_STENCIL8:x===us&&(I=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ui||x===ds?I=n.DEPTH_COMPONENT24:x===Rn?I=n.DEPTH_COMPONENT32F:x===us&&(I=n.DEPTH_COMPONENT16),I}function N(b,x){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==cn&&b.minFilter!==gn?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function w(b){let x=b.target;x.removeEventListener("dispose",w),k(x),x.isVideoTexture&&u.delete(x)}function P(b){let x=b.target;x.removeEventListener("dispose",P),M(x)}function k(b){let x=i.get(b);if(x.__webglInit===void 0)return;let I=b.source,D=d.get(I);if(D){let W=D[x.__cacheKey];W.usedTimes--,W.usedTimes===0&&S(b),Object.keys(D).length===0&&d.delete(I)}i.remove(b)}function S(b){let x=i.get(b);n.deleteTexture(x.__webglTexture);let I=b.source,D=d.get(I);delete D[x.__cacheKey],a.memory.textures--}function M(b){let x=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(x.__webglFramebuffer[D]))for(let W=0;W<x.__webglFramebuffer[D].length;W++)n.deleteFramebuffer(x.__webglFramebuffer[D][W]);else n.deleteFramebuffer(x.__webglFramebuffer[D]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[D])}else{if(Array.isArray(x.__webglFramebuffer))for(let D=0;D<x.__webglFramebuffer.length;D++)n.deleteFramebuffer(x.__webglFramebuffer[D]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let D=0;D<x.__webglColorRenderbuffer.length;D++)x.__webglColorRenderbuffer[D]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[D]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let I=b.textures;for(let D=0,W=I.length;D<W;D++){let G=i.get(I[D]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),a.memory.textures--),i.remove(I[D])}i.remove(b)}let z=0;function X(){z=0}function K(){let b=z;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),z+=1,b}function rt(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function q(b,x){let I=i.get(b);if(b.isVideoTexture&&Zt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&I.__version!==b.version){let D=b.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(I,b,x);return}}else b.isExternalTexture&&(I.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,I.__webglTexture,n.TEXTURE0+x)}function ut(b,x){let I=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&I.__version!==b.version){lt(I,b,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,I.__webglTexture,n.TEXTURE0+x)}function H(b,x){let I=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&I.__version!==b.version){lt(I,b,x);return}e.bindTexture(n.TEXTURE_3D,I.__webglTexture,n.TEXTURE0+x)}function U(b,x){let I=i.get(b);if(b.version>0&&I.__version!==b.version){_t(I,b,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+x)}let j={[Kr]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[Jr]:n.MIRRORED_REPEAT},dt={[cn]:n.NEAREST,[Bh]:n.NEAREST_MIPMAP_NEAREST,[cr]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[Ta]:n.LINEAR_MIPMAP_NEAREST,[li]:n.LINEAR_MIPMAP_LINEAR},mt={[Gh]:n.NEVER,[jh]:n.ALWAYS,[$h]:n.LESS,[Oc]:n.LEQUAL,[Wh]:n.EQUAL,[Yh]:n.GEQUAL,[qh]:n.GREATER,[Xh]:n.NOTEQUAL};function yt(b,x){if(x.type===Rn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===gn||x.magFilter===Ta||x.magFilter===cr||x.magFilter===li||x.minFilter===gn||x.minFilter===Ta||x.minFilter===cr||x.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,j[x.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,j[x.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,j[x.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,dt[x.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,dt[x.minFilter]),x.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,mt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===cn||x.minFilter!==cr&&x.minFilter!==li||x.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Xt(b,x){let I=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",w));let D=x.source,W=d.get(D);W===void 0&&(W={},d.set(D,W));let G=rt(x);if(G!==b.__cacheKey){W[G]===void 0&&(W[G]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,I=!0),W[G].usedTimes++;let ot=W[b.__cacheKey];ot!==void 0&&(W[b.__cacheKey].usedTimes--,ot.usedTimes===0&&S(x)),b.__cacheKey=G,b.__webglTexture=W[G].texture}return I}function zt(b,x,I){return Math.floor(Math.floor(b/I)/x)}function $t(b,x,I,D){let G=b.updateRanges;if(G.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,I,D,x.data);else{G.sort((ft,vt)=>ft.start-vt.start);let ot=0;for(let ft=1;ft<G.length;ft++){let vt=G[ot],m=G[ft],y=vt.start+vt.count,A=zt(m.start,x.width,4),O=zt(vt.start,x.width,4);m.start<=y+1&&A===O&&zt(m.start+m.count-1,x.width,4)===A?vt.count=Math.max(vt.count,m.start+m.count-vt.start):(++ot,G[ot]=m)}G.length=ot+1;let ht=n.getParameter(n.UNPACK_ROW_LENGTH),J=n.getParameter(n.UNPACK_SKIP_PIXELS),pt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let ft=0,vt=G.length;ft<vt;ft++){let m=G[ft],y=Math.floor(m.start/4),A=Math.ceil(m.count/4),O=y%x.width,R=Math.floor(y/x.width),V=A,Q=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,O),n.pixelStorei(n.UNPACK_SKIP_ROWS,R),e.texSubImage2D(n.TEXTURE_2D,0,O,R,V,Q,I,D,x.data)}b.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function lt(b,x,I){let D=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(D=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(D=n.TEXTURE_3D);let W=Xt(b,x),G=x.source;e.bindTexture(D,b.__webglTexture,n.TEXTURE0+I);let ot=i.get(G);if(G.version!==ot.__version||W===!0){e.activeTexture(n.TEXTURE0+I);let ht=ie.getPrimaries(ie.workingColorSpace),J=x.colorSpace===Gn?null:ie.getPrimaries(x.colorSpace),pt=x.colorSpace===Gn||ht===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let ft=_(x.image,!1,s.maxTextureSize);ft=ve(x,ft);let vt=r.convert(x.format,x.colorSpace),m=r.convert(x.type),y=L(x.internalFormat,vt,m,x.colorSpace,x.isVideoTexture);yt(D,x);let A,O=x.mipmaps,R=x.isVideoTexture!==!0,V=ot.__version===void 0||W===!0,Q=G.dataReady,it=N(x,ft);if(x.isDepthTexture)y=E(x.format===fs,x.type),V&&(R?e.texStorage2D(n.TEXTURE_2D,1,y,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,y,ft.width,ft.height,0,vt,m,null));else if(x.isDataTexture)if(O.length>0){R&&V&&e.texStorage2D(n.TEXTURE_2D,it,y,O[0].width,O[0].height);for(let et=0,nt=O.length;et<nt;et++)A=O[et],R?Q&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,A.width,A.height,vt,m,A.data):e.texImage2D(n.TEXTURE_2D,et,y,A.width,A.height,0,vt,m,A.data);x.generateMipmaps=!1}else R?(V&&e.texStorage2D(n.TEXTURE_2D,it,y,ft.width,ft.height),Q&&$t(x,ft,vt,m)):e.texImage2D(n.TEXTURE_2D,0,y,ft.width,ft.height,0,vt,m,ft.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){R&&V&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,y,O[0].width,O[0].height,ft.depth);for(let et=0,nt=O.length;et<nt;et++)if(A=O[et],x.format!==un)if(vt!==null)if(R){if(Q)if(x.layerUpdates.size>0){let xt=$c(A.width,A.height,x.format,x.type);for(let bt of x.layerUpdates){let kt=A.data.subarray(bt*xt/A.data.BYTES_PER_ELEMENT,(bt+1)*xt/A.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,bt,A.width,A.height,1,vt,kt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,A.width,A.height,ft.depth,vt,A.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,y,A.width,A.height,ft.depth,0,A.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?Q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,A.width,A.height,ft.depth,vt,m,A.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,y,A.width,A.height,ft.depth,0,vt,m,A.data)}else{R&&V&&e.texStorage2D(n.TEXTURE_2D,it,y,O[0].width,O[0].height);for(let et=0,nt=O.length;et<nt;et++)A=O[et],x.format!==un?vt!==null?R?Q&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,A.width,A.height,vt,A.data):e.compressedTexImage2D(n.TEXTURE_2D,et,y,A.width,A.height,0,A.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?Q&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,A.width,A.height,vt,m,A.data):e.texImage2D(n.TEXTURE_2D,et,y,A.width,A.height,0,vt,m,A.data)}else if(x.isDataArrayTexture)if(R){if(V&&e.texStorage3D(n.TEXTURE_2D_ARRAY,it,y,ft.width,ft.height,ft.depth),Q)if(x.layerUpdates.size>0){let et=$c(ft.width,ft.height,x.format,x.type);for(let nt of x.layerUpdates){let xt=ft.data.subarray(nt*et/ft.data.BYTES_PER_ELEMENT,(nt+1)*et/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ft.width,ft.height,1,vt,m,xt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,vt,m,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,y,ft.width,ft.height,ft.depth,0,vt,m,ft.data);else if(x.isData3DTexture)R?(V&&e.texStorage3D(n.TEXTURE_3D,it,y,ft.width,ft.height,ft.depth),Q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,vt,m,ft.data)):e.texImage3D(n.TEXTURE_3D,0,y,ft.width,ft.height,ft.depth,0,vt,m,ft.data);else if(x.isFramebufferTexture){if(V)if(R)e.texStorage2D(n.TEXTURE_2D,it,y,ft.width,ft.height);else{let et=ft.width,nt=ft.height;for(let xt=0;xt<it;xt++)e.texImage2D(n.TEXTURE_2D,xt,y,et,nt,0,vt,m,null),et>>=1,nt>>=1}}else if(O.length>0){if(R&&V){let et=F(O[0]);e.texStorage2D(n.TEXTURE_2D,it,y,et.width,et.height)}for(let et=0,nt=O.length;et<nt;et++)A=O[et],R?Q&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,vt,m,A):e.texImage2D(n.TEXTURE_2D,et,y,vt,m,A);x.generateMipmaps=!1}else if(R){if(V){let et=F(ft);e.texStorage2D(n.TEXTURE_2D,it,y,et.width,et.height)}Q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,m,ft)}else e.texImage2D(n.TEXTURE_2D,0,y,vt,m,ft);g(x)&&p(D),ot.__version=G.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function _t(b,x,I){if(x.image.length!==6)return;let D=Xt(b,x),W=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+I);let G=i.get(W);if(W.version!==G.__version||D===!0){e.activeTexture(n.TEXTURE0+I);let ot=ie.getPrimaries(ie.workingColorSpace),ht=x.colorSpace===Gn?null:ie.getPrimaries(x.colorSpace),J=x.colorSpace===Gn||ot===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pt=x.isCompressedTexture||x.image[0].isCompressedTexture,ft=x.image[0]&&x.image[0].isDataTexture,vt=[];for(let nt=0;nt<6;nt++)!pt&&!ft?vt[nt]=_(x.image[nt],!0,s.maxCubemapSize):vt[nt]=ft?x.image[nt].image:x.image[nt],vt[nt]=ve(x,vt[nt]);let m=vt[0],y=r.convert(x.format,x.colorSpace),A=r.convert(x.type),O=L(x.internalFormat,y,A,x.colorSpace),R=x.isVideoTexture!==!0,V=G.__version===void 0||D===!0,Q=W.dataReady,it=N(x,m);yt(n.TEXTURE_CUBE_MAP,x);let et;if(pt){R&&V&&e.texStorage2D(n.TEXTURE_CUBE_MAP,it,O,m.width,m.height);for(let nt=0;nt<6;nt++){et=vt[nt].mipmaps;for(let xt=0;xt<et.length;xt++){let bt=et[xt];x.format!==un?y!==null?R?Q&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,bt.width,bt.height,y,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,O,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,bt.width,bt.height,y,A,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,O,bt.width,bt.height,0,y,A,bt.data)}}}else{if(et=x.mipmaps,R&&V){et.length>0&&it++;let nt=F(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,it,O,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ft){R?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,vt[nt].width,vt[nt].height,y,A,vt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,O,vt[nt].width,vt[nt].height,0,y,A,vt[nt].data);for(let xt=0;xt<et.length;xt++){let kt=et[xt].image[nt].image;R?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,kt.width,kt.height,y,A,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,O,kt.width,kt.height,0,y,A,kt.data)}}else{R?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,y,A,vt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,O,y,A,vt[nt]);for(let xt=0;xt<et.length;xt++){let bt=et[xt];R?Q&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,y,A,bt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,O,y,A,bt.image[nt])}}}g(x)&&p(n.TEXTURE_CUBE_MAP),G.__version=W.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function At(b,x,I,D,W,G){let ot=r.convert(I.format,I.colorSpace),ht=r.convert(I.type),J=L(I.internalFormat,ot,ht,I.colorSpace),pt=i.get(x),ft=i.get(I);if(ft.__renderTarget=x,!pt.__hasExternalTextures){let vt=Math.max(1,x.width>>G),m=Math.max(1,x.height>>G);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?e.texImage3D(W,G,J,vt,m,x.depth,0,ot,ht,null):e.texImage2D(W,G,J,vt,m,0,ot,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),Ct(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,D,W,ft.__webglTexture,0,ae(x)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,D,W,ft.__webglTexture,G),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(b,x,I){if(n.bindRenderbuffer(n.RENDERBUFFER,b),x.depthBuffer){let D=x.depthTexture,W=D&&D.isDepthTexture?D.type:null,G=E(x.stencilBuffer,W),ot=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=ae(x);Ct(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,G,x.width,x.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,G,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,G,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,b)}else{let D=x.textures;for(let W=0;W<D.length;W++){let G=D[W],ot=r.convert(G.format,G.colorSpace),ht=r.convert(G.type),J=L(G.internalFormat,ot,ht,G.colorSpace),pt=ae(x);I&&Ct(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,J,x.width,x.height):Ct(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,J,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,J,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=i.get(x.depthTexture);D.__renderTarget=x,(!D.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);let W=D.__webglTexture,G=ae(x);if(x.depthTexture.format===Qi)Ct(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,W,0);else if(x.depthTexture.format===fs)Ct(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function te(b){let x=i.get(b),I=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let D=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),D){let W=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,D.removeEventListener("dispose",W)};D.addEventListener("dispose",W),x.__depthDisposeCallback=W}x.__boundDepthTexture=D}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");let D=b.texture.mipmaps;D&&D.length>0?Pt(x.__webglFramebuffer[0],b):Pt(x.__webglFramebuffer,b)}else if(I){x.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[D]),x.__webglDepthbuffer[D]===void 0)x.__webglDepthbuffer[D]=n.createRenderbuffer(),Ut(x.__webglDepthbuffer[D],b,!1);else{let W=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=x.__webglDepthbuffer[D];n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,G)}}else{let D=b.texture.mipmaps;if(D&&D.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ut(x.__webglDepthbuffer,b,!1);else{let W=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,G)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function we(b,x,I){let D=i.get(b);x!==void 0&&At(D.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),I!==void 0&&te(b)}function B(b){let x=b.texture,I=i.get(b),D=i.get(x);b.addEventListener("dispose",P);let W=b.textures,G=b.isWebGLCubeRenderTarget===!0,ot=W.length>1;if(ot||(D.__webglTexture===void 0&&(D.__webglTexture=n.createTexture()),D.__version=x.version,a.memory.textures++),G){I.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer[ht]=[];for(let J=0;J<x.mipmaps.length;J++)I.__webglFramebuffer[ht][J]=n.createFramebuffer()}else I.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer=[];for(let ht=0;ht<x.mipmaps.length;ht++)I.__webglFramebuffer[ht]=n.createFramebuffer()}else I.__webglFramebuffer=n.createFramebuffer();if(ot)for(let ht=0,J=W.length;ht<J;ht++){let pt=i.get(W[ht]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(b.samples>0&&Ct(b)===!1){I.__webglMultisampledFramebuffer=n.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let ht=0;ht<W.length;ht++){let J=W[ht];I.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,I.__webglColorRenderbuffer[ht]);let pt=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),vt=L(J.internalFormat,pt,ft,J.colorSpace,b.isXRRenderTarget===!0),m=ae(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,m,vt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,I.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(I.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(I.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture),yt(n.TEXTURE_CUBE_MAP,x);for(let ht=0;ht<6;ht++)if(x.mipmaps&&x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)At(I.__webglFramebuffer[ht][J],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,J);else At(I.__webglFramebuffer[ht],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let ht=0,J=W.length;ht<J;ht++){let pt=W[ht],ft=i.get(pt),vt=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(vt=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,ft.__webglTexture),yt(vt,pt),At(I.__webglFramebuffer,b,pt,n.COLOR_ATTACHMENT0+ht,vt,0),g(pt)&&p(vt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ht=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,D.__webglTexture),yt(ht,x),x.mipmaps&&x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)At(I.__webglFramebuffer[J],b,x,n.COLOR_ATTACHMENT0,ht,J);else At(I.__webglFramebuffer,b,x,n.COLOR_ATTACHMENT0,ht,0);g(x)&&p(ht),e.unbindTexture()}b.depthBuffer&&te(b)}function re(b){let x=b.textures;for(let I=0,D=x.length;I<D;I++){let W=x[I];if(g(W)){let G=C(b),ot=i.get(W).__webglTexture;e.bindTexture(G,ot),p(G),e.unbindTexture()}}}let Ft=[],Vt=[];function Rt(b){if(b.samples>0){if(Ct(b)===!1){let x=b.textures,I=b.width,D=b.height,W=n.COLOR_BUFFER_BIT,G=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=i.get(b),ht=x.length>1;if(ht)for(let pt=0;pt<x.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);let J=b.texture.mipmaps;J&&J.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let pt=0;pt<x.length;pt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ot.__webglColorRenderbuffer[pt]);let ft=i.get(x[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,I,D,0,0,I,D,W,n.NEAREST),c===!0&&(Ft.length=0,Vt.length=0,Ft.push(n.COLOR_ATTACHMENT0+pt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Ft.push(G),Vt.push(G),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Vt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let pt=0;pt<x.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,ot.__webglColorRenderbuffer[pt]);let ft=i.get(x[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let x=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ae(b){return Math.min(s.maxSamples,b.samples)}function Ct(b){let x=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Zt(b){let x=a.render.frame;u.get(b)!==x&&(u.set(b,x),b.update())}function ve(b,x){let I=b.colorSpace,D=b.format,W=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||I!==Si&&I!==Gn&&(ie.getTransfer(I)===ce?(D!==un||W!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),x}function F(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=X,this.setTexture2D=q,this.setTexture2DArray=ut,this.setTexture3D=H,this.setTextureCube=U,this.rebindTextures=we,this.setupRenderTarget=B,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Ct}function D_(n,t){function e(i,s=Gn){let r,a=ie.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===Ra)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ca)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ic)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ac)return n.BYTE;if(i===Rc)return n.SHORT;if(i===us)return n.UNSIGNED_SHORT;if(i===Aa)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===hs)return n.HALF_FLOAT;if(i===Pc)return n.ALPHA;if(i===Dc)return n.RGB;if(i===un)return n.RGBA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===Ia)return n.RED_INTEGER;if(i===Uc)return n.RG;if(i===Pa)return n.RG_INTEGER;if(i===Da)return n.RGBA_INTEGER;if(i===lr||i===ur||i===hr||i===dr)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===La||i===Ua||i===Na||i===Oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fa||i===ka||i===Ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fa||i===ka)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ba)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===za||i===Va||i===Ha||i===Ga||i===$a||i===Wa||i===qa||i===Xa||i===Ya||i===ja||i===Za||i===Ka||i===Ja||i===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===za)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Va)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ha)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ga)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$a)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ya)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Za)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ka)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===to||i===eo||i===no)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===to)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===io||i===so||i===ro||i===ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===io)return r.COMPRESSED_RED_RGTC1_EXT;if(i===so)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var L_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new vn({vertexShader:L_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Qs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sl=class extends wn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,v=null,_=typeof XRWebGLBinding<"u",g=new il,p={},C=e.getContextAttributes(),L=null,E=null,N=[],w=[],P=new jt,k=null,S=new ke;S.viewport=new _e;let M=new ke;M.viewport=new _e;let z=[S,M],X=new ga,K=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let _t=N[lt];return _t===void 0&&(_t=new rs,N[lt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(lt){let _t=N[lt];return _t===void 0&&(_t=new rs,N[lt]=_t),_t.getGripSpace()},this.getHand=function(lt){let _t=N[lt];return _t===void 0&&(_t=new rs,N[lt]=_t),_t.getHandSpace()};function q(lt){let _t=w.indexOf(lt.inputSource);if(_t===-1)return;let At=N[_t];At!==void 0&&(At.update(lt.inputSource,lt.frame,l||a),At.dispatchEvent({type:lt.type,data:lt.inputSource}))}function ut(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",ut),s.removeEventListener("inputsourceschange",H);for(let lt=0;lt<N.length;lt++){let _t=w[lt];_t!==null&&(w[lt]=null,N[lt].disconnect(_t))}K=null,rt=null,g.reset();for(let lt in p)delete p[lt];t.setRenderTarget(L),f=null,d=null,h=null,s=null,E=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(k),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",ut),s.addEventListener("inputsourceschange",H),C.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ut=null,Pt=null;C.depth&&(Pt=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=C.stencil?fs:Qi,Ut=C.stencil?ds:ui);let te={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(te),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new En(d.textureWidth,d.textureHeight,{format:un,type:bn,depthTexture:new Zs(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new En(f.framebufferWidth,f.framebufferHeight,{format:un,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(lt){for(let _t=0;_t<lt.removed.length;_t++){let At=lt.removed[_t],Ut=w.indexOf(At);Ut>=0&&(w[Ut]=null,N[Ut].disconnect(At))}for(let _t=0;_t<lt.added.length;_t++){let At=lt.added[_t],Ut=w.indexOf(At);if(Ut===-1){for(let te=0;te<N.length;te++)if(te>=w.length){w.push(At),Ut=te;break}else if(w[te]===null){w[te]=At,Ut=te;break}if(Ut===-1)break}let Pt=N[Ut];Pt&&Pt.connect(At)}}let U=new tt,j=new tt;function dt(lt,_t,At){U.setFromMatrixPosition(_t.matrixWorld),j.setFromMatrixPosition(At.matrixWorld);let Ut=U.distanceTo(j),Pt=_t.projectionMatrix.elements,te=At.projectionMatrix.elements,we=Pt[14]/(Pt[10]-1),B=Pt[14]/(Pt[10]+1),re=(Pt[9]+1)/Pt[5],Ft=(Pt[9]-1)/Pt[5],Vt=(Pt[8]-1)/Pt[0],Rt=(te[8]+1)/te[0],ae=we*Vt,Ct=we*Rt,Zt=Ut/(-Vt+Rt),ve=Zt*-Vt;if(_t.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(ve),lt.translateZ(Zt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),Pt[10]===-1)lt.projectionMatrix.copy(_t.projectionMatrix),lt.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{let F=we+Zt,b=B+Zt,x=ae-ve,I=Ct+(Ut-ve),D=re*B/b*F,W=Ft*B/b*F;lt.projectionMatrix.makePerspective(x,I,D,W,F,b),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function mt(lt,_t){_t===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(_t.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let _t=lt.near,At=lt.far;g.texture!==null&&(g.depthNear>0&&(_t=g.depthNear),g.depthFar>0&&(At=g.depthFar)),X.near=M.near=S.near=_t,X.far=M.far=S.far=At,(K!==X.near||rt!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),K=X.near,rt=X.far),X.layers.mask=lt.layers.mask|6,S.layers.mask=X.layers.mask&3,M.layers.mask=X.layers.mask&5;let Ut=lt.parent,Pt=X.cameras;mt(X,Ut);for(let te=0;te<Pt.length;te++)mt(Pt[te],Ut);Pt.length===2?dt(X,S,M):X.projectionMatrix.copy(S.projectionMatrix),yt(lt,X,Ut)};function yt(lt,_t,At){At===null?lt.matrix.copy(_t.matrixWorld):(lt.matrix.copy(At.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(_t.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(_t.projectionMatrix),lt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=ts*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(lt){c=lt,d!==null&&(d.fixedFoveation=lt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=lt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(lt){return p[lt]};let Xt=null;function zt(lt,_t){if(u=_t.getViewerPose(l||a),v=_t,u!==null){let At=u.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Ut=!1;At.length!==X.cameras.length&&(X.cameras.length=0,Ut=!0);for(let B=0;B<At.length;B++){let re=At[B],Ft=null;if(f!==null)Ft=f.getViewport(re);else{let Rt=h.getViewSubImage(d,re);Ft=Rt.viewport,B===0&&(t.setRenderTargetTextures(E,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(E))}let Vt=z[B];Vt===void 0&&(Vt=new ke,Vt.layers.enable(B),Vt.viewport=new _e,z[B]=Vt),Vt.matrix.fromArray(re.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(re.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),B===0&&(X.matrix.copy(Vt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ut===!0&&X.cameras.push(Vt)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let B=h.getDepthInformation(At[0]);B&&B.isValid&&B.texture&&g.init(B,s.renderState)}if(Pt&&Pt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let B=0;B<At.length;B++){let re=At[B].camera;if(re){let Ft=p[re];Ft||(Ft=new Ks,p[re]=Ft);let Vt=h.getCameraImage(re);Ft.sourceTexture=Vt}}}}for(let At=0;At<N.length;At++){let Ut=w[At],Pt=N[At];Ut!==null&&Pt!==void 0&&Pt.update(Ut,_t,l||a)}Xt&&Xt(lt,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),v=null}let $t=new wd;$t.setAnimationLoop(zt),this.setAnimationLoop=function(lt){Xt=lt},this.dispose=function(){}}},Pi=new xn,N_=new Se;function O_(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Vc(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,C,L,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,C,L):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===We&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===We&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let C=t.get(p),L=C.envMap,E=C.envMapRotation;L&&(g.envMap.value=L,Pi.copy(E),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(Pi)),g.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,C,L){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*C,g.scale.value=L*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,C){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let C=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function F_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,L){let E=L.program;i.uniformBlockBinding(C,E)}function l(C,L){let E=s[C.id];E===void 0&&(v(C),E=u(C),s[C.id]=E,C.addEventListener("dispose",g));let N=L.program;i.updateUBOMapping(C,N);let w=t.render.frame;r[C.id]!==w&&(d(C),r[C.id]=w)}function u(C){let L=h();C.__bindingPointIndex=L;let E=n.createBuffer(),N=C.__size,w=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,N,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,L,E),E}function h(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){let L=s[C.id],E=C.uniforms,N=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let w=0,P=E.length;w<P;w++){let k=Array.isArray(E[w])?E[w]:[E[w]];for(let S=0,M=k.length;S<M;S++){let z=k[S];if(f(z,w,S,N)===!0){let X=z.__offset,K=Array.isArray(z.value)?z.value:[z.value],rt=0;for(let q=0;q<K.length;q++){let ut=K[q],H=_(ut);typeof ut=="number"||typeof ut=="boolean"?(z.__data[0]=ut,n.bufferSubData(n.UNIFORM_BUFFER,X+rt,z.__data)):ut.isMatrix3?(z.__data[0]=ut.elements[0],z.__data[1]=ut.elements[1],z.__data[2]=ut.elements[2],z.__data[3]=0,z.__data[4]=ut.elements[3],z.__data[5]=ut.elements[4],z.__data[6]=ut.elements[5],z.__data[7]=0,z.__data[8]=ut.elements[6],z.__data[9]=ut.elements[7],z.__data[10]=ut.elements[8],z.__data[11]=0):(ut.toArray(z.__data,rt),rt+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(C,L,E,N){let w=C.value,P=L+"_"+E;if(N[P]===void 0)return typeof w=="number"||typeof w=="boolean"?N[P]=w:N[P]=w.clone(),!0;{let k=N[P];if(typeof w=="number"||typeof w=="boolean"){if(k!==w)return N[P]=w,!0}else if(k.equals(w)===!1)return k.copy(w),!0}return!1}function v(C){let L=C.uniforms,E=0,N=16;for(let P=0,k=L.length;P<k;P++){let S=Array.isArray(L[P])?L[P]:[L[P]];for(let M=0,z=S.length;M<z;M++){let X=S[M],K=Array.isArray(X.value)?X.value:[X.value];for(let rt=0,q=K.length;rt<q;rt++){let ut=K[rt],H=_(ut),U=E%N,j=U%H.boundary,dt=U+j;E+=j,dt!==0&&N-dt<H.storage&&(E+=N-dt),X.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=E,E+=H.storage}}}let w=E%N;return w>0&&(E+=N-w),C.__size=E,C.__cache={},this}function _(C){let L={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(L.boundary=4,L.storage=4):C.isVector2?(L.boundary=8,L.storage=8):C.isVector3||C.isColor?(L.boundary=16,L.storage=12):C.isVector4?(L.boundary=16,L.storage=16):C.isMatrix3?(L.boundary=48,L.storage=48):C.isMatrix4?(L.boundary=64,L.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),L}function g(C){let L=C.target;L.removeEventListener("dispose",g);let E=a.indexOf(L.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function p(){for(let C in s)n.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ho=class{constructor(t={}){let{canvas:e=Zh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let v=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,C=[],L=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1;this._outputColorSpace=Qe;let w=0,P=0,k=null,S=-1,M=null,z=new _e,X=new _e,K=null,rt=new Jt(0),q=0,ut=e.width,H=e.height,U=1,j=null,dt=null,mt=new _e(0,0,ut,H),yt=new _e(0,0,ut,H),Xt=!1,zt=new as,$t=!1,lt=!1,_t=new Se,At=new tt,Ut=new _e,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function we(){return k===null?U:1}let B=i;function re(T,Y){return e.getContext(T,Y)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",et,!1),B===null){let Y="webgl2";if(B=re(Y,T),B===null)throw re(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ft,Vt,Rt,ae,Ct,Zt,ve,F,b,x,I,D,W,G,ot,ht,J,pt,ft,vt,m,y,A,O;function R(){Ft=new ex(B),Ft.init(),y=new D_(B,Ft),Vt=new Y0(B,Ft,t,y),Rt=new I_(B,Ft),Vt.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),ae=new sx(B),Ct=new x_,Zt=new P_(B,Ft,Rt,Ct,Vt,y,ae),ve=new Z0(E),F=new tx(E),b=new um(B),A=new q0(B,b),x=new nx(B,b,ae,A),I=new ax(B,x,b,ae),ft=new rx(B,Vt,Zt),ht=new j0(Ct),D=new g_(E,ve,F,Ft,Vt,A,ht),W=new O_(E,Ct),G=new v_,ot=new E_(Ft),pt=new W0(E,ve,F,Rt,I,f,c),J=new R_(E,I,Vt),O=new F_(B,ae,Vt,Rt),vt=new X0(B,Ft,ae),m=new ix(B,Ft,ae),ae.programs=D.programs,E.capabilities=Vt,E.extensions=Ft,E.properties=Ct,E.renderLists=G,E.shadowMap=J,E.state=Rt,E.info=ae}R();let V=new sl(E,B);this.xr=V,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(T){T!==void 0&&(U=T,this.setSize(ut,H,!1))},this.getSize=function(T){return T.set(ut,H)},this.setSize=function(T,Y,st=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ut=T,H=Y,e.width=Math.floor(T*U),e.height=Math.floor(Y*U),st===!0&&(e.style.width=T+"px",e.style.height=Y+"px"),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(ut*U,H*U).floor()},this.setDrawingBufferSize=function(T,Y,st){ut=T,H=Y,U=st,e.width=Math.floor(T*st),e.height=Math.floor(Y*st),this.setViewport(0,0,T,Y)},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(mt)},this.setViewport=function(T,Y,st,at){T.isVector4?mt.set(T.x,T.y,T.z,T.w):mt.set(T,Y,st,at),Rt.viewport(z.copy(mt).multiplyScalar(U).round())},this.getScissor=function(T){return T.copy(yt)},this.setScissor=function(T,Y,st,at){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,Y,st,at),Rt.scissor(X.copy(yt).multiplyScalar(U).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){Rt.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(T=!0,Y=!0,st=!0){let at=0;if(T){let Z=!1;if(k!==null){let Mt=k.texture.format;Z=Mt===Da||Mt===Pa||Mt===Ia}if(Z){let Mt=k.texture.type,Tt=Mt===bn||Mt===ui||Mt===us||Mt===ds||Mt===Ra||Mt===Ca,Lt=pt.getClearColor(),It=pt.getClearAlpha(),qt=Lt.r,Yt=Lt.g,Bt=Lt.b;Tt?(v[0]=qt,v[1]=Yt,v[2]=Bt,v[3]=It,B.clearBufferuiv(B.COLOR,0,v)):(_[0]=qt,_[1]=Yt,_[2]=Bt,_[3]=It,B.clearBufferiv(B.COLOR,0,_))}else at|=B.COLOR_BUFFER_BIT}Y&&(at|=B.DEPTH_BUFFER_BIT),st&&(at|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",et,!1),pt.dispose(),G.dispose(),ot.dispose(),Ct.dispose(),ve.dispose(),F.dispose(),I.dispose(),A.dispose(),O.dispose(),D.dispose(),V.dispose(),V.removeEventListener("sessionstart",gt),V.removeEventListener("sessionend",ct),Et.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let T=ae.autoReset,Y=J.enabled,st=J.autoUpdate,at=J.needsUpdate,Z=J.type;R(),ae.autoReset=T,J.enabled=Y,J.autoUpdate=st,J.needsUpdate=at,J.type=Z}function et(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let Y=T.target;Y.removeEventListener("dispose",nt),xt(Y)}function xt(T){bt(T),Ct.remove(T)}function bt(T){let Y=Ct.get(T).programs;Y!==void 0&&(Y.forEach(function(st){D.releaseProgram(st)}),T.isShaderMaterial&&D.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,st,at,Z,Mt){Y===null&&(Y=Pt);let Tt=Z.isMesh&&Z.matrixWorld.determinant()<0,Lt=yo(T,Y,st,at,Z);Rt.setMaterial(at,Tt);let It=st.index,qt=1;if(at.wireframe===!0){if(It=x.getWireframeAttribute(st),It===void 0)return;qt=2}let Yt=st.drawRange,Bt=st.attributes.position,ne=Yt.start*qt,le=(Yt.start+Yt.count)*qt;Mt!==null&&(ne=Math.max(ne,Mt.start*qt),le=Math.min(le,(Mt.start+Mt.count)*qt)),It!==null?(ne=Math.max(ne,0),le=Math.min(le,It.count)):Bt!=null&&(ne=Math.max(ne,0),le=Math.min(le,Bt.count));let ye=le-ne;if(ye<0||ye===1/0)return;A.setup(Z,at,Lt,st,It);let fe,de=vt;if(It!==null&&(fe=b.get(It),de=m,de.setIndex(fe)),Z.isMesh)at.wireframe===!0?(Rt.setLineWidth(at.wireframeLinewidth*we()),de.setMode(B.LINES)):de.setMode(B.TRIANGLES);else if(Z.isLine){let Wt=at.linewidth;Wt===void 0&&(Wt=1),Rt.setLineWidth(Wt*we()),Z.isLineSegments?de.setMode(B.LINES):Z.isLineLoop?de.setMode(B.LINE_LOOP):de.setMode(B.LINE_STRIP)}else Z.isPoints?de.setMode(B.POINTS):Z.isSprite&&de.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))de.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Wt=Z._multiDrawStarts,ge=Z._multiDrawCounts,se=Z._multiDrawCount,Ye=It?b.get(It).bytesPerElement:1,Oi=Ct.get(at).currentProgram.getUniforms();for(let je=0;je<se;je++)Oi.setValue(B,"_gl_DrawID",je),de.render(Wt[je]/Ye,ge[je])}else if(Z.isInstancedMesh)de.renderInstances(ne,ye,Z.count);else if(st.isInstancedBufferGeometry){let Wt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,ge=Math.min(st.instanceCount,Wt);de.renderInstances(ne,ye,ge)}else de.render(ne,ye)};function kt(T,Y,st){T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,Ue(T,Y,st),T.side=zn,T.needsUpdate=!0,Ue(T,Y,st),T.side=An):Ue(T,Y,st)}this.compile=function(T,Y,st=null){st===null&&(st=T),p=ot.get(st),p.init(Y),L.push(p),st.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),T!==st&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let at=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let Tt=0;Tt<Mt.length;Tt++){let Lt=Mt[Tt];kt(Lt,st,Z),at.add(Lt)}else kt(Mt,st,Z),at.add(Mt)}),p=L.pop(),at},this.compileAsync=function(T,Y,st=null){let at=this.compile(T,Y,st);return new Promise(Z=>{function Mt(){if(at.forEach(function(Tt){Ct.get(Tt).currentProgram.isReady()&&at.delete(Tt)}),at.size===0){Z(T);return}setTimeout(Mt,10)}Ft.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ht=null;function he(T){Ht&&Ht(T)}function gt(){Et.stop()}function ct(){Et.start()}let Et=new wd;Et.setAnimationLoop(he),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(T){Ht=T,V.setAnimationLoop(T),T===null?Et.stop():Et.start()},V.addEventListener("sessionstart",gt),V.addEventListener("sessionend",ct),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(Y),Y=V.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,Y,k),p=ot.get(T,L.length),p.init(Y),L.push(p),_t.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),zt.setFromProjectionMatrix(_t,mn,Y.reversedDepth),lt=this.localClippingEnabled,$t=ht.init(this.clippingPlanes,lt),g=G.get(T,C.length),g.init(),C.push(g),V.enabled===!0&&V.isPresenting===!0){let Mt=E.xr.getDepthSensingMesh();Mt!==null&&Nt(Mt,Y,-1/0,E.sortObjects)}Nt(T,Y,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(j,dt),te=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,te&&pt.addToRenderList(g,T),this.info.render.frame++,$t===!0&&ht.beginShadows();let st=p.state.shadowsArray;J.render(st,T,Y),$t===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=g.opaque,Z=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let Mt=Y.cameras;if(Z.length>0)for(let Tt=0,Lt=Mt.length;Tt<Lt;Tt++){let It=Mt[Tt];be(at,Z,T,It)}te&&pt.render(T);for(let Tt=0,Lt=Mt.length;Tt<Lt;Tt++){let It=Mt[Tt];Dt(g,T,It,It.viewport)}}else Z.length>0&&be(at,Z,T,Y),te&&pt.render(T),Dt(g,T,Y);k!==null&&P===0&&(Zt.updateMultisampleRenderTarget(k),Zt.updateRenderTargetMipmap(k)),T.isScene===!0&&T.onAfterRender(E,T,Y),A.resetDefaultState(),S=-1,M=null,L.pop(),L.length>0?(p=L[L.length-1],$t===!0&&ht.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?g=C[C.length-1]:g=null};function Nt(T,Y,st,at){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)st=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||zt.intersectsSprite(T)){at&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let Tt=I.update(T),Lt=T.material;Lt.visible&&g.push(T,Tt,Lt,st,Ut.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||zt.intersectsObject(T))){let Tt=I.update(T),Lt=T.material;if(at&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ut.copy(Tt.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(Lt)){let It=Tt.groups;for(let qt=0,Yt=It.length;qt<Yt;qt++){let Bt=It[qt],ne=Lt[Bt.materialIndex];ne&&ne.visible&&g.push(T,Tt,ne,st,Ut.z,Bt)}}else Lt.visible&&g.push(T,Tt,Lt,st,Ut.z,null)}}let Mt=T.children;for(let Tt=0,Lt=Mt.length;Tt<Lt;Tt++)Nt(Mt[Tt],Y,st,at)}function Dt(T,Y,st,at){let Z=T.opaque,Mt=T.transmissive,Tt=T.transparent;p.setupLightsView(st),$t===!0&&ht.setGlobalState(E.clippingPlanes,st),at&&Rt.viewport(z.copy(at)),Z.length>0&&me(Z,Y,st),Mt.length>0&&me(Mt,Y,st),Tt.length>0&&me(Tt,Y,st),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function be(T,Y,st,at){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new En(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?hs:bn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[at.id],Tt=at.viewport||z;Mt.setSize(Tt.z*E.transmissionResolutionScale,Tt.w*E.transmissionResolutionScale);let Lt=E.getRenderTarget(),It=E.getActiveCubeFace(),qt=E.getActiveMipmapLevel();E.setRenderTarget(Mt),E.getClearColor(rt),q=E.getClearAlpha(),q<1&&E.setClearColor(16777215,.5),E.clear(),te&&pt.render(st);let Yt=E.toneMapping;E.toneMapping=Hn;let Bt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),$t===!0&&ht.setGlobalState(E.clippingPlanes,at),me(T,st,at),Zt.updateMultisampleRenderTarget(Mt),Zt.updateRenderTargetMipmap(Mt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let le=0,ye=Y.length;le<ye;le++){let fe=Y[le],de=fe.object,Wt=fe.geometry,ge=fe.material,se=fe.group;if(ge.side===An&&de.layers.test(at.layers)){let Ye=ge.side;ge.side=We,ge.needsUpdate=!0,Ve(de,st,at,Wt,ge,se),ge.side=Ye,ge.needsUpdate=!0,ne=!0}}ne===!0&&(Zt.updateMultisampleRenderTarget(Mt),Zt.updateRenderTargetMipmap(Mt))}E.setRenderTarget(Lt,It,qt),E.setClearColor(rt,q),Bt!==void 0&&(at.viewport=Bt),E.toneMapping=Yt}function me(T,Y,st){let at=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Mt=T.length;Z<Mt;Z++){let Tt=T[Z],Lt=Tt.object,It=Tt.geometry,qt=Tt.group,Yt=Tt.material;Yt.allowOverride===!0&&at!==null&&(Yt=at),Lt.layers.test(st.layers)&&Ve(Lt,Y,st,It,Yt,qt)}}function Ve(T,Y,st,at,Z,Mt){T.onBeforeRender(E,Y,st,at,Z,Mt),T.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(E,Y,st,at,T,Mt),Z.transparent===!0&&Z.side===An&&Z.forceSinglePass===!1?(Z.side=We,Z.needsUpdate=!0,E.renderBufferDirect(st,Y,at,Z,T,Mt),Z.side=zn,Z.needsUpdate=!0,E.renderBufferDirect(st,Y,at,Z,T,Mt),Z.side=An):E.renderBufferDirect(st,Y,at,Z,T,Mt),T.onAfterRender(E,Y,st,at,Z,Mt)}function Ue(T,Y,st){Y.isScene!==!0&&(Y=Pt);let at=Ct.get(T),Z=p.state.lights,Mt=p.state.shadowsArray,Tt=Z.state.version,Lt=D.getParameters(T,Z.state,Mt,Y,st),It=D.getProgramCacheKey(Lt),qt=at.programs;at.environment=T.isMeshStandardMaterial?Y.environment:null,at.fog=Y.fog,at.envMap=(T.isMeshStandardMaterial?F:ve).get(T.envMap||at.environment),at.envMapRotation=at.environment!==null&&T.envMap===null?Y.environmentRotation:T.envMapRotation,qt===void 0&&(T.addEventListener("dispose",nt),qt=new Map,at.programs=qt);let Yt=qt.get(It);if(Yt!==void 0){if(at.currentProgram===Yt&&at.lightsStateVersion===Tt)return Ni(T,Lt),Yt}else Lt.uniforms=D.getUniforms(T),T.onBeforeCompile(Lt,E),Yt=D.acquireProgram(Lt,It),qt.set(It,Yt),at.uniforms=Lt.uniforms;let Bt=at.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=ht.uniform),Ni(T,Lt),at.needsLights=lf(T),at.lightsStateVersion=Tt,at.needsLights&&(Bt.ambientLightColor.value=Z.state.ambient,Bt.lightProbe.value=Z.state.probe,Bt.directionalLights.value=Z.state.directional,Bt.directionalLightShadows.value=Z.state.directionalShadow,Bt.spotLights.value=Z.state.spot,Bt.spotLightShadows.value=Z.state.spotShadow,Bt.rectAreaLights.value=Z.state.rectArea,Bt.ltc_1.value=Z.state.rectAreaLTC1,Bt.ltc_2.value=Z.state.rectAreaLTC2,Bt.pointLights.value=Z.state.point,Bt.pointLightShadows.value=Z.state.pointShadow,Bt.hemisphereLights.value=Z.state.hemi,Bt.directionalShadowMap.value=Z.state.directionalShadowMap,Bt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Bt.spotShadowMap.value=Z.state.spotShadowMap,Bt.spotLightMatrix.value=Z.state.spotLightMatrix,Bt.spotLightMap.value=Z.state.spotLightMap,Bt.pointShadowMap.value=Z.state.pointShadowMap,Bt.pointShadowMatrix.value=Z.state.pointShadowMatrix),at.currentProgram=Yt,at.uniformsList=null,Yt}function hn(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=xs.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function Ni(T,Y){let st=Ct.get(T);st.outputColorSpace=Y.outputColorSpace,st.batching=Y.batching,st.batchingColor=Y.batchingColor,st.instancing=Y.instancing,st.instancingColor=Y.instancingColor,st.instancingMorph=Y.instancingMorph,st.skinning=Y.skinning,st.morphTargets=Y.morphTargets,st.morphNormals=Y.morphNormals,st.morphColors=Y.morphColors,st.morphTargetsCount=Y.morphTargetsCount,st.numClippingPlanes=Y.numClippingPlanes,st.numIntersection=Y.numClipIntersection,st.vertexAlphas=Y.vertexAlphas,st.vertexTangents=Y.vertexTangents,st.toneMapping=Y.toneMapping}function yo(T,Y,st,at,Z){Y.isScene!==!0&&(Y=Pt),Zt.resetTextureUnits();let Mt=Y.fog,Tt=at.isMeshStandardMaterial?Y.environment:null,Lt=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Si,It=(at.isMeshStandardMaterial?F:ve).get(at.envMap||Tt),qt=at.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Yt=!!st.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Bt=!!st.morphAttributes.position,ne=!!st.morphAttributes.normal,le=!!st.morphAttributes.color,ye=Hn;at.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ye=E.toneMapping);let fe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,de=fe!==void 0?fe.length:0,Wt=Ct.get(at),ge=p.state.lights;if($t===!0&&(lt===!0||T!==M)){let He=T===M&&at.id===S;ht.setState(at,T,He)}let se=!1;at.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==ge.state.version||Wt.outputColorSpace!==Lt||Z.isBatchedMesh&&Wt.batching===!1||!Z.isBatchedMesh&&Wt.batching===!0||Z.isBatchedMesh&&Wt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Wt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Wt.instancing===!1||!Z.isInstancedMesh&&Wt.instancing===!0||Z.isSkinnedMesh&&Wt.skinning===!1||!Z.isSkinnedMesh&&Wt.skinning===!0||Z.isInstancedMesh&&Wt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Wt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Wt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Wt.instancingMorph===!1&&Z.morphTexture!==null||Wt.envMap!==It||at.fog===!0&&Wt.fog!==Mt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ht.numPlanes||Wt.numIntersection!==ht.numIntersection)||Wt.vertexAlphas!==qt||Wt.vertexTangents!==Yt||Wt.morphTargets!==Bt||Wt.morphNormals!==ne||Wt.morphColors!==le||Wt.toneMapping!==ye||Wt.morphTargetsCount!==de)&&(se=!0):(se=!0,Wt.__version=at.version);let Ye=Wt.currentProgram;se===!0&&(Ye=Ue(at,Y,Z));let Oi=!1,je=!1,Ms=!1,xe=Ye.getUniforms(),sn=Wt.uniforms;if(Rt.useProgram(Ye.program)&&(Oi=!0,je=!0,Ms=!0),at.id!==S&&(S=at.id,je=!0),Oi||M!==T){Rt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xe.setValue(B,"projectionMatrix",T.projectionMatrix),xe.setValue(B,"viewMatrix",T.matrixWorldInverse);let qe=xe.map.cameraPosition;qe!==void 0&&qe.setValue(B,At.setFromMatrixPosition(T.matrixWorld)),Vt.logarithmicDepthBuffer&&xe.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&xe.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,je=!0,Ms=!0)}if(Z.isSkinnedMesh){xe.setOptional(B,Z,"bindMatrix"),xe.setOptional(B,Z,"bindMatrixInverse");let He=Z.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),xe.setValue(B,"boneTexture",He.boneTexture,Zt))}Z.isBatchedMesh&&(xe.setOptional(B,Z,"batchingTexture"),xe.setValue(B,"batchingTexture",Z._matricesTexture,Zt),xe.setOptional(B,Z,"batchingIdTexture"),xe.setValue(B,"batchingIdTexture",Z._indirectTexture,Zt),xe.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xe.setValue(B,"batchingColorTexture",Z._colorsTexture,Zt));let rn=st.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&ft.update(Z,st,Ye),(je||Wt.receiveShadow!==Z.receiveShadow)&&(Wt.receiveShadow=Z.receiveShadow,xe.setValue(B,"receiveShadow",Z.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(sn.envMap.value=It,sn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Y.environment!==null&&(sn.envMapIntensity.value=Y.environmentIntensity),je&&(xe.setValue(B,"toneMappingExposure",E.toneMappingExposure),Wt.needsLights&&cf(sn,Ms),Mt&&at.fog===!0&&W.refreshFogUniforms(sn,Mt),W.refreshMaterialUniforms(sn,at,U,H,p.state.transmissionRenderTarget[T.id]),xs.upload(B,hn(Wt),sn,Zt)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(xs.upload(B,hn(Wt),sn,Zt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&xe.setValue(B,"center",Z.center),xe.setValue(B,"modelViewMatrix",Z.modelViewMatrix),xe.setValue(B,"normalMatrix",Z.normalMatrix),xe.setValue(B,"modelMatrix",Z.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let He=at.uniformsGroups;for(let qe=0,Mo=He.length;qe<Mo;qe++){let fi=He[qe];O.update(fi,Ye),O.bind(fi,Ye)}}return Ye}function cf(T,Y){T.ambientLightColor.needsUpdate=Y,T.lightProbe.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function lf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,Y,st){let at=Ct.get(T);at.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Ct.get(T.texture).__webglTexture=Y,Ct.get(T.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:st,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Y){let st=Ct.get(T);st.__webglFramebuffer=Y,st.__useDefaultFramebuffer=Y===void 0};let uf=B.createFramebuffer();this.setRenderTarget=function(T,Y=0,st=0){k=T,w=Y,P=st;let at=!0,Z=null,Mt=!1,Tt=!1;if(T){let It=Ct.get(T);if(It.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(B.FRAMEBUFFER,null),at=!1;else if(It.__webglFramebuffer===void 0)Zt.setupRenderTarget(T);else if(It.__hasExternalTextures)Zt.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Bt=T.depthTexture;if(It.__boundDepthTexture!==Bt){if(Bt!==null&&Ct.has(Bt)&&(T.width!==Bt.image.width||T.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(T)}}let qt=T.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Tt=!0);let Yt=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[Y])?Z=Yt[Y][st]:Z=Yt[Y],Mt=!0):T.samples>0&&Zt.useMultisampledRTT(T)===!1?Z=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?Z=Yt[st]:Z=Yt,z.copy(T.viewport),X.copy(T.scissor),K=T.scissorTest}else z.copy(mt).multiplyScalar(U).floor(),X.copy(yt).multiplyScalar(U).floor(),K=Xt;if(st!==0&&(Z=uf),Rt.bindFramebuffer(B.FRAMEBUFFER,Z)&&at&&Rt.drawBuffers(T,Z),Rt.viewport(z),Rt.scissor(X),Rt.setScissorTest(K),Mt){let It=Ct.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,It.__webglTexture,st)}else if(Tt){let It=Y;for(let qt=0;qt<T.textures.length;qt++){let Yt=Ct.get(T.textures[qt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+qt,Yt.__webglTexture,st,It)}}else if(T!==null&&st!==0){let It=Ct.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,It.__webglTexture,st)}S=-1},this.readRenderTargetPixels=function(T,Y,st,at,Z,Mt,Tt,Lt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It){Rt.bindFramebuffer(B.FRAMEBUFFER,It);try{let qt=T.textures[Lt],Yt=qt.format,Bt=qt.type;if(!Vt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-at&&st>=0&&st<=T.height-Z&&(T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Lt),B.readPixels(Y,st,at,Z,y.convert(Yt),y.convert(Bt),Mt))}finally{let qt=k!==null?Ct.get(k).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(T,Y,st,at,Z,Mt,Tt,Lt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It)if(Y>=0&&Y<=T.width-at&&st>=0&&st<=T.height-Z){Rt.bindFramebuffer(B.FRAMEBUFFER,It);let qt=T.textures[Lt],Yt=qt.format,Bt=qt.type;if(!Vt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ne),B.bufferData(B.PIXEL_PACK_BUFFER,Mt.byteLength,B.STREAM_READ),T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Lt),B.readPixels(Y,st,at,Z,y.convert(Yt),y.convert(Bt),0);let le=k!==null?Ct.get(k).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,le);let ye=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Kh(B,ye,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ne),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Mt),B.deleteBuffer(ne),B.deleteSync(ye),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Y=null,st=0){let at=Math.pow(2,-st),Z=Math.floor(T.image.width*at),Mt=Math.floor(T.image.height*at),Tt=Y!==null?Y.x:0,Lt=Y!==null?Y.y:0;Zt.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,st,0,0,Tt,Lt,Z,Mt),Rt.unbindTexture()};let hf=B.createFramebuffer(),df=B.createFramebuffer();this.copyTextureToTexture=function(T,Y,st=null,at=null,Z=0,Mt=null){Mt===null&&(Z!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=Z,Z=0):Mt=0);let Tt,Lt,It,qt,Yt,Bt,ne,le,ye,fe=T.isCompressedTexture?T.mipmaps[Mt]:T.image;if(st!==null)Tt=st.max.x-st.min.x,Lt=st.max.y-st.min.y,It=st.isBox3?st.max.z-st.min.z:1,qt=st.min.x,Yt=st.min.y,Bt=st.isBox3?st.min.z:0;else{let rn=Math.pow(2,-Z);Tt=Math.floor(fe.width*rn),Lt=Math.floor(fe.height*rn),T.isDataArrayTexture?It=fe.depth:T.isData3DTexture?It=Math.floor(fe.depth*rn):It=1,qt=0,Yt=0,Bt=0}at!==null?(ne=at.x,le=at.y,ye=at.z):(ne=0,le=0,ye=0);let de=y.convert(Y.format),Wt=y.convert(Y.type),ge;Y.isData3DTexture?(Zt.setTexture3D(Y,0),ge=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Zt.setTexture2DArray(Y,0),ge=B.TEXTURE_2D_ARRAY):(Zt.setTexture2D(Y,0),ge=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);let se=B.getParameter(B.UNPACK_ROW_LENGTH),Ye=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Oi=B.getParameter(B.UNPACK_SKIP_PIXELS),je=B.getParameter(B.UNPACK_SKIP_ROWS),Ms=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,fe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,fe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,qt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Yt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Bt);let xe=T.isDataArrayTexture||T.isData3DTexture,sn=Y.isDataArrayTexture||Y.isData3DTexture;if(T.isDepthTexture){let rn=Ct.get(T),He=Ct.get(Y),qe=Ct.get(rn.__renderTarget),Mo=Ct.get(He.__renderTarget);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,qe.__webglFramebuffer),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Mo.__webglFramebuffer);for(let fi=0;fi<It;fi++)xe&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,Z,Bt+fi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(Y).__webglTexture,Mt,ye+fi)),B.blitFramebuffer(qt,Yt,Tt,Lt,ne,le,Tt,Lt,B.DEPTH_BUFFER_BIT,B.NEAREST);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||Ct.has(T)){let rn=Ct.get(T),He=Ct.get(Y);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,hf),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,df);for(let qe=0;qe<It;qe++)xe?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,Z,Bt+qe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,Z),sn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.__webglTexture,Mt,ye+qe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,He.__webglTexture,Mt),Z!==0?B.blitFramebuffer(qt,Yt,Tt,Lt,ne,le,Tt,Lt,B.COLOR_BUFFER_BIT,B.NEAREST):sn?B.copyTexSubImage3D(ge,Mt,ne,le,ye+qe,qt,Yt,Tt,Lt):B.copyTexSubImage2D(ge,Mt,ne,le,qt,Yt,Tt,Lt);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else sn?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(ge,Mt,ne,le,ye,Tt,Lt,It,de,Wt,fe.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D(ge,Mt,ne,le,ye,Tt,Lt,It,de,fe.data):B.texSubImage3D(ge,Mt,ne,le,ye,Tt,Lt,It,de,Wt,fe):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Mt,ne,le,Tt,Lt,de,Wt,fe.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Mt,ne,le,fe.width,fe.height,de,fe.data):B.texSubImage2D(B.TEXTURE_2D,Mt,ne,le,Tt,Lt,de,Wt,fe);B.pixelStorei(B.UNPACK_ROW_LENGTH,se),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ye),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Oi),B.pixelStorei(B.UNPACK_SKIP_ROWS,je),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ms),Mt===0&&Y.generateMipmaps&&B.generateMipmap(ge),Rt.unbindTexture()},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&Zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Zt.setTextureCube(T,0):T.isData3DTexture?Zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Zt.setTexture2DArray(T,0):Zt.setTexture2D(T,0),Rt.unbindTexture()},this.resetState=function(){w=0,P=0,k=null,Rt.reset(),A.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Cd={type:"change"},ol={type:"start"},Pd={type:"end"},po=new wi,Id=new on,B_=Math.cos(70*Bc.DEG2RAD),Ce=new tt,Xe=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},al=1e-6,mo=class extends ar{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oi.ROTATE,MIDDLE:oi.DOLLY,RIGHT:oi.PAN},this.touches={ONE:ci.ROTATE,TWO:ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new ln,this._lastTargetPosition=new tt,this._quat=new ln().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ls,this._sphericalDelta=new ls,this._scale=1,this._panOffset=new tt,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new tt,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=V_.bind(this),this._onPointerDown=z_.bind(this),this._onPointerUp=H_.bind(this),this._onContextMenu=j_.bind(this),this._onMouseWheel=W_.bind(this),this._onKeyDown=q_.bind(this),this._onTouchStart=X_.bind(this),this._onTouchMove=Y_.bind(this),this._onMouseDown=G_.bind(this),this._onMouseMove=$_.bind(this),this._interceptControlDown=Z_.bind(this),this._interceptControlUp=K_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cd),this.update(),this.state=ue.NONE}update(t=null){let e=this.object.position;Ce.copy(e).sub(this.target),Ce.applyQuaternion(this._quat),this._spherical.setFromVector3(Ce),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Xe:i>Math.PI&&(i-=Xe),s<-Math.PI?s+=Xe:s>Math.PI&&(s-=Xe),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ce.setFromSpherical(this._spherical),Ce.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ce),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ce.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new tt(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new tt(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ce.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(po.origin.copy(this.object.position),po.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(po.direction))<B_?this.object.lookAt(this.target):(Id.setFromNormalAndCoplanarPoint(this.object.up,this.target),po.intersectPlane(Id,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>al||8*(1-this._lastQuaternion.dot(this.object.quaternion))>al||this._lastTargetPosition.distanceToSquared(this.target)>al?(this.dispatchEvent(Cd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xe/60*this.autoRotateSpeed*t:Xe/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ce.setFromMatrixColumn(e,0),Ce.multiplyScalar(-t),this._panOffset.add(Ce)}_panUp(t,e){this.screenSpacePanning===!0?Ce.setFromMatrixColumn(e,1):(Ce.setFromMatrixColumn(e,0),Ce.crossVectors(this.object.up,Ce)),Ce.multiplyScalar(t),this._panOffset.add(Ce)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ce.copy(s).sub(this.target);let r=Ce.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function z_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function V_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function H_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Pd),this.state=ue.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function G_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ue.DOLLY;break;case oi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}break;case oi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(ol)}function $_(n){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function W_(n){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(n.preventDefault(),this.dispatchEvent(ol),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Pd))}function q_(n){this.enabled!==!1&&this._handleKeyDown(n)}function X_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ci.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ue.TOUCH_ROTATE;break;case ci.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ue.TOUCH_DOLLY_PAN;break;case ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(ol)}function Y_(n){switch(this._trackPointer(n),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ue.NONE}}function j_(n){this.enabled!==!1&&n.preventDefault()}function Z_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var J_=2303791,Dd=3883344,Q_=new Jt("#4ade80"),tv=new Jt("#fde047"),ev={peitoral:[[[-.11,1.46,.13],[.13,.12,.07]],[[.11,1.46,.13],[.13,.12,.07]]],ombro_ant:[[[-.29,1.58,.07],.085],[[.29,1.58,.07],.085]],ombro_lat:[[[-.34,1.56,0],.08],[[.34,1.56,0],.08]],ombro_post:[[[-.29,1.58,-.08],.085],[[.29,1.58,-.08],.085]],trapezio:[[[0,1.66,-.08],[.2,.08,.09]]],biceps:[[[-.35,1.38,.07],.068,.3],[[.35,1.38,.07],.068,.3]],triceps:[[[-.35,1.38,-.07],.068,.3],[[.35,1.38,-.07],.068,.3]],antebraco:[[[-.38,.98,.02],.058,.3],[[.38,.98,.02],.058,.3]],dorsal:[[[0,1.36,-.13],[.21,.21,.06]]],lombar:[[[0,1.1,-.11],[.11,.13,.05]]],abdomen:[[[0,1.2,.13],[.15,.2,.05]]],gluteos:[[[-.12,.98,-.1],[.12,.11,.1]],[[.12,.98,-.1],[.12,.11,.1]]],adutores:[[[-.07,.66,0],.06,.38],[[.07,.66,0],.06,.38]],quadriceps:[[[-.14,.7,.07],.09,.4],[[.14,.7,.07],.09,.4]],posterior:[[[-.14,.7,-.07],.08,.4],[[.14,.7,-.07],.08,.4]],panturrilha:[[[-.13,.22,-.07],.075,.34],[[.13,.22,-.07],.075,.34]]};function nv(n){let t=new cs({color:J_,roughness:.75,metalness:.05}),e=(r,a,o=[1,1,1])=>{let c=new Le(r,t);return c.position.set(...a),c.scale.set(...o),n.add(c),c},i=(r,a,o)=>e(new Ei(r,24,16),a,o),s=(r,a,o,c=0)=>{let l=e(new os(r,a,6,14),o);return l.rotation.z=c,l};i(.115,[0,1.95,.01],[.9,1.1,1]),e(new Js(.05,.06,.13,16),[0,1.8,0]),i(.24,[0,1.42,0],[1.05,1.15,.6]),i(.19,[0,1.12,0],[.95,1,.62]),i(.2,[0,.9,0],[1.1,.8,.7]);for(let r of[-1,1])s(.065,.3,[r*.36,1.38,0],r*.12),s(.05,.28,[r*.4,.98,.02],r*.08),i(.055,[r*.43,.7,.03],[.8,1.1,.6]),s(.085,.42,[r*.13,.7,0]),s(.06,.4,[r*.13,.24,0]),e(new si(.11,.07,.22),[r*.13,.04,.05])}var pr=null;function Ld(n,{onPick:t,intens:e={},sel:i=[]}={}){return pr||(pr=iv()),pr.montar(n,t),pr.pintar(e,i),pr}function iv(){let n=new ho({antialias:!0,alpha:!0});n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.domElement.style.touchAction="none";let t=new js,e=new ke(32,1,.1,50);e.position.set(0,1.1,5.4),t.add(new nr(16777215,2236962,1.6));let i=new sr(16777215,1.2);i.position.set(2,3,4),t.add(i);let s=new mo(e,n.domElement);s.target.set(0,1,0),s.enableDamping=!0,s.minDistance=2,s.maxDistance=8,s.enablePan=!1;let r=new kn;t.add(r),nv(r);let a={};for(let[C,L]of Object.entries(ev)){a[C]=[];for(let E of L){let N=new cs({color:Dd,roughness:.55,metalness:.1,emissive:0}),w;typeof E[1]=="number"&&E.length===3?(w=new Le(new os(E[1],E[2],6,14),N),w.rotation.z=E[0][0]<0?.12:-.12):typeof E[1]=="number"?w=new Le(new Ei(E[1],24,16),N):(w=new Le(new Ei(1,28,18),N),w.scale.set(...E[1])),w.position.set(...E[0]),w.userData.regiao=C,r.add(w),a[C].push(w)}}let o=new rr,c=new jt,l=null,u=null,h=null,d=null,f=n.domElement;f.addEventListener("pointerdown",C=>{l={x:C.clientX,y:C.clientY}}),f.addEventListener("pointerup",C=>{let L=l&&Math.hypot(C.clientX-l.x,C.clientY-l.y)<=8;if(l=null,!L||!u)return;let E=f.getBoundingClientRect();c.x=(C.clientX-E.left)/E.width*2-1,c.y=-((C.clientY-E.top)/E.height)*2+1,o.setFromCamera(c,e);let N=o.intersectObjects(Object.values(a).flat(),!1)[0];N&&u(N.object.userData.regiao)});let v=new Set,_={},g=()=>{for(let[C,L]of Object.entries(a)){let E=Math.max(0,Math.min(1,_[C]||0)),N=new Jt(Dd).lerp(Q_,E),w=v.has(C);for(let P of L)P.material.color.copy(N),P.material.emissive.copy(w?tv:new Jt(0)),P.material.emissiveIntensity=w?.45:0}},p=()=>{requestAnimationFrame(p),!(!h||!h.isConnected)&&(s.update(),n.render(t,e))};return requestAnimationFrame(p),{montar(C,L){h=C,u=L||null,n.domElement.parentNode!==C&&C.appendChild(n.domElement);let E=C.clientWidth||340,N=C.clientHeight||380;n.setSize(E,N),e.aspect=E/N,e.updateProjectionMatrix(),d&&d.disconnect(),typeof ResizeObserver<"u"&&(d=new ResizeObserver(()=>{let w=C.clientWidth,P=C.clientHeight;w&&P&&(n.setSize(w,P),e.aspect=w/P,e.updateProjectionMatrix())}),d.observe(C))},pintar(C,L){_=C||{},v=new Set(L||[]),g()}}}var vs=[{id:"peitoral",nome:"Peitoral"},{id:"ombro_ant",nome:"Deltoide anterior"},{id:"ombro_lat",nome:"Deltoide lateral"},{id:"ombro_post",nome:"Deltoide posterior"},{id:"trapezio",nome:"Trap\xE9zio"},{id:"biceps",nome:"B\xEDceps"},{id:"triceps",nome:"Tr\xEDceps"},{id:"antebraco",nome:"Antebra\xE7o"},{id:"dorsal",nome:"Dorsal (costas)"},{id:"lombar",nome:"Lombar"},{id:"abdomen",nome:"Abd\xF4men"},{id:"gluteos",nome:"Gl\xFAteos"},{id:"adutores",nome:"Adutores"},{id:"quadriceps",nome:"Quadr\xEDceps"},{id:"posterior",nome:"Posterior de coxa"},{id:"panturrilha",nome:"Panturrilha"}],sv=Object.fromEntries(vs.map(n=>[n.id,n.nome])),go=n=>sv[n]||n,rv={peitoral:"peitoral","peitoral superior":"peitoral","ombro anterior":"ombro_ant","deltoide lateral":"ombro_lat","posterior ombro":"ombro_post",trapezio:"trapezio",dorsal:"dorsal",lombares:"lombar",biceps:"biceps",triceps:"triceps",abdomen:"abdomen",gluteos:"gluteos",adutores:"adutores",quadriceps:"quadriceps","posterior coxa":"posterior",panturrilha:"panturrilha",antebraco:"antebraco"},av=[[/supino|peck|crossover|crucifixo/,["triceps","ombro_ant"]],[/desenvolvimento|arnold/,["triceps","ombro_lat"]],[/eleva.{0,3}o lateral/,["ombro_ant"]],[/puxada|pull/,["biceps","antebraco"]],[/remada/,["biceps","antebraco","lombar"]],[/rosca/,["antebraco"]],[/agachamento|leg press|afundo|passada/,["gluteos","quadriceps"]],[/stiff|levantamento terra/,["gluteos","lombar"]],[/banco romano|hiperext/,["gluteos","posterior"]],[/encolhimento/,["trapezio"]]];function Nd(n,t){let e=rv[Gt(n)]||null,i=Gt(t),s=new Set;for(let[r,a]of av)r.test(i)&&a.forEach(o=>s.add(o));return e&&s.delete(e),{primaria:e,secundarias:[...s]}}var ov=864e5,Ud=n=>{let t=new Date(n);return[t.getFullYear(),String(t.getMonth()+1).padStart(2,"0"),String(t.getDate()).padStart(2,"0")].join("-")};function xo(n,{dias:t=30,hoje:e=new Date}={}){let i=t?e.getTime()-t*ov:-1/0,s={};for(let r of n){if(Ie(r.tipo)||r.data.getTime()<i||r.data.getTime()>e.getTime())continue;let{primaria:a,secundarias:o}=Nd(r.grupo,r.nome),c=(Number(r.carga)||0)*(Number(r.reps)||0),l=[...a?[[a,1]]:[],...o.map(u=>[u,.5])];for(let[u,h]of l){let d=s[u]||={series:0,ton:0,ex:{}};d.series+=h,d.ton+=c*h;let f=d.ex[r.nome]||={nome:r.nome,series:0,ton:0,ultima:0,max:0,principal:a===u};f.series+=h,f.ton+=c*h,f.ultima=Math.max(f.ultima,r.data.getTime()),r.carga>f.max&&(f.max=Number(r.carga))}}for(let r of Object.keys(s))s[r].exercicios=Object.values(s[r].ex).sort((a,o)=>o.series-a.series);for(let r of Object.keys(s))delete s[r].ex;return s}function Od(n,t,{semanas:e=12,hoje:i=new Date}={}){let s=new Date(i);s.setHours(12,0,0,0),s.setDate(s.getDate()-(s.getDay()+6)%7);let r=Array.from({length:e},(o,c)=>{let l=new Date(s);return l.setDate(l.getDate()-7*(e-1-c)),Ud(l)}),a=Object.fromEntries(r.map(o=>[o,0]));for(let o of n){if(Ie(o.tipo)||o.data>i)continue;let{primaria:c,secundarias:l}=Nd(o.grupo,o.nome),u=c===t?1:l.includes(t)?.5:0;if(!u)continue;let h=new Date(o.data);h.setDate(h.getDate()-(h.getDay()+6)%7);let d=Ud(h);d in a&&(a[d]+=u)}return r.map(o=>({semana:o,series:Math.round(a[o]*10)/10}))}function Fd(n){let t=Math.max(0,...Object.values(n).map(e=>e.series));return Object.fromEntries(vs.map(e=>[e.id,t&&n[e.id]?n[e.id].series/t:0]))}var cv=["#ff2d3d","#3b82f6","#22c55e","#eab308"],lv=[[30,"30 dias"],[90,"90 dias"],[0,"Tudo"]],uv=(n,t,e)=>`<div class="flex gap-2 mb-3">${e.map(([i,s])=>`<button data-action="${n}" data-v="${i}" class="btn ${t===i?"bg-red-600":"bg-neutral-800"} !py-2 flex-1">${s}</button>`).join("")}</div>`,hv=n=>`<div class="card text-sm text-neutral-400 text-center">${n}</div>`,bs=n=>(Math.round(Number(n)*10)/10).toLocaleString("pt-BR");function kd(n,t){let e=n.seriesParaMusculos(),i=new Date,s=xo(e,{dias:t.musPeriodo??30,hoje:i}),r=t.musSel&&vs.some(d=>d.id===t.musSel)?t.musSel:null,a=(t.musComp||[]).filter(d=>vs.some(f=>f.id===d)),o=Object.values(s).reduce((d,f)=>d+f.series,0),c=`<div data-corpo3d class="relative w-full h-[380px] rounded-2xl bg-[#050505] border border-neutral-900 overflow-hidden"></div>
    <p class="text-[10px] text-neutral-500 text-center mt-2">Arraste para girar \xB7 pin\xE7a ou roda para aproximar \xB7 toque numa regi\xE3o. Quanto mais verde, mais s\xE9ries no per\xEDodo.</p>`,l='<section class="card mb-3"><p class="text-sm text-neutral-400">Toque numa regi\xE3o no boneco para ver os exerc\xEDcios que trabalham ali.</p></section>';if(r){let d=s[r],f=d?d.exercicios.map(_=>`<div class="flex items-center justify-between gap-2 py-2 border-b border-neutral-900"><div class="min-w-0"><p class="text-sm font-bold truncate">${$(_.nome)}</p><p class="text-[10px] text-neutral-500">${_.principal?"<span class='text-green-400 font-black'>PRINCIPAL</span>":"secund\xE1rio"} \xB7 \xFAltimo ${$(Ge(Ne(_.ultima)))}${_.max?` \xB7 m\xE1x ${$(bs(_.max))} kg`:""}</p></div><span class="text-sm font-black tabular-nums shrink-0">${$(bs(_.series))} s\xE9ries</span></div>`).join(""):"",v=o&&d?Math.round(d.series/o*100):0;l=`<section class="card mb-3">
      <div class="flex justify-between items-start gap-2 mb-1"><div><h3 class="font-black text-lg">${$(go(r))}</h3><p class="text-[11px] text-neutral-400">${d?`${bs(d.series)} s\xE9ries \xB7 ${bs(d.ton)} kg \xB7 ${v}% do volume`:"Nenhum exerc\xEDcio trabalhou essa regi\xE3o no per\xEDodo."}</p></div>
      <button data-action="mus-comparar" data-id="${$(r)}" class="btn-ghost !py-2 !px-3 text-xs shrink-0 ${a.includes(r)?"!border-red-600 text-red-400":""}">${a.includes(r)?"\u2713 comparando":"+ comparar"}</button></div>
      ${f?`<div class="mt-2">${f}</div>`:""}</section>`}let u="";if(a.length){let d=a.map((v,_)=>({nome:go(v),cor:cv[_],pontos:Od(e,v,{semanas:12,hoje:i}).map(g=>({x:g.semana,y:g.series}))})),f=a.map(v=>`<button data-action="mus-comparar" data-id="${$(v)}" class="text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-red-600 text-white">\u2715 ${$(go(v))}</button>`).join("");u=`<section class="card mb-3"><h3 class="font-black mb-1">Comparando regi\xF5es</h3><p class="text-[10px] text-neutral-500 mb-2">S\xE9ries por semana nas \xFAltimas 12 semanas (secund\xE1rias contam meia s\xE9rie).</p>${Mr(d,{unidade:"s\xE9ries"})}<div class="flex flex-wrap gap-1.5 mt-2">${f}</div></section>`}let h=vs.map(d=>{let f=s[d.id],v=a.includes(d.id);return`<button data-action="mus-abrir" data-id="${$(d.id)}" class="text-[11px] font-bold px-2.5 py-1.5 rounded-lg border ${r===d.id?"border-red-500 text-white":"border-neutral-800 text-neutral-300"} ${v?"bg-red-950":"bg-[#0a0a0a]"}">${$(d.nome)} <span class="text-neutral-500">${f?bs(f.series):"0"}</span></button>`}).join("");return uv("mus-periodo",t.musPeriodo??30,lv)+c+l+u+`<section class="card mb-3"><h3 class="lbl mb-2">Todas as regi\xF5es (s\xE9ries no per\xEDodo)</h3><div class="flex flex-wrap gap-1.5">${h}</div></section>`}function Bd(n,t){let e=n.resumoUltimoTreino();if(!e)return hv("Finalize um treino para gerar as imagens para compartilhar.");let i=t.fotoNome?`<p class="text-xs text-neutral-400 mb-2">Foto: ${$(t.fotoNome)} <button data-action="foto-tirar" class="text-red-400 font-black ml-2">remover</button></p>`:"",s=`<label class="btn-ghost w-full mb-2 block text-center cursor-pointer">\u{1F4F7} ${t.fotoNome?"Trocar foto":"Escolher uma foto sua (opcional)"}<input id="foto-input" type="file" accept="image/*" class="hidden"></label>${i}`,r=`<button data-action="imagens-gerar" class="btn-primary w-full mb-4">GERAR 5 IMAGENS ${t.fotoNome?"COM SUA FOTO":"SEM FOTO"}</button>`,a=(t.imagens||[]).length?`<div class="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-3">${t.imagens.map((c,l)=>`<div class="card !p-2 min-w-0"><img src="${c.url}" alt="${$(c.tema.nome)}" class="w-full rounded-lg mb-2 aspect-[9/16] object-cover"><div class="flex flex-col gap-2 min-w-0"><span class="text-xs font-black truncate">${$(c.tema.nome)}</span><button data-action="imagem-compartilhar" data-i="${l}" class="btn bg-red-600 text-white !py-1.5 !px-2 text-xs w-full">Compartilhar</button></div></div>`).join("")}</div>`:`<p class="text-xs text-neutral-500 text-center">Toque em gerar para criar as 5 imagens do treino ${$(e.treino)} (${$(e.data)}).</p>`;return`${`<section class="card mb-4"><p class="lbl mb-1">\xDAltimo treino</p><p class="font-black">Ficha ${$(e.treino)} \xB7 ${$(e.data)}</p><p class="text-[11px] text-neutral-400">${e.series} s\xE9ries \xB7 ${bs(e.volume)} kg \xB7 ${e.duracao} min</p></section>`}${s}${r}${a}`}var dv=[{id:"neon",nome:"Neon",topo:"#0a0a0a",base:"#2a0508",texto:"#f5f5f5",sub:"#a3a3a3",acento:"#ff2d3d",caixa:"rgba(23,23,23,.85)"},{id:"minimal",nome:"Minimal",topo:"#fafafa",base:"#e7e5e4",texto:"#0a0a0a",sub:"#525252",acento:"#dc2626",caixa:"rgba(255,255,255,.9)"},{id:"ferro",nome:"Ferro",topo:"#1f2328",base:"#0b0d10",texto:"#f3f4f6",sub:"#9ca3af",acento:"#f97316",caixa:"rgba(31,35,40,.9)"},{id:"sangue",nome:"Sangue",topo:"#7f1d1d",base:"#0a0a0a",texto:"#ffffff",sub:"#fecaca",acento:"#fde047",caixa:"rgba(0,0,0,.45)"},{id:"noite",nome:"Noite",topo:"#0b1d3a",base:"#050a14",texto:"#e0f2fe",sub:"#7dd3fc",acento:"#38bdf8",caixa:"rgba(12,32,60,.85)"}];function fv(n,t){let e=n.createLinearGradient(0,0,0,1920);if(e.addColorStop(0,t.topo),e.addColorStop(1,t.base),n.fillStyle=e,n.fillRect(0,0,1080,1920),t.id==="ferro"){n.strokeStyle="rgba(255,255,255,.04)",n.lineWidth=3;for(let i=-1920;i<1080;i+=44)n.beginPath(),n.moveTo(i,0),n.lineTo(i+1920,1920),n.stroke()}}function pv(n,t,e){let s=Math.max(1080/t.width,1150/t.height),r=t.width*s,a=t.height*s;n.drawImage(t,(1080-r)/2,(1150-a)/2,r,a);let o=n.createLinearGradient(0,0,0,1150);o.addColorStop(0,"rgba(0,0,0,.15)"),o.addColorStop(.6,"rgba(0,0,0,.35)"),o.addColorStop(1,e.base),n.fillStyle=o,n.fillRect(0,0,1080,1150)}function mv(n,t,e,i){let s=[],r="";for(let a of String(t).split(/\s+/)){let o=r?r+" "+a:a;if(n.measureText(o).width>e&&r?(s.push(r),r=a):r=o,s.length>=i)return s}return r&&s.length<i&&s.push(r),s}function gv(n,t,e,i=null){n.clearRect(0,0,1080,1920),fv(n,e),i&&pv(n,i,e),n.textAlign="left",n.textBaseline="alphabetic",n.fillStyle=e.texto,n.font="900 72px sans-serif",n.fillText("WORKOUT",80,150),n.fillStyle=e.acento,n.fillText("PRO",80+n.measureText("WORKOUT").width,150),n.fillStyle=e.sub,n.font="600 40px sans-serif",n.fillText(t.data||"",80,220),n.fillStyle=e.texto,n.font="900 220px sans-serif",n.fillText("FICHA "+(t.treino||"-"),80,520),n.fillStyle=e.acento,n.fillRect(80,560,160,10),[["VOLUME",`${(t.volume||0).toLocaleString("pt-BR")} kg`],["S\xC9RIES",String(t.series||0)],["DURA\xC7\xC3O",`${t.duracao||0} min`],["ESFOR\xC7O",t.rpe||"-"]].forEach((a,o)=>{let c=80+o%2*460,l=700+Math.floor(o/2)*230;n.fillStyle=e.caixa,n.fillRect(c,l,420,190),n.fillStyle=e.sub,n.font="700 32px sans-serif",n.fillText(a[0],c+30,l+60),n.fillStyle=e.acento,n.font="900 56px sans-serif",n.fillText(a[1],c+30,l+140)});let r=1240;if(t.exercicios&&t.exercicios.length){n.fillStyle=e.texto,n.font="900 44px sans-serif",n.fillText("EXERC\xCDCIOS",80,r),r+=70,n.font="600 40px sans-serif";for(let a of t.exercicios.slice(0,6))n.fillStyle=e.acento,n.fillText("\u2022",80,r),n.fillStyle=e.texto,n.fillText(mv(n,a,860,1)[0]||a,120,r),r+=62}n.fillStyle=e.sub,n.font="600 30px sans-serif",n.fillText("treinado offline com WorkoutPro",80,1830)}function zd(n){return new Promise((t,e)=>{let i=URL.createObjectURL(n),s=new Image;s.onload=()=>t(s),s.onerror=()=>e(new Error("N\xE3o consegui abrir essa foto.")),s.src=i})}async function Vd(n,t=null){let e=[];for(let i of dv){let s=document.createElement("canvas");s.width=1080,s.height=1920,gv(s.getContext("2d"),n,i,t);let r=await new Promise((a,o)=>s.toBlob(c=>c?a(c):o(new Error("Falha ao gerar imagem")),"image/png"));e.push({tema:i,blob:r})}return e}hi();hi();var fl=$n("App",{web:()=>Promise.resolve().then(()=>(Xd(),qd)).then(n=>new n.AppWeb)});hi();var Zd=$n("Share",{web:()=>Promise.resolve().then(()=>(jd(),Yd)).then(n=>new n.ShareWeb)});hi();function Sv(n){n.CapacitorUtils.Synapse=new Proxy({},{get(t,e){return new Proxy({},{get(i,s){return(r,a,o)=>{let c=n.Capacitor.Plugins[e];if(c===void 0){o(new Error(`Capacitor plugin ${e} not found`));return}if(typeof c[s]!="function"){o(new Error(`Method ${s} not found in Capacitor plugin ${e}`));return}(async()=>{try{let l=await c[s](r);a(l)}catch(l){o(l)}})()}}})}})}function wv(n){n.CapacitorUtils.Synapse=new Proxy({},{get(t,e){return n.cordova.plugins[e]}})}function Kd(n=!1){typeof window>"u"||(window.CapacitorUtils=window.CapacitorUtils||{},window.Capacitor!==void 0&&!n?Sv(window):window.cordova!==void 0&&wv(window))}ml();var xr=$n("Filesystem",{web:()=>Promise.resolve().then(()=>(tf(),Qd)).then(n=>new n.FilesystemWeb)});Kd();var di=()=>gr.isNativePlatform(),Tv=n=>new Promise((t,e)=>{let i=new FileReader;i.onload=()=>t(String(i.result).split(",")[1]),i.onerror=e,i.readAsDataURL(n)});function ef(n,t){let e=document.createElement("a");e.href=URL.createObjectURL(n),e.download=t,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}async function gl(n,t,e){if(di()){let s=await xr.writeFile({path:t,data:await Tv(n),directory:Ui.Cache});return await Zd.share({title:e,files:[s.uri],dialogTitle:e}),"compartilhado"}let i=new File([n],t,{type:n.type});return navigator.canShare&&navigator.canShare({files:[i]})?(await navigator.share({files:[i],title:e}),"compartilhado"):(ef(n,t),"baixado")}async function nf(n,t){let e=new Blob([n],{type:"application/json"});if(!di())return ef(e,t),"baixado";await xr.writeFile({path:t,data:n,directory:Ui.Documents,encoding:"utf8",recursive:!0});try{await gl(e,t,"Backup WorkoutPro")}catch{}return"Documentos/"+t}function xl(n=60){try{navigator.vibrate&&navigator.vibrate(n)}catch{}}function sf(n){di()&&fl.addListener("backButton",()=>{n()||fl.exitApp()})}async function rf(n){if(di())try{await xr.writeFile({path:"WorkoutPro/workoutpro-auto.json",data:n,directory:Ui.Documents,encoding:"utf8",recursive:!0})}catch{try{await xr.writeFile({path:"workoutpro-auto.json",data:n,directory:Ui.Data,encoding:"utf8"})}catch{}}}function af({store:n,svc:t,root:e,modalEl:i,fileEl:s}){let r={tab:"home",sub:"treino",cargasAba:"graficos",corpoAba:"lista",avSel:null,avCmp:!1,periodo:7,treino:null,timer:null,ultimoDebrief:null,erro:null,musPeriodo:30,musSel:null,musComp:[],foto:null,fotoNome:null,imagens:[]},a=m=>e.querySelector(m),o="wp_rascunho";function c(){r.treino.salvoEm=Date.now(),n.setSetting("rascunho",r.treino);try{localStorage.setItem(o,JSON.stringify(r.treino))}catch{}n.flush().catch(()=>{})}function l(){r.treino=null,n.setSetting("rascunho",null);try{localStorage.removeItem(o)}catch{}}function u(){let m=n.getSetting("rascunho",null),y=null;try{y=JSON.parse(localStorage.getItem(o)||"null")}catch{}let A=[m,y].filter(O=>O&&O.ficha&&O.series).sort((O,R)=>(R.salvoEm||0)-(O.salvoEm||0))[0]||null;return A&&A.id&&n.t("log_treinos").some(O=>O.id===A.id)?(l(),null):A}function h(m){console.error(m),f(`<div class="card w-full max-w-md"><h3 class="font-black neon-red-text mb-2">Ops</h3><p class="text-sm text-neutral-300 mb-4">${$(m&&m.message?m.message:m)}</p><button data-action="fechar" class="btn-ghost w-full">OK</button></div>`)}let d=m=>async(...y)=>{try{return await m(...y)}catch(A){h(A)}};function f(m){i.innerHTML=m,i.classList.remove("hidden")}function v(){if(i.classList.add("hidden"),i.innerHTML="",r.conf){let m=r.conf;r.conf=null,m(!1)}}function _(m,y="Confirmar",A=!1){return new Promise(O=>{f(`<div class="card w-full max-w-md mb-2"><p class="text-sm text-white font-bold leading-relaxed mb-5">${$(m)}</p><div class="grid grid-cols-2 gap-2"><button data-action="fechar" class="btn-ghost !py-4">Cancelar</button><button data-action="conf-sim" class="btn !py-4 ${A?"neon-red-bg":"bg-white text-black"}">${$(y)}</button></div></div>`),r.conf=O})}let g=()=>!i.classList.contains("hidden");function p(){let m=t.getDashboard();if(m.semFichas)return'<div class="card text-center mt-6"><h2 class="titulo mb-2">Bem-<span class="neon-red-text">vindo</span></h2><p class="text-sm text-neutral-400 mb-4">Importe as fichas do personal, seus dados do app antigo, ou crie uma ficha.</p><button data-action="importar-mfit" class="btn-primary w-full mb-2">IMPORTAR FICHAS DO PERSONAL</button><button data-action="tab" data-tab="dados" class="btn-white w-full mb-2">IR PARA FICHAS</button><button data-action="demo" class="btn-ghost w-full">CARREGAR DADOS DE EXEMPLO</button></div>';let y=To(t),A=m.readiness,[O,R]=A>=85?["neon-green-text","text-green-500"]:A>=60?["text-yellow-500","text-yellow-500"]:["neon-red-text","text-red-500"],V=m.fichasInfo.map(xt=>xt.isProximo?`<button data-action="iniciar" data-letra="${$(xt.letra)}" class="w-full flex justify-between items-center p-6 bg-gradient-to-r from-green-950/40 via-[#111] to-[#111] rounded-2xl border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.25)] active:scale-95 transition-all mb-4 relative overflow-hidden">
          <div class="absolute top-0 right-0 bg-green-500 text-[8px] font-black text-black uppercase px-3 py-0.5 rounded-bl-lg tracking-widest">PR\xD3XIMO NA ROTA\xC7\xC3O</div>
          <div class="text-left"><p class="font-black text-2xl text-white uppercase italic tracking-tight">Ficha <span class="text-green-400">${$(xt.letra)}</span></p>
          <p class="text-[10px] text-green-400 font-bold uppercase tracking-widest mt-1 flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-green-500 animate-ping inline-block"></span> \xDAltimo: ${$(xt.textoStatus)}</p></div>
          <div class="w-12 h-12 rounded-full neon-green-bg flex items-center justify-center font-black text-xl">\u25B6</div></button>`:`<button data-action="iniciar" data-letra="${$(xt.letra)}" class="w-full flex justify-between items-center p-6 bg-[#111] rounded-2xl border border-neutral-900 active:scale-95 shadow-lg mb-4 transition-all">
          <div class="text-left"><p class="font-black text-xl text-neutral-300 uppercase italic">Ficha ${$(xt.letra)}</p><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mt-1">\xDAltimo: ${$(xt.textoStatus)}</p></div>
          <div class="w-10 h-10 rounded-full border border-neutral-800 bg-[#050505] flex items-center justify-center text-neutral-500 font-black text-lg">\u25B6</div></button>`).join(""),Q=r.treino?`<button data-action="tab" data-tab="combate" class="w-full mb-5 p-4 rounded-2xl neon-green-bg flex justify-between items-center active:scale-95"><span class="text-left"><span class="block text-[10px] font-black uppercase tracking-widest">Treino em andamento</span><span class="block text-xl font-black italic uppercase">Ficha ${$(r.treino.letra)} \xB7 ${j(r.treino)}</span></span><span class="font-black text-sm">CONTINUAR \u25B6</span></button>`:"",it=n.getSetting("colaMfit",null),et=it?`<button data-action="cola-abrir" class="w-full mb-5 p-4 rounded-2xl bg-[#2f6db3] text-white flex justify-between items-center active:scale-95"><span class="text-left"><span class="block text-[10px] font-black uppercase tracking-widest">Falta passar para o MFIT</span><span class="block text-lg font-black">Treino ${$(it.letra)} \xB7 ${it.itens.filter(xt=>xt.ok).length}/${it.itens.length}</span></span><span class="font-black text-sm">ABRIR COLA \u25B6</span></button>`:"",nt=Object.keys(m.descansoMuscular).map(xt=>{let bt=m.descansoMuscular[xt];return`<span class="px-2.5 py-1 border rounded-lg text-[9px] font-black uppercase ${bt.classe}">${$(xt)}: ${bt.horas}h (${$(bt.estado)})</span>`}).join("");return`${Q}${et}
    <button data-action="tab" data-tab="progresso" class="w-full text-left bg-[#111] p-5 rounded-2xl border border-red-900/40 shadow-lg mb-6 flex justify-between items-center active:scale-95 transition-transform">
      <div><p class="lbl mb-1">Readiness Score</p>${m.checkinRecente?`<span class="text-4xl font-black ${O}">${A}%</span>`:'<span class="text-4xl font-black text-neutral-600">\u2014</span><p class="text-[9px] text-yellow-500 mt-1 font-black uppercase">Sem check-in nas \xFAltimas 48h: fa\xE7a o check-in para medir</p>'}<p class="text-[9px] ${m.checkinRecente?R:"text-neutral-500"} mt-2 font-black uppercase">${$(y.texto)}</p></div>
      <div class="w-14 h-14 shrink-0 rounded-full border-2 border-neutral-800 flex items-center justify-center bg-black text-2xl">\u{1F50B}</div></button>
    <section class="card mb-6"><h3 class="lbl mb-3">Recupera\xE7\xE3o Muscular</h3><div class="flex flex-wrap gap-2">${nt||'<span class="text-xs text-neutral-600">Sem hist\xF3rico recente.</span>'}</div></section>
    <section class="grid grid-cols-2 gap-4 mb-6">
      <div class="bg-[#111] p-4 rounded-xl border border-neutral-900"><p class="text-[9px] text-neutral-500 font-black uppercase tracking-widest mb-1">Tonelagem (7d)</p><p class="text-2xl font-black text-white">${$(m.volume)} kg</p></div>
      <div class="bg-[#111] p-4 rounded-xl border border-neutral-900"><p class="text-[9px] text-neutral-500 font-black uppercase tracking-widest mb-1">Foco Ativo (30d)</p><p class="text-2xl font-black neon-red-text">${m.foco} Dias</p></div>
    </section>
    <div class="grid grid-cols-2 gap-3 mb-8">
      <button data-action="form-checkin" class="btn bg-white text-black">\u{1F9EC} Check-in</button>
      <button data-action="form-cardio" class="btn bg-[#050505] border border-blue-900/50 text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.2)]">\u231A Cardio</button>
    </div>
    <h2 class="lbl mb-3">Arsenal de Treino</h2>${V}`}function C(){let m=r.treino;if(!m)return L();let y=To(t),A=`<div class="bg-[#050505] border border-blue-500/40 p-4 rounded-2xl mb-5 shadow-[0_0_15px_rgba(59,130,246,0.1)] relative overflow-hidden">
      <div class="absolute top-0 right-0 bg-blue-900/30 text-[8px] text-blue-400 font-black uppercase px-2 py-1 rounded-bl-lg">AIM Engine</div>
      <div class="flex items-center gap-2 mb-2"><span class="text-blue-500 text-xl">\u{1F9E0}</span><h3 class="text-[10px] font-black text-blue-400 uppercase tracking-widest">Pre-Workout Briefing</h3></div>
      <p class="text-[11px] text-white font-bold leading-relaxed">${$(y.texto)}</p></div>`,O=m.ficha.lista.map((V,Q)=>{let it=m.series[V.idExercicio]||[],et=w(V).map(gt=>`${gt.carga}x${gt.reps}`).join(" \xB7 "),nt=V.engine,xt=`${V.setsTarget}x ${V.repsMin}${V.repsMax!==V.repsMin?" a "+V.repsMax:""}`,bt=it.filter(gt=>gt.feito&&gt.tipo!=="AQUECIMENTO").length,kt=it.filter(gt=>gt.tipo!=="AQUECIMENTO").length,Ht=_t(V),he=it.map((gt,ct)=>{let Et=!gt.feito&&(ct===0||it[ct-1].feito);return`<div class="flex items-stretch gap-2 mb-2 ${gt.feito?"opacity-50":""}">
          <button data-action="tipo" data-i="${Q}" data-k="${ct}" aria-label="Alternar aquecimento" class="w-10 shrink-0 rounded-xl bg-[#050505] border border-neutral-800 font-black ${gt.tipo==="AQUECIMENTO"?"text-yellow-400":"text-neutral-500"}">${gt.tipo==="AQUECIMENTO"?"\u{1F525}":ct+1}</button>
          <button data-action="serie" data-i="${Q}" data-k="${ct}" class="flex-1 min-h-[3.5rem] px-3 rounded-xl bg-[#050505] border ${Et?"border-neutral-600":"border-neutral-800"} flex items-center justify-between text-left active:scale-[.98] transition">
            <span><span class="text-2xl font-black text-white tabular-nums">${gt.carga===""?"\u2014":$(gt.carga)}</span><span class="text-[10px] text-neutral-500 font-black"> KG</span>
            <span class="text-neutral-600 font-black mx-1">\xD7</span><span class="text-2xl font-black text-white tabular-nums">${gt.reps===""?"\u2014":$(gt.reps)}</span>${gt.rir!==""&&gt.rir!=null?`<span class="text-[10px] text-blue-400 font-black ml-2">RIR ${$(gt.rir)}</span>`:""}</span>
            <span class="text-[9px] text-neutral-500 font-black uppercase">${gt.obs?"\u{1F4DD} ":""}ajustar</span></button>
          <button data-action="feito" data-i="${Q}" data-k="${ct}" aria-label="Registrar s\xE9rie" class="w-14 shrink-0 rounded-xl font-black text-2xl active:scale-90 transition-all ${gt.feito?"neon-green-bg":Et?"bg-white text-black":"bg-neutral-900 border border-neutral-800 text-neutral-600"}">${gt.feito?"\u2714":"\u2713"}</button>
        </div>`}).join("");return`<section class="card mb-5 relative">
        <h3 data-action="hist" data-nome="${$(V.nome)}" class="font-black text-white text-xl flex justify-between items-start gap-2 uppercase tracking-tighter cursor-pointer">${$(V.nome)} <span class="shrink-0 text-[10px] bg-[#050505] border border-neutral-800 text-neutral-400 px-3 py-1 rounded-full">\u{1F4CA} Hist</span></h3>
        ${P(V,Q)}
        <div class="grid grid-cols-3 gap-2 mt-3 text-[11px]">
          <div><p class="text-[9px] text-neutral-500 font-black uppercase">S\xE9ries</p><p class="text-white font-black">${xt}</p></div>
          <div><p class="text-[9px] text-neutral-500 font-black uppercase">Carga ${V.cargaAlvo!=null?"no MFIT":"PR"}</p><p class="text-white font-black">${$(V.cargaAlvo??V.prCarga)}kg</p></div>
          <div class="text-right"><p class="text-[9px] text-neutral-500 font-black uppercase">Intervalo</p><p class="text-blue-400 font-black">\u23F1 ${V.descanso}s</p></div>
        </div>
        <p class="text-[10px] text-neutral-500 font-bold mt-2">\xDAltimo: ${$(et||"\u2014")} \xB7 Confian\xE7a <span class="${nt.confiancaCor}">${nt.confiancaScore}% (${$(nt.confiancaTexto)})</span></p>
        ${V.obs?`<details class="text-[11px] text-neutral-400 mt-2"><summary class="cursor-pointer text-[9px] font-black uppercase tracking-widest text-neutral-500">Instru\xE7\xF5es</summary><p class="mt-1">${$(V.obs)}</p></details>`:""}
        ${Ht?`<div class="mt-3 text-[11px] font-bold rounded-lg px-3 py-2 ${Ht.cor}">${$(Ht.texto)}</div>`:""}
        <div class="flex justify-between items-center mt-4 mb-2"><span class="lbl">S\xE9ries</span><span class="text-[10px] font-black ${bt>=kt&&kt?"text-green-500":"text-neutral-500"}">${bt}/${kt} feitas</span></div>
        ${he}
        <div class="flex gap-2"><button data-action="mais-serie" data-i="${Q}" class="btn-ghost flex-1 !py-2">+ S\xE9rie</button><button data-action="mais-aquec" data-i="${Q}" class="btn-ghost flex-1 !py-2">+ Aquec.</button></div>
        <div class="flex justify-between items-center bg-black p-2 mt-3 rounded border border-neutral-800 text-[9px] font-black uppercase text-neutral-600 tracking-widest"><p>M\xE1x e1RM: <span class="text-red-500">${nt.melhorE1RM}kg</span></p><p>Perf: <span class="${nt.perfIndex>=100?"text-green-500":"text-yellow-500"}">${nt.perfIndex}%</span></p><p>Drop-off: <span class="${nt.dropOffUltimo>15?"text-red-500":"text-green-500"}">-${nt.dropOffUltimo}%</span></p></div>
      </section>`}).join(""),R=m.ficha.aerobico;return`<header class="flex justify-between items-center mb-5 sticky top-0 bg-[#050505] py-3 z-10 border-b border-red-900/30">
        <div class="flex items-center gap-3"><button data-action="tab" data-tab="home" aria-label="Ir ao in\xEDcio (o treino continua)" class="text-neutral-500 font-black text-2xl active:scale-75">\u2190</button><div><h1 class="text-2xl font-black text-white uppercase italic tracking-tighter leading-none">Ficha <span class="neon-red-text">${$(m.letra)}</span></h1><p class="text-[11px] text-blue-400 font-black mt-1 flex items-center flex-wrap gap-1">${mt(m)}</p></div></div>
        <div class="flex gap-2"><button data-action="trocar" class="text-[10px] uppercase tracking-widest bg-[#111] border border-neutral-800 text-neutral-300 px-3 py-2.5 rounded-lg font-black active:scale-90">\u21C4 Trocar</button><button data-action="finalizar" class="text-[10px] uppercase tracking-widest neon-green-bg px-4 py-2.5 rounded-lg font-black active:scale-90">Encerrar</button></div></header>
      ${A}
      ${O||'<div class="card text-sm text-neutral-400 mb-3">Ficha sem exerc\xEDcios.</div>'}
      ${R?`<section class="card mb-5 border-blue-900/50"><p class="font-black text-white text-xl uppercase tracking-tighter">${$(R.nome)}</p><p class="text-[10px] text-blue-400 font-black uppercase tracking-widest mt-1">Aer\xF3bico \xB7 ${$(R.tempo)}</p>${R.obs?`<p class="text-[11px] text-neutral-400 mt-2">${$(R.obs)}</p>`:""}<button data-action="form-cardio" class="btn w-full mt-3 bg-[#050505] border border-blue-900/50 text-blue-500">\u231A Registrar aer\xF3bico</button></section>`:""}
      <button data-action="form-add-ex" data-letra="${$(m.letra)}" class="w-full py-4 border-2 border-neutral-800 text-neutral-400 font-black uppercase rounded-xl mb-3 active:scale-95 text-xs">+ Add exerc\xEDcio</button>
      <button data-action="finalizar" class="btn-primary w-full !py-5">Finalizar treino</button>`}function L(){let m=t.getDashboard();return m.semFichas?p():`<h2 class="titulo mb-1">Treino de <span class="neon-red-text">hoje</span></h2><p class="text-xs text-neutral-500 mb-5">Escolha qualquer ficha. A verde \xE9 a pr\xF3xima da sequ\xEAncia, mas voc\xEA decide.</p>${m.fichasInfo.map(A=>{let O=t.getFicha(A.letra),R=O.lista.map(V=>{let Q=V.ultimoTreino.length?Math.max(...V.ultimoTreino.map(it=>it.carga)):V.cargaAlvo;return`<li class="flex justify-between gap-2 py-1 border-b border-neutral-900"><span class="truncate">${$(V.nome)}</span><span class="shrink-0 text-neutral-500">${V.setsTarget}x ${Q!=null&&Q!==""?$(Q)+"kg":""}</span></li>`}).join("");return`<section class="card mb-4 ${A.isProximo?"!border-green-500 border-2":""}">
        <div class="flex justify-between items-start mb-2"><div><p class="font-black text-2xl text-white uppercase italic">Ficha ${$(A.letra)}</p><p class="text-[10px] font-bold uppercase tracking-widest ${A.isProximo?"text-green-400":"text-neutral-500"}">${A.isProximo?"Pr\xF3ximo na rota\xE7\xE3o \xB7 ":""}\xDAltimo: ${$(A.textoStatus)}</p></div><span class="text-[10px] text-neutral-500 font-black">${O.lista.length} exerc\xEDcios</span></div>
        <details><summary class="text-[10px] font-black uppercase tracking-widest text-neutral-400 cursor-pointer py-1">Ver exerc\xEDcios</summary><ul class="text-xs text-neutral-300 mt-1">${R}${O.aerobico?`<li class="py-1 text-blue-400">${$(O.aerobico.nome)} \xB7 ${$(O.aerobico.tempo)}</li>`:""}</ul></details>
        <button data-action="iniciar" data-letra="${$(A.letra)}" class="btn w-full mt-3 !py-4 ${A.isProximo?"neon-green-bg":"bg-white text-black"}">\u25B6 Come\xE7ar ficha ${$(A.letra)}</button></section>`}).join("")}`}let E=m=>{let y=r.treino.equip||{};return m.idExercicio in y?y[m.idExercicio]:m.ultimoEquipamento||""},N=m=>{let y=Gt(E(m));return(m.equipamentos||[]).find(A=>Gt(A.nome)===y)||null},w=m=>{let y=N(m);return y?y.ultimoTreino:E(m)?[]:m.ultimoTreino};function P(m,y){let A=E(m),O=(m.equipamentos||[]).map(V=>V.nome);for(let V of[A,...(r.treino.series[m.idExercicio]||[]).map(Q=>Q.equip)])V&&!O.some(Q=>Gt(Q)===Gt(V))&&O.unshift(V);let R=V=>{let Q=Gt(V)===Gt(A);return`<button data-action="equip" data-i="${y}" data-v="${$(V)}" class="shrink-0 px-3 py-1.5 rounded-full text-[10px] font-black uppercase border ${Q?"bg-blue-600 border-blue-500 text-white":"bg-[#050505] border-neutral-800 text-neutral-400"}">${Q?"\u2713 ":""}${$(V)}</button>`};return`<div class="flex gap-1.5 overflow-x-auto mt-2 pb-1 items-center"><span class="shrink-0 text-[9px] text-neutral-600 font-black uppercase">M\xE1quina</span>${O.map(R).join("")}<button data-action="equip-novo" data-i="${y}" class="shrink-0 px-3 py-1.5 rounded-full text-[10px] font-black uppercase border border-dashed border-neutral-700 text-neutral-500">+ outra</button></div>`}function k(m,y){let A=r.treino.ficha.lista[m];(r.treino.equip||={})[A.idExercicio]=y;let O=w(A),R=r.treino.series[A.idExercicio],V=0;R.forEach(Q=>{if(Q.feito||Q.tipo==="AQUECIMENTO")return;let it=O[Math.min(V++,O.length-1)];Q.carga=it?it.carga:"",Q.reps=it?it.reps:""}),c(),v(),q()}function S(m){f(`<div class="bg-[#0a0a0a] w-full max-w-md rounded-t-3xl border-t border-neutral-800 p-5 pb-[max(env(safe-area-inset-bottom),1.25rem)]">
      <p class="lbl mb-2">Qual m\xE1quina / equipamento?</p><input id="eq-nome" class="inp !text-left !text-lg mb-3" placeholder="ex.: M\xE1quina 2, Halteres, Polia da janela">
      <div class="flex flex-wrap gap-2 mb-4">${["M\xE1quina","Halteres","Barra","Polia","Smith","Corda","Banco"].map(A=>`<button data-action="equip" data-i="${m}" data-v="${A}" class="px-3 py-2 rounded-full text-xs font-black border border-neutral-800 text-neutral-300">${A}</button>`).join("")}</div>
      <div class="grid grid-cols-2 gap-2"><button data-action="fechar" class="btn-ghost">Cancelar</button><button data-action="equip-salvar" data-i="${m}" class="btn-primary">Usar</button></div></div>`),setTimeout(()=>{let A=document.getElementById("eq-nome");A&&A.focus()},50)}function M(){let m=r.treino,y=Object.values(m.series).flat().filter(O=>O.feito).length,A=t.getDashboard().fichasInfo.filter(O=>O.letra!==m.letra);f(`<div class="bg-[#0a0a0a] w-full max-w-md rounded-t-3xl border-t border-neutral-800 p-5 pb-[max(env(safe-area-inset-bottom),1.25rem)]">
      <p class="lbl mb-1">Trocar o treino de hoje</p><p class="text-[11px] text-neutral-500 mb-4">${y?`${y} s\xE9rie(s) j\xE1 feitas na ficha ${$(m.letra)} ser\xE3o descartadas.`:"Nenhuma s\xE9rie feita ainda."}</p>
      <div class="grid grid-cols-${Math.min(4,A.length||1)} gap-2 mb-4">${A.map(O=>`<button data-action="trocar-para" data-letra="${$(O.letra)}" class="py-5 rounded-xl bg-[#111] border ${O.isProximo?"border-green-500 text-green-400":"border-neutral-800 text-white"} font-black text-xl italic">${$(O.letra)}</button>`).join("")}</div>
      <button data-action="cancelar-treino" class="w-full py-3 text-red-400 font-black uppercase text-xs border border-red-900/50 rounded-xl mb-2">Descartar este treino</button>
      <button data-action="fechar" class="w-full py-3 text-neutral-500 font-black uppercase text-xs">Voltar</button></div>`)}function z(){let m=`<h2 class="titulo mb-4">G\xEAmeo <span class="neon-red-text">Digital</span></h2><div class="flex gap-1.5 overflow-x-auto bg-[#111] p-1.5 rounded-xl border border-neutral-900 mb-6">${[["treino","Resumo"],["cargas","Cargas"],["cardio","Cardio"],["musculos","M\xFAsculos"],["imagens","Imagens"],["corpo","Corpo"]].map(([y,A])=>`<button data-action="sub" data-v="${y}" class="shrink-0 flex-1 px-2 py-2 text-[10px] font-black uppercase rounded-lg whitespace-nowrap ${r.sub===y?"bg-white text-black":"text-neutral-400"}">${A}</button>`).join("")}</div>`;return r.sub==="cargas"?m+Hl(t,r):r.sub==="cardio"?m+Gl(t):r.sub==="musculos"?m+kd(t,r):r.sub==="imagens"?m+Bd(t,r):r.sub==="corpo"?m+Xl(t,r):m+X()}function X(){let m=t.getProgress(r.periodo),y=[[7,"7d"],[30,"30d"],[90,"90d"],[0,"Tudo"]].map(([bt,kt])=>`<button data-action="periodo" data-v="${bt}" class="btn ${r.periodo===bt?"bg-red-600":"bg-neutral-800"} !py-2 flex-1">${kt}</button>`).join(""),A=m.mapaMuscular.map(bt=>`<div class="mb-2"><div class="flex justify-between text-xs"><span>${$(bt.grupo)}</span><span class="${bt.corText}">${bt.semanal}/sem \xB7 ${$(bt.status)}</span></div><div class="h-2 bg-neutral-800 rounded"><div class="h-2 rounded ${bt.bgClass}" style="width:${Math.max(3,bt.pctPri+bt.pctSec)}%"></div></div></div>`).join("")||'<p class="text-sm text-neutral-500">Sem dados no per\xEDodo.</p>',O=m.prs.map(bt=>`<div class="flex justify-between text-sm py-1 border-b border-neutral-800"><span>${$(bt.nome)}</span><span class="text-neutral-400">${bt.max}kg e1RM \xB7 ${bt.ratio}x peso</span></div>`).join("")||'<p class="text-sm text-neutral-500">Nenhum exerc\xEDcio composto registrado.</p>',R={alerta:["\u26A0\uFE0F","border-red-900/60 bg-red-950/20","text-red-400"],acao:["\u2B06\uFE0F","border-green-900/60 bg-green-950/20","text-green-400"],info:["\u2139\uFE0F","border-yellow-900/50 bg-yellow-950/10","text-yellow-400"],ok:["\u2705","border-neutral-800 bg-[#0a0a0a]","text-green-400"]},V=El(t).map(bt=>{let[kt,Ht,he]=R[bt.tipo];return`<div class="rounded-xl border ${Ht} p-3 mb-2"><p class="text-sm font-black ${he}">${kt} ${$(bt.titulo)}</p><p class="text-[11px] text-neutral-400 mt-1 leading-relaxed">${$(bt.texto)}</p>${bt.chips?`<div class="flex flex-wrap gap-1.5 mt-2">${bt.chips.map(gt=>`<span class="text-[10px] font-bold px-2 py-1 rounded-lg bg-black/60 border border-neutral-800 text-neutral-200">${$(gt)}</span>`).join("")}</div>`:""}</div>`}).join(""),Q=t.getProgress(7),it=Q.mapaMuscular.filter(bt=>bt.status==="Baixo"),et=Q.mapaMuscular.filter(bt=>bt.status==="Ideal"||bt.status==="Alto"),xt=`<section class="card mb-3"><div class="flex justify-between items-center mb-3"><h3 class="lbl">\xDAltimos 7 dias</h3><span class="text-[9px] font-black uppercase px-2 py-1 rounded ${/DELOAD/.test(Q.periodizacao.titulo)?"bg-red-600 text-white":Q.totalTreinos?"bg-green-500 text-black":"bg-yellow-500 text-black"}">${$(Q.periodizacao.titulo)}</span></div>
      <div class="grid grid-cols-3 gap-2 text-center mb-3"><div><p class="text-2xl font-black text-white">${Q.totalTreinos}</p><p class="text-[8px] text-neutral-500 font-black uppercase">Treinos</p></div><div><p class="text-2xl font-black text-white">${Q.volTotalEf}</p><p class="text-[8px] text-neutral-500 font-black uppercase">S\xE9ries efetivas</p></div><div><p class="text-2xl font-black text-green-500">${et.length}<span class="text-sm text-neutral-500">/${Q.mapaMuscular.length}</span></p><p class="text-[8px] text-neutral-500 font-black uppercase">M\xFAsculos na meta</p></div></div>
      ${it.length?`<p class="text-[10px] text-yellow-400 font-black uppercase mb-1.5">Abaixo do m\xEDnimo semanal (s\xE9ries feitas / m\xEDnimo)</p><div class="flex flex-wrap gap-1.5">${it.map(bt=>`<span class="text-[10px] font-bold px-2 py-1 rounded-lg bg-yellow-950/40 border border-yellow-900/60 text-yellow-300">${$(bt.grupo)} ${bt.semanal}/${bt.mev}</span>`).join("")}</div><p class="text-[10px] text-neutral-600 mt-2">Normal no meio da rota\xE7\xE3o das fichas: cada m\xFAsculo entra 1\xD7 a cada ciclo A\u2013D. Avalie no per\xEDodo de 30 dias.</p>`:'<p class="text-xs text-green-400 font-bold">Todos os m\xFAsculos treinados est\xE3o no volume m\xEDnimo ou acima.</p>'}</section>`;return`<div class="flex gap-2 mb-3">${y}</div>
      <section class="grid grid-cols-3 gap-2 mb-3 text-center"><div class="card"><div class="font-black text-lg">${m.totalTreinos}</div><div class="lbl">Treinos</div></div><div class="card"><div class="font-black text-lg">${m.minutos>=60?`${Math.floor(m.minutos/60)}h${String(m.minutos%60).padStart(2,"0")}`:`${m.minutos}min`}</div><div class="lbl">Tempo</div></div><div class="card"><div class="font-black text-lg">${m.volTotalEf}</div><div class="lbl">S\xE9ries ef.</div></div></section>
      ${xt}
      ${$l(t)}
      <section class="card mb-3"><h3 class="lbl mb-2">Insights</h3>${V}</section>
      <section class="card mb-3"><h3 class="lbl mb-2">Volume por m\xFAsculo (confian\xE7a RIR ${m.confiancaHyper}%)</h3>${A}</section>
      <section class="card mb-3"><h3 class="lbl mb-2">Recordes</h3>${O}</section>
      ${K()}
      <section class="card"><h3 class="lbl mb-2">Peso corporal: ${m.pesoAtual} kg</h3>${(()=>{let bt=t.getEstatisticas();return bt.pesos.length>1?Wn(bt.pesos.slice(-12),{unidade:"kg",area:!0}):""})()}<div class="flex gap-2 mt-2"><input id="peso" class="inp" inputmode="decimal" placeholder="novo peso (kg)"><button data-action="salvar-peso" class="btn-primary">SALVAR</button></div></section>${Wl(t)}`}function K(){let m=t.getEstatisticas();if(!m.totais.sessoes)return"";let y=(ct,Et,Nt="text-white")=>`<div class="bg-[#0a0a0a] p-3 rounded-xl border border-neutral-900"><p class="text-xl font-black ${Nt} tabular-nums">${$(ct)}</p><p class="text-[8px] text-neutral-500 font-black uppercase tracking-widest mt-1">${$(Et)}</p></div>`,A=(ct,Et,Nt="")=>`<section class="card mb-3"><h3 class="lbl mb-1">${ct}</h3>${Nt?`<p class="text-[10px] text-neutral-600 mb-2">${Nt}</p>`:""}${Et}</section>`,O=ct=>ct.ini.slice(8,10)+"/"+ct.ini.slice(5,7),R=m.totais,V=m.medias,Q=["Seg","Ter","Qua","Qui","Sex","S\xE1b","Dom"],it=`<div class="grid grid-cols-7 gap-1 text-center">${Q.map(ct=>`<span class="text-[8px] text-neutral-600 font-black">${ct}</span>`).join("")}${m.calendario.flat().map(ct=>`<span title="${$(ct.dia)}" class="aspect-square rounded ${ct.futuro?"bg-transparent":ct.treinou?"neon-green-bg":"bg-neutral-900"}"></span>`).join("")}</div>`,et=Object.values(m.rpe).reduce((ct,Et)=>ct+Et,0)||1,nt={F\u00E1cil:"bg-blue-500",Bom:"bg-green-500",Pesado:"bg-orange-500",Falha:"bg-red-600"},xt=`<div class="flex h-4 rounded overflow-hidden mb-2">${Object.entries(m.rpe).map(([ct,Et])=>Et?`<div class="${nt[ct]}" style="width:${Et/et*100}%"></div>`:"").join("")}</div><div class="flex justify-between text-[10px] font-bold">${Object.entries(m.rpe).map(([ct,Et])=>`<span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full ${nt[ct]}"></span>${ct} ${Et}</span>`).join("")}</div>`,bt=`<div class="grid grid-cols-5 text-[10px] font-black uppercase text-neutral-500 border-b border-neutral-800 pb-1"><span>Ficha</span><span class="text-right">Vezes</span><span class="text-right">Kg/treino</span><span class="text-right">Min</span><span class="text-right">\xDAltima</span></div>${m.porFicha.map(ct=>`<div class="grid grid-cols-5 text-xs py-1.5 border-b border-neutral-900"><span class="font-black text-white">${$(ct.letra)}</span><span class="text-right">${ct.sessoes}</span><span class="text-right">${ct.tonMedia.toLocaleString("pt-BR")}</span><span class="text-right">${ct.durMedia}</span><span class="text-right text-neutral-400">${$(ct.ultima)}</span></div>`).join("")}`,kt=ct=>ct.map(Et=>`<div class="flex justify-between items-center py-1.5 border-b border-neutral-900 text-xs"><span class="truncate pr-2">${$(Et.nome)}${Et.equip?` <span class="text-neutral-600">(${$(Et.equip)})</span>`:""}</span><span class="shrink-0 tabular-nums"><span class="text-neutral-500">${Et.de}\u2192${Et.para}kg</span> <b class="${Et.pct>0?"text-green-500":Et.pct<0?"text-red-500":"text-neutral-400"}">${Et.pct>0?"+":""}${Et.pct}%</b></span></div>`).join(""),Ht=m.progressoes.filter(ct=>ct.pct>0).slice(0,8),he=m.progressoes.filter(ct=>ct.pct<0).slice(-5).reverse(),gt=m.checkins;return`<h3 class="titulo !text-xl mt-6 mb-3">Hist\xF3rico <span class="neon-red-text">completo</span></h3>
      <div class="grid grid-cols-3 gap-2 mb-3">${y(R.sessoes,"Treinos")}${y(R.series,"S\xE9ries")}${y(R.toneladas+" t","Levantadas","neon-red-text")}${y(R.horas+" h","Treinando","text-blue-400")}${y(R.kcal.toLocaleString("pt-BR"),"Kcal")}${y(R.diasSemTreinar===0?"hoje":R.diasSemTreinar+"d","\xDAltimo treino",R.diasSemTreinar>3?"text-yellow-500":"text-green-500")}</div>
      <div class="grid grid-cols-3 gap-2 mb-3">${y(V.treinosSemana,"Treinos/sem (4 sem)")}${y(m.sequencia+" sem","Sequ\xEAncia 2+/sem","text-green-500")}${y(V.duracao+" min","Dura\xE7\xE3o m\xE9dia")}${y(V.ton.toLocaleString("pt-BR"),"Kg por treino")}${y(V.series,"S\xE9ries/treino")}${y(V.descanso?V.descanso+" s":"\u2014","Descanso real")}</div>
      ${A("Tonelagem por semana (kg)",qn(m.semanas.map((ct,Et)=>({rot:O(ct),y:Math.round(ct.ton),destaque:Et===m.semanas.length-1})),{fmtY:ct=>ct>=1e3?(ct/1e3).toFixed(1)+"t":String(ct)}),"Carga \xD7 repeti\xE7\xF5es das s\xE9ries de trabalho, segunda a domingo.")}
      ${A("Treinos por semana",qn(m.semanas.map((ct,Et)=>({rot:O(ct),y:ct.treinos,destaque:Et===m.semanas.length-1})),{cor:"#22c55e"}))}
      ${A("\xDAltimas 8 semanas",it,"Verde = dia treinado.")}
      ${A("Dias da semana em que voc\xEA treina",qn(m.diasSemana.map((ct,Et)=>({rot:Q[Et],y:ct})),{cor:"#3b82f6"}))}
      ${A("Intensidade percebida (RPE)",xt)}
      ${A("Por ficha",bt)}
      ${Ht.length?A("Maiores evolu\xE7\xF5es (1RM estimado)",kt(Ht),"Primeiro x \xFAltimo treino no mesmo exerc\xEDcio e equipamento (m\xEDn. 3 treinos)."):""}
      ${he.length?A("Em queda \u2014 vale aten\xE7\xE3o",kt(he),"Pode ser fadiga, t\xE9cnica ou troca de carga pela faixa 16\u201320 reps."):""}
      ${gt.length>1?A(`Check-ins: prontid\xE3o${m.sonoMedio?` \xB7 sono m\xE9dio ${String(m.sonoMedio).replace(".",",")} h`:""}`,Wn(gt.map(ct=>({x:ct.x,y:ct.readiness})),{unidade:"%"})+(gt.filter(ct=>ct.sono!==null).length>1?`<p class="lbl mt-3 mb-1">Sono (h)</p>${Wn(gt.filter(ct=>ct.sono!==null).map(ct=>({x:ct.x,y:ct.sono})),{unidade:"h",area:!0})}`:"")):""}`}function rt(){let m=t.getAdmin(),y={};for(let R of m.lista)(y[R.treino]||=[]).push(R);let A=Object.keys(y).sort().map(R=>`<div class="mb-5"><div class="flex justify-between items-center mb-2 pb-2 border-b border-neutral-800"><h4 class="font-black text-white uppercase">Ficha <span class="neon-red-text">${$(R)}</span> <span class="text-[10px] text-neutral-500 font-bold normal-case">\xB7 ${y[R].length} exerc\xEDcios</span></h4><button data-action="form-add-ex" data-letra="${$(R)}" class="text-xs text-red-400 font-black">+ adicionar</button></div>${y[R].map(V=>`<div class="flex items-center justify-between gap-2 p-3 mb-2 rounded-xl bg-[#0a0a0a] border border-neutral-800"><div class="min-w-0"><p class="font-bold truncate">${$(V.nome)}</p><p class="text-[11px] text-neutral-500">${$(V.grupo||"")} \xB7 ${$(V.sets)}</p></div><div class="flex gap-1.5 shrink-0"><button data-action="form-edit-ex" data-id="${$(V.idItem)}" class="btn-ghost !py-1.5 !px-3 text-xs">Editar</button><button data-action="del-ex" data-id="${$(V.idItem)}" class="btn bg-red-950 text-red-400 !py-1.5 !px-3 text-xs">Excluir</button></div></div>`).join("")}</div>`).join("")||'<p class="text-sm text-neutral-500">Nenhum exerc\xEDcio.</p>',O=m.health;return`<h2 class="titulo mb-6">Forja de <span class="neon-red-text">Treino</span></h2><section class="card mb-3"><div class="flex justify-between items-center mb-2"><h3 class="lbl">Arsenal cadastrado</h3><button data-action="form-add-ex" data-letra="A" class="btn-primary !py-2">+ NOVO</button></div>${A}<button data-action="importar-mfit" class="btn-ghost w-full mt-3">IMPORTAR FICHAS DO PERSONAL (${Object.keys(As).join(", ")})</button></section>
      <section class="card mb-3"><h3 class="lbl mb-2">Backup</h3><div class="grid grid-cols-2 gap-2"><button data-action="exportar" class="btn-ghost">EXPORTAR</button><button data-action="importar" data-modo="merge" class="btn-ghost">IMPORTAR</button></div><button data-action="importar-legado" class="btn-ghost w-full mt-2">IMPORTAR DO APP ANTIGO</button></section>
      <section class="card mb-3"><h3 class="lbl mb-1">Qualidade dos dados: ${O.healthScore}/100</h3>${O.issues.map(R=>`<p class="text-xs text-neutral-400">\u2022 ${$(R)}</p>`).join("")}</section>
      <section class="card"><h3 class="lbl mb-2">Zona de perigo</h3><button data-action="apagar-tudo" class="btn w-full bg-red-950 text-red-400">APAGAR TODOS OS DADOS</button></section>`}function q(){document.querySelectorAll(".tab").forEach(A=>A.classList.toggle("active",A.dataset.tab===r.tab));let m=document.querySelector("#app > header");m&&m.classList.toggle("hidden",r.tab==="combate"&&!!r.treino);let y={home:p,combate:C,progresso:z,dados:rt}[r.tab];try{e.innerHTML=y()}catch(A){e.innerHTML="",h(A)}ut()}function ut(){let m=e.querySelector("[data-corpo3d]");if(m)try{let y=xo(t.seriesParaMusculos(),{dias:r.musPeriodo??30});Ld(m,{onPick:A=>{r.musSel=A,q()},intens:Fd(y),sel:[r.musSel,...r.musComp||[]].filter(Boolean)})}catch(y){h(y)}}let H=m=>{let y=Math.max(0,Math.floor(m/1e3)),A=Math.floor(y/3600),O=Math.floor(y/60)%60,R=y%60;return`${A?A+":":""}${String(O).padStart(A?2:1,"0")}:${String(R).padStart(2,"0")}`},U=m=>m.inicio?(m.pausadoEm||Date.now())-m.inicio-(m.pausaAcc||0):0,j=m=>m.inicio?`\u23F1 <span id="relogio" class="tabular-nums">${H(U(m))}</span>${m.pausadoEm?" \xB7 \u23F8 pausado":""}`:"tempo parado",dt="ml-1 px-2 py-0.5 rounded bg-[#111] border border-neutral-700 text-neutral-200",mt=m=>m.inicio?`${j(m)} <button data-action="${m.pausadoEm?"tempo-continuar":"tempo-pausar"}" class="${dt}">${m.pausadoEm?"\u25B6 continuar":"\u23F8 pausar"}</button> <button data-action="tempo-zerar" class="${dt}">\u21BA zerar</button>`:'<button data-action="iniciar-tempo" class="underline">\u25B6 Iniciar tempo</button>',yt=m=>{r.tab=m,q(),window.scrollTo(0,0)};function Xt(m){clearInterval(r.timer),r.timerFim=Date.now()+m*1e3,r.treino&&(r.treino.descansoFim=r.timerFim,c()),f(`<div class="flex flex-col items-center"><div class="w-48 h-48 rounded-full border-4 neon-red-border flex items-center justify-center mb-10"><div id="timer-display" class="text-6xl font-black text-white tabular-nums tracking-tighter"></div></div>
      <div class="flex gap-6"><button data-action="timer-pular" class="px-8 py-4 bg-neutral-900 text-neutral-400 rounded-full font-black uppercase text-xs border border-neutral-800">Pular</button><button data-action="timer-mais" class="px-8 py-4 neon-green-bg rounded-full font-black uppercase text-xs">+30s</button></div></div>`);let y=()=>{let A=Math.max(0,Math.round((r.timerFim-Date.now())/1e3)),O=document.getElementById("timer-display");O&&(O.textContent=`${String(Math.floor(A/60)).padStart(2,"0")}:${String(A%60).padStart(2,"0")}`),A<=0&&(zt(),xl([300,200,300]))};y(),r.timer=setInterval(y,500)}function zt(){clearInterval(r.timer),r.timer=null,r.treino&&r.treino.descansoFim&&(r.treino.descansoFim=0,c()),document.getElementById("timer-display")&&v()}setInterval(()=>{var y;let m=document.getElementById("relogio");m&&((y=r.treino)!=null&&y.inicio)&&!r.treino.pausadoEm&&(m.textContent=H(U(r.treino)))},1e3);async function $t(){try{r.treino&&navigator.wakeLock&&!r.wake&&(r.wake=await navigator.wakeLock.request("screen"),r.wake.addEventListener("release",()=>{r.wake=null}))}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden||$t()});function lt(m){let y=t.getHistorico(m),A=t.getExerciseInsight(m),O=A?`<p class="text-xs text-white font-bold">${$(A.platInfo.status)}</p>${A.prediction?`<p class="text-[10px] text-blue-400 font-black uppercase mt-2">Previs\xE3o e1RM (2 treinos): ${A.prediction.value}kg (${A.prediction.min}\u2013${A.prediction.max}) \xB7 ${$(A.prediction.trend)}</p>`:""}`:'<p class="text-[10px] text-neutral-500 font-black uppercase">Amostra insuficiente (m\xEDnimo 5 s\xE9ries de trabalho).</p>',R=y.map(V=>`<div class="bg-[#0a0a0a] p-4 rounded-xl border border-neutral-900 mb-3"><div class="flex justify-between items-end border-b border-neutral-900 pb-2 mb-3"><span class="text-[10px] text-neutral-500 font-black uppercase tracking-widest">${$(V.data)}</span><span class="text-xs text-white font-black bg-[#111] px-2 py-1 rounded border border-neutral-800">MAX: <span class="text-green-500">${V.maxCarga}kg</span></span></div><div class="flex flex-wrap gap-2 text-[11px] text-neutral-400 font-bold">${V.setsStr.map(Q=>`<span class="bg-[#111] px-2 py-1 rounded border border-neutral-800">${$(Q)}</span>`).join("")}</div></div>`).join("")||'<p class="text-center text-neutral-600 font-black uppercase text-xs bg-[#111] p-4 rounded-xl border border-neutral-900">Primeira vez executando este movimento.</p>';f(`<div class="bg-[#050505] w-full max-w-md max-h-[85vh] rounded-t-3xl border-t border-blue-900/30 flex flex-col">
      <div class="flex justify-between items-center p-5 border-b border-neutral-900 bg-[#0a0a0a] rounded-t-3xl"><h3 class="text-white font-black uppercase text-sm tracking-widest truncate"><span class="text-blue-500">\u{1F4CA}</span> ${$(m)}</h3><button data-action="fechar" class="text-neutral-500 bg-neutral-900 w-8 h-8 rounded-full font-black border border-neutral-800">\u2715</button></div>
      <div class="p-5 overflow-y-auto space-y-6"><div><h4 class="text-[9px] text-blue-500 font-black uppercase tracking-[0.2em] mb-2">\u{1F9E0} Motor de Predi\xE7\xE3o AIM</h4><div class="bg-[#111] rounded-xl border border-blue-900/20 p-3">${O}</div></div>
      <div><h4 class="text-[9px] text-neutral-500 font-black uppercase tracking-[0.2em] mb-3">Registros Anteriores</h4>${R}</div></div></div>`)}function _t(m){let y=w(m);return y.length?y.every(A=>A.reps>=m.repsMax)?{texto:`\u2191 \xDAltimo treino: ${m.repsMax}+ reps em todas as s\xE9ries. Hora de subir a carga.`,cor:"bg-green-950/50 text-green-400 border border-green-900"}:y.some(A=>A.reps<m.repsMin)?{texto:`\u2193 \xDAltimo treino ficou abaixo de ${m.repsMin} reps. Considere reduzir a carga.`,cor:"bg-yellow-950/40 text-yellow-400 border border-yellow-900"}:null:null}let At=[-5,-2.5,-1,1,2.5,5],Ut=m=>String(Math.round(m*100)/100);function Pt(m,y){let A=r.treino.ficha.lista[m],O=Ft(m,y);O.reps===""&&(O.reps=A.repsMin||10);let R=(V,Q,it="")=>`<button data-action="${V}" data-i="${m}" data-k="${y}" ${it} class="h-12 rounded-xl bg-[#111] border border-neutral-800 font-black text-sm active:scale-90 transition">${Q}</button>`;f(`<div class="bg-[#0a0a0a] w-full max-w-md rounded-t-3xl border-t border-neutral-800 p-5 pb-[max(env(safe-area-inset-bottom),1.25rem)]">
      <div class="w-10 h-1 bg-neutral-700 rounded-full mx-auto mb-4"></div>
      <div class="flex justify-between items-start mb-4"><div><p class="lbl">${O.tipo==="AQUECIMENTO"?"Aquecimento":`S\xE9rie ${y+1}`} \xB7 meta ${A.repsMin}${A.repsMax!==A.repsMin?"\u2013"+A.repsMax:""} reps</p><h3 class="font-black text-white text-lg uppercase tracking-tighter leading-tight">${$(A.nome)}</h3></div><button data-action="fechar" aria-label="Fechar" class="text-neutral-500 bg-neutral-900 w-9 h-9 rounded-full font-black border border-neutral-800 shrink-0">\u2715</button></div>
      <p class="lbl mb-2">Carga (kg)</p>
      <div class="flex items-center gap-2 mb-2"><input id="sh-carga" data-sf="carga" data-i="${m}" data-k="${y}" inputmode="decimal" class="inp !text-4xl !py-3 flex-1" value="${$(O.carga)}" placeholder="0"></div>
      <div class="grid grid-cols-6 gap-1.5 mb-5">${At.map(V=>R("aj-kg",(V>0?"+":"")+String(V).replace(".",","),`data-d="${V}"`)).join("")}</div>
      <p class="lbl mb-2">Repeti\xE7\xF5es</p>
      <div class="grid grid-cols-[3.5rem_1fr_3.5rem] gap-2 mb-5">${R("aj-reps","\u2212",'data-d="-1" aria-label="Menos uma repeti\xE7\xE3o"')}<input id="sh-reps" data-sf="reps" data-i="${m}" data-k="${y}" inputmode="numeric" class="inp !text-4xl !py-3" value="${$(O.reps)}">${R("aj-reps","+",'data-d="1" aria-label="Mais uma repeti\xE7\xE3o"')}</div>
      <p class="lbl mb-2">RIR <span class="normal-case tracking-normal text-neutral-600">(reps que sobraram)</span></p>
      <div class="grid grid-cols-5 gap-1.5 mb-4">${["0","1","2","3","4"].map(V=>`<button data-action="aj-rir" data-i="${m}" data-k="${y}" data-v="${V}" class="h-11 rounded-xl font-black text-sm border ${String(O.rir)===V?"bg-blue-600 border-blue-500 text-white":"bg-[#111] border-neutral-800 text-neutral-400"}">${V==="0"?"0 \xB7 falha":V==="4"?"4+":V}</button>`).join("")}</div>
      <input data-sf="obs" data-i="${m}" data-k="${y}" class="w-full bg-[#111] text-sm text-white rounded-xl p-3 border border-neutral-800 focus:border-blue-500 mb-4" placeholder="Obs. (fadiga, pegada\u2026)" value="${$(O.obs||"")}">
      <button data-action="feito-sheet" data-i="${m}" data-k="${y}" class="btn w-full !py-4 !text-sm ${O.feito?"bg-neutral-800 text-white":"neon-green-bg"}">${O.feito?"Salvar altera\xE7\xE3o":"\u2713 Registrar s\xE9rie"}</button></div>`)}function te(m,y,A){let O=r.treino.series[r.treino.ficha.lista[m].idExercicio],R=O[y].carga;O[y].carga=A;for(let V=y+1;V<O.length;V++)!O[V].feito&&O[V].tipo===O[y].tipo&&String(O[V].carga)===String(R)&&(O[V].carga=A,O[V].reps===""&&(O[V].reps=O[y].reps))}async function we(m,y){let A=Ft(m,y);if(!(Ot(A.reps)>0)||String(A.carga).trim()==="")return Pt(m,y);if(St(A.carga)<0||St(A.carga)>600)return h(new Error("Carga inv\xE1lida."));let O=r.treino.ficha.lista[m],R=N(O),V=R?R.prCarga:E(O)?0:O.prCarga;if(!A.feito&&V>0&&St(A.carga)>2.5*V&&!await _(`${St(A.carga)} kg \xE9 mais que 2,5\xD7 o seu recorde${R?" nesta m\xE1quina":""} (${V} kg). Confirma?`))return Pt(m,y);A.feito=!0,A.ts=Date.now(),A.equip=E(O),r.treino.inicio||(r.treino.inicio=A.ts),c(),v(),q(),xl(),Xt(r.treino.ficha.lista[m].descanso)}async function B(){if(n.getSetting("seedV1"))return;let m;try{let O=await fetch("seed.json");if(!O.ok)return;m=await O.json()}catch{return}let y=new Set(n.t("sys_exercicios").map(O=>Gt(O.nome)));m.data.sys_exercicios=m.data.sys_exercicios.filter(O=>!y.has(Gt(O.nome)));let{added:A}=n.importAll(m,"merge");t.getDashboard().semFichas&&Co(t),n.setSetting("seedV1",!0),await n.flush(),r.treino||q(),f(`<div class="card"><p class="text-sm">Hist\xF3rico importado: ${A} registros (planilha antiga + cargas do MFIT).</p><button data-action="fechar" class="btn-ghost w-full mt-3">OK</button></div>`)}function re(m){let y=t.getFicha(m);if(!y.lista.length)return h(new Error("Esta ficha ainda n\xE3o tem exerc\xEDcios."));let A={};y.lista.forEach(O=>{A[O.idExercicio]=Array.from({length:O.setsTarget},(R,V)=>{let Q=(O.equipamentos||[]).find(nt=>Gt(nt.nome)===Gt(O.ultimoEquipamento)),it=Q?Q.ultimoTreino:O.ultimoTreino,et=it[Math.min(V,it.length-1)];return{tipo:"TRABALHO",carga:et?et.carga:O.cargaAlvo??"",reps:et?et.reps:"",rir:"",feito:!1}})}),r.treino={id:"SES_"+De(),letra:String(m).toUpperCase(),ficha:y,series:A,inicio:null},c(),$t(),yt("combate")}let Ft=(m,y)=>r.treino.series[r.treino.ficha.lista[m].idExercicio][y];function Vt(m){let y=[];return m.ficha.lista.forEach(A=>(m.series[A.idExercicio]||[]).forEach((O,R)=>{O.feito&&Ot(O.reps)>0&&y.push({nomeExercicio:A.nome,idExercicio:A.idExercicio,idItemFicha:A.idItemFicha,numSerie:R+1,carga:St(O.carga),reps:Ot(O.reps),rir:O.rir===""?null:Ot(O.rir),tipo:O.tipo,observacao:O.obs||"",equipamento:O.equip??E(A),timestamp:O.ts?new Date(O.ts).toISOString():void 0})})),y}let Rt=[["F\xE1cil","\u{1F971}","Leve",3.5],["Bom","\u{1F60E}","Alvo",5],["Pesado","\u{1F975}","Pesado",6],["Falha","\u{1F480}","Falha",6.5]],ae=(m,y,A)=>Math.round(m*((Rt.find(O=>O[0]===A)||Rt[1])[3]*3.5*(St(y)||80))/200),Ct=m=>{let y=Object.values(m.series).flat().map(O=>O.ts||0),A=Math.max(...y,0)||Date.now();return Math.max(1,Math.round((A-(m.inicio||A)-(m.pausaAcc||0))/6e4)+1)};function Zt(){let m=r.treino,y=Ct(m),A=r.rpe||"Bom";f(`<div class="w-full max-w-md max-h-[95vh] overflow-auto"><h2 class="titulo mb-6">Dados do <span class="neon-red-text">Combate</span></h2>
      <div class="card mb-6"><div class="flex justify-between items-center border-b border-neutral-800 pb-4 mb-4"><span class="lbl">\u23F1\uFE0F Minutos</span><input id="fim-min" class="inp !w-24 !text-xl" inputmode="numeric" value="${$(r.fimMin??y)}"></div>
      <div class="flex justify-between items-center"><span class="lbl">\u{1F525} Kcal</span><input id="fim-kcal" class="inp !w-24 !text-xl !text-red-500" inputmode="numeric" value="${$(r.fimKcal??ae(y,m.ficha.pesoCorporal,A))}"></div></div>
      <p class="lbl text-center mb-3">Intensidade (RPE global)</p>
      <div class="grid grid-cols-4 gap-3 mb-8">${Rt.map(([O,R,V])=>`<button data-action="rpe" data-v="${O}" class="py-4 bg-[#111] border border-neutral-800 rounded-xl ${O===A?"neon-green-border":""}"><span class="text-2xl">${R}</span><span class="text-[9px] font-black uppercase block mt-2 ${O===A?"text-green-500":"text-neutral-400"}">${V}</span></button>`).join("")}</div>
      <button data-action="confirmar-fim" class="btn-primary w-full !py-5 !text-sm">Finalizar e gravar</button>
      <button data-action="fechar" class="w-full mt-3 py-3 text-neutral-500 font-black uppercase text-xs">Voltar ao treino</button></div>`)}async function ve(){let m=r.treino;if(m){if(!Vt(m).some(y=>y.tipo!=="AQUECIMENTO"))return h(new Error("Registre ao menos uma s\xE9rie de trabalho (\u2713)."));zt(),r.fimMin=r.fimKcal=null,Zt()}}async function F(){let m=r.treino,y=r.rpe||"Bom",A=Vt(m),O=Math.max(1,Ot(J("fim-min"))||Ct(m)),R=Ot(J("fim-kcal"))||ae(O,m.ficha.pesoCorporal,y);v();let V=wl(t,{idSessao:"__novo__"},A),Q=t.saveSession({id:m.id,inicio:m.inicio,treino:m.letra,rpe:y,idTreino:m.ficha.idTreino,idVersao:m.ficha.idVersao,pesoCorporal:m.ficha.pesoCorporal,duracao:O,calorias:R},A);await n.flush();let it=A.filter(xt=>xt.tipo!=="AQUECIMENTO");r.ultimoDebrief={treino:m.letra,duracao:O,volume:V.volume,series:it.length,rpe:y,texto:V.texto,prs:V.prs,data:new Date().toLocaleDateString("pt-BR"),kcal:R,mfit:I(m,A,O,y)};let et=b(m,A,y,r.ultimoDebrief.mfit);n.setSetting("colaMfit",et);for(let xt of et.itens)xt.idItem&&xt.carga!==xt.antes&&t.setCargaFicha(xt.idItem,xt.carga);l(),await n.flush(),r.rpe=null,r.wake&&(r.wake.release().catch(()=>{}),r.wake=null),rf(JSON.stringify(n.exportAll()));let nt=(xt,bt,kt)=>`<div class="bg-[#111] p-5 rounded-2xl border border-neutral-900"><p class="text-3xl font-black ${kt}">${xt}</p><p class="text-[9px] text-neutral-500 font-black uppercase mt-2">${bt}</p></div>`;return f(`<div class="w-full max-w-md max-h-[95vh] overflow-auto text-center">
      <div class="w-24 h-24 rounded-full neon-green-bg flex items-center justify-center text-4xl mb-6 mx-auto">\u2714</div>
      <h2 class="titulo mb-2">Treino <span class="neon-green-text">Finalizado</span></h2><p class="text-xs text-neutral-400 font-bold uppercase tracking-widest mb-8">Dados salvos no aparelho.</p>
      <div class="grid grid-cols-2 gap-4 mb-6">${nt(it.length,"S\xE9ries ok","text-white")}${nt(O,"Minutos","text-blue-500")}${nt(Math.round(V.volume).toLocaleString("pt-BR"),"Kg levantados","neon-red-text")}${nt(R,"Kcal gastas","text-orange-500")}</div>
      <div class="bg-gradient-to-r from-blue-950/40 to-black p-5 rounded-2xl border border-blue-500/20 text-left mb-6"><p class="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-2">\u{1F9E0} ${$(V.titulo)}</p><p class="text-sm text-blue-100 font-bold leading-relaxed border-l-[3px] border-blue-500 pl-3">${$(V.texto)}</p></div>
      <button data-action="cola-abrir" class="btn w-full mb-3 bg-[#2f6db3] text-white !py-4">\u{1F4CB} Passar para o MFIT (passo a passo)</button>
      <div class="flex gap-2"><button data-action="imagens-abrir" class="btn w-2/3 bg-gradient-to-r from-red-800 via-red-600 to-red-900 text-white border border-red-500/50">\u{1F5BC} Imagens do treino</button><button data-action="fechar-home" class="btn-white w-1/3">In\xEDcio</button></div></div>`),Q}function b(m,y,A,O){let R=m.ficha.lista.map(V=>{let Q=y.filter(et=>et.idExercicio===V.idExercicio&&et.tipo!=="AQUECIMENTO");if(!Q.length)return{nome:V.nome,pulado:!0,ok:!1};let it=Math.max(...Q.map(et=>et.carga));return{nome:V.nome,idItem:V.idItemFicha,antes:V.cargaAlvo==null?null:St(V.cargaAlvo),carga:it,reps:Q.map(et=>et.carga===it?`${et.reps}`:`${et.reps} (${et.carga}kg)`).join(" \xB7 "),ok:!1}});return m.ficha.aerobico&&R.push({nome:m.ficha.aerobico.nome,aerobico:m.ficha.aerobico.tempo,ok:!1}),{letra:m.letra,data:new Date().toLocaleDateString("pt-BR"),rpe:A,itens:R,comentario:O}}function x(){let m=n.getSetting("colaMfit",null);if(!m)return v();let y=m.itens.filter(O=>O.ok).length,A=(O,R)=>{let V=O.pulado?'<span class="text-neutral-500">N\xE3o feito hoje \u2014 deixe sem marcar</span>':O.aerobico?`<span class="text-blue-400">Marque o c\xEDrculo \u25CB (${$(O.aerobico)})</span>`:O.antes!==O.carga?`<span class="text-yellow-400 font-black">Toque \u201CEditar\u201D: ${O.antes==null||O.antes===""?"":O.antes+" \u2192 "}${O.carga} kg</span>, depois marque \u25CB`:`<span class="text-green-400">Carga ${O.carga} kg j\xE1 certa \u2014 s\xF3 marque \u25CB</span>`;return`<button data-action="cola-item" data-k="${R}" class="w-full text-left flex gap-3 items-start p-3 mb-2 rounded-xl border ${O.ok?"bg-green-950/30 border-green-900 opacity-60":"bg-[#111] border-neutral-800"}">
        <span class="shrink-0 w-8 h-8 rounded-full border-2 ${O.ok?"neon-green-bg border-green-500":"border-neutral-600 text-neutral-400"} flex items-center justify-center font-black text-sm">${O.ok?"\u2713":R+1}</span>
        <span class="min-w-0"><span class="block font-black text-white text-sm uppercase ${O.ok?"line-through":""}">${$(O.nome)}</span><span class="block text-[11px] mt-0.5">${V}</span>${O.reps?`<span class="block text-[10px] text-neutral-500 mt-0.5">Reps: ${$(O.reps)}</span>`:""}</span></button>`};f(`<div class="bg-[#0a0a0a] w-full max-w-md max-h-[95vh] overflow-auto rounded-t-3xl border-t border-neutral-800 p-5">
      <div class="flex justify-between items-start mb-3"><div><h3 class="titulo !text-2xl">Cola do <span class="text-[#4a8fe0]">MFIT</span></h3><p class="text-[10px] text-neutral-500 font-black uppercase tracking-widest">Treino ${$(m.letra)} \xB7 ${$(m.data)} \xB7 ${y}/${m.itens.length} feitos</p></div><button data-action="fechar" aria-label="Fechar" class="text-neutral-500 bg-neutral-900 w-9 h-9 rounded-full font-black border border-neutral-800 shrink-0">\u2715</button></div>
      <ol class="text-[11px] text-neutral-300 mb-4 space-y-1 bg-[#111] border border-neutral-800 rounded-xl p-3"><li><b>1.</b> No MFIT, abra a ficha <b>${$(m.letra)}</b> e toque <b>INICIAR</b>.</li><li><b>2.</b> Siga a lista na ordem. Toque no item aqui para riscar.</li><li><b>3.</b> Toque <b>Concluir</b>, escolha a avalia\xE7\xE3o mais pr\xF3xima de <b>\u201C${$(m.rpe)}\u201D</b> e cole o coment\xE1rio.</li></ol>
      ${m.itens.map(A).join("")}
      <button data-action="cola-copiar" class="btn w-full mt-2 bg-[#2f6db3] text-white !py-4">Copiar coment\xE1rio</button>
      <button data-action="cola-concluir" class="btn-ghost w-full mt-2">Terminei no MFIT</button></div>`)}function I(m,y,A,O){let R=[`Treino ${m.letra} \u2014 ${new Date().toLocaleDateString("pt-BR")} \u2014 ${A} min \u2014 esfor\xE7o: ${O}`];for(let V of m.ficha.lista){let Q=y.filter(et=>et.idExercicio===V.idExercicio&&et.tipo!=="AQUECIMENTO");if(!Q.length)continue;let it=Math.max(...Q.map(et=>et.carga));R.push(`\u2022 ${V.nome}: ${it}kg${V.cargaAlvo!=null&&it!==St(V.cargaAlvo)?` (ficha: ${V.cargaAlvo}kg)`:""} \u2014 ${Q.map(et=>et.carga===it?et.reps:`${et.reps}@${et.carga}kg`).join(" / ")} reps`)}return R.join(`
`)}let D=(m,y,A="",O="")=>`<label class="block mb-2"><span class="lbl">${y}</span><input id="${m}" class="inp !text-left" value="${$(A)}" ${O}></label>`;function W(m,y){f(`<div class="card w-full max-w-md max-h-[90vh] overflow-auto"><h3 class="font-black mb-3">${y?"Editar":"Novo"} exerc\xEDcio</h3>
      ${y?"":D("f-treino","Ficha (letra)",m)}
      ${D("f-nome","Nome",y?y.nome:"")}
      ${D("f-grupo","Grupo muscular",y?y.grupo:"")}
      ${D("f-sets","S\xE9ries x reps (ex.: 3x8-12)",y?y.sets:"3x10")}
      ${D("f-desc","Descanso (s)",y?y.descanso:"90",'inputmode="numeric"')}
      ${D("f-gif","URL do GIF (opcional)",y?y.gifUrl:"")}
      <div class="grid grid-cols-2 gap-2 mt-3"><button data-action="${y?"salvar-edicao":"salvar-novo"}" data-id="${y?$(y.idItem):""}" class="btn-primary">SALVAR</button><button data-action="fechar" class="btn-ghost">CANCELAR</button></div></div>`)}let G=()=>{let m=y=>(document.getElementById(y)||{}).value||"";return{treino:m("f-treino"),nome:m("f-nome"),grupo:m("f-grupo"),sets:m("f-sets"),descanso:m("f-desc"),gifUrl:m("f-gif")}};function ot(){let m=r.ck||={sono:7,dor:1,estresse:1,humor:3,alimentacao:2},y=(O,R,V)=>`<p class="lbl mb-2">${R}</p><div class="grid grid-cols-${V.length} gap-2 mb-4">${V.map(([Q,it])=>`<button data-action="ck" data-c="${O}" data-v="${Q}" class="h-11 rounded-xl bg-[#050505] border font-black text-xs ${m[O]===Q?"border-red-500 text-white":"border-neutral-800 text-neutral-400"}">${it}</button>`).join("")}</div>`,A=[1,2,3,4,5].map(O=>[O,String(O)]);f(`<div class="bg-[#0a0a0a] w-full max-w-md max-h-[92vh] overflow-auto rounded-t-3xl border-t border-neutral-800 p-5 pb-[max(env(safe-area-inset-bottom),1.25rem)]">
      <div class="w-10 h-1 bg-neutral-700 rounded-full mx-auto mb-4"></div><h3 class="lbl text-center mb-4">Check-in fisiol\xF3gico</h3>
      <p class="lbl mb-2">Sono (h)</p><div class="grid grid-cols-[3.5rem_1fr_3.5rem] gap-2 mb-4"><button data-action="ck" data-c="sono" data-v="${m.sono-.5}" class="h-12 rounded-xl bg-[#111] border border-neutral-800 font-black">\u2212</button><div class="inp !text-2xl flex items-center justify-center">${m.sono}</div><button data-action="ck" data-c="sono" data-v="${m.sono+.5}" class="h-12 rounded-xl bg-[#111] border border-neutral-800 font-black">+</button></div>
      ${y("dor","Dor muscular",A)}${y("estresse","Estresse",A)}${y("humor","Humor",[[1,"\u{1F621}"],[2,"\u{1F61F}"],[3,"\u{1F610}"],[4,"\u{1F642}"],[5,"\u{1F60E}"]])}${y("alimentacao","Alimenta\xE7\xE3o",[[1,"Lixo"],[2,"Normal"],[3,"Limpa"]])}
      <button data-action="salvar-checkin" class="btn-white w-full !py-4">Salvar estado</button></div>`)}function ht(){let m=r.treino&&r.treino.ficha.aerobico&&r.treino.ficha.aerobico.nome||"Corrida";f(`<div class="card w-full max-w-md max-h-[90vh] overflow-auto"><h3 class="font-black mb-3">Cardio</h3>${D("k-tipo","Atividade",m)}${D("k-dist","Dist\xE2ncia (km)","",'inputmode="decimal"')}${D("k-tempo","Tempo (min)","",'inputmode="decimal"')}${D("k-kcal","Calorias","",'inputmode="numeric"')}${D("k-pace","Pace m\xE9dio (ex.: 5:30)","")}<div class="grid grid-cols-2 gap-2 mt-3"><button data-action="salvar-cardio" class="btn-primary">SALVAR</button><button data-action="fechar" class="btn-ghost">CANCELAR</button></div></div>`)}let J=m=>(document.getElementById(m)||{}).value;function pt(m){f(`<div class="card w-full max-w-md max-h-[90vh] overflow-auto"><h3 class="font-black mb-3">Editar cardio</h3>${D("k-tipo","Atividade",m.tipo)}${D("k-data","Data",m.dia,'type="date"')}${D("k-dist","Dist\xE2ncia (km)",m.km||"",'inputmode="decimal"')}${D("k-tempo","Tempo (min)",m.min||"",'inputmode="decimal"')}${D("k-kcal","Calorias",m.kcal||"",'inputmode="numeric"')}${D("k-pace","Pace m\xE9dio (ex.: 5:30)",m.paceMedio||"")}<div class="grid grid-cols-2 gap-2 mt-3"><button data-action="cardio-salvar" data-id="${$(m.id)}" class="btn-primary">SALVAR</button><button data-action="fechar" class="btn-ghost">CANCELAR</button></div></div>`)}function ft(m,y=""){s.value="",s.accept=y,s.onchange=d(async()=>{let A=s.files[0];A&&await m(A)}),s.click()}let vt={tab:m=>yt(m.dataset.tab),sub:m=>{r.sub=m.dataset.v,r.avSel=null,q()},"cargas-aba":m=>{r.cargasAba=m.dataset.v,q()},"cargas-grupo":m=>{r.cargasGrupo=m.dataset.v,q()},"cargas-periodo":m=>{r.cargasPeriodo=Number(m.dataset.v),q()},"mus-periodo":m=>{r.musPeriodo=Number(m.dataset.v),q()},"mus-abrir":m=>{r.musSel=m.dataset.id,q()},"mus-comparar":m=>{let y=m.dataset.id;r.musComp||=[];let A=r.musComp.indexOf(y);if(A>=0)r.musComp.splice(A,1);else if(r.musComp.length<4)r.musComp.push(y);else return h(new Error("Compare at\xE9 4 regi\xF5es."));r.musSel=y,q()},"foto-tirar":()=>{r.foto=null,r.fotoNome=null,r.imagens=[],q()},"imagens-gerar":d(async()=>{let m=t.resumoUltimoTreino();if(!m)return;(r.imagens||[]).forEach(A=>URL.revokeObjectURL(A.url));let y=await Vd(m,r.foto);r.imagens=y.map(({tema:A,blob:O})=>({tema:A,blob:O,url:URL.createObjectURL(O),nomeArq:`workoutpro-${A.id}${r.foto?"-foto":""}.png`})),q()}),"imagem-compartilhar":m=>d(async()=>{let y=r.imagens[+m.dataset.i];y&&await gl(y.blob,y.nomeArq,"Meu treino")})(),"imagens-abrir":()=>{v(),r.tab="progresso",r.sub="imagens",yt("progresso")},"cargas-comp-toggle":m=>{r.cargasComp||=[];let y=m.dataset.k,A=r.cargasComp.indexOf(y);A>=0?r.cargasComp.splice(A,1):r.cargasComp.length<4&&r.cargasComp.push(y),q()},"cardio-editar":m=>{let y=t.listCardio().find(A=>A.id===m.dataset.id);y&&pt(y)},"cardio-salvar":m=>{t.atualizarCardio(m.dataset.id,{tipo:J("k-tipo"),data:J("k-data"),distancia:J("k-dist"),tempo:J("k-tempo"),kcal:J("k-kcal"),paceMedio:J("k-pace")}),v(),q()},"cardio-excluir":async m=>{await _("Apagar este registro de cardio?","Apagar",!0)&&(t.excluirCardio(m.dataset.id),q())},"sessao-excluir":async m=>{await _("Apagar este treino e todas as s\xE9ries dele? N\xE3o d\xE1 para desfazer.","Apagar",!0)&&(t.excluirSessao(m.dataset.id),q())},"checkin-excluir":async m=>{await _("Apagar este check-in?","Apagar",!0)&&(t.excluirCheckin(m.dataset.id),q())},"carga-dia":m=>{r.edDia={k:m.dataset.k,dia:m.dataset.dia,nome:m.dataset.nome},f(Er(r.edDia.nome,r.edDia.dia,t.seriesDoDia(r.edDia.k,r.edDia.dia)))},"series-salvar":d(async()=>{for(let m of t.seriesDoDia(r.edDia.k,r.edDia.dia)){let y=J("ed-c-"+m.id),A=J("ed-r-"+m.id);y!==void 0&&(St(y)!==m.carga||Ot(A)!==m.reps)&&t.editarSerie(m.id,{carga:y.replace(",","."),reps:A})}await n.flush(),v(),q()}),"serie-excluir":d(async m=>{if(!await _("Apagar esta s\xE9rie? N\xE3o d\xE1 para desfazer.","Apagar",!0))return f(Er(r.edDia.nome,r.edDia.dia,t.seriesDoDia(r.edDia.k,r.edDia.dia)));t.excluirSerie(m.dataset.id),await n.flush(),q(),f(Er(r.edDia.nome,r.edDia.dia,t.seriesDoDia(r.edDia.k,r.edDia.dia)))}),"corpo-aba":m=>{r.corpoAba=m.dataset.v,r.avSel=null,q()},"av-abrir":m=>{r.avSel=m.dataset.id,r.avCmp=!1,q()},"av-comparar":m=>{r.avSel=m.dataset.id,r.avCmp=!0,q()},"av-fechar":()=>{r.avSel=null,q()},"av-nova":()=>f(Tr({data:new Date().toISOString().slice(0,10)})),"av-editar":m=>f(Tr(t.listAvaliacoes().find(y=>y.id===m.dataset.id),{id:m.dataset.id})),"av-excluir":async m=>{await _("Excluir esta avalia\xE7\xE3o?","Excluir",!0)&&(t.deleteAvaliacao(m.dataset.id),r.avSel=null,q())},"av-ler":()=>ft(async m=>{f('<div class="card w-full max-w-md text-center"><p id="ocr-msg" class="text-sm">Preparando\u2026</p><div class="h-2 bg-neutral-800 rounded mt-3 overflow-hidden"><div class="h-2 w-1/3 neon-red-bg animate-pulse"></div></div></div>');try{let y=await zu(m,A=>{let O=document.getElementById("ocr-msg");O&&(O.textContent=A)});if(!Object.keys(y.valores).length)throw new Error(y.avisos&&y.avisos[0]||"N\xE3o consegui ler valores neste print.");f(Tr({...y.valores,protocolo:y.protocolo,data:y.data,proxima:y.proxima},{lido:!0,avisos:y.avisos,correcoes:y.correcoes}))}catch(y){v(),h(y)}},"image/*"),"av-salvar":d(m=>{let y=O=>(document.getElementById("av-"+O)||{}).value||"",A={protocolo:y("protocolo"),data:y("data"),proxima:y("proxima")};for(let O of Yl){let R=y(O).replace(",",".");R!==""&&!isNaN(Number(R))&&(A[O]=Number(R))}m.dataset.id&&(A.id=m.dataset.id),t.saveAvaliacao(A),v(),r.sub="corpo",r.corpoAba="lista",r.avSel=null,yt("progresso")}),fechar:()=>v(),"conf-sim":()=>{let m=r.conf;r.conf=null,v(),m&&m(!0)},demo:d(async()=>{await Rl(n),q()}),"fechar-home":()=>{v(),yt("home")},iniciar:async m=>{let y=m.dataset.letra;if(r.treino&&r.treino.letra===y||r.treino&&!await _(`H\xE1 um treino da ficha ${r.treino.letra} em andamento. Descartar e come\xE7ar a ficha ${y}?`,"Trocar",!0))return yt("combate");zt(),l(),re(y)},trocar:()=>M(),"trocar-para":m=>{zt(),l(),v(),re(m.dataset.letra)},equip:m=>k(+m.dataset.i,m.dataset.v),"equip-novo":m=>S(+m.dataset.i),"equip-salvar":m=>{let y=(J("eq-nome")||"").trim();y&&k(+m.dataset.i,y)},"cancelar-treino":async()=>{await _("Descartar este treino? As s\xE9ries registradas ser\xE3o apagadas.","Descartar",!0)&&(zt(),l(),n.flush().catch(()=>{}),yt("home"))},"timer-pular":()=>zt(),"timer-mais":()=>{r.timerFim+=3e4,r.treino&&(r.treino.descansoFim=r.timerFim,c())},hist:m=>lt(m.dataset.nome),rpe:m=>{r.rpe=m.dataset.v,r.fimMin=J("fim-min"),r.fimKcal=ae(Ot(r.fimMin)||1,r.treino.ficha.pesoCorporal,r.rpe),Zt()},"cola-abrir":()=>x(),"cola-item":m=>{let y=n.getSetting("colaMfit",null);if(!y)return;let A=y.itens[+m.dataset.k];A.ok=!A.ok,n.setSetting("colaMfit",y),x(),r.tab==="home"&&q()},"cola-concluir":()=>{n.setSetting("colaMfit",null),v(),q()},"cola-copiar":d(async()=>{let m=n.getSetting("colaMfit",null),y=m&&m.comentario;if(y){try{await navigator.clipboard.writeText(y)}catch{}f(`<div class="card w-full max-w-md"><h3 class="lbl mb-2">Resumo copiado</h3><p class="text-[11px] text-neutral-400 mb-2">Cole no campo "Deixe seu coment\xE1rio aqui" ao concluir o treino no MFIT.</p><textarea class="w-full h-48 bg-[#050505] border border-neutral-800 rounded-xl p-3 text-xs text-white" readonly>${$(y)}</textarea><button data-action="cola-abrir" class="btn-white w-full mt-3">Voltar \xE0 cola</button></div>`)}}),tipo:m=>{let y=Ft(+m.dataset.i,+m.dataset.k);y.tipo=y.tipo==="AQUECIMENTO"?"TRABALHO":"AQUECIMENTO",c(),q()},feito:m=>{let y=+m.dataset.i,A=+m.dataset.k,O=Ft(y,A);O.feito?(O.feito=!1,c(),q()):we(y,A)},serie:m=>Pt(+m.dataset.i,+m.dataset.k),"aj-kg":m=>{let y=+m.dataset.i,A=+m.dataset.k;te(y,A,Ut(Math.max(0,St(Ft(y,A).carga)+St(m.dataset.d)))),c(),q(),Pt(y,A)},"aj-reps":m=>{let y=+m.dataset.i,A=+m.dataset.k,O=Ft(y,A);O.reps=Math.max(0,Ot(O.reps)+Ot(m.dataset.d)),c(),q(),Pt(y,A)},"aj-rir":m=>{let y=+m.dataset.i,A=+m.dataset.k,O=Ft(y,A);O.rir=String(O.rir)===m.dataset.v?"":m.dataset.v,c(),q(),Pt(y,A)},"feito-sheet":m=>{let y=+m.dataset.i,A=+m.dataset.k;Ft(y,A).feito?(v(),q()):we(y,A)},"mais-serie":m=>{let y=+m.dataset.i,A=r.treino.series[r.treino.ficha.lista[y].idExercicio],O=A[A.length-1]||{};A.push({tipo:"TRABALHO",carga:O.carga??"",reps:O.reps??"",rir:"",feito:!1}),c(),q()},"mais-aquec":m=>{let y=r.treino.series[r.treino.ficha.lista[+m.dataset.i].idExercicio],A=y.find(O=>O.tipo!=="AQUECIMENTO");y.unshift({tipo:"AQUECIMENTO",carga:A&&St(A.carga)>0?Ut(Math.round(St(A.carga)/2)):"",reps:12,rir:"",feito:!1}),c(),q()},finalizar:d(ve),"confirmar-fim":d(()=>F()),periodo:m=>{r.periodo=+m.dataset.v,q()},"salvar-peso":()=>{let m=St(J("peso"));if(m<=0)return h(new Error("Informe um peso v\xE1lido."));t.saveBody({peso:m}),q()},"form-checkin":ot,"form-cardio":ht,ck:m=>{r.ck[m.dataset.c]=Math.min(14,Math.max(0,St(m.dataset.v))),ot()},"salvar-checkin":d(async()=>{t.saveCheckin(r.ck),r.ck=null,await n.flush(),v(),q()}),"salvar-cardio":()=>{t.saveCardio({tipo:J("k-tipo"),distancia:J("k-dist"),tempo:J("k-tempo"),kcal:J("k-kcal"),paceMedio:J("k-pace")}),v(),q()},"form-add-ex":m=>W(m.dataset.letra),"form-edit-ex":m=>W("",t.getAdmin().lista.find(y=>y.idItem===m.dataset.id)),"salvar-novo":d(()=>{let m=G();t.addExercicio(m),v(),r.treino&&r.treino.letra===m.treino.toUpperCase().trim()?re(r.treino.letra):q()}),"salvar-edicao":d(m=>{t.updateExercicio({...G(),idItem:m.dataset.id}),v(),q()}),"iniciar-tempo":()=>{r.treino&&!r.treino.inicio&&(r.treino.inicio=Date.now(),c(),q())},"tempo-pausar":()=>{var m;(m=r.treino)!=null&&m.inicio&&!r.treino.pausadoEm&&(r.treino.pausadoEm=Date.now(),c(),q())},"tempo-continuar":()=>{var m;(m=r.treino)!=null&&m.pausadoEm&&(r.treino.pausaAcc=(r.treino.pausaAcc||0)+Date.now()-r.treino.pausadoEm,r.treino.pausadoEm=null,c(),q())},"tempo-zerar":async()=>{!r.treino||!await _("Zerar o cron\xF4metro deste treino? As s\xE9ries marcadas continuam.")||(Object.assign(r.treino,{inicio:null,pausaAcc:0,pausadoEm:null}),c(),q())},"importar-mfit":d(async()=>{await _(`Substituir as fichas ${Object.keys(As).join(", ")} pelas do personal? As atuais ficam arquivadas e o hist\xF3rico \xE9 mantido.`,"Importar")&&(Co(t),await n.flush(),q())}),"del-ex":async m=>{await _("Excluir este exerc\xEDcio da ficha? O hist\xF3rico \xE9 mantido.","Excluir",!0)&&(t.deleteExercicio(m.dataset.id),q())},exportar:d(async()=>{let m=await nf(JSON.stringify(n.exportAll()),`workoutpro-backup-${new Date().toISOString().slice(0,10)}.json`);f(`<div class="card"><p class="text-sm">Backup salvo: ${$(m)}</p><button data-action="fechar" class="btn-ghost w-full mt-3">OK</button></div>`)}),importar:()=>ft(async m=>{let y=n.importAll(JSON.parse(await m.text()),"merge");await n.flush(),f(`<div class="card"><p class="text-sm">${y.added} registros novos importados.</p><button data-action="fechar" class="btn-ghost w-full mt-3">OK</button></div>`),q()}),"importar-legado":()=>f(`<div class="card w-full max-w-md"><h3 class="font-black mb-2">Importar do app antigo</h3><p class="text-xs text-neutral-400 mb-3">Use o JSON gerado por <b>tools/exportar_backup.gs</b>. Aceita tamb\xE9m um CSV de uma aba.</p><button data-action="legado-json" class="btn-primary w-full mb-2">ESCOLHER JSON</button><select id="aba" class="inp mb-2">${Object.keys(Ts).map(m=>`<option>${m}</option>`).join("")}</select><button data-action="legado-csv" class="btn-ghost w-full mb-2">IMPORTAR CSV DA ABA ACIMA</button><button data-action="fechar" class="btn-ghost w-full">CANCELAR</button></div>`),"legado-json":()=>ft(async m=>{let y=Ao(JSON.parse(await m.text())),A=n.importAll(y,"merge");await n.flush(),v(),f(`<div class="card"><p class="text-sm">${A.added} registros importados.</p>${y.avisos.map(O=>`<p class="text-[11px] text-yellow-400 mt-2">\u26A0 ${$(O)}</p>`).join("")}<button data-action="fechar-home" class="btn-ghost w-full mt-3">OK</button></div>`)}),"legado-csv":()=>{let m=J("aba");ft(async y=>{let A=n.importAll(Al(m,await y.text()),"merge");await n.flush(),v(),f(`<div class="card"><p class="text-sm">${A.added} registros importados.</p><button data-action="fechar-home" class="btn-ghost w-full mt-3">OK</button></div>`)})},"apagar-tudo":d(async()=>{await _("Apagar TODOS os dados deste aparelho? Exporte um backup antes.","Apagar",!0)&&await _("Tem certeza? N\xE3o h\xE1 como desfazer.","Apagar tudo",!0)&&(await n.wipe(),r.treino=null,await n.init(),yt("home"))})};return e.addEventListener("click",m=>{let y=m.target.closest("[data-action]");y&&vt[y.dataset.action]&&y.type!=="checkbox"&&vt[y.dataset.action](y)}),e.addEventListener("change",m=>{let y=m.target;y.type==="checkbox"&&vt[y.dataset.action]&&vt[y.dataset.action](y),y.id==="foto-input"&&y.files[0]&&d(async()=>{r.foto=await zd(y.files[0]),r.fotoNome=y.files[0].name,r.imagens=[],q()})()}),document.querySelector("nav").addEventListener("click",m=>{let y=m.target.closest("[data-action]");y&&vt[y.dataset.action](y)}),i.addEventListener("click",m=>{if(m.target===i)return v();let y=m.target.closest("[data-action]");y&&vt[y.dataset.action]&&vt[y.dataset.action](y)}),e.addEventListener("input",m=>{let y=m.target;if(y.hasAttribute("data-busca")){let O=Gt(y.value);e.querySelectorAll("[data-nome-card]").forEach(R=>R.classList.toggle("hidden",!!O&&!Gt(R.dataset.nomeCard).includes(O)));return}let A=y.dataset.f;!A||!r.treino||(A==="equip"?(r.treino.equip||={})[r.treino.ficha.lista[+y.dataset.i].idExercicio]=y.value:Ft(+y.dataset.i,+y.dataset.k)[A]=y.value,c())}),i.addEventListener("input",m=>{let y=m.target,A=y.dataset.sf;if(!A||!r.treino)return;let O=+y.dataset.i,R=+y.dataset.k;A==="carga"?te(O,R,y.value.replace(",",".")):Ft(O,R)[A]=y.value,c(),q()}),window.addEventListener("error",m=>h(m.error||m.message)),window.addEventListener("unhandledrejection",m=>h(m.reason)),{render:q,start(){(n.getSetting("geminiKey")||n.getSetting("geminiOn"))&&(n.setSetting("geminiKey",void 0),n.setSetting("geminiOn",void 0));let m=u();m&&(r.treino=m,r.tab="combate",$t()),q(),m&&m.descansoFim>Date.now()&&Xt((m.descansoFim-Date.now())/1e3),B()},voltar(){return g()?(v(),!0):r.tab!=="home"?(yt("home"),!0):!1}}}var Av="https://edwardmaktub-max.github.io/workoutpro/",bo=n=>typeof n=="string"&&parseInt(n,36)||0;async function of(n=window.WP_VERSAO,t=Av,e=localStorage){if(!t.startsWith("http"))return null;let i=async o=>{let c=await fetch(t+o+"?t="+Date.now(),{cache:"no-store"});if(!c.ok)throw new Error(o+" "+c.status);return c},{v:s}=await(await i("version.json")).json();if(!s||s===e.getItem("wp_upd_ruim")||bo(s)<=bo(n)||bo(s)<=bo(JSON.parse(e.getItem("wp_upd")||"{}").v))return null;let[r,a]=await Promise.all(["app.js","app.css"].map(o=>i(o).then(c=>c.text())));if(r.length<1e3||a.length<1e3)throw new Error("download incompleto");return e.setItem("wp_upd",JSON.stringify({v:s,js:r,css:a})),s}async function Rv(){let n=bl(vl("workoutpro"));await n.init();let t=yr(n),e=af({store:n,svc:t,root:document.getElementById("view"),modalEl:document.getElementById("modal"),fileEl:document.getElementById("file")});e.start(),localStorage.removeItem("wp_upd_tentando"),di()&&of().then(s=>{s&&Cv()}).catch(()=>{}),sf(()=>e.voltar()),document.addEventListener("visibilitychange",()=>{document.hidden&&n.flush().catch(()=>{})});let i=document.getElementById("tela-cheia");if(i&&!di()&&document.fullscreenEnabled){let s=()=>i.classList.toggle("hidden",!!document.fullscreenElement);i.onclick=()=>document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{}),document.addEventListener("fullscreenchange",s),s()}!di()&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("sw.js").catch(()=>{})}function Cv(){let n=document.createElement("div");n.className="fixed top-3 inset-x-3 z-[60] max-w-md mx-auto p-3 rounded-xl bg-blue-950 border border-blue-700 flex items-center gap-3 text-xs font-bold",n.innerHTML='<span class="flex-1">Nova vers\xE3o baixada. Abre sozinha na pr\xF3xima vez, ou agora:</span><button class="btn-primary !py-2">Atualizar</button><button aria-label="Fechar" class="text-neutral-400 px-2">\u2715</button>';let[t,e]=n.querySelectorAll("button");t.onclick=()=>location.reload(),e.onclick=()=>n.remove(),document.body.appendChild(n)}Rv().catch(n=>{document.getElementById("view").textContent="Erro ao iniciar: "+n.message});})();
/*! Bundled license information:

@capacitor/core/dist/index.js:
  (*! Capacitor: https://capacitorjs.com/ - MIT License *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
