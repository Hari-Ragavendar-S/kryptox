"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[12221],{80980:function(f,w,b){let k,A,N,I,S;b.d(w,{EthereumProvider:function(){return e_},OPTIONAL_EVENTS:function(){return ex},OPTIONAL_METHODS:function(){return ey}});var T,O,P,R,$,L,M,U,z,D,j,W,q,G,K,Y,X,Q,et,er,ea,el,eu,eh,eg,ef=b(512),ew=b(76128),em=b(23455),ev=b(25566);let eb=["eth_sendTransaction","personal_sign"],ey=["eth_accounts","eth_requestAccounts","eth_sendRawTransaction","eth_sign","eth_signTransaction","eth_signTypedData","eth_signTypedData_v3","eth_signTypedData_v4","eth_sendTransaction","personal_sign","wallet_switchEthereumChain","wallet_addEthereumChain","wallet_getPermissions","wallet_requestPermissions","wallet_registerOnboarding","wallet_watchAsset","wallet_scanQRCode","wallet_sendCalls","wallet_getCapabilities","wallet_getCallsStatus","wallet_showCallsStatus"],eC=["chainChanged","accountsChanged"],ex=["chainChanged","accountsChanged","message","disconnect","connect"];var eE=Object.defineProperty,ek=Object.defineProperties,eA=Object.getOwnPropertyDescriptors,eN=Object.getOwnPropertySymbols,eI=Object.prototype.hasOwnProperty,eS=Object.prototype.propertyIsEnumerable,da=(f,w,b)=>w in f?eE(f,w,{enumerable:!0,configurable:!0,writable:!0,value:b}):f[w]=b,xr=(f,w)=>{for(var b in w||(w={}))eI.call(w,b)&&da(f,b,w[b]);if(eN)for(var b of eN(w))eS.call(w,b)&&da(f,b,w[b]);return f},Dn=(f,w)=>ek(f,eA(w)),ot=(f,w,b)=>da(f,"symbol"!=typeof w?w+"":w,b);function bo(f){return Number(f[0].split(":")[1])}function vo(f){return`0x${f.toString(16)}`}function L0(f){let{chains:w,optionalChains:b,methods:k,optionalMethods:A,events:N,optionalEvents:I,rpcMap:S}=f;if(!(0,ew.qt8)(w))throw Error("Invalid chains");let T={chains:w,methods:k||eb,events:N||eC,rpcMap:xr({},w.length?{[bo(w)]:S[bo(w)]}:{})},O=N?.filter(f=>!eC.includes(f)),P=k?.filter(f=>!eb.includes(f));if(!b&&!I&&!A&&!(null!=O&&O.length)&&!(null!=P&&P.length))return{required:w.length?T:void 0};let R=O?.length&&P?.length||!b,$={chains:[...new Set(R?T.chains.concat(b||[]):b)],methods:[...new Set(T.methods.concat(null!=A&&A.length?A:ey))],events:[...new Set(T.events.concat(null!=I&&I.length?I:ex))],rpcMap:S};return{required:w.length?T:void 0,optional:b.length?$:void 0}}let ca=class ca{constructor(){ot(this,"events",new ef.EventEmitter),ot(this,"namespace","eip155"),ot(this,"accounts",[]),ot(this,"signer"),ot(this,"chainId",1),ot(this,"modal"),ot(this,"rpc"),ot(this,"STORAGE_KEY","wc@2:ethereum_provider:"),ot(this,"on",(f,w)=>(this.events.on(f,w),this)),ot(this,"once",(f,w)=>(this.events.once(f,w),this)),ot(this,"removeListener",(f,w)=>(this.events.removeListener(f,w),this)),ot(this,"off",(f,w)=>(this.events.off(f,w),this)),ot(this,"parseAccount",f=>this.isCompatibleChainId(f)?this.parseAccountId(f).address:f),this.signer={},this.rpc={}}static async init(f){let w=new ca;return await w.initialize(f),w}async request(f,w){return await this.signer.request(f,this.formatChainId(this.chainId),w)}sendAsync(f,w,b){this.signer.sendAsync(f,w,this.formatChainId(this.chainId),b)}get connected(){return!!this.signer.client&&this.signer.client.core.relayer.connected}get connecting(){return!!this.signer.client&&this.signer.client.core.relayer.connecting}async enable(){return this.session||await this.connect(),await this.request({method:"eth_requestAccounts"})}async connect(f){var w;if(!this.signer.client)throw Error("Provider not initialized. Call init() first");this.loadConnectOpts(f);let{required:b,optional:k}=L0(this.rpc);try{let w=await new Promise(async(w,A)=>{var N,I;this.rpc.showQrModal&&(null==(N=this.modal)||N.open(),null==(I=this.modal)||I.subscribeState(f=>{f.open||this.signer.session||(this.signer.abortPairingAttempt(),A(Error("Connection request reset. Please try again.")))}));let S=null!=f&&f.scopedProperties?{[this.namespace]:f.scopedProperties}:void 0;await this.signer.connect(Dn(xr({namespaces:xr({},b&&{[this.namespace]:b})},k&&{optionalNamespaces:{[this.namespace]:k}}),{pairingTopic:f?.pairingTopic,scopedProperties:S})).then(f=>{w(f)}).catch(f=>{var w;null==(w=this.modal)||w.showErrorMessage("Unable to connect"),A(Error(f.message))})});if(!w)return;let A=(0,ew.guN)(w.namespaces,[this.namespace]);this.setChainIds(this.rpc.chains.length?this.rpc.chains:A),this.setAccounts(A),this.events.emit("connect",{chainId:vo(this.chainId)})}catch(f){throw this.signer.logger.error(f),f}finally{null==(w=this.modal)||w.close()}}async authenticate(f,w){var b;if(!this.signer.client)throw Error("Provider not initialized. Call init() first");this.loadConnectOpts({chains:f?.chains});try{let b=await new Promise(async(b,k)=>{var A,N;this.rpc.showQrModal&&(null==(A=this.modal)||A.open(),null==(N=this.modal)||N.subscribeState(f=>{f.open||this.signer.session||(this.signer.abortPairingAttempt(),k(Error("Connection request reset. Please try again.")))})),await this.signer.authenticate(Dn(xr({},f),{chains:this.rpc.chains}),w).then(f=>{b(f)}).catch(f=>{var w;null==(w=this.modal)||w.showErrorMessage("Unable to connect"),k(Error(f.message))})}),k=b.session;if(k){let f=(0,ew.guN)(k.namespaces,[this.namespace]);this.setChainIds(this.rpc.chains.length?this.rpc.chains:f),this.setAccounts(f),this.events.emit("connect",{chainId:vo(this.chainId)})}return b}catch(f){throw this.signer.logger.error(f),f}finally{null==(b=this.modal)||b.close()}}async disconnect(){this.session&&await this.signer.disconnect(),this.reset()}get isWalletConnect(){return!0}get session(){return this.signer.session}registerEventListeners(){this.signer.on("session_event",f=>{let{params:w}=f,{event:b}=w;"accountsChanged"===b.name?(this.accounts=this.parseAccounts(b.data),this.events.emit("accountsChanged",this.accounts)):"chainChanged"===b.name?this.setChainId(this.formatChainId(b.data)):this.events.emit(b.name,b.data),this.events.emit("session_event",f)}),this.signer.on("accountsChanged",f=>{this.accounts=this.parseAccounts(f),this.events.emit("accountsChanged",this.accounts)}),this.signer.on("chainChanged",f=>{let w=parseInt(f);this.chainId=w,this.events.emit("chainChanged",vo(this.chainId)),this.persist()}),this.signer.on("session_update",f=>{this.events.emit("session_update",f)}),this.signer.on("session_delete",f=>{this.reset(),this.events.emit("session_delete",f),this.events.emit("disconnect",Dn(xr({},(0,ew.D6H)("USER_DISCONNECTED")),{data:f.topic,name:"USER_DISCONNECTED"}))}),this.signer.on("display_uri",f=>{this.events.emit("display_uri",f)})}switchEthereumChain(f){this.request({method:"wallet_switchEthereumChain",params:[{chainId:f.toString(16)}]})}isCompatibleChainId(f){return"string"==typeof f&&f.startsWith(`${this.namespace}:`)}formatChainId(f){return`${this.namespace}:${f}`}parseChainId(f){return Number(f.split(":")[1])}setChainIds(f){let w=f.filter(f=>this.isCompatibleChainId(f)).map(f=>this.parseChainId(f));w.length&&(this.chainId=w[0],this.events.emit("chainChanged",vo(this.chainId)),this.persist())}setChainId(f){if(this.isCompatibleChainId(f)){let w=this.parseChainId(f);this.chainId=w,this.switchEthereumChain(w)}}parseAccountId(f){let[w,b,k]=f.split(":");return{chainId:`${w}:${b}`,address:k}}setAccounts(f){this.accounts=f.filter(f=>this.parseChainId(this.parseAccountId(f).chainId)===this.chainId).map(f=>this.parseAccountId(f).address),this.events.emit("accountsChanged",this.accounts)}getRpcConfig(f){var w,b;let k=null!=(w=f?.chains)?w:[],A=null!=(b=f?.optionalChains)?b:[],N=k.concat(A);if(!N.length)throw Error("No chains specified in either `chains` or `optionalChains`");let I=k.length?f?.methods||eb:[],S=k.length?f?.events||eC:[],T=f?.optionalMethods||[],O=f?.optionalEvents||[],P=f?.rpcMap||this.buildRpcMap(N,f.projectId),R=f?.qrModalOptions||void 0;return{chains:k?.map(f=>this.formatChainId(f)),optionalChains:A.map(f=>this.formatChainId(f)),methods:I,events:S,optionalMethods:T,optionalEvents:O,rpcMap:P,showQrModal:!!(null!=f&&f.showQrModal),qrModalOptions:R,projectId:f.projectId,metadata:f.metadata}}buildRpcMap(f,w){let b={};return f.forEach(f=>{b[f]=this.getRpcUrl(f,w)}),b}async initialize(f){if(this.rpc=this.getRpcConfig(f),this.chainId=this.rpc.chains.length?bo(this.rpc.chains):bo(this.rpc.optionalChains),this.signer=await em.k.init({projectId:this.rpc.projectId,metadata:this.rpc.metadata,disableProviderPing:f.disableProviderPing,relayUrl:f.relayUrl,storage:f.storage,storageOptions:f.storageOptions,customStoragePrefix:f.customStoragePrefix,telemetryEnabled:f.telemetryEnabled,logger:f.logger}),this.registerEventListeners(),await this.loadPersistedSession(),this.rpc.showQrModal){let f;try{let{createAppKit:w}=await Promise.resolve().then(function(){return oE}),{convertWCMToAppKitOptions:b}=await Promise.resolve().then(function(){return oT}),k=b(Dn(xr({},this.rpc.qrModalOptions),{chains:[...new Set([...this.rpc.chains,...this.rpc.optionalChains])],metadata:this.rpc.metadata,projectId:this.rpc.projectId}));if(!k.networks.length)throw Error("No networks found for WalletConnect\xb7");f=w(Dn(xr({},k),{universalProvider:this.signer,manualWCControl:!0}))}catch{throw Error("To use QR modal, please install @reown/appkit package")}if(f)try{this.modal=f}catch(f){throw this.signer.logger.error(f),Error("Could not generate WalletConnectModal Instance")}}}loadConnectOpts(f){if(!f)return;let{chains:w,optionalChains:b,rpcMap:k}=f;w&&(0,ew.qt8)(w)&&(this.rpc.chains=w.map(f=>this.formatChainId(f)),w.forEach(f=>{this.rpc.rpcMap[f]=k?.[f]||this.getRpcUrl(f)})),b&&(0,ew.qt8)(b)&&(this.rpc.optionalChains=[],this.rpc.optionalChains=b?.map(f=>this.formatChainId(f)),b.forEach(f=>{this.rpc.rpcMap[f]=k?.[f]||this.getRpcUrl(f)}))}getRpcUrl(f,w){var b;return(null==(b=this.rpc.rpcMap)?void 0:b[f])||`https://rpc.walletconnect.org/v1/?chainId=eip155:${f}&projectId=${w||this.rpc.projectId}`}async loadPersistedSession(){if(this.session)try{let f=await this.signer.client.core.storage.getItem(`${this.STORAGE_KEY}/chainId`),w=this.session.namespaces[`${this.namespace}:${f}`]?this.session.namespaces[`${this.namespace}:${f}`]:this.session.namespaces[this.namespace];this.setChainIds(f?[this.formatChainId(f)]:w?.accounts),this.setAccounts(w?.accounts)}catch(f){this.signer.logger.error("Failed to load persisted session, clearing state..."),this.signer.logger.error(f),await this.disconnect().catch(f=>this.signer.logger.warn(f))}}reset(){this.chainId=1,this.accounts=[]}persist(){this.session&&this.signer.client.core.storage.setItem(`${this.STORAGE_KEY}/chainId`,this.chainId)}parseAccounts(f){return"string"==typeof f||f instanceof String?[this.parseAccount(f)]:f.map(f=>this.parseAccount(f))}};let e_=ca;"u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof b.g?b.g:"u">typeof self&&self;var eT={exports:{}};eT.exports=(T="millisecond",O="second",P="minute",R="hour",$="week",L="month",M="quarter",U="year",z="date",D="Invalid Date",j=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,W=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,q=function(f,w,b){var k=String(f);return!k||k.length>=w?f:""+Array(w+1-k.length).join(b)+f},(K={})[G="en"]={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(f){var w=["th","st","nd","rd"],b=f%100;return"["+f+(w[(b-20)%10]||w[b]||"th")+"]"}},Y="$isDayjsObject",X=function(f){return f instanceof ea||!(!f||!f[Y])},Q=function _(f,w,b){var k;if(!f)return G;if("string"==typeof f){var A=f.toLowerCase();K[A]&&(k=A),w&&(K[A]=w,k=A);var N=f.split("-");if(!k&&N.length>1)return _(N[0])}else{var I=f.name;K[I]=f,k=I}return!b&&k&&(G=k),k||!b&&G},et=function(f,w){if(X(f))return f.clone();var b="object"==typeof w?w:{};return b.date=f,b.args=arguments,new ea(b)},(er={s:q,z:function(f){var w=-f.utcOffset(),b=Math.abs(w);return(w<=0?"+":"-")+q(Math.floor(b/60),2,"0")+":"+q(b%60,2,"0")},m:function _(f,w){if(f.date()<w.date())return-_(w,f);var b=12*(w.year()-f.year())+(w.month()-f.month()),k=f.clone().add(b,L),A=w-k<0,N=f.clone().add(b+(A?-1:1),L);return+(-(b+(w-k)/(A?k-N:N-k))||0)},a:function(f){return f<0?Math.ceil(f)||0:Math.floor(f)},p:function(f){return({M:L,y:U,w:$,d:"day",D:z,h:R,m:P,s:O,ms:T,Q:M})[f]||String(f||"").toLowerCase().replace(/s$/,"")},u:function(f){return void 0===f}}).l=Q,er.i=X,er.w=function(f,w){return et(f,{locale:w.$L,utc:w.$u,x:w.$x,$offset:w.$offset})},el=(ea=function(){function _(f){this.$L=Q(f.locale,null,!0),this.parse(f),this.$x=this.$x||f.x||{},this[Y]=!0}var f=_.prototype;return f.parse=function(f){this.$d=function(f){var w=f.date,b=f.utc;if(null===w)return new Date(NaN);if(er.u(w))return new Date;if(w instanceof Date)return new Date(w);if("string"==typeof w&&!/Z$/i.test(w)){var k=w.match(j);if(k){var A=k[2]-1||0,N=(k[7]||"0").substring(0,3);return b?new Date(Date.UTC(k[1],A,k[3]||1,k[4]||0,k[5]||0,k[6]||0,N)):new Date(k[1],A,k[3]||1,k[4]||0,k[5]||0,k[6]||0,N)}}return new Date(w)}(f),this.init()},f.init=function(){var f=this.$d;this.$y=f.getFullYear(),this.$M=f.getMonth(),this.$D=f.getDate(),this.$W=f.getDay(),this.$H=f.getHours(),this.$m=f.getMinutes(),this.$s=f.getSeconds(),this.$ms=f.getMilliseconds()},f.$utils=function(){return er},f.isValid=function(){return this.$d.toString()!==D},f.isSame=function(f,w){var b=et(f);return this.startOf(w)<=b&&b<=this.endOf(w)},f.isAfter=function(f,w){return et(f)<this.startOf(w)},f.isBefore=function(f,w){return this.endOf(w)<et(f)},f.$g=function(f,w,b){return er.u(f)?this[w]:this.set(b,f)},f.unix=function(){return Math.floor(this.valueOf()/1e3)},f.valueOf=function(){return this.$d.getTime()},f.startOf=function(f,w){var b=this,k=!!er.u(w)||w,A=er.p(f),ae=function(f,w){var A=er.w(b.$u?Date.UTC(b.$y,w,f):new Date(b.$y,w,f),b);return k?A:A.endOf("day")},fe=function(f,w){return er.w(b.toDate()[f].apply(b.toDate("s"),(k?[0,0,0,0]:[23,59,59,999]).slice(w)),b)},N=this.$W,I=this.$M,S=this.$D,T="set"+(this.$u?"UTC":"");switch(A){case U:return k?ae(1,0):ae(31,11);case L:return k?ae(1,I):ae(0,I+1);case $:var M=this.$locale().weekStart||0,D=(N<M?N+7:N)-M;return ae(k?S-D:S+(6-D),I);case"day":case z:return fe(T+"Hours",0);case R:return fe(T+"Minutes",1);case P:return fe(T+"Seconds",2);case O:return fe(T+"Milliseconds",3);default:return this.clone()}},f.endOf=function(f){return this.startOf(f,!1)},f.$set=function(f,w){var b,k=er.p(f),A="set"+(this.$u?"UTC":""),N=((b={}).day=A+"Date",b[z]=A+"Date",b[L]=A+"Month",b[U]=A+"FullYear",b[R]=A+"Hours",b[P]=A+"Minutes",b[O]=A+"Seconds",b[T]=A+"Milliseconds",b)[k],I="day"===k?this.$D+(w-this.$W):w;if(k===L||k===U){var S=this.clone().set(z,1);S.$d[N](I),S.init(),this.$d=S.set(z,Math.min(this.$D,S.daysInMonth())).$d}else N&&this.$d[N](I);return this.init(),this},f.set=function(f,w){return this.clone().$set(f,w)},f.get=function(f){return this[er.p(f)]()},f.add=function(f,w){var b,k=this;f=Number(f);var A=er.p(w),ae=function(w){var b=et(k);return er.w(b.date(b.date()+Math.round(w*f)),k)};if(A===L)return this.set(L,this.$M+f);if(A===U)return this.set(U,this.$y+f);if("day"===A)return ae(1);if(A===$)return ae(7);var N=((b={})[P]=6e4,b[R]=36e5,b[O]=1e3,b)[A]||1,I=this.$d.getTime()+f*N;return er.w(I,this)},f.subtract=function(f,w){return this.add(-1*f,w)},f.format=function(f){var w=this,b=this.$locale();if(!this.isValid())return b.invalidDate||D;var k=f||"YYYY-MM-DDTHH:mm:ssZ",A=er.z(this),N=this.$H,I=this.$m,S=this.$M,T=b.weekdays,O=b.months,P=b.meridiem,yt=function(f,b,A,N){return f&&(f[b]||f(w,k))||A[b].slice(0,N)},nt=function(f){return er.s(N%12||12,f,"0")},R=P||function(f,w,b){var k=f<12?"AM":"PM";return b?k.toLowerCase():k};return k.replace(W,function(f,k){return k||function(f){switch(f){case"YY":return String(w.$y).slice(-2);case"YYYY":return er.s(w.$y,4,"0");case"M":return S+1;case"MM":return er.s(S+1,2,"0");case"MMM":return yt(b.monthsShort,S,O,3);case"MMMM":return yt(O,S);case"D":return w.$D;case"DD":return er.s(w.$D,2,"0");case"d":return String(w.$W);case"dd":return yt(b.weekdaysMin,w.$W,T,2);case"ddd":return yt(b.weekdaysShort,w.$W,T,3);case"dddd":return T[w.$W];case"H":return String(N);case"HH":return er.s(N,2,"0");case"h":return nt(1);case"hh":return nt(2);case"a":return R(N,I,!0);case"A":return R(N,I,!1);case"m":return String(I);case"mm":return er.s(I,2,"0");case"s":return String(w.$s);case"ss":return er.s(w.$s,2,"0");case"SSS":return er.s(w.$ms,3,"0");case"Z":return A}return null}(f)||A.replace(":","")})},f.utcOffset=function(){return-(15*Math.round(this.$d.getTimezoneOffset()/15))},f.diff=function(f,w,b){var k,A=this,N=er.p(w),I=et(f),S=(I.utcOffset()-this.utcOffset())*6e4,T=this-I,ke=function(){return er.m(A,I)};switch(N){case U:k=ke()/12;break;case L:k=ke();break;case M:k=ke()/3;break;case $:k=(T-S)/6048e5;break;case"day":k=(T-S)/864e5;break;case R:k=T/36e5;break;case P:k=T/6e4;break;case O:k=T/1e3;break;default:k=T}return b?k:er.a(k)},f.daysInMonth=function(){return this.endOf(L).$D},f.$locale=function(){return K[this.$L]},f.locale=function(f,w){if(!f)return this.$L;var b=this.clone(),k=Q(f,w,!0);return k&&(b.$L=k),b},f.clone=function(){return er.w(this.$d,this)},f.toDate=function(){return new Date(this.valueOf())},f.toJSON=function(){return this.isValid()?this.toISOString():null},f.toISOString=function(){return this.$d.toISOString()},f.toString=function(){return this.$d.toUTCString()},_}()).prototype,et.prototype=el,[["$ms",T],["$s",O],["$m",P],["$H",R],["$W","day"],["$M",L],["$y",U],["$D",z]].forEach(function(f){el[f[1]]=function(w){return this.$g(w,f[0],f[1])}}),et.extend=function(f,w){return f.$i||(f(w,ea,et),f.$i=!0),et},et.locale=Q,et.isDayjs=X,et.unix=function(f){return et(1e3*f)},et.en=K[G],et.Ls=K,et.p={},et);var eO=eT.exports,eP={exports:{}};eP.exports={name:"en",weekdays:"Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),months:"January_February_March_April_May_June_July_August_September_October_November_December".split("_"),ordinal:function(f){var w=["th","st","nd","rd"],b=f%100;return"["+f+(w[(b-20)%10]||w[b]||"th")+"]"}};var eR=eP.exports,e$={exports:{}};e$.exports=function(f,w,b){f=f||{};var k=w.prototype,A={future:"in %s",past:"%s ago",s:"a few seconds",m:"a minute",mm:"%d minutes",h:"an hour",hh:"%d hours",d:"a day",dd:"%d days",M:"a month",MM:"%d months",y:"a year",yy:"%d years"};function a(f,w,b,A){return k.fromToBase(f,w,b,A)}b.en.relativeTime=A,k.fromToBase=function(w,k,N,I,S){for(var T,O,P,R=N.$locale().relativeTime||A,$=f.thresholds||[{l:"s",r:44,d:"second"},{l:"m",r:89},{l:"mm",r:44,d:"minute"},{l:"h",r:89},{l:"hh",r:21,d:"hour"},{l:"d",r:35},{l:"dd",r:25,d:"day"},{l:"M",r:45},{l:"MM",r:10,d:"month"},{l:"y",r:17},{l:"yy",d:"year"}],L=$.length,M=0;M<L;M+=1){var U=$[M];U.d&&(T=I?b(w).diff(N,U.d,!0):N.diff(w,U.d,!0));var z=(f.rounding||Math.round)(Math.abs(T));if(P=T>0,z<=U.r||!U.r){z<=1&&M>0&&(U=$[M-1]);var D=R[U.l];S&&(z=S(""+z)),O="string"==typeof D?D.replace("%d",z):D(z,k,U.l,P);break}}if(k)return O;var j=P?R.future:R.past;return"function"==typeof j?j(O):j.replace("%s",O)},k.to=function(f,w){return a(f,w,this,!0)},k.from=function(f,w){return a(f,w,this)};var c=function(f){return f.$u?b.utc():b()};k.toNow=function(f){return this.to(c(this),f)},k.fromNow=function(f){return this.from(c(this),f)}};var eL=e$.exports,eB={exports:{}};eB.exports=function(f,w,b){b.updateLocale=function(f,w){var k=b.Ls[f];if(k)return(w?Object.keys(w):[]).forEach(function(f){k[f]=w[f]}),k}};var eM=eB.exports;eO.extend(eL),eO.extend(eM);let eU={...eR,name:"en-web3-modal",relativeTime:{future:"in %s",past:"%s ago",s:"%d sec",m:"1 min",mm:"%d min",h:"1 hr",hh:"%d hrs",d:"1 d",dd:"%d d",M:"1 mo",MM:"%d mo",y:"1 yr",yy:"%d yr"}};eO.locale("en-web3-modal",eU);var ez="[big.js] ",eD=ez+"Invalid ",ej=eD+"decimal places",eW=eD+"rounding mode",eH=ez+"Division by zero",eF={},eV=void 0,eZ=/^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;function dl(){function t(f){if(!(this instanceof t))return f===eV?dl():new t(f);if(f instanceof t)this.s=f.s,this.e=f.e,this.c=f.c.slice();else{if("string"!=typeof f){if(!0===t.strict&&"bigint"!=typeof f)throw TypeError(eD+"value");f=0===f&&1/f<0?"-0":String(f)}K0(this,f)}this.constructor=t}return t.prototype=eF,t.DP=20,t.RM=1,t.NE=-7,t.PE=21,t.strict=!1,t.roundDown=0,t.roundHalfUp=1,t.roundHalfEven=2,t.roundUp=3,t}function K0(f,w){var b,k,A;if(!eZ.test(w))throw Error(eD+"number");for(f.s="-"==w.charAt(0)?(w=w.slice(1),-1):1,(b=w.indexOf("."))>-1&&(w=w.replace(".","")),(k=w.search(/e/i))>0?(b<0&&(b=k),b+=+w.slice(k+1),w=w.substring(0,k)):b<0&&(b=w.length),A=w.length,k=0;k<A&&"0"==w.charAt(k);)++k;if(k==A)f.c=[f.e=0];else{for(;A>0&&"0"==w.charAt(--A););for(f.e=b-k-1,f.c=[],b=0;k<=A;)f.c[b++]=+w.charAt(k++)}return f}function Sr(f,w,b,k){var A=f.c;if(b===eV&&(b=f.constructor.RM),0!==b&&1!==b&&2!==b&&3!==b)throw Error(eW);if(w<1)k=3===b&&(k||!!A[0])||0===w&&(1===b&&A[0]>=5||2===b&&(A[0]>5||5===A[0]&&(k||A[1]!==eV))),A.length=1,k?(f.e=f.e-w+1,A[0]=1):A[0]=f.e=0;else if(w<A.length){if(k=1===b&&A[w]>=5||2===b&&(A[w]>5||5===A[w]&&(k||A[w+1]!==eV||1&A[w-1]))||3===b&&(k||!!A[0]),A.length=w,k){for(;++A[--w]>9;)if(A[w]=0,0===w){++f.e,A.unshift(1);break}}for(w=A.length;!A[--w];)A.pop()}return f}function _r(f,w,b){var k=f.e,A=f.c.join(""),N=A.length;if(w)A=A.charAt(0)+(N>1?"."+A.slice(1):"")+(k<0?"e":"e+")+k;else if(k<0){for(;++k;)A="0"+A;A="0."+A}else if(k>0){if(++k>N)for(k-=N;k--;)A+="0";else k<N&&(A=A.slice(0,k)+"."+A.slice(k))}else N>1&&(A=A.charAt(0)+"."+A.slice(1));return f.s<0&&b?"-"+A:A}eF.abs=function(){var f=new this.constructor(this);return f.s=1,f},eF.cmp=function(f){var w,b=this.c,k=(f=new this.constructor(f)).c,A=this.s,N=f.s,I=this.e,S=f.e;if(!b[0]||!k[0])return b[0]?A:k[0]?-N:0;if(A!=N)return A;if(w=A<0,I!=S)return I>S^w?1:-1;for(N=(I=b.length)<(S=k.length)?I:S,A=-1;++A<N;)if(b[A]!=k[A])return b[A]>k[A]^w?1:-1;return I==S?0:I>S^w?1:-1},eF.div=function(f){var w=this.constructor,b=this.c,k=(f=new w(f)).c,A=this.s==f.s?1:-1,N=w.DP;if(N!==~~N||N<0||N>1e6)throw Error(ej);if(!k[0])throw Error(eH);if(!b[0])return f.s=A,f.c=[f.e=0],f;var I,S,T,O,P,R=k.slice(),$=I=k.length,L=b.length,M=b.slice(0,I),U=M.length,z=f,D=z.c=[],j=0,W=N+(z.e=this.e-f.e)+1;for(z.s=A,A=W<0?0:W,R.unshift(0);U++<I;)M.push(0);do{for(T=0;T<10;T++){if(I!=(U=M.length))O=I>U?1:-1;else for(P=-1,O=0;++P<I;)if(k[P]!=M[P]){O=k[P]>M[P]?1:-1;break}if(O<0){for(S=U==I?k:R;U;){if(M[--U]<S[U]){for(P=U;P&&!M[--P];)M[P]=9;--M[P],M[U]+=10}M[U]-=S[U]}for(;!M[0];)M.shift()}else break}D[j++]=O?T:++T,M[0]&&O?M[U]=b[$]||0:M=[b[$]]}while(($++<L||M[0]!==eV)&&A--);return!D[0]&&1!=j&&(D.shift(),z.e--,W--),j>W&&Sr(z,W,w.RM,M[0]!==eV),z},eF.eq=function(f){return 0===this.cmp(f)},eF.gt=function(f){return this.cmp(f)>0},eF.gte=function(f){return this.cmp(f)>-1},eF.lt=function(f){return 0>this.cmp(f)},eF.lte=function(f){return 1>this.cmp(f)},eF.minus=eF.sub=function(f){var w,b,k,A,N=this.constructor,I=this.s,S=(f=new N(f)).s;if(I!=S)return f.s=-S,this.plus(f);var T=this.c.slice(),O=this.e,P=f.c,R=f.e;if(!T[0]||!P[0])return P[0]?f.s=-S:T[0]?f=new N(this):f.s=1,f;if(I=O-R){for((A=I<0)?(I=-I,k=T):(R=O,k=P),k.reverse(),S=I;S--;)k.push(0);k.reverse()}else for(b=((A=T.length<P.length)?T:P).length,I=S=0;S<b;S++)if(T[S]!=P[S]){A=T[S]<P[S];break}if(A&&(k=T,T=P,P=k,f.s=-f.s),(S=(b=P.length)-(w=T.length))>0)for(;S--;)T[w++]=0;for(S=w;b>I;){if(T[--b]<P[b]){for(w=b;w&&!T[--w];)T[w]=9;--T[w],T[b]+=10}T[b]-=P[b]}for(;0===T[--S];)T.pop();for(;0===T[0];)T.shift(),--R;return T[0]||(f.s=1,T=[R=0]),f.c=T,f.e=R,f},eF.mod=function(f){var w,b=this,k=b.constructor,A=b.s,N=(f=new k(f)).s;if(!f.c[0])throw Error(eH);return b.s=f.s=1,w=1==f.cmp(b),b.s=A,f.s=N,w?new k(b):(A=k.DP,N=k.RM,k.DP=k.RM=0,b=b.div(f),k.DP=A,k.RM=N,this.minus(b.times(f)))},eF.neg=function(){var f=new this.constructor(this);return f.s=-f.s,f},eF.plus=eF.add=function(f){var w,b,k,A=this.constructor;if(f=new A(f),this.s!=f.s)return f.s=-f.s,this.minus(f);var N=this.e,I=this.c,S=f.e,T=f.c;if(!I[0]||!T[0])return T[0]||(I[0]?f=new A(this):f.s=this.s),f;if(I=I.slice(),w=N-S){for(w>0?(S=N,k=T):(w=-w,k=I),k.reverse();w--;)k.push(0);k.reverse()}for(I.length-T.length<0&&(k=T,T=I,I=k),w=T.length,b=0;w;I[w]%=10)b=(I[--w]=I[w]+T[w]+b)/10|0;for(b&&(I.unshift(b),++S),w=I.length;0===I[--w];)I.pop();return f.c=I,f.e=S,f},eF.pow=function(f){var w=this,b=new w.constructor("1"),k=b,A=f<0;if(f!==~~f||f<-1e6||f>1e6)throw Error(eD+"exponent");for(A&&(f=-f);1&f&&(k=k.times(w)),f>>=1;)w=w.times(w);return A?b.div(k):k},eF.prec=function(f,w){if(f!==~~f||f<1||f>1e6)throw Error(eD+"precision");return Sr(new this.constructor(this),f,w)},eF.round=function(f,w){if(f===eV)f=0;else if(f!==~~f||f<-1e6||f>1e6)throw Error(ej);return Sr(new this.constructor(this),f+this.e+1,w)},eF.sqrt=function(){var f,w,b,k=this.constructor,A=this.s,N=this.e,I=new k("0.5");if(!this.c[0])return new k(this);if(A<0)throw Error(ez+"No square root");0===(A=Math.sqrt(+_r(this,!0,!0)))||A===1/0?((w=this.c.join("")).length+N&1||(w+="0"),N=((N+1)/2|0)-(N<0||1&N),f=new k(((A=Math.sqrt(w))==1/0?"5e":(A=A.toExponential()).slice(0,A.indexOf("e")+1))+N)):f=new k(A+""),N=f.e+(k.DP+=4);do b=f,f=I.times(b.plus(this.div(b)));while(b.c.slice(0,N).join("")!==f.c.slice(0,N).join(""));return Sr(f,(k.DP-=4)+f.e+1,k.RM)},eF.times=eF.mul=function(f){var w,b=this.constructor,k=this.c,A=(f=new b(f)).c,N=k.length,I=A.length,S=this.e,T=f.e;if(f.s=this.s==f.s?1:-1,!k[0]||!A[0])return f.c=[f.e=0],f;for(f.e=S+T,N<I&&(w=k,k=A,A=w,T=N,N=I,I=T),w=Array(T=N+I);T--;)w[T]=0;for(S=I;S--;){for(I=0,T=N+S;T>S;)I=w[T]+A[S]*k[T-S-1]+I,w[T--]=I%10,I=I/10|0;w[T]=I}for(I?++f.e:w.shift(),S=w.length;!w[--S];)w.pop();return f.c=w,f},eF.toExponential=function(f,w){var b=this,k=b.c[0];if(f!==eV){if(f!==~~f||f<0||f>1e6)throw Error(ej);for(b=Sr(new b.constructor(b),++f,w);b.c.length<f;)b.c.push(0)}return _r(b,!0,!!k)},eF.toFixed=function(f,w){var b=this,k=b.c[0];if(f!==eV){if(f!==~~f||f<0||f>1e6)throw Error(ej);for(b=Sr(new b.constructor(b),f+b.e+1,w),f=f+b.e+1;b.c.length<f;)b.c.push(0)}return _r(b,!1,!!k)},eF[Symbol.for("nodejs.util.inspect.custom")]=eF.toJSON=eF.toString=function(){var f=this.constructor;return _r(this,this.e<=f.NE||this.e>=f.PE,!!this.c[0])},eF.toNumber=function(){var f=+_r(this,!0,!0);if(!0===this.constructor.strict&&!this.eq(f.toString()))throw Error(ez+"Imprecise conversion");return f},eF.toPrecision=function(f,w){var b=this,k=b.constructor,A=b.c[0];if(f!==eV){if(f!==~~f||f<1||f>1e6)throw Error(eD+"precision");for(b=Sr(new k(b),f,w);b.c.length<f;)b.c.push(0)}return _r(b,f<=b.e||b.e<=k.NE||b.e>=k.PE,!!A)},eF.valueOf=function(){var f=this.constructor;if(!0===f.strict)throw Error(ez+"valueOf disallowed");return _r(this,this.e<=f.NE||this.e>=f.PE,!0)};var eq=dl();let eG={bigNumber:f=>new eq(f||0),multiply(f,w){if(void 0===f||void 0===w)return new eq(0);let b=new eq(f),k=new eq(w);return b.times(k)},formatNumberToLocalString:(f,w=2)=>void 0===f?"0.00":"number"==typeof f?f.toLocaleString("en-US",{maximumFractionDigits:w,minimumFractionDigits:w}):parseFloat(f).toLocaleString("en-US",{maximumFractionDigits:w,minimumFractionDigits:w}),parseLocalStringToNumber:f=>void 0===f?0:parseFloat(f.replace(/,/gu,""))},eK=[{type:"function",name:"transfer",stateMutability:"nonpayable",inputs:[{name:"_to",type:"address"},{name:"_value",type:"uint256"}],outputs:[{name:"",type:"bool"}]},{type:"function",name:"transferFrom",stateMutability:"nonpayable",inputs:[{name:"_from",type:"address"},{name:"_to",type:"address"},{name:"_value",type:"uint256"}],outputs:[{name:"",type:"bool"}]}],eY=[{type:"function",name:"approve",stateMutability:"nonpayable",inputs:[{name:"spender",type:"address"},{name:"amount",type:"uint256"}],outputs:[{type:"bool"}]}],eJ=[{type:"function",name:"transfer",stateMutability:"nonpayable",inputs:[{name:"recipient",type:"address"},{name:"amount",type:"uint256"}],outputs:[]},{type:"function",name:"transferFrom",stateMutability:"nonpayable",inputs:[{name:"sender",type:"address"},{name:"recipient",type:"address"},{name:"amount",type:"uint256"}],outputs:[{name:"",type:"bool"}]}],eX={BLOCKCHAIN_API_RPC_URL:"https://rpc.walletconnect.org",PULSE_API_URL:"https://pulse.walletconnect.org",W3M_API_URL:"https://api.web3modal.org",CONNECTOR_ID:{WALLET_CONNECT:"walletConnect",INJECTED:"injected",WALLET_STANDARD:"announced",COINBASE:"coinbaseWallet",COINBASE_SDK:"coinbaseWalletSDK",SAFE:"safe",LEDGER:"ledger",OKX:"okx",EIP6963:"eip6963",AUTH:"ID_AUTH"},CONNECTOR_NAMES:{AUTH:"Auth"},AUTH_CONNECTOR_SUPPORTED_CHAINS:["eip155","solana"],CHAIN:{EVM:"eip155",SOLANA:"solana",POLKADOT:"polkadot",BITCOIN:"bip122"},CHAIN_NAME_MAP:{eip155:"EVM Networks",solana:"Solana",polkadot:"Polkadot",bip122:"Bitcoin"},USDT_CONTRACT_ADDRESSES:["0xdac17f958d2ee523a2206206994597c13d831ec7","0xc2132d05d31c914a87c6611c10748aeb04b58e8f","0x9702230a8ea53601f5cd2dc00fdbc13d4df4a8c7","0x919C1c267BC06a7039e03fcc2eF738525769109c","0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e","0x55d398326f99059fF775485246999027B3197955","0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9"],HTTP_STATUS_CODES:{SERVICE_UNAVAILABLE:503,FORBIDDEN:403},UNSUPPORTED_NETWORK_NAME:"Unknown Network"},eQ={getERC20Abi:f=>eX.USDT_CONTRACT_ADDRESSES.includes(f)?eJ:eK,getSwapAbi:()=>eY},e0={validateCaipAddress(f){if(f.split(":")?.length!==3)throw Error("Invalid CAIP Address");return f},parseCaipAddress(f){let w=f.split(":");if(3!==w.length)throw Error(`Invalid CAIP-10 address: ${f}`);let[b,k,A]=w;if(!b||!k||!A)throw Error(`Invalid CAIP-10 address: ${f}`);return{chainNamespace:b,chainId:k,address:A}},parseCaipNetworkId(f){let w=f.split(":");if(2!==w.length)throw Error(`Invalid CAIP-2 network id: ${f}`);let[b,k]=w;if(!b||!k)throw Error(`Invalid CAIP-2 network id: ${f}`);return{chainNamespace:b,chainId:k}}},e1={ACTIVE_CAIP_NETWORK_ID:"@appkit/active_caip_network_id",CONNECTED_SOCIAL:"@appkit/connected_social",CONNECTED_SOCIAL_USERNAME:"@appkit-wallet/SOCIAL_USERNAME",RECENT_WALLETS:"@appkit/recent_wallets",DEEPLINK_CHOICE:"WALLETCONNECT_DEEPLINK_CHOICE",ACTIVE_NAMESPACE:"@appkit/active_namespace",CONNECTED_NAMESPACES:"@appkit/connected_namespaces",CONNECTION_STATUS:"@appkit/connection_status",TELEGRAM_SOCIAL_PROVIDER:"@appkit/social_provider",NATIVE_BALANCE_CACHE:"@appkit/native_balance_cache",PORTFOLIO_CACHE:"@appkit/portfolio_cache",ENS_CACHE:"@appkit/ens_cache",IDENTITY_CACHE:"@appkit/identity_cache",PREFERRED_ACCOUNT_TYPES:"@appkit/preferred_account_types"};function ha(f){if(!f)throw Error("Namespace is required for CONNECTED_CONNECTOR_ID");return`@appkit/${f}:connected_connector_id`}let e2={setItem(f,w){jn()&&void 0!==w&&localStorage.setItem(f,w)},getItem(f){if(jn())return localStorage.getItem(f)||void 0},removeItem(f){jn()&&localStorage.removeItem(f)},clear(){jn()&&localStorage.clear()}};function jn(){return"u">typeof window&&"u">typeof localStorage}function ir(f,w){return"light"===w?{"--w3m-accent":f?.["--w3m-accent"]||"hsla(231, 100%, 70%, 1)","--w3m-background":"#fff"}:{"--w3m-accent":f?.["--w3m-accent"]||"hsla(230, 100%, 67%, 1)","--w3m-background":"#121313"}}let e3=Symbol(),e5=Object.getPrototypeOf,e4=new WeakMap,t1=f=>f&&(e4.has(f)?e4.get(f):e5(f)===Object.prototype||e5(f)===Array.prototype),r1=f=>t1(f)&&f[e3]||null,hl=(f,w=!0)=>{e4.set(f,w)},fa=f=>"object"==typeof f&&null!==f,e6=new WeakMap,e8=new WeakSet,n1=(f=Object.is,w=(f,w)=>new Proxy(f,w),b=f=>fa(f)&&!e8.has(f)&&(Array.isArray(f)||!(Symbol.iterator in f))&&!(f instanceof WeakMap)&&!(f instanceof WeakSet)&&!(f instanceof Error)&&!(f instanceof Number)&&!(f instanceof Date)&&!(f instanceof String)&&!(f instanceof RegExp)&&!(f instanceof ArrayBuffer),k=f=>{switch(f.status){case"fulfilled":return f.value;case"rejected":throw f.reason;default:throw f}},A=new WeakMap,N=(f,w,b=k)=>{let I=A.get(f);if(I?.[0]===w)return I[1];let S=Array.isArray(f)?[]:Object.create(Object.getPrototypeOf(f));return hl(S,!0),A.set(f,[w,S]),Reflect.ownKeys(f).forEach(w=>{if(Object.getOwnPropertyDescriptor(S,w))return;let k=Reflect.get(f,w),{enumerable:A}=Reflect.getOwnPropertyDescriptor(f,w),I={value:k,enumerable:A,configurable:!0};if(e8.has(k))hl(k,!1);else if(k instanceof Promise)delete I.value,I.get=()=>b(k);else if(e6.has(k)){let[f,w]=e6.get(k);I.value=N(f,w(),b)}Object.defineProperty(S,w,I)}),Object.preventExtensions(S)},I=new WeakMap,S=[1,1],T=k=>{if(!fa(k))throw Error("object required");let A=I.get(k);if(A)return A;let O=S[0],P=new Set,p=(f,w=++S[0])=>{O!==w&&(O=w,P.forEach(b=>b(f,w)))},R=S[1],m=(f=++S[1])=>(R===f||P.size||(R=f,$.forEach(([w])=>{let b=w[1](f);b>O&&(O=b)})),O),g=f=>(w,b)=>{let k=[...w];k[1]=[f,...k[1]],p(k,b)},$=new Map,y=(f,w)=>{if($.has(f))throw Error("prop listener already exists");if(P.size){let b=w[3](g(f));$.set(f,[w,b])}else $.set(f,[w])},x=f=>{var w;let b=$.get(f);b&&($.delete(f),null==(w=b[1])||w.call(b))},E=f=>(P.add(f),1===P.size&&$.forEach(([f,w],b)=>{if(w)throw Error("remove already exists");let k=f[3](g(b));$.set(b,[f,k])}),()=>{P.delete(f),0===P.size&&$.forEach(([f,w],b)=>{w&&(w(),$.set(b,[f]))})}),L=Array.isArray(k)?[]:Object.create(Object.getPrototypeOf(k)),M=w(L,{deleteProperty(f,w){let b=Reflect.get(f,w);x(w);let k=Reflect.deleteProperty(f,w);return k&&p(["delete",[w],b]),k},set(w,k,A,N){let S=Reflect.has(w,k),O=Reflect.get(w,k,N);if(S&&(f(O,A)||I.has(A)&&f(O,I.get(A))))return!0;x(k),fa(A)&&(A=r1(A)||A);let P=A;if(A instanceof Promise)A.then(f=>{A.status="fulfilled",A.value=f,p(["resolve",[k],f])}).catch(f=>{A.status="rejected",A.reason=f,p(["reject",[k],f])});else{!e6.has(A)&&b(A)&&(P=T(A));let f=!e8.has(P)&&e6.get(P);f&&y(k,f)}return Reflect.set(w,k,P,N),p(["set",[k],A,O]),!0}});I.set(k,M);let U=[L,m,N,E];return e6.set(M,U),Reflect.ownKeys(k).forEach(f=>{let w=Object.getOwnPropertyDescriptor(k,f);"value"in w&&(M[f]=k[f],delete w.value,delete w.writable),Object.defineProperty(L,f,w)}),M})=>[T,e6,e8,f,w,b,k,A,N,I,S],[e7]=n1();function xe(f={}){return e7(f)}function We(f,w,b){let k;let A=e6.get(f);A||console.warn("Please use proxy object");let N=[],I=A[3],S=!1,T=I(f=>{if(N.push(f),b){w(N.splice(0));return}k||(k=Promise.resolve().then(()=>{k=void 0,S&&w(N.splice(0))}))});return S=!0,()=>{S=!1,T()}}function Hn(f,w){let b=e6.get(f);b||console.warn("Please use proxy object");let[k,A,N]=b;return N(k,A(),w)}function Ir(f){return e8.add(f),f}function He(f,w,b,k){let A=f[w];return We(f,()=>{let k=f[w];Object.is(A,k)||b(A=k)},k)}function o1(f){let w=xe({data:Array.from(f||[]),has(f){return this.data.some(w=>w[0]===f)},set(f,w){let b=this.data.find(w=>w[0]===f);return b?b[1]=w:this.data.push([f,w]),this},get(f){var w;return null==(w=this.data.find(w=>w[0]===f))?void 0:w[1]},delete(f){let w=this.data.findIndex(w=>w[0]===f);return -1!==w&&(this.data.splice(w,1),!0)},clear(){this.data.splice(0)},get size(){return this.data.length},toJSON(){return new Map(this.data)},forEach(f){this.data.forEach(w=>{f(w[1],w[0],this)})},keys(){return this.data.map(f=>f[0]).values()},values(){return this.data.map(f=>f[1]).values()},entries(){return new Map(this.data).entries()},get[Symbol.toStringTag](){return"Map"},[Symbol.iterator](){return this.entries()}});return Object.defineProperties(w,{data:{enumerable:!1},size:{enumerable:!1},toJSON:{enumerable:!1}}),Object.seal(w),w}let e9=("u">typeof ev&&"u">typeof ev.env?ev.env.NEXT_PUBLIC_SECURE_SITE_ORIGIN:void 0)||"https://secure.walletconnect.org",ta={FOUR_MINUTES_MS:24e4,TEN_SEC_MS:1e4,FIVE_SEC_MS:5e3,THREE_SEC_MS:3e3,ONE_SEC_MS:1e3,SECURE_SITE:e9,SECURE_SITE_DASHBOARD:`${e9}/dashboard`,SECURE_SITE_FAVICON:`${e9}/images/favicon.png`,RESTRICTED_TIMEZONES:["ASIA/SHANGHAI","ASIA/URUMQI","ASIA/CHONGQING","ASIA/HARBIN","ASIA/KASHGAR","ASIA/MACAU","ASIA/HONG_KONG","ASIA/MACAO","ASIA/BEIJING","ASIA/HARBIN"],WC_COINBASE_PAY_SDK_CHAINS:["ethereum","arbitrum","polygon","berachain","avalanche-c-chain","optimism","celo","base"],WC_COINBASE_PAY_SDK_FALLBACK_CHAIN:"ethereum",WC_COINBASE_PAY_SDK_CHAIN_NAME_MAP:{Ethereum:"ethereum","Arbitrum One":"arbitrum",Polygon:"polygon",Berachain:"berachain",Avalanche:"avalanche-c-chain","OP Mainnet":"optimism",Celo:"celo",Base:"base"},WC_COINBASE_ONRAMP_APP_ID:"bf18c88d-495a-463b-b249-0b9d3656cf5e",SWAP_SUGGESTED_TOKENS:["ETH","UNI","1INCH","AAVE","SOL","ADA","AVAX","DOT","LINK","NITRO","GAIA","MILK","TRX","NEAR","GNO","WBTC","DAI","WETH","USDC","USDT","ARB","BAL","BICO","CRV","ENS","MATIC","OP"],SWAP_POPULAR_TOKENS:["ETH","UNI","1INCH","AAVE","SOL","ADA","AVAX","DOT","LINK","NITRO","GAIA","MILK","TRX","NEAR","GNO","WBTC","DAI","WETH","USDC","USDT","ARB","BAL","BICO","CRV","ENS","MATIC","OP","METAL","DAI","CHAMP","WOLF","SALE","BAL","BUSD","MUST","BTCpx","ROUTE","HEX","WELT","amDAI","VSQ","VISION","AURUM","pSP","SNX","VC","LINK","CHP","amUSDT","SPHERE","FOX","GIDDY","GFC","OMEN","OX_OLD","DE","WNT"],BALANCE_SUPPORTED_CHAINS:["eip155","solana"],SWAP_SUPPORTED_NETWORKS:["eip155:1","eip155:42161","eip155:10","eip155:324","eip155:8453","eip155:56","eip155:137","eip155:100","eip155:43114","eip155:250","eip155:8217","eip155:1313161554"],NAMES_SUPPORTED_CHAIN_NAMESPACES:["eip155"],ONRAMP_SUPPORTED_CHAIN_NAMESPACES:["eip155","solana"],ACTIVITY_ENABLED_CHAIN_NAMESPACES:["eip155"],NATIVE_TOKEN_ADDRESS:{eip155:"0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",solana:"So11111111111111111111111111111111111111111",polkadot:"0x",bip122:"0x"},CONVERT_SLIPPAGE_TOLERANCE:1,CONNECT_LABELS:{MOBILE:"Open and continue in a new browser tab"},DEFAULT_FEATURES:{swaps:!0,onramp:!0,receive:!0,send:!0,email:!0,emailShowWallets:!0,socials:["google","x","discord","farcaster","github","apple","facebook"],connectorTypeOrder:["walletConnect","recent","injected","featured","custom","external","recommended"],history:!0,analytics:!0,allWallets:!0,legalCheckbox:!1,smartSessions:!1,collapseWallets:!1,walletFeaturesOrder:["onramp","swaps","receive","send"],connectMethodsOrder:void 0},DEFAULT_ACCOUNT_TYPES:{bip122:"payment",eip155:"smartAccount",polkadot:"eoa",solana:"eoa"},ADAPTER_TYPES:{UNIVERSAL:"universal",SOLANA:"solana",WAGMI:"wagmi",ETHERS:"ethers",ETHERS5:"ethers5",BITCOIN:"bitcoin"}},tn={cacheExpiry:{portfolio:3e4,nativeBalance:3e4,ens:3e5,identity:3e5},isCacheExpired:(f,w)=>Date.now()-f>w,getActiveNetworkProps(){let f=tn.getActiveNamespace(),w=tn.getActiveCaipNetworkId(),b=w?w.split(":")[1]:void 0,k=b?isNaN(Number(b))?b:Number(b):void 0;return{namespace:f,caipNetworkId:w,chainId:k}},setWalletConnectDeepLink({name:f,href:w}){try{e2.setItem(e1.DEEPLINK_CHOICE,JSON.stringify({href:w,name:f}))}catch{console.info("Unable to set WalletConnect deep link")}},getWalletConnectDeepLink(){try{let f=e2.getItem(e1.DEEPLINK_CHOICE);if(f)return JSON.parse(f)}catch{console.info("Unable to get WalletConnect deep link")}},deleteWalletConnectDeepLink(){try{e2.removeItem(e1.DEEPLINK_CHOICE)}catch{console.info("Unable to delete WalletConnect deep link")}},setActiveNamespace(f){try{e2.setItem(e1.ACTIVE_NAMESPACE,f)}catch{console.info("Unable to set active namespace")}},setActiveCaipNetworkId(f){try{e2.setItem(e1.ACTIVE_CAIP_NETWORK_ID,f),tn.setActiveNamespace(f.split(":")[0])}catch{console.info("Unable to set active caip network id")}},getActiveCaipNetworkId(){try{return e2.getItem(e1.ACTIVE_CAIP_NETWORK_ID)}catch{console.info("Unable to get active caip network id");return}},deleteActiveCaipNetworkId(){try{e2.removeItem(e1.ACTIVE_CAIP_NETWORK_ID)}catch{console.info("Unable to delete active caip network id")}},deleteConnectedConnectorId(f){try{let w=ha(f);e2.removeItem(w)}catch{console.info("Unable to delete connected connector id")}},setAppKitRecent(f){try{let w=tn.getRecentWallets();w.find(w=>w.id===f.id)||(w.unshift(f),w.length>2&&w.pop(),e2.setItem(e1.RECENT_WALLETS,JSON.stringify(w)))}catch{console.info("Unable to set AppKit recent")}},getRecentWallets(){try{let f=e2.getItem(e1.RECENT_WALLETS);return f?JSON.parse(f):[]}catch{console.info("Unable to get AppKit recent")}return[]},setConnectedConnectorId(f,w){try{let b=ha(f);e2.setItem(b,w)}catch{console.info("Unable to set Connected Connector Id")}},getActiveNamespace(){try{return e2.getItem(e1.ACTIVE_NAMESPACE)}catch{console.info("Unable to get active namespace")}},getConnectedConnectorId(f){if(f)try{let w=ha(f);return e2.getItem(w)}catch{console.info("Unable to get connected connector id in namespace ",f)}},setConnectedSocialProvider(f){try{e2.setItem(e1.CONNECTED_SOCIAL,f)}catch{console.info("Unable to set connected social provider")}},getConnectedSocialProvider(){try{return e2.getItem(e1.CONNECTED_SOCIAL)}catch{console.info("Unable to get connected social provider")}},deleteConnectedSocialProvider(){try{e2.removeItem(e1.CONNECTED_SOCIAL)}catch{console.info("Unable to delete connected social provider")}},getConnectedSocialUsername(){try{return e2.getItem(e1.CONNECTED_SOCIAL_USERNAME)}catch{console.info("Unable to get connected social username")}},getStoredActiveCaipNetworkId:()=>e2.getItem(e1.ACTIVE_CAIP_NETWORK_ID)?.split(":")?.[1],setConnectionStatus(f){try{e2.setItem(e1.CONNECTION_STATUS,f)}catch{console.info("Unable to set connection status")}},getConnectionStatus(){try{return e2.getItem(e1.CONNECTION_STATUS)}catch{return}},getConnectedNamespaces(){try{let f=e2.getItem(e1.CONNECTED_NAMESPACES);return f?.length?f.split(","):[]}catch{return[]}},setConnectedNamespaces(f){try{let w=Array.from(new Set(f));e2.setItem(e1.CONNECTED_NAMESPACES,w.join(","))}catch{console.info("Unable to set namespaces in storage")}},addConnectedNamespace(f){try{let w=tn.getConnectedNamespaces();w.includes(f)||(w.push(f),tn.setConnectedNamespaces(w))}catch{console.info("Unable to add connected namespace")}},removeConnectedNamespace(f){try{let w=tn.getConnectedNamespaces(),b=w.indexOf(f);b>-1&&(w.splice(b,1),tn.setConnectedNamespaces(w))}catch{console.info("Unable to remove connected namespace")}},getTelegramSocialProvider(){try{return e2.getItem(e1.TELEGRAM_SOCIAL_PROVIDER)}catch{return console.info("Unable to get telegram social provider"),null}},setTelegramSocialProvider(f){try{e2.setItem(e1.TELEGRAM_SOCIAL_PROVIDER,f)}catch{console.info("Unable to set telegram social provider")}},removeTelegramSocialProvider(){try{e2.removeItem(e1.TELEGRAM_SOCIAL_PROVIDER)}catch{console.info("Unable to remove telegram social provider")}},getBalanceCache(){let f={};try{let w=e2.getItem(e1.PORTFOLIO_CACHE);f=w?JSON.parse(w):{}}catch{console.info("Unable to get balance cache")}return f},removeAddressFromBalanceCache(f){try{let w=tn.getBalanceCache();e2.setItem(e1.PORTFOLIO_CACHE,JSON.stringify({...w,[f]:void 0}))}catch{console.info("Unable to remove address from balance cache",f)}},getBalanceCacheForCaipAddress(f){try{let w=tn.getBalanceCache()[f];if(w&&!this.isCacheExpired(w.timestamp,this.cacheExpiry.portfolio))return w.balance;tn.removeAddressFromBalanceCache(f)}catch{console.info("Unable to get balance cache for address",f)}},updateBalanceCache(f){try{let w=tn.getBalanceCache();w[f.caipAddress]=f,e2.setItem(e1.PORTFOLIO_CACHE,JSON.stringify(w))}catch{console.info("Unable to update balance cache",f)}},getNativeBalanceCache(){let f={};try{let w=e2.getItem(e1.NATIVE_BALANCE_CACHE);f=w?JSON.parse(w):{}}catch{console.info("Unable to get balance cache")}return f},removeAddressFromNativeBalanceCache(f){try{let w=tn.getBalanceCache();e2.setItem(e1.NATIVE_BALANCE_CACHE,JSON.stringify({...w,[f]:void 0}))}catch{console.info("Unable to remove address from balance cache",f)}},getNativeBalanceCacheForCaipAddress(f){try{let w=tn.getNativeBalanceCache()[f];if(w&&!this.isCacheExpired(w.timestamp,this.cacheExpiry.nativeBalance))return w;console.info("Discarding cache for address",f),tn.removeAddressFromBalanceCache(f)}catch{console.info("Unable to get balance cache for address",f)}},updateNativeBalanceCache(f){try{let w=tn.getNativeBalanceCache();w[f.caipAddress]=f,e2.setItem(e1.NATIVE_BALANCE_CACHE,JSON.stringify(w))}catch{console.info("Unable to update balance cache",f)}},getEnsCache(){let f={};try{let w=e2.getItem(e1.ENS_CACHE);f=w?JSON.parse(w):{}}catch{console.info("Unable to get ens name cache")}return f},getEnsFromCacheForAddress(f){try{let w=tn.getEnsCache()[f];if(w&&!this.isCacheExpired(w.timestamp,this.cacheExpiry.ens))return w.ens;tn.removeEnsFromCache(f)}catch{console.info("Unable to get ens name from cache",f)}},updateEnsCache(f){try{let w=tn.getEnsCache();w[f.address]=f,e2.setItem(e1.ENS_CACHE,JSON.stringify(w))}catch{console.info("Unable to update ens name cache",f)}},removeEnsFromCache(f){try{let w=tn.getEnsCache();e2.setItem(e1.ENS_CACHE,JSON.stringify({...w,[f]:void 0}))}catch{console.info("Unable to remove ens name from cache",f)}},getIdentityCache(){let f={};try{let w=e2.getItem(e1.IDENTITY_CACHE);f=w?JSON.parse(w):{}}catch{console.info("Unable to get identity cache")}return f},getIdentityFromCacheForAddress(f){try{let w=tn.getIdentityCache()[f];if(w&&!this.isCacheExpired(w.timestamp,this.cacheExpiry.identity))return w.identity;tn.removeIdentityFromCache(f)}catch{console.info("Unable to get identity from cache",f)}},updateIdentityCache(f){try{let w=tn.getIdentityCache();w[f.address]={identity:f.identity,timestamp:f.timestamp},e2.setItem(e1.IDENTITY_CACHE,JSON.stringify(w))}catch{console.info("Unable to update identity cache",f)}},removeIdentityFromCache(f){try{let w=tn.getIdentityCache();e2.setItem(e1.IDENTITY_CACHE,JSON.stringify({...w,[f]:void 0}))}catch{console.info("Unable to remove identity from cache",f)}},clearAddressCache(){try{e2.removeItem(e1.PORTFOLIO_CACHE),e2.removeItem(e1.NATIVE_BALANCE_CACHE),e2.removeItem(e1.ENS_CACHE),e2.removeItem(e1.IDENTITY_CACHE)}catch{console.info("Unable to clear address cache")}},setPreferredAccountTypes(f){try{e2.setItem(e1.PREFERRED_ACCOUNT_TYPES,JSON.stringify(f))}catch{console.info("Unable to set preferred account types",f)}},getPreferredAccountTypes(){try{let f=e2.getItem(e1.PREFERRED_ACCOUNT_TYPES);return JSON.parse(f)}catch{console.info("Unable to get preferred account types")}}},ts={isMobile(){return!!this.isClient()&&!!(window?.matchMedia("(pointer:coarse)")?.matches||/Android|webOS|iPhone|iPad|iPod|BlackBerry|Opera Mini/u.test(navigator.userAgent))},checkCaipNetwork:(f,w="")=>f?.caipNetworkId.toLocaleLowerCase().includes(w.toLowerCase()),isAndroid(){if(!this.isMobile())return!1;let f=window?.navigator.userAgent.toLowerCase();return ts.isMobile()&&f.includes("android")},isIos(){if(!this.isMobile())return!1;let f=window?.navigator.userAgent.toLowerCase();return f.includes("iphone")||f.includes("ipad")},isSafari(){return!!this.isClient()&&window?.navigator.userAgent.toLowerCase().includes("safari")},isClient:()=>"u">typeof window,isPairingExpired:f=>!f||f-Date.now()<=ta.TEN_SEC_MS,isAllowedRetry:(f,w=ta.ONE_SEC_MS)=>Date.now()-f>=w,copyToClopboard(f){navigator.clipboard.writeText(f)},isIframe(){try{return window?.self!==window?.top}catch{return!1}},getPairingExpiry:()=>Date.now()+ta.FOUR_MINUTES_MS,getNetworkId:f=>f?.split(":")[1],getPlainAddress:f=>f?.split(":")[2],wait:async f=>new Promise(w=>{setTimeout(w,f)}),debounce(f,w=500){let b;return(...k)=>{function i(){f(...k)}b&&clearTimeout(b),b=setTimeout(i,w)}},isHttpUrl:f=>f.startsWith("http://")||f.startsWith("https://"),formatNativeUrl(f,w){if(ts.isHttpUrl(f))return this.formatUniversalUrl(f,w);let b=f;b.includes("://")||(b=f.replaceAll("/","").replaceAll(":",""),b=`${b}://`),b.endsWith("/")||(b=`${b}/`),this.isTelegram()&&this.isAndroid()&&(w=encodeURIComponent(w));let k=encodeURIComponent(w);return{redirect:`${b}wc?uri=${k}`,href:b}},formatUniversalUrl(f,w){if(!ts.isHttpUrl(f))return this.formatNativeUrl(f,w);let b=f;b.endsWith("/")||(b=`${b}/`);let k=encodeURIComponent(w);return{redirect:`${b}wc?uri=${k}`,href:b}},getOpenTargetForPlatform(f){return"popupWindow"===f?f:this.isTelegram()?tn.getTelegramSocialProvider()?"_top":"_blank":f},openHref(f,w,b){window?.open(f,this.getOpenTargetForPlatform(w),b||"noreferrer noopener")},returnOpenHref(f,w,b){return window?.open(f,this.getOpenTargetForPlatform(w),b||"noreferrer noopener")},isTelegram:()=>"u">typeof window&&(!!window.TelegramWebviewProxy||!!window.Telegram||!!window.TelegramWebviewProxyProto),async preloadImage(f){let w=new Promise((w,b)=>{let k=new Image;k.onload=w,k.onerror=b,k.crossOrigin="anonymous",k.src=f});return Promise.race([w,ts.wait(2e3)])},formatBalance(f,w){let b="0.000";if("string"==typeof f){let w=Number(f);if(w){let f=Math.floor(1e3*w)/1e3;f&&(b=f.toString())}}return`${b}${w?` ${w}`:""}`},formatBalance2(f,w){let b;if("0"===f)b="0";else if("string"==typeof f){let w=Number(f);w&&(b=w.toString().match(/^-?\d+(?:\.\d{0,3})?/u)?.[0])}return{value:b??"0",rest:"0"===b?"000":"",symbol:w}},getApiUrl:()=>eX.W3M_API_URL,getBlockchainApiUrl:()=>eX.BLOCKCHAIN_API_RPC_URL,getAnalyticsUrl:()=>eX.PULSE_API_URL,getUUID:()=>crypto?.randomUUID?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/gu,f=>{let w=16*Math.random()|0;return("x"===f?w:3&w|8).toString(16)}),parseError:f=>"string"==typeof f?f:"string"==typeof f?.issues?.[0]?.message?f.issues[0].message:f instanceof Error?f.message:"Unknown error",sortRequestedNetworks(f,w=[]){let b={};return w&&f&&(f.forEach((f,w)=>{b[f]=w}),w.sort((f,w)=>{let k=b[f.id],A=b[w.id];return void 0!==k&&void 0!==A?k-A:void 0!==k?-1:void 0!==A?1:0})),w},calculateBalance(f){let w=0;for(let b of f)w+=b.value??0;return w},formatTokenBalance(f){let w=f.toFixed(2),[b,k]=w.split(".");return{dollars:b,pennies:k}},isAddress(f,w="eip155"){switch(w){case"eip155":if(/^(?:0x)?[0-9a-f]{40}$/iu.test(f)&&(/^(?:0x)?[0-9a-f]{40}$/iu.test(f)||/^(?:0x)?[0-9A-F]{40}$/iu.test(f)))return!0;return!1;case"solana":return/[1-9A-HJ-NP-Za-km-z]{32,44}$/iu.test(f);default:return!1}},uniqueBy(f,w){let b=new Set;return f.filter(f=>{let k=f[w];return!b.has(k)&&(b.add(k),!0)})},generateSdkVersion(f,w,b){let k=0===f.length?ta.ADAPTER_TYPES.UNIVERSAL:f.map(f=>f.adapterType).join(",");return`${w}-${k}-${b}`},createAccount:(f,w,b,k,A)=>({namespace:f,address:w,type:b,publicKey:k,path:A}),isCaipAddress(f){if("string"!=typeof f)return!1;let w=f.split(":"),b=w[0];return 3===w.filter(Boolean).length&&b in eX.CHAIN_NAME_MAP},isMac(){let f=window?.navigator.userAgent.toLowerCase();return f.includes("macintosh")&&!f.includes("safari")},formatTelegramSocialLoginUrl(f){let w=`--${encodeURIComponent(window?.location.href)}`,b="state=";if("auth.magic.link"===new URL(f).host){let k="provider_authorization_url=",A=f.substring(f.indexOf(k)+k.length),N=this.injectIntoUrl(decodeURIComponent(A),b,w);return f.replace(A,encodeURIComponent(N))}return this.injectIntoUrl(f,b,w)},injectIntoUrl(f,w,b){let k=f.indexOf(w);if(-1===k)throw Error(`${w} parameter not found in the URL: ${f}`);let A=f.indexOf("&",k),N=w.length,I=-1!==A?A:f.length,S=f.substring(0,k+N),T=f.substring(k+N,I),O=f.substring(A);return S+(T+b)+O}};async function Vn(...f){let w=await fetch(...f);if(!w.ok)throw Error(`HTTP status code: ${w.status}`,{cause:w});return w}let Eo=class Eo{constructor({baseUrl:f,clientId:w}){this.baseUrl=f,this.clientId=w}async get({headers:f,signal:w,cache:b,...k}){let A=this.createUrl(k);return(await Vn(A,{method:"GET",headers:f,signal:w,cache:b})).json()}async getBlob({headers:f,signal:w,...b}){let k=this.createUrl(b);return(await Vn(k,{method:"GET",headers:f,signal:w})).blob()}async post({body:f,headers:w,signal:b,...k}){let A=this.createUrl(k);return(await Vn(A,{method:"POST",headers:w,body:f?JSON.stringify(f):void 0,signal:b})).json()}async put({body:f,headers:w,signal:b,...k}){let A=this.createUrl(k);return(await Vn(A,{method:"PUT",headers:w,body:f?JSON.stringify(f):void 0,signal:b})).json()}async delete({body:f,headers:w,signal:b,...k}){let A=this.createUrl(k);return(await Vn(A,{method:"DELETE",headers:w,body:f?JSON.stringify(f):void 0,signal:b})).json()}createUrl({path:f,params:w}){let b=new URL(f,this.baseUrl);return w&&Object.entries(w).forEach(([f,w])=>{w&&b.searchParams.append(f,w)}),this.clientId&&b.searchParams.append("clientId",this.clientId),b}};let tl={handleSolanaDeeplinkRedirect(f){if(iM.state.activeChain===eX.CHAIN.SOLANA){let w=window.location.href,b=encodeURIComponent(w);if("Phantom"===f&&!("phantom"in window)){let f=w.startsWith("https")?"https":"http",k=w.split("/")[2],A=encodeURIComponent(`${f}://${k}`);window.location.href=`https://phantom.app/ul/browse/${b}?ref=${A}`}"Coinbase Wallet"!==f||"coinbaseSolana"in window||(window.location.href=`https://go.cb-w.com/dapp?cb_url=${b}`)}}},tc=xe({walletImages:{},networkImages:{},chainImages:{},connectorImages:{},tokenImages:{},currencyImages:{}}),tu={state:tc,subscribeNetworkImages:f=>We(tc.networkImages,()=>f(tc.networkImages)),subscribeKey:(f,w)=>He(tc,f,w),subscribe:f=>We(tc,()=>f(tc)),setWalletImage(f,w){tc.walletImages[f]=w},setNetworkImage(f,w){tc.networkImages[f]=w},setChainImage(f,w){tc.chainImages[f]=w},setConnectorImage(f,w){tc.connectorImages={...tc.connectorImages,[f]:w}},setTokenImage(f,w){tc.tokenImages[f]=w},setCurrencyImage(f,w){tc.currencyImages[f]=w}},tg={eip155:"ba0ba0cd-17c6-4806-ad93-f9d174f17900",solana:"a1b58899-f671-4276-6a5e-56ca5bd59700",polkadot:"",bip122:"0b4838db-0161-4ffe-022d-532bf03dba00"},tw=xe({networkImagePromises:{}}),tm={async fetchWalletImage(f){if(f)return await tP._fetchWalletImage(f),this.getWalletImageById(f)},async fetchNetworkImage(f){if(!f)return;let w=this.getNetworkImageById(f);return w||(tw.networkImagePromises[f]||(tw.networkImagePromises[f]=tP._fetchNetworkImage(f)),await tw.networkImagePromises[f],this.getNetworkImageById(f))},getWalletImageById(f){if(f)return tu.state.walletImages[f]},getWalletImage:f=>f?.image_url?f?.image_url:f?.image_id?tu.state.walletImages[f.image_id]:void 0,getNetworkImage:f=>f?.assets?.imageUrl?f?.assets?.imageUrl:f?.assets?.imageId?tu.state.networkImages[f.assets.imageId]:void 0,getNetworkImageById(f){if(f)return tu.state.networkImages[f]},getConnectorImage:f=>f?.imageUrl?f.imageUrl:f?.imageId?tu.state.connectorImages[f.imageId]:void 0,getChainImage:f=>tu.state.networkImages[tg[f]]},tv={getFeatureValue(f,w){let b=w?.[f];return void 0===b?ta.DEFAULT_FEATURES[f]:b},filterSocialsByPlatform(f){if(!f||!f.length)return f;if(ts.isTelegram()){if(ts.isIos())return f.filter(f=>"google"!==f);if(ts.isMac())return f.filter(f=>"x"!==f);if(ts.isAndroid())return f.filter(f=>!["facebook","x"].includes(f))}return f}},tb=xe({features:ta.DEFAULT_FEATURES,projectId:"",sdkType:"appkit",sdkVersion:"html-wagmi-undefined",defaultAccountTypes:{solana:"eoa",bip122:"payment",polkadot:"eoa",eip155:"smartAccount"},enableNetworkSwitch:!0}),ty={state:tb,subscribeKey:(f,w)=>He(tb,f,w),setOptions(f){Object.assign(tb,f)},setFeatures(f){if(!f)return;tb.features||(tb.features=ta.DEFAULT_FEATURES);let w={...tb.features,...f};tb.features=w,tb.features.socials&&(tb.features.socials=tv.filterSocialsByPlatform(tb.features.socials))},setProjectId(f){tb.projectId=f},setCustomRpcUrls(f){tb.customRpcUrls=f},setAllWallets(f){tb.allWallets=f},setIncludeWalletIds(f){tb.includeWalletIds=f},setExcludeWalletIds(f){tb.excludeWalletIds=f},setFeaturedWalletIds(f){tb.featuredWalletIds=f},setTokens(f){tb.tokens=f},setTermsConditionsUrl(f){tb.termsConditionsUrl=f},setPrivacyPolicyUrl(f){tb.privacyPolicyUrl=f},setCustomWallets(f){tb.customWallets=f},setIsSiweEnabled(f){tb.isSiweEnabled=f},setIsUniversalProvider(f){tb.isUniversalProvider=f},setSdkVersion(f){tb.sdkVersion=f},setMetadata(f){tb.metadata=f},setDisableAppend(f){tb.disableAppend=f},setEIP6963Enabled(f){tb.enableEIP6963=f},setDebug(f){tb.debug=f},setEnableWalletConnect(f){tb.enableWalletConnect=f},setEnableWalletGuide(f){tb.enableWalletGuide=f},setEnableAuthLogger(f){tb.enableAuthLogger=f},setEnableWallets(f){tb.enableWallets=f},setHasMultipleAddresses(f){tb.hasMultipleAddresses=f},setSIWX(f){tb.siwx=f},setConnectMethodsOrder(f){tb.features={...tb.features,connectMethodsOrder:f}},setWalletFeaturesOrder(f){tb.features={...tb.features,walletFeaturesOrder:f}},setSocialsOrder(f){tb.features={...tb.features,socials:f}},setCollapseWallets(f){tb.features={...tb.features,collapseWallets:f}},setEnableEmbedded(f){tb.enableEmbedded=f},setAllowUnsupportedChain(f){tb.allowUnsupportedChain=f},setManualWCControl(f){tb.manualWCControl=f},setEnableNetworkSwitch(f){tb.enableNetworkSwitch=f},setDefaultAccountTypes(f={}){Object.entries(f).forEach(([f,w])=>{w&&(tb.defaultAccountTypes[f]=w)})},setUniversalProviderConfigOverride(f){tb.universalProviderConfigOverride=f},getUniversalProviderConfigOverride:()=>tb.universalProviderConfigOverride,getSnapshot:()=>Hn(tb)},tC=xe({message:"",variant:"info",open:!1}),tx={state:tC,subscribeKey:(f,w)=>He(tC,f,w),open(f,w){let{debug:b}=ty.state,{shortMessage:k,longMessage:A}=f;b&&(tC.message=k,tC.variant=w,tC.open=!0),A&&console.error("function"==typeof A?A():A)},close(){tC.open=!1,tC.message="",tC.variant="info"}},tE=ts.getAnalyticsUrl(),tk=new Eo({baseUrl:tE,clientId:null}),tA=["MODAL_CREATED"],tN=xe({timestamp:Date.now(),reportedErrors:{},data:{type:"track",event:"MODAL_CREATED"}}),tI={state:tN,subscribe:f=>We(tN,()=>f(tN)),getSdkProperties(){let{projectId:f,sdkType:w,sdkVersion:b}=ty.state;return{projectId:f,st:w,sv:b||"html-wagmi-4.2.2"}},async _sendAnalyticsEvent(f){try{let w=iH.state.address;if(tA.includes(f.data.event)||typeof window>"u")return;await tk.post({path:"/e",params:tI.getSdkProperties(),body:{eventId:ts.getUUID(),url:window.location.href,domain:window.location.hostname,timestamp:f.timestamp,props:{...f.data,address:w}}}),tN.reportedErrors.FORBIDDEN=!1}catch(f){f instanceof Error&&f.cause instanceof Response&&f.cause.status===eX.HTTP_STATUS_CODES.FORBIDDEN&&!tN.reportedErrors.FORBIDDEN&&(tx.open({shortMessage:"Invalid App Configuration",longMessage:`Origin ${jn()?window.origin:"uknown"} not found on Allowlist - update configuration on cloud.reown.com`},"error"),tN.reportedErrors.FORBIDDEN=!0)}},sendEvent(f){tN.timestamp=Date.now(),tN.data=f,ty.state.features?.analytics&&tI._sendAnalyticsEvent(tN)}},tS=["1ca0bdd4747578705b1939af023d120677c64fe6ca76add81fda36e350605e79","fd20dc426fb37566d803205b19bbc1d4096b248ac04548e3cfb6b3a38bd033aa","a797aa35c0fadbfc1a53e7f675162ed5226968b44a19ee3d24385c64d1d3c393"],t_=ts.getApiUrl(),tT=new Eo({baseUrl:t_,clientId:null}),tO=xe({promises:{},page:1,count:0,featured:[],allFeatured:[],recommended:[],allRecommended:[],wallets:[],search:[],isAnalyticsEnabled:!1,excludedWallets:[],isFetchingRecommendedWallets:!1}),tP={state:tO,subscribeKey:(f,w)=>He(tO,f,w),_getSdkProperties(){let{projectId:f,sdkType:w,sdkVersion:b}=ty.state;return{projectId:f,st:w||"appkit",sv:b||"html-wagmi-4.2.2"}},_filterOutExtensions:f=>ty.state.isUniversalProvider?f.filter(f=>!!(f.mobile_link||f.desktop_link||f.webapp_link)):f,async _fetchWalletImage(f){let w=`${tT.baseUrl}/getWalletImage/${f}`,b=await tT.getBlob({path:w,params:tP._getSdkProperties()});tu.setWalletImage(f,URL.createObjectURL(b))},async _fetchNetworkImage(f){let w=`${tT.baseUrl}/public/getAssetImage/${f}`,b=await tT.getBlob({path:w,params:tP._getSdkProperties()});tu.setNetworkImage(f,URL.createObjectURL(b))},async _fetchConnectorImage(f){let w=`${tT.baseUrl}/public/getAssetImage/${f}`,b=await tT.getBlob({path:w,params:tP._getSdkProperties()});tu.setConnectorImage(f,URL.createObjectURL(b))},async _fetchCurrencyImage(f){let w=`${tT.baseUrl}/public/getCurrencyImage/${f}`,b=await tT.getBlob({path:w,params:tP._getSdkProperties()});tu.setCurrencyImage(f,URL.createObjectURL(b))},async _fetchTokenImage(f){let w=`${tT.baseUrl}/public/getTokenImage/${f}`,b=await tT.getBlob({path:w,params:tP._getSdkProperties()});tu.setTokenImage(f,URL.createObjectURL(b))},async fetchNetworkImages(){let f=iM.getAllRequestedCaipNetworks()?.map(({assets:f})=>f?.imageId).filter(Boolean).filter(f=>!tm.getNetworkImageById(f));f&&await Promise.allSettled(f.map(f=>tP._fetchNetworkImage(f)))},async fetchConnectorImages(){let{connectors:f}=tz.state,w=f.map(({imageId:f})=>f).filter(Boolean);await Promise.allSettled(w.map(f=>tP._fetchConnectorImage(f)))},async fetchCurrencyImages(f=[]){await Promise.allSettled(f.map(f=>tP._fetchCurrencyImage(f)))},async fetchTokenImages(f=[]){await Promise.allSettled(f.map(f=>tP._fetchTokenImage(f)))},async fetchWallets(f){let w=f.exclude??[];return tP._getSdkProperties().sv.startsWith("html-core-")&&w.push(...tS),await tT.get({path:"/getWallets",params:{...tP._getSdkProperties(),...f,page:String(f.page),entries:String(f.entries),include:f.include?.join(","),exclude:f.exclude?.join(",")}})},async fetchFeaturedWallets(){let{featuredWalletIds:f}=ty.state;if(f?.length){let w={...tP._getSdkProperties(),page:1,entries:f?.length??4,include:f},{data:b}=await tP.fetchWallets(w);b.sort((w,b)=>f.indexOf(w.id)-f.indexOf(b.id));let k=b.map(f=>f.image_id).filter(Boolean);await Promise.allSettled(k.map(f=>tP._fetchWalletImage(f))),tO.featured=b,tO.allFeatured=b}},async fetchRecommendedWallets(){try{tO.isFetchingRecommendedWallets=!0;let{includeWalletIds:f,excludeWalletIds:w,featuredWalletIds:b}=ty.state,k=[...w??[],...b??[]].filter(Boolean),A=iM.getRequestedCaipNetworkIds().join(","),{data:N,count:I}=await tP.fetchWallets({page:1,entries:4,include:f,exclude:k,chains:A}),S=tn.getRecentWallets(),T=N.map(f=>f.image_id).filter(Boolean),O=S.map(f=>f.image_id).filter(Boolean);await Promise.allSettled([...T,...O].map(f=>tP._fetchWalletImage(f))),tO.recommended=N,tO.allRecommended=N,tO.count=I??0}catch{}finally{tO.isFetchingRecommendedWallets=!1}},async fetchWalletsByPage({page:f}){let{includeWalletIds:w,excludeWalletIds:b,featuredWalletIds:k}=ty.state,A=iM.getRequestedCaipNetworkIds().join(","),N=[...tO.recommended.map(({id:f})=>f),...b??[],...k??[]].filter(Boolean),{data:I,count:S}=await tP.fetchWallets({page:f,entries:40,include:w,exclude:N,chains:A}),T=I.slice(0,20).map(f=>f.image_id).filter(Boolean);await Promise.allSettled(T.map(f=>tP._fetchWalletImage(f))),tO.wallets=ts.uniqueBy([...tO.wallets,...tP._filterOutExtensions(I)],"id"),tO.count=S>tO.count?S:tO.count,tO.page=f},async initializeExcludedWallets({ids:f}){let w=iM.getRequestedCaipNetworkIds().join(","),b={page:1,entries:f.length,include:f,chains:w},{data:k}=await tP.fetchWallets(b);k&&k.forEach(f=>{tO.excludedWallets.push({rdns:f.rdns,name:f.name})})},async searchWallet({search:f,badge:w}){let{includeWalletIds:b,excludeWalletIds:k}=ty.state,A=iM.getRequestedCaipNetworkIds().join(",");tO.search=[];let N={page:1,entries:100,search:f?.trim(),badge_type:w,include:b,exclude:k,chains:A},{data:I}=await tP.fetchWallets(N);tI.sendEvent({type:"track",event:"SEARCH_WALLET",properties:{badge:w??"",search:f??""}});let S=I.map(f=>f.image_id).filter(Boolean);await Promise.allSettled([...S.map(f=>tP._fetchWalletImage(f)),ts.wait(300)]),tO.search=tP._filterOutExtensions(I)},initPromise(f,w){let b=tO.promises[f];return b||(tO.promises[f]=w())},prefetch({fetchConnectorImages:f=!0,fetchFeaturedWallets:w=!0,fetchRecommendedWallets:b=!0,fetchNetworkImages:k=!0}={}){let A=[f&&tP.initPromise("connectorImages",tP.fetchConnectorImages),w&&tP.initPromise("featuredWallets",tP.fetchFeaturedWallets),b&&tP.initPromise("recommendedWallets",tP.fetchRecommendedWallets),k&&tP.initPromise("networkImages",tP.fetchNetworkImages)].filter(Boolean);return Promise.allSettled(A)},prefetchAnalyticsConfig(){ty.state.features?.analytics&&tP.fetchAnalyticsConfig()},async fetchAnalyticsConfig(){try{let{isAnalyticsEnabled:f}=await tT.get({path:"/getAnalyticsConfig",params:tP._getSdkProperties()});ty.setFeatures({analytics:f})}catch{ty.setFeatures({analytics:!1})}},setFilterByNamespace(f){if(!f){tO.featured=tO.allFeatured,tO.recommended=tO.allRecommended;return}let w=iM.getRequestedCaipNetworkIds().join(",");tO.featured=tO.allFeatured.filter(f=>f.chains?.some(f=>w.includes(f))),tO.recommended=tO.allRecommended.filter(f=>f.chains?.some(f=>w.includes(f)))}},tR=xe({view:"Connect",history:["Connect"],transactionStack:[]}),t$={state:tR,subscribeKey:(f,w)=>He(tR,f,w),pushTransactionStack(f){tR.transactionStack.push(f)},popTransactionStack(f){let w=tR.transactionStack.pop();if(w){if(f)this.goBack(),w?.onCancel?.();else{if(w.goBack)this.goBack();else if(w.replace){let f=tR.history.indexOf("ConnectingSiwe");f>0?this.goBackToIndex(f-1):(iV.close(),tR.history=[])}else w.view&&this.reset(w.view);w?.onSuccess?.()}}},push(f,w){f!==tR.view&&(tR.view=f,tR.history.push(f),tR.data=w)},reset(f,w){tR.view=f,tR.history=[f],tR.data=w},replace(f,w){tR.history.at(-1)===f||(tR.view=f,tR.history[tR.history.length-1]=f,tR.data=w)},goBack(){let f=!iM.state.activeCaipAddress&&"ConnectingFarcaster"===this.state.view;if(tR.history.length>1&&!tR.history.includes("UnsupportedChain")){tR.history.pop();let[f]=tR.history.slice(-1);f&&(tR.view=f)}else iV.close();tR.data?.wallet&&(tR.data.wallet=void 0),setTimeout(()=>{if(f){iH.setFarcasterUrl(void 0,iM.state.activeChain);let f=tz.getAuthConnector();f?.provider?.reload();let w=Hn(ty.state);f?.provider?.syncDappData?.({metadata:w.metadata,sdkVersion:w.sdkVersion,projectId:w.projectId,sdkType:w.sdkType})}},100)},goBackToIndex(f){if(tR.history.length>1){tR.history=tR.history.slice(0,f+1);let[w]=tR.history.slice(-1);w&&(tR.view=w)}}},tL=xe({themeMode:"dark",themeVariables:{},w3mThemeVariables:void 0}),tB={state:tL,subscribe:f=>We(tL,()=>f(tL)),setThemeMode(f){tL.themeMode=f;try{let w=tz.getAuthConnector();if(w){let b=tB.getSnapshot().themeVariables;w.provider.syncTheme({themeMode:f,themeVariables:b,w3mThemeVariables:ir(b,f)})}}catch{console.info("Unable to sync theme to auth connector")}},setThemeVariables(f){tL.themeVariables={...tL.themeVariables,...f};try{let f=tz.getAuthConnector();if(f){let w=tB.getSnapshot().themeVariables;f.provider.syncTheme({themeVariables:w,w3mThemeVariables:ir(tL.themeVariables,tL.themeMode)})}}catch{console.info("Unable to sync theme to auth connector")}},getSnapshot:()=>Hn(tL)},tM={eip155:void 0,solana:void 0,polkadot:void 0,bip122:void 0},tU=xe({allConnectors:[],connectors:[],activeConnector:void 0,filterByNamespace:void 0,activeConnectorIds:{...tM}}),tz={state:tU,subscribe:f=>We(tU,()=>{f(tU)}),subscribeKey:(f,w)=>He(tU,f,w),initialize(f){f.forEach(f=>{let w=tn.getConnectedConnectorId(f);w&&this.setConnectorId(w,f)})},setActiveConnector(f){f&&(tU.activeConnector=Ir(f))},setConnectors(f){f.filter(f=>!tU.allConnectors.some(w=>w.id===f.id&&this.getConnectorName(w.name)===this.getConnectorName(f.name)&&w.chain===f.chain)).forEach(f=>{"MULTI_CHAIN"!==f.type&&tU.allConnectors.push(Ir(f))}),tU.connectors=this.mergeMultiChainConnectors(tU.allConnectors)},removeAdapter(f){tU.allConnectors=tU.allConnectors.filter(w=>w.chain!==f),tU.connectors=this.mergeMultiChainConnectors(tU.allConnectors)},mergeMultiChainConnectors(f){let w=this.generateConnectorMapByName(f),b=[];return w.forEach(f=>{let w=f[0],k=w?.id===eX.CONNECTOR_ID.AUTH;f.length>1&&w?b.push({name:w.name,imageUrl:w.imageUrl,imageId:w.imageId,connectors:[...f],type:k?"AUTH":"MULTI_CHAIN",chain:"eip155",id:w?.id||""}):w&&b.push(w)}),b},generateConnectorMapByName(f){let w=new Map;return f.forEach(f=>{let{name:b}=f,k=this.getConnectorName(b);if(!k)return;let A=w.get(k)||[];A.find(w=>w.chain===f.chain)||A.push(f),w.set(k,A)}),w},getConnectorName:f=>f&&(({"Trust Wallet":"Trust"})[f]||f),getUniqueConnectorsByName(f){let w=[];return f.forEach(f=>{w.find(w=>w.chain===f.chain)||w.push(f)}),w},addConnector(f){if(f.id===eX.CONNECTOR_ID.AUTH){let w=Hn(ty.state),b=tB.getSnapshot().themeMode,k=tB.getSnapshot().themeVariables;f?.provider?.syncDappData?.({metadata:w.metadata,sdkVersion:w.sdkVersion,projectId:w.projectId,sdkType:w.sdkType}),f?.provider?.syncTheme({themeMode:b,themeVariables:k,w3mThemeVariables:ir(k,b)}),this.setConnectors([f])}else this.setConnectors([f])},getAuthConnector(f){let w=f||iM.state.activeChain,b=tU.connectors.find(f=>f.id===eX.CONNECTOR_ID.AUTH);if(b)return b?.connectors?.length?b.connectors.find(f=>f.chain===w):b},getAnnouncedConnectorRdns:()=>tU.connectors.filter(f=>"ANNOUNCED"===f.type).map(f=>f.info?.rdns),getConnectorById:f=>tU.allConnectors.find(w=>w.id===f),getConnector:(f,w)=>tU.allConnectors.filter(f=>f.chain===iM.state.activeChain).find(b=>b.explorerId===f||b.info?.rdns===w),syncIfAuthConnector(f){if("ID_AUTH"!==f.id)return;let w=Hn(ty.state),b=tB.getSnapshot().themeMode,k=tB.getSnapshot().themeVariables;f?.provider?.syncDappData?.({metadata:w.metadata,sdkVersion:w.sdkVersion,sdkType:w.sdkType,projectId:w.projectId}),f.provider.syncTheme({themeMode:b,themeVariables:k,w3mThemeVariables:ir(k,b)})},getConnectorsByNamespace(f){let w=tU.allConnectors.filter(w=>w.chain===f);return this.mergeMultiChainConnectors(w)},selectWalletConnector(f){let w=tz.getConnector(f.id,f.rdns);iM.state.activeChain===eX.CHAIN.SOLANA&&tl.handleSolanaDeeplinkRedirect(w?.name||f.name||""),w?t$.push("ConnectingExternal",{connector:w}):t$.push("ConnectingWalletConnect",{wallet:f})},getConnectors(f){return f?this.getConnectorsByNamespace(f):this.mergeMultiChainConnectors(tU.allConnectors)},setFilterByNamespace(f){tU.filterByNamespace=f,tU.connectors=this.getConnectors(f),tP.setFilterByNamespace(f)},setConnectorId(f,w){f&&(tU.activeConnectorIds={...tU.activeConnectorIds,[w]:f},tn.setConnectedConnectorId(w,f))},removeConnectorId(f){tU.activeConnectorIds={...tU.activeConnectorIds,[f]:void 0},tn.deleteConnectedConnectorId(f)},getConnectorId(f){if(f)return tU.activeConnectorIds[f]},isConnected:f=>f?!!tU.activeConnectorIds[f]:Object.values(tU.activeConnectorIds).some(f=>!!f),resetConnectorIds(){tU.activeConnectorIds={...tM}}};function Ao(f,w){return tz.getConnectorId(f)===w}function m1(f){let w=Array.from(iM.state.chains.keys()),b=[];return f?(b.push([f,iM.state.chains.get(f)]),Ao(f,eX.CONNECTOR_ID.WALLET_CONNECT)?w.forEach(w=>{w!==f&&Ao(w,eX.CONNECTOR_ID.WALLET_CONNECT)&&b.push([w,iM.state.chains.get(w)])}):Ao(f,eX.CONNECTOR_ID.AUTH)&&w.forEach(w=>{w!==f&&Ao(w,eX.CONNECTOR_ID.AUTH)&&b.push([w,iM.state.chains.get(w)])})):b=Array.from(iM.state.chains.entries()),b}"u">typeof ev&&"u">typeof ev.env&&ev.env.NEXT_PUBLIC_SECURE_SITE_SDK_URL,"u">typeof ev&&"u">typeof ev.env&&ev.env.NEXT_PUBLIC_DEFAULT_LOG_LEVEL,"u">typeof ev&&"u">typeof ev.env&&ev.env.NEXT_PUBLIC_SECURE_SITE_SDK_VERSION;let tD={ACCOUNT_TYPES:{EOA:"eoa",SMART_ACCOUNT:"smartAccount"}},tj=Object.freeze({message:"",variant:"success",svg:void 0,open:!1,autoClose:!0}),tW=xe({...tj}),tH={state:tW,subscribeKey:(f,w)=>He(tW,f,w),showLoading(f,w={}){this._showMessage({message:f,variant:"loading",...w})},showSuccess(f){this._showMessage({message:f,variant:"success"})},showSvg(f,w){this._showMessage({message:f,svg:w})},showError(f){let w=ts.parseError(f);this._showMessage({message:w,variant:"error"})},hide(){tW.message=tj.message,tW.variant=tj.variant,tW.svg=tj.svg,tW.open=tj.open,tW.autoClose=tj.autoClose},_showMessage({message:f,svg:w,variant:b="success",autoClose:k=tj.autoClose}){tW.open?(tW.open=!1,setTimeout(()=>{tW.message=f,tW.variant=b,tW.svg=w,tW.open=!0,tW.autoClose=k},150)):(tW.message=f,tW.variant=b,tW.svg=w,tW.open=!0,tW.autoClose=k)}},tF={getSIWX:()=>ty.state.siwx,async initializeIfEnabled(){let f=ty.state.siwx,w=iM.getActiveCaipAddress();if(!(f&&w))return;let[b,k,A]=w.split(":");if(iM.checkIfSupportedNetwork(b))try{if((await f.getSessions(`${b}:${k}`,A)).length)return;await iV.open({view:"SIWXSignMessage"})}catch(f){console.error("SIWXUtil:initializeIfEnabled",f),tI.sendEvent({type:"track",event:"SIWX_AUTH_ERROR",properties:this.getSIWXEventProperties()}),await tG._getClient()?.disconnect().catch(console.error),t$.reset("Connect"),tH.showError("A problem occurred while trying initialize authentication")}},async requestSignMessage(){let f=ty.state.siwx,w=ts.getPlainAddress(iM.getActiveCaipAddress()),b=iM.getActiveCaipNetwork(),k=tG._getClient();if(!f)throw Error("SIWX is not enabled");if(!w)throw Error("No ActiveCaipAddress found");if(!b)throw Error("No ActiveCaipNetwork or client found");if(!k)throw Error("No ConnectionController client found");try{let A=await f.createMessage({chainId:b.caipNetworkId,accountAddress:w}),N=A.toString();tz.getConnectorId(b.chainNamespace)===eX.CONNECTOR_ID.AUTH&&t$.pushTransactionStack({view:null,goBack:!1,replace:!0});let I=await k.signMessage(N);await f.addSession({data:A,message:N,signature:I}),iV.close(),tI.sendEvent({type:"track",event:"SIWX_AUTH_SUCCESS",properties:this.getSIWXEventProperties()})}catch(w){let f=this.getSIWXEventProperties();iV.state.open&&"ApproveTransaction"!==t$.state.view||await iV.open({view:"SIWXSignMessage"}),f.isSmartAccount?tH.showError("This application might not support Smart Accounts"):tH.showError("Signature declined"),tI.sendEvent({type:"track",event:"SIWX_AUTH_ERROR",properties:f}),console.error("SWIXUtil:requestSignMessage",w)}},async cancelSignMessage(){try{this.getSIWX()?.getRequired?.()?await tG.disconnect():iV.close(),t$.reset("Connect"),tI.sendEvent({event:"CLICK_CANCEL_SIWX",type:"track",properties:this.getSIWXEventProperties()})}catch(f){console.error("SIWXUtil:cancelSignMessage",f)}},async getSessions(){let f=ty.state.siwx,w=ts.getPlainAddress(iM.getActiveCaipAddress()),b=iM.getActiveCaipNetwork();return f&&w&&b?f.getSessions(b.caipNetworkId,w):[]},async isSIWXCloseDisabled(){let f=this.getSIWX();if(f){let w="ApproveTransaction"===t$.state.view,b="SIWXSignMessage"===t$.state.view;if(w||b)return f.getRequired?.()&&0===(await this.getSessions()).length}return!1},async universalProviderAuthenticate({universalProvider:f,chains:w,methods:b}){let k=tF.getSIWX(),A=new Set(w.map(f=>f.split(":")[0]));if(!k||1!==A.size||!A.has("eip155"))return!1;let N=await k.createMessage({chainId:iM.getActiveCaipNetwork()?.caipNetworkId||"",accountAddress:""}),I=await f.authenticate({nonce:N.nonce,domain:N.domain,uri:N.uri,exp:N.expirationTime,iat:N.issuedAt,nbf:N.notBefore,requestId:N.requestId,version:N.version,resources:N.resources,statement:N.statement,chainId:N.chainId,methods:b,chains:[N.chainId,...w.filter(f=>f!==N.chainId)]});if(tH.showLoading("Authenticating...",{autoClose:!1}),iH.setConnectedWalletInfo({...I.session.peer.metadata,name:I.session.peer.metadata.name,icon:I.session.peer.metadata.icons?.[0],type:"WALLET_CONNECT"},Array.from(A)[0]),I?.auths?.length){let w=I.auths.map(w=>{let b=f.client.formatAuthMessage({request:w.p,iss:w.p.iss});return{data:{...w.p,accountAddress:w.p.iss.split(":").slice(-1).join(""),chainId:w.p.iss.split(":").slice(2,4).join(":"),uri:w.p.aud,version:w.p.version||N.version,expirationTime:w.p.exp,issuedAt:w.p.iat,notBefore:w.p.nbf},message:b,signature:w.s.s,cacao:w}});try{await k.setSessions(w),tI.sendEvent({type:"track",event:"SIWX_AUTH_SUCCESS",properties:tF.getSIWXEventProperties()})}catch(w){throw console.error("SIWX:universalProviderAuth - failed to set sessions",w),tI.sendEvent({type:"track",event:"SIWX_AUTH_ERROR",properties:tF.getSIWXEventProperties()}),await f.disconnect().catch(console.error),w}finally{tH.hide()}}return!0},getSIWXEventProperties(){let f=iM.state.activeChain;return{network:iM.state.activeCaipNetwork?.caipNetworkId||"",isSmartAccount:iH.state.preferredAccountTypes?.[f]===tD.ACCOUNT_TYPES.SMART_ACCOUNT}},async clearSessions(){let f=this.getSIWX();f&&await f.setSessions([])}},tV=xe({transactions:[],coinbaseTransactions:{},transactionsByYear:{},lastNetworkInView:void 0,loading:!1,empty:!1,next:void 0}),tZ={state:tV,subscribe:f=>We(tV,()=>f(tV)),setLastNetworkInView(f){tV.lastNetworkInView=f},async fetchTransactions(f,w){if(!f)throw Error("Transactions can't be fetched without an accountAddress");tV.loading=!0;try{let b=await ij.fetchTransactions({account:f,cursor:tV.next,onramp:w,cache:"coinbase"===w?"no-cache":void 0,chainId:iM.state.activeCaipNetwork?.caipNetworkId}),k=this.filterSpamTransactions(b.data),A=this.filterByConnectedChain(k),N=[...tV.transactions,...A];tV.loading=!1,"coinbase"===w?tV.coinbaseTransactions=this.groupTransactionsByYearAndMonth(tV.coinbaseTransactions,b.data):(tV.transactions=N,tV.transactionsByYear=this.groupTransactionsByYearAndMonth(tV.transactionsByYear,A)),tV.empty=0===N.length,tV.next=b.next?b.next:void 0}catch{let w=iM.state.activeChain;tI.sendEvent({type:"track",event:"ERROR_FETCH_TRANSACTIONS",properties:{address:f,projectId:ty.state.projectId,cursor:tV.next,isSmartAccount:iH.state.preferredAccountTypes?.[w]===tD.ACCOUNT_TYPES.SMART_ACCOUNT}}),tH.showError("Failed to fetch transactions"),tV.loading=!1,tV.empty=!0,tV.next=void 0}},groupTransactionsByYearAndMonth:(f={},w=[])=>(w.forEach(w=>{let b=new Date(w.metadata.minedAt).getFullYear(),k=new Date(w.metadata.minedAt).getMonth(),A=f[b]??{},N=(A[k]??[]).filter(f=>f.id!==w.id);f[b]={...A,[k]:[...N,w].sort((f,w)=>new Date(w.metadata.minedAt).getTime()-new Date(f.metadata.minedAt).getTime())}}),f),filterSpamTransactions:f=>f.filter(f=>!f.transfers.every(f=>f.nft_info?.flags.is_spam===!0)),filterByConnectedChain(f){let w=iM.state.activeCaipNetwork?.caipNetworkId;return f.filter(f=>f.metadata.chain===w)},clearCursor(){tV.next=void 0},resetTransactions(){tV.transactions=[],tV.transactionsByYear={},tV.lastNetworkInView=void 0,tV.loading=!1,tV.empty=!1,tV.next=void 0}},tq=xe({wcError:!1,buffering:!1,status:"disconnected"}),tG={state:tq,subscribeKey:(f,w)=>He(tq,f,w),_getClient:()=>tq._client,setClient(f){tq._client=Ir(f)},async connectWalletConnect(){if(ts.isTelegram()||ts.isSafari()&&ts.isIos()){if(k){await k,k=void 0;return}if(!ts.isPairingExpired(tq?.wcPairingExpiry)){let f=tq.wcUri;tq.wcUri=f;return}k=this._getClient()?.connectWalletConnect?.().catch(()=>{}),this.state.status="connecting",await k,k=void 0,tq.wcPairingExpiry=void 0,this.state.status="connected"}else await this._getClient()?.connectWalletConnect?.()},async connectExternal(f,w,b=!0){await this._getClient()?.connectExternal?.(f),b&&iM.setActiveNamespace(w)},async reconnectExternal(f){await this._getClient()?.reconnectExternal?.(f);let w=f.chain||iM.state.activeChain;w&&tz.setConnectorId(f.id,w)},async setPreferredAccountType(f,w){iV.setLoading(!0,iM.state.activeChain);let b=tz.getAuthConnector();b&&(iH.setPreferredAccountType(f,w),await b.provider.setPreferredAccount(f),tn.setPreferredAccountTypes(iH.state.preferredAccountTypes??{[w]:f}),await this.reconnectExternal(b),iV.setLoading(!1,iM.state.activeChain),tI.sendEvent({type:"track",event:"SET_PREFERRED_ACCOUNT_TYPE",properties:{accountType:f,network:iM.state.activeCaipNetwork?.caipNetworkId||""}}))},async signMessage(f){return this._getClient()?.signMessage(f)},parseUnits(f,w){return this._getClient()?.parseUnits(f,w)},formatUnits(f,w){return this._getClient()?.formatUnits(f,w)},async sendTransaction(f){return this._getClient()?.sendTransaction(f)},async getCapabilities(f){return this._getClient()?.getCapabilities(f)},async grantPermissions(f){return this._getClient()?.grantPermissions(f)},async walletGetAssets(f){return this._getClient()?.walletGetAssets(f)??{}},async estimateGas(f){return this._getClient()?.estimateGas(f)},async writeContract(f){return this._getClient()?.writeContract(f)},async getEnsAddress(f){return this._getClient()?.getEnsAddress(f)},async getEnsAvatar(f){return this._getClient()?.getEnsAvatar(f)},checkInstalled(f){return this._getClient()?.checkInstalled?.(f)||!1},resetWcConnection(){tq.wcUri=void 0,tq.wcPairingExpiry=void 0,tq.wcLinking=void 0,tq.recentWallet=void 0,tq.status="disconnected",tZ.resetTransactions(),tn.deleteWalletConnectDeepLink()},resetUri(){tq.wcUri=void 0,tq.wcPairingExpiry=void 0},finalizeWcConnection(){let{wcLinking:f,recentWallet:w}=tG.state;f&&tn.setWalletConnectDeepLink(f),w&&tn.setAppKitRecent(w),tI.sendEvent({type:"track",event:"CONNECT_SUCCESS",properties:{method:f?"mobile":"qrcode",name:t$.state.data?.wallet?.name||"Unknown"}})},setWcBasic(f){tq.wcBasic=f},setUri(f){tq.wcUri=f,tq.wcPairingExpiry=ts.getPairingExpiry()},setWcLinking(f){tq.wcLinking=f},setWcError(f){tq.wcError=f,tq.buffering=!1},setRecentWallet(f){tq.recentWallet=f},setBuffering(f){tq.buffering=f},setStatus(f){tq.status=f},async disconnect(f){try{iV.setLoading(!0,f),await tF.clearSessions(),await iM.disconnect(f),iV.setLoading(!1,f),tz.setFilterByNamespace(void 0)}catch{throw Error("Failed to disconnect")}}},tK=xe({loading:!1,open:!1,selectedNetworkId:void 0,activeChain:void 0,initialized:!1}),tY={state:tK,subscribe:f=>We(tK,()=>f(tK)),subscribeOpen:f=>He(tK,"open",f),set(f){Object.assign(tK,{...tK,...f})}};function Zn(f,{strict:w=!0}={}){return!!f&&"string"==typeof f&&(w?/^0x[0-9a-fA-F]*$/.test(f):f.startsWith("0x"))}function dr(f){return Zn(f,{strict:!1})?Math.ceil((f.length-2)/2):f.length}let tJ="2.27.0",tX={getDocsUrl:({docsBaseUrl:f,docsPath:w="",docsSlug:b})=>w?`${f??"https://viem.sh"}${w}${b?`#${b}`:""}`:void 0,version:`viem@${tJ}`};let de=class de extends Error{constructor(f,w={}){let b=w.cause instanceof de?w.cause.details:w.cause?.message?w.cause.message:w.details,k=w.cause instanceof de&&w.cause.docsPath||w.docsPath,A=tX.getDocsUrl?.({...w,docsPath:k}),N=[f||"An error occurred.","",...w.metaMessages?[...w.metaMessages,""]:[],...A?[`Docs: ${A}`]:[],...b?[`Details: ${b}`]:[],...tX.version?[`Version: ${tX.version}`]:[]].join(`
`);super(N,w.cause?{cause:w.cause}:void 0),Object.defineProperty(this,"details",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"docsPath",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"metaMessages",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"shortMessage",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"version",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"BaseError"}),this.details=b,this.docsPath=k,this.metaMessages=w.metaMessages,this.name=w.name??this.name,this.shortMessage=f,this.version=tJ}walk(f){return wl(this,f)}};function wl(f,w){return w?.(f)?f:f&&"object"==typeof f&&"cause"in f&&void 0!==f.cause?wl(f.cause,w):w?null:f}let ml=class ml extends de{constructor({offset:f,position:w,size:b}){super(`Slice ${"start"===w?"starting":"ending"} at offset "${f}" is out-of-bounds (size: ${b}).`,{name:"SliceOffsetOutOfBoundsError"})}};let bl=class bl extends de{constructor({size:f,targetSize:w,type:b}){super(`${b.charAt(0).toUpperCase()}${b.slice(1).toLowerCase()} size (${f}) exceeds padding size (${w}).`,{name:"SizeExceedsPaddingSizeError"})}};function on(f,{dir:w,size:b=32}={}){return"string"==typeof f?C1(f,{dir:w,size:b}):y1(f,{dir:w,size:b})}function C1(f,{dir:w,size:b=32}={}){if(null===b)return f;let k=f.replace("0x","");if(k.length>2*b)throw new bl({size:Math.ceil(k.length/2),targetSize:b,type:"hex"});return`0x${k["right"===w?"padEnd":"padStart"](2*b,"0")}`}function y1(f,{dir:w,size:b=32}={}){if(null===b)return f;if(f.length>b)throw new bl({size:f.length,targetSize:b,type:"bytes"});let k=new Uint8Array(b);for(let A=0;A<b;A++){let N="right"===w;k[N?A:b-A-1]=f[N?A:f.length-A-1]}return k}let x1=class x1 extends de{constructor({max:f,min:w,signed:b,size:k,value:A}){super(`Number "${A}" is not in safe ${k?`${8*k}-bit ${b?"signed":"unsigned"} `:""}integer range ${f?`(${w} to ${f})`:`(above ${w})`}`,{name:"IntegerOutOfRangeError"})}};let E1=class E1 extends de{constructor({givenSize:f,maxSize:w}){super(`Size cannot exceed ${w} bytes. Given size: ${f} bytes.`,{name:"SizeOverflowError"})}};function sn(f,{dir:w="left"}={}){let b="string"==typeof f?f.replace("0x",""):f,k=0;for(let f=0;f<b.length-1&&"0"===b["left"===w?f:b.length-f-1].toString();f++)k++;return b="left"===w?b.slice(k):b.slice(0,b.length-k),"string"==typeof f?(1===b.length&&"right"===w&&(b=`${b}0`),`0x${b.length%2==1?`0${b}`:b}`):b}function an(f,{size:w}){if(dr(f)>w)throw new E1({givenSize:dr(f),maxSize:w})}function Wt(f,w={}){let{signed:b}=w;w.size&&an(f,{size:w.size});let k=BigInt(f);if(!b)return k;let A=(f.length-2)/2,N=(1n<<8n*BigInt(A)-1n)-1n;return k<=N?k:k-BigInt(`0x${"f".padStart(2*A,"f")}`)-1n}function So(f,w={}){return Number(Wt(f,w))}let tQ=Array.from({length:256},(f,w)=>w.toString(16).padStart(2,"0"));function ie(f,w={}){return"number"==typeof f||"bigint"==typeof f?Ve(f,w):"string"==typeof f?vl(f,w):"boolean"==typeof f?S1(f,w):jt(f,w)}function S1(f,w={}){let b=`0x${Number(f)}`;return"number"==typeof w.size?(an(b,{size:w.size}),on(b,{size:w.size})):b}function jt(f,w={}){let b="";for(let w=0;w<f.length;w++)b+=tQ[f[w]];let k=`0x${b}`;return"number"==typeof w.size?(an(k,{size:w.size}),on(k,{dir:"right",size:w.size})):k}function Ve(f,w={}){let b;let{signed:k,size:A}=w,N=BigInt(f);A?b=k?(1n<<8n*BigInt(A)-1n)-1n:2n**(8n*BigInt(A))-1n:"number"==typeof f&&(b=BigInt(Number.MAX_SAFE_INTEGER));let I="bigint"==typeof b&&k?-b-1n:0;if(b&&N>b||N<I){let w="bigint"==typeof f?"n":"";throw new x1({max:b?`${b}${w}`:void 0,min:`${I}${w}`,signed:k,size:A,value:`${f}${w}`})}let S=`0x${(k&&N<0?(1n<<BigInt(8*A))+BigInt(N):N).toString(16)}`;return A?on(S,{size:A}):S}let t0=new TextEncoder;function vl(f,w={}){let b=t0.encode(f);return jt(b,w)}let t2=new TextEncoder;function Cl(f,w={}){return"number"==typeof f||"bigint"==typeof f?k1(f,w):"boolean"==typeof f?N1(f,w):Zn(f)?kr(f,w):xl(f,w)}function N1(f,w={}){let b=new Uint8Array(1);return b[0]=Number(f),"number"==typeof w.size?(an(b,{size:w.size}),on(b,{size:w.size})):b}let t3={zero:48,nine:57,A:65,F:70,a:97,f:102};function yl(f){return f>=t3.zero&&f<=t3.nine?f-t3.zero:f>=t3.A&&f<=t3.F?f-(t3.A-10):f>=t3.a&&f<=t3.f?f-(t3.a-10):void 0}function kr(f,w={}){let b=f;w.size&&(an(b,{size:w.size}),b=on(b,{dir:"right",size:w.size}));let k=b.slice(2);k.length%2&&(k=`0${k}`);let A=k.length/2,N=new Uint8Array(A);for(let f=0,w=0;f<A;f++){let b=yl(k.charCodeAt(w++)),A=yl(k.charCodeAt(w++));if(void 0===b||void 0===A)throw new de(`Invalid byte sequence ("${k[w-2]}${k[w-1]}" in "${k}").`);N[f]=16*b+A}return N}function k1(f,w){let b=Ve(f,w);return kr(b)}function xl(f,w={}){let b=t2.encode(f);return"number"==typeof w.size?(an(b,{size:w.size}),on(b,{dir:"right",size:w.size})):b}function _o(f){if(!Number.isSafeInteger(f)||f<0)throw Error("positive integer expected, got "+f)}function T1(f){return f instanceof Uint8Array||ArrayBuffer.isView(f)&&"Uint8Array"===f.constructor.name}function Gn(f,...w){if(!T1(f))throw Error("Uint8Array expected");if(w.length>0&&!w.includes(f.length))throw Error("Uint8Array expected of length "+w+", got length="+f.length)}function O1(f){if("function"!=typeof f||"function"!=typeof f.create)throw Error("Hash should be wrapped by utils.wrapConstructor");_o(f.outputLen),_o(f.blockLen)}function cn(f,w=!0){if(f.destroyed)throw Error("Hash instance has been destroyed");if(w&&f.finished)throw Error("Hash#digest() has already been called")}function El(f,w){Gn(f);let b=w.outputLen;if(f.length<b)throw Error("digestInto() expects output buffer of length at least "+b)}let t5=BigInt(4294967296-1),t4=BigInt(32);function $1(f,w=!1){return w?{h:Number(f&t5),l:Number(f>>t4&t5)}:{h:0|Number(f>>t4&t5),l:0|Number(f&t5)}}function P1(f,w=!1){let b=new Uint32Array(f.length),k=new Uint32Array(f.length);for(let A=0;A<f.length;A++){let{h:N,l:I}=$1(f[A],w);[b[A],k[A]]=[N,I]}return[b,k]}let B1=(f,w,b)=>f<<b|w>>>32-b,R1=(f,w,b)=>w<<b|f>>>32-b,L1=(f,w,b)=>w<<b-32|f>>>64-b,U1=(f,w,b)=>f<<b-32|w>>>64-b,t6="object"==typeof globalThis&&"crypto"in globalThis?globalThis.crypto:void 0;function M1(f){return new Uint32Array(f.buffer,f.byteOffset,Math.floor(f.byteLength/4))}function ba(f){return new DataView(f.buffer,f.byteOffset,f.byteLength)}function Tt(f,w){return f<<32-w|f>>>w}let t8=68===new Uint8Array(new Uint32Array([287454020]).buffer)[0];function D1(f){return f<<24&4278190080|f<<8&16711680|f>>>8&65280|f>>>24&255}function _l(f){for(let w=0;w<f.length;w++)f[w]=D1(f[w])}function z1(f){if("string"!=typeof f)throw Error("utf8ToBytes expected string, got "+typeof f);return new Uint8Array(new TextEncoder().encode(f))}function No(f){return"string"==typeof f&&(f=z1(f)),Gn(f),f}function W1(...f){let w=0;for(let b=0;b<f.length;b++){let k=f[b];Gn(k),w+=k.length}let b=new Uint8Array(w);for(let w=0,k=0;w<f.length;w++){let A=f[w];b.set(A,k),k+=A.length}return b}let va=class va{clone(){return this._cloneInto()}};function Il(f){let e=w=>f().update(No(w)).digest(),w=f();return e.outputLen=w.outputLen,e.blockLen=w.blockLen,e.create=()=>f(),e}function j1(f=32){if(t6&&"function"==typeof t6.getRandomValues)return t6.getRandomValues(new Uint8Array(f));if(t6&&"function"==typeof t6.randomBytes)return t6.randomBytes(f);throw Error("crypto.getRandomValues must be defined")}let t7=[],t9=[],rt=[],rr=BigInt(0),ri=BigInt(1),ra=BigInt(2),rn=BigInt(7),rs=BigInt(256),rl=BigInt(113);for(let f=0,w=ri,b=1,k=0;f<24;f++){[b,k]=[k,(2*b+3*k)%5],t7.push(2*(5*k+b)),t9.push((f+1)*(f+2)/2%64);let A=rr;for(let f=0;f<7;f++)(w=(w<<ri^(w>>rn)*rl)%rs)&ra&&(A^=ri<<(ri<<BigInt(f))-ri);rt.push(A)}let[rc,ru]=P1(rt,!0),Ol=(f,w,b)=>b>32?L1(f,w,b):B1(f,w,b),$l=(f,w,b)=>b>32?U1(f,w,b):R1(f,w,b);function Y1(f,w=24){let b=new Uint32Array(10);for(let k=24-w;k<24;k++){for(let w=0;w<10;w++)b[w]=f[w]^f[w+10]^f[w+20]^f[w+30]^f[w+40];for(let w=0;w<10;w+=2){let k=(w+8)%10,A=(w+2)%10,N=b[A],I=b[A+1],S=Ol(N,I,1)^b[k],T=$l(N,I,1)^b[k+1];for(let b=0;b<50;b+=10)f[w+b]^=S,f[w+b+1]^=T}let w=f[2],A=f[3];for(let b=0;b<24;b++){let k=t9[b],N=Ol(w,A,k),I=$l(w,A,k),S=t7[b];w=f[S],A=f[S+1],f[S]=N,f[S+1]=I}for(let w=0;w<50;w+=10){for(let k=0;k<10;k++)b[k]=f[w+k];for(let k=0;k<10;k++)f[w+k]^=~b[(k+2)%10]&b[(k+4)%10]}f[0]^=rc[k],f[1]^=ru[k]}b.fill(0)}let Xc=class Xc extends va{constructor(f,w,b,k=!1,A=24){if(super(),this.blockLen=f,this.suffix=w,this.outputLen=b,this.enableXOF=k,this.rounds=A,this.pos=0,this.posOut=0,this.finished=!1,this.destroyed=!1,_o(b),0>=this.blockLen||this.blockLen>=200)throw Error("Sha3 supports only keccak-f1600 function");this.state=new Uint8Array(200),this.state32=M1(this.state)}keccak(){t8||_l(this.state32),Y1(this.state32,this.rounds),t8||_l(this.state32),this.posOut=0,this.pos=0}update(f){cn(this);let{blockLen:w,state:b}=this;f=No(f);let k=f.length;for(let A=0;A<k;){let N=Math.min(w-this.pos,k-A);for(let w=0;w<N;w++)b[this.pos++]^=f[A++];this.pos===w&&this.keccak()}return this}finish(){if(this.finished)return;this.finished=!0;let{state:f,suffix:w,pos:b,blockLen:k}=this;f[b]^=w,(128&w)!=0&&b===k-1&&this.keccak(),f[k-1]^=128,this.keccak()}writeInto(f){cn(this,!1),Gn(f),this.finish();let w=this.state,{blockLen:b}=this;for(let k=0,A=f.length;k<A;){this.posOut>=b&&this.keccak();let N=Math.min(b-this.posOut,A-k);f.set(w.subarray(this.posOut,this.posOut+N),k),this.posOut+=N,k+=N}return f}xofInto(f){if(!this.enableXOF)throw Error("XOF is not possible for this instance");return this.writeInto(f)}xof(f){return _o(f),this.xofInto(new Uint8Array(f))}digestInto(f){if(El(f,this),this.finished)throw Error("digest() was already called");return this.writeInto(f),this.destroy(),f}digest(){return this.digestInto(new Uint8Array(this.outputLen))}destroy(){this.destroyed=!0,this.state.fill(0)}_cloneInto(f){let{blockLen:w,suffix:b,outputLen:k,rounds:A,enableXOF:N}=this;return f||(f=new Xc(w,b,k,N,A)),f.state32.set(this.state32),f.pos=this.pos,f.posOut=this.posOut,f.finished=this.finished,f.rounds=A,f.suffix=b,f.outputLen=k,f.enableXOF=N,f.destroyed=this.destroyed,f}};let rg=Il(()=>new Xc(136,1,32));function J1(f,w){let b=rg(Zn(f,{strict:!1})?Cl(f):f);return"bytes"===(w||"hex")?b:ie(b)}let ur=class ur extends de{constructor({address:f}){super(`Address "${f}" is invalid.`,{metaMessages:["- Address must be a hex value of 20 bytes (40 hex characters).","- Address must match its checksum counterpart."],name:"InvalidAddressError"})}};let ko=class ko extends Map{constructor(f){super(),Object.defineProperty(this,"maxSize",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.maxSize=f}get(f){let w=super.get(f);return super.has(f)&&void 0!==w&&(this.delete(f),super.set(f,w)),w}set(f,w){if(super.set(f,w),this.maxSize&&this.size>this.maxSize){let f=this.keys().next().value;f&&this.delete(f)}return this}};let rw=new ko(8192);function Q1(f,w){if(rw.has(`${f}.${w}`))return rw.get(`${f}.${w}`);let b=w?`${w}${f.toLowerCase()}`:f.substring(2).toLowerCase(),k=J1(xl(b),"bytes"),A=(w?b.substring(`${w}0x`.length):b).split("");for(let f=0;f<40;f+=2)k[f>>1]>>4>=8&&A[f]&&(A[f]=A[f].toUpperCase()),(15&k[f>>1])>=8&&A[f+1]&&(A[f+1]=A[f+1].toUpperCase());let N=`0x${A.join("")}`;return rw.set(`${f}.${w}`,N),N}let rm=/^0x[a-fA-F0-9]{40}$/,rv=new ko(8192);function Ht(f,w){let{strict:b=!0}=w??{},k=`${f}.${b}`;if(rv.has(k))return rv.get(k);let A=!!rm.test(f)&&(f.toLowerCase()===f||!b||Q1(f)===f);return rv.set(k,A),A}function dn(f){return`0x${f.reduce((f,w)=>f+w.replace("0x",""),"")}`}function th(f,w,b,{strict:k}={}){return Zn(f,{strict:!1})?nh(f,w,b,{strict:k}):rh(f,w,b,{strict:k})}function Bl(f,w){if("number"==typeof w&&w>0&&w>dr(f)-1)throw new ml({offset:w,position:"start",size:dr(f)})}function Rl(f,w,b){if("number"==typeof w&&"number"==typeof b&&dr(f)!==b-w)throw new ml({offset:b,position:"end",size:dr(f)})}function rh(f,w,b,{strict:k}={}){Bl(f,w);let A=f.slice(w,b);return k&&Rl(A,w,b),A}function nh(f,w,b,{strict:k}={}){Bl(f,w);let A=`0x${f.replace("0x","").slice((w??0)*2,(b??f.length)*2)}`;return k&&Rl(A,w,b),A}let Ll=class Ll extends de{constructor({offset:f}){super(`Offset \`${f}\` cannot be negative.`,{name:"NegativeOffsetError"})}};let ih=class ih extends de{constructor({length:f,position:w}){super(`Position \`${w}\` is out of bounds (\`0 < position < ${f}\`).`,{name:"PositionOutOfBoundsError"})}};let oh=class oh extends de{constructor({count:f,limit:w}){super(`Recursive read limit of \`${w}\` exceeded (recursive read count: \`${f}\`).`,{name:"RecursiveReadLimitExceededError"})}};let rb={bytes:new Uint8Array,dataView:new DataView(new ArrayBuffer(0)),position:0,positionReadCount:new Map,recursiveReadCount:0,recursiveReadLimit:Number.POSITIVE_INFINITY,assertReadLimit(){if(this.recursiveReadCount>=this.recursiveReadLimit)throw new oh({count:this.recursiveReadCount+1,limit:this.recursiveReadLimit})},assertPosition(f){if(f<0||f>this.bytes.length-1)throw new ih({length:this.bytes.length,position:f})},decrementPosition(f){if(f<0)throw new Ll({offset:f});let w=this.position-f;this.assertPosition(w),this.position=w},getReadCount(f){return this.positionReadCount.get(f||this.position)||0},incrementPosition(f){if(f<0)throw new Ll({offset:f});let w=this.position+f;this.assertPosition(w),this.position=w},inspectByte(f){let w=f??this.position;return this.assertPosition(w),this.bytes[w]},inspectBytes(f,w){let b=w??this.position;return this.assertPosition(b+f-1),this.bytes.subarray(b,b+f)},inspectUint8(f){let w=f??this.position;return this.assertPosition(w),this.bytes[w]},inspectUint16(f){let w=f??this.position;return this.assertPosition(w+1),this.dataView.getUint16(w)},inspectUint24(f){let w=f??this.position;return this.assertPosition(w+2),(this.dataView.getUint16(w)<<8)+this.dataView.getUint8(w+2)},inspectUint32(f){let w=f??this.position;return this.assertPosition(w+3),this.dataView.getUint32(w)},pushByte(f){this.assertPosition(this.position),this.bytes[this.position]=f,this.position++},pushBytes(f){this.assertPosition(this.position+f.length-1),this.bytes.set(f,this.position),this.position+=f.length},pushUint8(f){this.assertPosition(this.position),this.bytes[this.position]=f,this.position++},pushUint16(f){this.assertPosition(this.position+1),this.dataView.setUint16(this.position,f),this.position+=2},pushUint24(f){this.assertPosition(this.position+2),this.dataView.setUint16(this.position,f>>8),this.dataView.setUint8(this.position+2,255&f),this.position+=3},pushUint32(f){this.assertPosition(this.position+3),this.dataView.setUint32(this.position,f),this.position+=4},readByte(){this.assertReadLimit(),this._touch();let f=this.inspectByte();return this.position++,f},readBytes(f,w){this.assertReadLimit(),this._touch();let b=this.inspectBytes(f);return this.position+=w??f,b},readUint8(){this.assertReadLimit(),this._touch();let f=this.inspectUint8();return this.position+=1,f},readUint16(){this.assertReadLimit(),this._touch();let f=this.inspectUint16();return this.position+=2,f},readUint24(){this.assertReadLimit(),this._touch();let f=this.inspectUint24();return this.position+=3,f},readUint32(){this.assertReadLimit(),this._touch();let f=this.inspectUint32();return this.position+=4,f},get remaining(){return this.bytes.length-this.position},setPosition(f){let w=this.position;return this.assertPosition(f),this.position=f,()=>this.position=w},_touch(){if(this.recursiveReadLimit===Number.POSITIVE_INFINITY)return;let f=this.getReadCount();this.positionReadCount.set(this.position,f+1),f>0&&this.recursiveReadCount++}};function Ul(f,{recursiveReadLimit:w=8192}={}){let b=Object.create(rb);return b.bytes=f,b.dataView=new DataView(f.buffer,f.byteOffset,f.byteLength),b.positionReadCount=new Map,b.recursiveReadLimit=w,b}let Tr=(f,w,b)=>JSON.stringify(f,(f,b)=>{let k="bigint"==typeof b?b.toString():b;return"function"==typeof w?w(f,k):k},b),ry={ether:-9,wei:9};function Ml(f,w){let b=f.toString(),k=b.startsWith("-");k&&(b=b.slice(1));let[A,N]=[(b=b.padStart(w,"0")).slice(0,b.length-w),b.slice(b.length-w)];return N=N.replace(/(0+)$/,""),`${k?"-":""}${A||"0"}${N?`.${N}`:""}`}function xa(f,w="wei"){return Ml(f,ry[w])}function ch(f){let w=Object.entries(f).map(([f,w])=>void 0===w||!1===w?null:[f,w]).filter(Boolean),b=w.reduce((f,[w])=>Math.max(f,w.length),0);return w.map(([f,w])=>`  ${`${f}:`.padEnd(b+1)}  ${w}`).join(`
`)}let lh=class lh extends de{constructor({v:f}){super(`Invalid \`v\` value "${f}". Expected 27 or 28.`,{name:"InvalidLegacyVError"})}};let dh=class dh extends de{constructor({transaction:f}){super("Cannot infer a transaction type from provided transaction.",{metaMessages:["Provided Transaction:","{",ch(f),"}","","To infer the type, either provide:","- a `type` to the Transaction, or","- an EIP-1559 Transaction with `maxFeePerGas`, or","- an EIP-2930 Transaction with `gasPrice` & `accessList`, or","- an EIP-4844 Transaction with `blobs`, `blobVersionedHashes`, `sidecars`, or","- an EIP-7702 Transaction with `authorizationList`, or","- a Legacy Transaction with `gasPrice`"],name:"InvalidSerializableTransactionError"})}};let uh=class uh extends de{constructor({storageKey:f}){super(`Size for storage key "${f}" is invalid. Expected 32 bytes. Got ${Math.floor((f.length-2)/2)} bytes.`,{name:"InvalidStorageKeySizeError"})}};let Ea=f=>f;let Kn=class Kn extends de{constructor({body:f,cause:w,details:b,headers:k,status:A,url:N}){super("HTTP request failed.",{cause:w,details:b,metaMessages:[A&&`Status: ${A}`,`URL: ${Ea(N)}`,f&&`Request body: ${Tr(f)}`].filter(Boolean),name:"HttpRequestError"}),Object.defineProperty(this,"body",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"headers",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"status",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"url",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.body=f,this.headers=k,this.status=A,this.url=N}};let Dl=class Dl extends de{constructor({body:f,error:w,url:b}){super("RPC Request failed.",{cause:w,details:w.message,metaMessages:[`URL: ${Ea(b)}`,`Request body: ${Tr(f)}`],name:"RpcRequestError"}),Object.defineProperty(this,"code",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"data",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.code=w.code,this.data=w.data}};let zl=class zl extends de{constructor({body:f,url:w}){super("The request took too long to respond.",{details:"The request timed out.",metaMessages:[`URL: ${Ea(w)}`,`Request body: ${Tr(f)}`],name:"TimeoutError"})}};let Xe=class Xe extends de{constructor(f,{code:w,docsPath:b,metaMessages:k,name:A,shortMessage:N}){super(N,{cause:f,docsPath:b,metaMessages:k||f?.metaMessages,name:A||"RpcError"}),Object.defineProperty(this,"code",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.name=A||f.name,this.code=f instanceof Dl?f.code:w??-1}};let at=class at extends Xe{constructor(f,w){super(f,w),Object.defineProperty(this,"data",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.data=w.data}};let Gi=class Gi extends Xe{constructor(f){super(f,{code:Gi.code,name:"ParseRpcError",shortMessage:"Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text."})}};Object.defineProperty(Gi,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32700});let qi=class qi extends Xe{constructor(f){super(f,{code:qi.code,name:"InvalidRequestRpcError",shortMessage:"JSON is not a valid request object."})}};Object.defineProperty(qi,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32600});let Ki=class Ki extends Xe{constructor(f,{method:w}={}){super(f,{code:Ki.code,name:"MethodNotFoundRpcError",shortMessage:`The method${w?` "${w}"`:""} does not exist / is not available.`})}};Object.defineProperty(Ki,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32601});let Yi=class Yi extends Xe{constructor(f){super(f,{code:Yi.code,name:"InvalidParamsRpcError",shortMessage:["Invalid parameters were provided to the RPC method.","Double check you have provided the correct parameters."].join(`
`)})}};Object.defineProperty(Yi,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32602});let Ln=class Ln extends Xe{constructor(f){super(f,{code:Ln.code,name:"InternalRpcError",shortMessage:"An internal error was received."})}};Object.defineProperty(Ln,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32603});let Xi=class Xi extends Xe{constructor(f){super(f,{code:Xi.code,name:"InvalidInputRpcError",shortMessage:["Missing or invalid parameters.","Double check you have provided the correct parameters."].join(`
`)})}};Object.defineProperty(Xi,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32e3});let Ji=class Ji extends Xe{constructor(f){super(f,{code:Ji.code,name:"ResourceNotFoundRpcError",shortMessage:"Requested resource not found."}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"ResourceNotFoundRpcError"})}};Object.defineProperty(Ji,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32001});let Qi=class Qi extends Xe{constructor(f){super(f,{code:Qi.code,name:"ResourceUnavailableRpcError",shortMessage:"Requested resource not available."})}};Object.defineProperty(Qi,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32002});let Un=class Un extends Xe{constructor(f){super(f,{code:Un.code,name:"TransactionRejectedRpcError",shortMessage:"Transaction creation failed."})}};Object.defineProperty(Un,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32003});let Qr=class Qr extends Xe{constructor(f,{method:w}={}){super(f,{code:Qr.code,name:"MethodNotSupportedRpcError",shortMessage:`Method${w?` "${w}"`:""} is not supported.`})}};Object.defineProperty(Qr,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32004});let Mn=class Mn extends Xe{constructor(f){super(f,{code:Mn.code,name:"LimitExceededRpcError",shortMessage:"Request exceeds defined limit."})}};Object.defineProperty(Mn,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32005});let eo=class eo extends Xe{constructor(f){super(f,{code:eo.code,name:"JsonRpcVersionUnsupportedError",shortMessage:"Version of JSON-RPC protocol is not supported."})}};Object.defineProperty(eo,"code",{enumerable:!0,configurable:!0,writable:!0,value:-32006});let en=class en extends at{constructor(f){super(f,{code:en.code,name:"UserRejectedRequestError",shortMessage:"User rejected the request."})}};Object.defineProperty(en,"code",{enumerable:!0,configurable:!0,writable:!0,value:4001});let to=class to extends at{constructor(f){super(f,{code:to.code,name:"UnauthorizedProviderError",shortMessage:"The requested method and/or account has not been authorized by the user."})}};Object.defineProperty(to,"code",{enumerable:!0,configurable:!0,writable:!0,value:4100});let ro=class ro extends at{constructor(f,{method:w}={}){super(f,{code:ro.code,name:"UnsupportedProviderMethodError",shortMessage:`The Provider does not support the requested method${w?` " ${w}"`:""}.`})}};Object.defineProperty(ro,"code",{enumerable:!0,configurable:!0,writable:!0,value:4200});let no=class no extends at{constructor(f){super(f,{code:no.code,name:"ProviderDisconnectedError",shortMessage:"The Provider is disconnected from all chains."})}};Object.defineProperty(no,"code",{enumerable:!0,configurable:!0,writable:!0,value:4900});let io=class io extends at{constructor(f){super(f,{code:io.code,name:"ChainDisconnectedError",shortMessage:"The Provider is not connected to the requested chain."})}};Object.defineProperty(io,"code",{enumerable:!0,configurable:!0,writable:!0,value:4901});let oo=class oo extends at{constructor(f){super(f,{code:oo.code,name:"SwitchChainError",shortMessage:"An error occurred when attempting to switch chain."})}};Object.defineProperty(oo,"code",{enumerable:!0,configurable:!0,writable:!0,value:4902});let so=class so extends at{constructor(f){super(f,{code:so.code,name:"UnsupportedNonOptionalCapabilityError",shortMessage:"This Wallet does not support a capability that was not marked as optional."})}};Object.defineProperty(so,"code",{enumerable:!0,configurable:!0,writable:!0,value:5700});let ao=class ao extends at{constructor(f){super(f,{code:ao.code,name:"UnsupportedChainIdError",shortMessage:"This Wallet does not support the requested chain ID."})}};Object.defineProperty(ao,"code",{enumerable:!0,configurable:!0,writable:!0,value:5710});let co=class co extends at{constructor(f){super(f,{code:co.code,name:"DuplicateIdError",shortMessage:"There is already a bundle submitted with this ID."})}};Object.defineProperty(co,"code",{enumerable:!0,configurable:!0,writable:!0,value:5720});let lo=class lo extends at{constructor(f){super(f,{code:lo.code,name:"UnknownBundleIdError",shortMessage:"This bundle id is unknown / has not been submitted"})}};Object.defineProperty(lo,"code",{enumerable:!0,configurable:!0,writable:!0,value:5730});let uo=class uo extends at{constructor(f){super(f,{code:uo.code,name:"BundleTooLargeError",shortMessage:"The call bundle is too large for the Wallet to process."})}};Object.defineProperty(uo,"code",{enumerable:!0,configurable:!0,writable:!0,value:5740});let ho=class ho extends at{constructor(f){super(f,{code:ho.code,name:"AtomicReadyWalletRejectedUpgradeError",shortMessage:"The Wallet can support atomicity after an upgrade, but the user rejected the upgrade."})}};Object.defineProperty(ho,"code",{enumerable:!0,configurable:!0,writable:!0,value:5750});let po=class po extends at{constructor(f){super(f,{code:po.code,name:"AtomicityNotSupportedError",shortMessage:"The wallet does not support atomic execution but the request requires it."})}};Object.defineProperty(po,"code",{enumerable:!0,configurable:!0,writable:!0,value:5760});let ph=class ph extends Xe{constructor(f){super(f,{name:"UnknownRpcError",shortMessage:"An unknown RPC error occurred."})}};function hr(f,w="hex"){let b=Wl(f),k=Ul(new Uint8Array(b.length));return b.encode(k),"hex"===w?jt(k.bytes):k.bytes}function Wl(f){return Array.isArray(f)?fh(f.map(f=>Wl(f))):gh(f)}function fh(f){let w=f.reduce((f,w)=>f+w.length,0),b=jl(w);return{length:w<=55?1+w:1+b+w,encode(k){for(let{encode:A}of(w<=55?k.pushByte(192+w):(k.pushByte(247+b),1===b?k.pushUint8(w):2===b?k.pushUint16(w):3===b?k.pushUint24(w):k.pushUint32(w)),f))A(k)}}}function gh(f){let w="string"==typeof f?kr(f):f,b=jl(w.length);return{length:1===w.length&&w[0]<128?1:w.length<=55?1+w.length:1+b+w.length,encode(f){1===w.length&&w[0]<128||(w.length<=55?f.pushByte(128+w.length):(f.pushByte(183+b),1===b?f.pushUint8(w.length):2===b?f.pushUint16(w.length):3===b?f.pushUint24(w.length):f.pushUint32(w.length))),f.pushBytes(w)}}}function jl(f){if(f<256)return 1;if(f<65536)return 2;if(f<16777216)return 3;if(f<4294967296)return 4;throw new de("Length is too large.")}let Aa=class Aa extends de{constructor({cause:f,message:w}={}){let b=w?.replace("execution reverted: ","")?.replace("execution reverted","");super(`Execution reverted ${b?`with reason: ${b}`:"for an unknown reason"}.`,{cause:f,name:"ExecutionRevertedError"})}};Object.defineProperty(Aa,"code",{enumerable:!0,configurable:!0,writable:!0,value:3}),Object.defineProperty(Aa,"nodeMessage",{enumerable:!0,configurable:!0,writable:!0,value:/execution reverted/});let Yn=class Yn extends de{constructor({cause:f,maxFeePerGas:w}={}){super(`The fee cap (\`maxFeePerGas\`${w?` = ${xa(w)} gwei`:""}) cannot be higher than the maximum allowed value (2^256-1).`,{cause:f,name:"FeeCapTooHighError"})}};Object.defineProperty(Yn,"nodeMessage",{enumerable:!0,configurable:!0,writable:!0,value:/max fee per gas higher than 2\^256-1|fee cap higher than 2\^256-1/});let Sa=class Sa extends de{constructor({cause:f,maxPriorityFeePerGas:w,maxFeePerGas:b}={}){super([`The provided tip (\`maxPriorityFeePerGas\`${w?` = ${xa(w)} gwei`:""}) cannot be higher than the fee cap (\`maxFeePerGas\`${b?` = ${xa(b)} gwei`:""}).`].join(`
`),{cause:f,name:"TipAboveFeeCapError"})}};function To(f,w){return({exclude:b,format:k})=>({exclude:b,format:f=>{let A=w(f);if(b)for(let f of b)delete A[f];return{...A,...k(f)}},type:f})}Object.defineProperty(Sa,"nodeMessage",{enumerable:!0,configurable:!0,writable:!0,value:/max priority fee per gas higher than max fee per gas|tip higher than fee cap/});let rC={legacy:"0x0",eip2930:"0x1",eip1559:"0x2",eip4844:"0x3",eip7702:"0x4"};function mh(f){let w={};return"u">typeof f.authorizationList&&(w.authorizationList=vh(f.authorizationList)),"u">typeof f.accessList&&(w.accessList=f.accessList),"u">typeof f.blobVersionedHashes&&(w.blobVersionedHashes=f.blobVersionedHashes),"u">typeof f.blobs&&("string"!=typeof f.blobs[0]?w.blobs=f.blobs.map(f=>jt(f)):w.blobs=f.blobs),"u">typeof f.data&&(w.data=f.data),"u">typeof f.from&&(w.from=f.from),"u">typeof f.gas&&(w.gas=Ve(f.gas)),"u">typeof f.gasPrice&&(w.gasPrice=Ve(f.gasPrice)),"u">typeof f.maxFeePerBlobGas&&(w.maxFeePerBlobGas=Ve(f.maxFeePerBlobGas)),"u">typeof f.maxFeePerGas&&(w.maxFeePerGas=Ve(f.maxFeePerGas)),"u">typeof f.maxPriorityFeePerGas&&(w.maxPriorityFeePerGas=Ve(f.maxPriorityFeePerGas)),"u">typeof f.nonce&&(w.nonce=Ve(f.nonce)),"u">typeof f.to&&(w.to=f.to),"u">typeof f.type&&(w.type=rC[f.type]),"u">typeof f.value&&(w.value=Ve(f.value)),w}let rx=To("transactionRequest",mh);function vh(f){return f.map(f=>({address:f.address,r:f.r?Ve(BigInt(f.r)):f.r,s:f.s?Ve(BigInt(f.s)):f.s,chainId:Ve(f.chainId),nonce:Ve(f.nonce),..."u">typeof f.yParity?{yParity:Ve(f.yParity)}:{},..."u">typeof f.v&&typeof f.yParity>"u"?{v:Ve(f.v)}:{}}))}let rE=2n**256n-1n,rk={"0x0":"legacy","0x1":"eip2930","0x2":"eip1559","0x3":"eip4844","0x4":"eip7702"};function $o(f){let w={...f,blockHash:f.blockHash?f.blockHash:null,blockNumber:f.blockNumber?BigInt(f.blockNumber):null,chainId:f.chainId?So(f.chainId):void 0,gas:f.gas?BigInt(f.gas):void 0,gasPrice:f.gasPrice?BigInt(f.gasPrice):void 0,maxFeePerBlobGas:f.maxFeePerBlobGas?BigInt(f.maxFeePerBlobGas):void 0,maxFeePerGas:f.maxFeePerGas?BigInt(f.maxFeePerGas):void 0,maxPriorityFeePerGas:f.maxPriorityFeePerGas?BigInt(f.maxPriorityFeePerGas):void 0,nonce:f.nonce?So(f.nonce):void 0,to:f.to?f.to:null,transactionIndex:f.transactionIndex?Number(f.transactionIndex):null,type:f.type?rk[f.type]:void 0,typeHex:f.type?f.type:void 0,value:f.value?BigInt(f.value):void 0,v:f.v?BigInt(f.v):void 0};return f.authorizationList&&(w.authorizationList=Ch(f.authorizationList)),w.yParity=(()=>{if(f.yParity)return Number(f.yParity);if("bigint"==typeof w.v){if(0n===w.v||27n===w.v)return 0;if(1n===w.v||28n===w.v)return 1;if(w.v>=35n)return w.v%2n===0n?1:0}})(),"legacy"===w.type&&(delete w.accessList,delete w.maxFeePerBlobGas,delete w.maxFeePerGas,delete w.maxPriorityFeePerGas,delete w.yParity),"eip2930"===w.type&&(delete w.maxFeePerBlobGas,delete w.maxFeePerGas,delete w.maxPriorityFeePerGas),"eip1559"===w.type&&delete w.maxFeePerBlobGas,w}let rA=To("transaction",$o);function Ch(f){return f.map(f=>({address:f.address,chainId:Number(f.chainId),nonce:Number(f.nonce),r:f.r,s:f.s,yParity:Number(f.yParity)}))}function yh(f){let w=(f.transactions??[]).map(f=>"string"==typeof f?f:$o(f));return{...f,baseFeePerGas:f.baseFeePerGas?BigInt(f.baseFeePerGas):null,blobGasUsed:f.blobGasUsed?BigInt(f.blobGasUsed):void 0,difficulty:f.difficulty?BigInt(f.difficulty):void 0,excessBlobGas:f.excessBlobGas?BigInt(f.excessBlobGas):void 0,gasLimit:f.gasLimit?BigInt(f.gasLimit):void 0,gasUsed:f.gasUsed?BigInt(f.gasUsed):void 0,hash:f.hash?f.hash:null,logsBloom:f.logsBloom?f.logsBloom:null,nonce:f.nonce?f.nonce:null,number:f.number?BigInt(f.number):null,size:f.size?BigInt(f.size):void 0,timestamp:f.timestamp?BigInt(f.timestamp):void 0,transactions:w,totalDifficulty:f.totalDifficulty?BigInt(f.totalDifficulty):null}}let rN=To("block",yh);function Zl(f){let{kzg:w}=f,b=f.to??("string"==typeof f.blobs[0]?"hex":"bytes"),k="string"==typeof f.blobs[0]?f.blobs.map(f=>kr(f)):f.blobs,A=[];for(let f of k)A.push(Uint8Array.from(w.blobToKzgCommitment(f)));return"bytes"===b?A:A.map(f=>jt(f))}function Gl(f){let{kzg:w}=f,b=f.to??("string"==typeof f.blobs[0]?"hex":"bytes"),k="string"==typeof f.blobs[0]?f.blobs.map(f=>kr(f)):f.blobs,A="string"==typeof f.commitments[0]?f.commitments.map(f=>kr(f)):f.commitments,N=[];for(let f=0;f<k.length;f++){let b=k[f],I=A[f];N.push(Uint8Array.from(w.computeBlobKzgProof(b,I)))}return"bytes"===b?N:N.map(f=>jt(f))}function xh(f,w,b,k){if("function"==typeof f.setBigUint64)return f.setBigUint64(w,b,k);let A=BigInt(32),N=BigInt(4294967295),I=Number(b>>A&N),S=Number(b&N),T=k?4:0,O=k?0:4;f.setUint32(w+T,I,k),f.setUint32(w+O,S,k)}function Eh(f,w,b){return f&w^~f&b}function Ah(f,w,b){return f&w^f&b^w&b}let Sh=class Sh extends va{constructor(f,w,b,k){super(),this.blockLen=f,this.outputLen=w,this.padOffset=b,this.isLE=k,this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.buffer=new Uint8Array(f),this.view=ba(this.buffer)}update(f){cn(this);let{view:w,buffer:b,blockLen:k}=this;f=No(f);let A=f.length;for(let N=0;N<A;){let I=Math.min(k-this.pos,A-N);if(I===k){let w=ba(f);for(;k<=A-N;N+=k)this.process(w,N);continue}b.set(f.subarray(N,N+I),this.pos),this.pos+=I,N+=I,this.pos===k&&(this.process(w,0),this.pos=0)}return this.length+=f.length,this.roundClean(),this}digestInto(f){cn(this),El(f,this),this.finished=!0;let{buffer:w,view:b,blockLen:k,isLE:A}=this,{pos:N}=this;w[N++]=128,this.buffer.subarray(N).fill(0),this.padOffset>k-N&&(this.process(b,0),N=0);for(let f=N;f<k;f++)w[f]=0;xh(b,k-8,BigInt(8*this.length),A),this.process(b,0);let I=ba(f),S=this.outputLen;if(S%4)throw Error("_sha2: outputLen should be aligned to 32bit");let T=S/4,O=this.get();if(T>O.length)throw Error("_sha2: outputLen bigger than state");for(let f=0;f<T;f++)I.setUint32(4*f,O[f],A)}digest(){let{buffer:f,outputLen:w}=this;this.digestInto(f);let b=f.slice(0,w);return this.destroy(),b}_cloneInto(f){f||(f=new this.constructor),f.set(...this.get());let{blockLen:w,buffer:b,length:k,finished:A,destroyed:N,pos:I}=this;return f.length=k,f.pos=I,f.finished=A,f.destroyed=N,k%w&&f.buffer.set(b),f}};let rI=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),rS=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),r_=new Uint32Array(64);let Ih=class Ih extends Sh{constructor(){super(64,32,8,!1),this.A=0|rS[0],this.B=0|rS[1],this.C=0|rS[2],this.D=0|rS[3],this.E=0|rS[4],this.F=0|rS[5],this.G=0|rS[6],this.H=0|rS[7]}get(){let{A:f,B:w,C:b,D:k,E:A,F:N,G:I,H:S}=this;return[f,w,b,k,A,N,I,S]}set(f,w,b,k,A,N,I,S){this.A=0|f,this.B=0|w,this.C=0|b,this.D=0|k,this.E=0|A,this.F=0|N,this.G=0|I,this.H=0|S}process(f,w){for(let b=0;b<16;b++,w+=4)r_[b]=f.getUint32(w,!1);for(let f=16;f<64;f++){let w=r_[f-15],b=r_[f-2],k=Tt(w,7)^Tt(w,18)^w>>>3,A=Tt(b,17)^Tt(b,19)^b>>>10;r_[f]=A+r_[f-7]+k+r_[f-16]|0}let{A:b,B:k,C:A,D:N,E:I,F:S,G:T,H:O}=this;for(let f=0;f<64;f++){let w=Tt(I,6)^Tt(I,11)^Tt(I,25),P=O+w+Eh(I,S,T)+rI[f]+r_[f]|0,R=(Tt(b,2)^Tt(b,13)^Tt(b,22))+Ah(b,k,A)|0;O=T,T=S,S=I,I=N+P|0,N=A,A=k,k=b,b=P+R|0}b=b+this.A|0,k=k+this.B|0,A=A+this.C|0,N=N+this.D|0,I=I+this.E|0,S=S+this.F|0,T=T+this.G|0,O=O+this.H|0,this.set(b,k,A,N,I,S,T,O)}roundClean(){r_.fill(0)}destroy(){this.set(0,0,0,0,0,0,0,0),this.buffer.fill(0)}};let rT=Il(()=>new Ih);function Nh(f,w){let b=rT(Zn(f,{strict:!1})?Cl(f):f);return"bytes"===(w||"hex")?b:ie(b)}function kh(f){let{commitment:w,version:b=1}=f,k=f.to??("string"==typeof w?"hex":"bytes"),A=Nh(w,"bytes");return A.set([b],0),"bytes"===k?A:jt(A)}function Th(f){let{commitments:w,version:b}=f,k=f.to??("string"==typeof w[0]?"hex":"bytes"),A=[];for(let f of w)A.push(kh({commitment:f,to:k,version:b}));return A}let Oh=class Oh extends de{constructor({maxSize:f,size:w}){super("Blob size is too large.",{metaMessages:[`Max: ${f} bytes`,`Given: ${w} bytes`],name:"BlobSizeTooLargeError"})}};let ed=class ed extends de{constructor(){super("Blob data must not be empty.",{name:"EmptyBlobError"})}};let $h=class $h extends de{constructor({hash:f,size:w}){super(`Versioned hash "${f}" size is invalid.`,{metaMessages:["Expected: 32",`Received: ${w}`],name:"InvalidVersionedHashSizeError"})}};let Ph=class Ph extends de{constructor({hash:f,version:w}){super(`Versioned hash "${f}" version is invalid.`,{metaMessages:["Expected: 1",`Received: ${w}`],name:"InvalidVersionedHashVersionError"})}};function Bh(f){let w=f.to??("string"==typeof f.data?"hex":"bytes"),b="string"==typeof f.data?kr(f.data):f.data,k=dr(b);if(!k)throw new ed;if(k>761855)throw new Oh({maxSize:761855,size:k});let A=[],N=!0,I=0;for(;N;){let f=Ul(new Uint8Array(131072)),w=0;for(;w<4096;){let k=b.slice(I,I+31);if(f.pushByte(0),f.pushBytes(k),k.length<31){f.pushByte(128),N=!1;break}w++,I+=31}A.push(f)}return"bytes"===w?A.map(f=>f.bytes):A.map(f=>jt(f.bytes))}function Rh(f){let{data:w,kzg:b,to:k}=f,A=f.blobs??Bh({data:w,to:k}),N=f.commitments??Zl({blobs:A,kzg:b,to:k}),I=f.proofs??Gl({blobs:A,commitments:N,kzg:b,to:k}),S=[];for(let f=0;f<A.length;f++)S.push({blob:A[f],commitment:N[f],proof:I[f]});return S}function Lh(f){if(f.type)return f.type;if("u">typeof f.authorizationList)return"eip7702";if("u">typeof f.blobs||"u">typeof f.blobVersionedHashes||"u">typeof f.maxFeePerBlobGas||"u">typeof f.sidecars)return"eip4844";if("u">typeof f.maxFeePerGas||"u">typeof f.maxPriorityFeePerGas)return"eip1559";if("u">typeof f.gasPrice)return"u">typeof f.accessList?"eip2930":"legacy";throw new dh({transaction:f})}function Uh(f,{args:w,eventName:b}={}){return{...f,blockHash:f.blockHash?f.blockHash:null,blockNumber:f.blockNumber?BigInt(f.blockNumber):null,logIndex:f.logIndex?Number(f.logIndex):null,transactionHash:f.transactionHash?f.transactionHash:null,transactionIndex:f.transactionIndex?Number(f.transactionIndex):null,...b?{args:w,eventName:b}:{}}}let Xn=class Xn extends de{constructor({chainId:f}){super("number"==typeof f?`Chain ID "${f}" is invalid.`:"Chain ID is invalid.",{name:"InvalidChainIdError"})}};function Mh(){let t=()=>{},e=()=>{};return{promise:new Promise((f,w)=>{t=f,e=w}),resolve:t,reject:e}}let rO=new Map;function Dh({fn:f,id:w,shouldSplitBatch:b,wait:k=0,sort:A}){let o=async()=>{let w=c();s();let b=w.map(({args:f})=>f);0!==b.length&&f(b).then(f=>{A&&Array.isArray(f)&&f.sort(A);for(let b=0;b<w.length;b++){let{resolve:k}=w[b];k?.([f[b],f])}}).catch(f=>{for(let b=0;b<w.length;b++){let{reject:k}=w[b];k?.(f)}})},s=()=>rO.delete(w),a=()=>c().map(({args:f})=>f),c=()=>rO.get(w)||[],l=f=>rO.set(w,[...c(),f]);return{flush:s,async schedule(f){let{promise:w,resolve:A,reject:N}=Mh();return b?.([...a(),f])&&o(),c().length>0?l({args:f,resolve:A,reject:N}):(l({args:f,resolve:A,reject:N}),setTimeout(o,k)),w}}}async function td(f){return new Promise(w=>setTimeout(w,f))}new ko(128);let rP=256,rR;function zh(f=11){if(!rR||rP+f>512){rR="",rP=0;for(let f=0;f<256;f++)rR+=(256+256*Math.random()|0).toString(16).substring(1)}return rR.substring(rP,rP+++f)}let r$=new ko(8192);function Wh(f,{enabled:w=!0,id:b}){if(!w||!b)return f();if(r$.get(b))return r$.get(b);let k=f().finally(()=>r$.delete(b));return r$.set(b,k),k}function jh(f,{delay:w=100,retryCount:b=2,shouldRetry:k=()=>!0}={}){return new Promise((A,N)=>{let s=async({count:I=0}={})=>{let c=async({error:f})=>{let b="function"==typeof w?w({count:I,error:f}):w;b&&await td(b),s({count:I+1})};try{let w=await f();A(w)}catch(f){if(I<b&&await k({count:I,error:f}))return c({error:f});N(f)}};s()})}function Fh(f,w={}){return async(b,k={})=>{let{dedupe:A=!1,methods:N,retryDelay:I=150,retryCount:S=3,uid:T}={...w,...k},{method:O}=b;if(N?.exclude?.includes(O)||N?.include&&!N.include.includes(O))throw new Qr(Error("method not supported"),{method:O});let P=A?vl(`${T}.${Tr(b)}`):void 0;return Wh(()=>jh(async()=>{try{return await f(b)}catch(f){switch(f.code){case Gi.code:throw new Gi(f);case qi.code:throw new qi(f);case Ki.code:throw new Ki(f,{method:b.method});case Yi.code:throw new Yi(f);case Ln.code:throw new Ln(f);case Xi.code:throw new Xi(f);case Ji.code:throw new Ji(f);case Qi.code:throw new Qi(f);case Un.code:throw new Un(f);case Qr.code:throw new Qr(f,{method:b.method});case Mn.code:throw new Mn(f);case eo.code:throw new eo(f);case en.code:throw new en(f);case to.code:throw new to(f);case ro.code:throw new ro(f);case no.code:throw new no(f);case io.code:throw new io(f);case oo.code:throw new oo(f);case so.code:throw new so(f);case ao.code:throw new ao(f);case co.code:throw new co(f);case lo.code:throw new lo(f);case uo.code:throw new uo(f);case ho.code:throw new ho(f);case po.code:throw new po(f);case 5e3:throw new en(f);default:throw f instanceof de?f:new ph(f)}}},{delay:({count:f,error:w})=>{if(w&&w instanceof Kn){let f=w?.headers?.get("Retry-After");if(f?.match(/\d/))return 1e3*Number.parseInt(f)}return~~(1<<f)*I},retryCount:S,shouldRetry:({error:f})=>Hh(f)}),{enabled:A,id:P})}}function Hh(f){return"code"in f&&"number"==typeof f.code?-1===f.code||f.code===Mn.code||f.code===Ln.code:!(f instanceof Kn)||!f.status||403===f.status||408===f.status||413===f.status||429===f.status||500===f.status||502===f.status||503===f.status||504===f.status}function rd({key:f,methods:w,name:b,request:k,retryCount:A=3,retryDelay:N=150,timeout:I,type:S},T){let O=zh();return{config:{key:f,methods:w,name:b,request:k,retryCount:A,retryDelay:N,timeout:I,type:S},request:Fh(k,{methods:w,retryCount:A,retryDelay:N,uid:O}),value:T}}function nd(f,w={}){let{key:b="fallback",name:k="Fallback",rank:A=!1,shouldThrow:N=Vh,retryCount:I,retryDelay:S}=w;return({chain:w,pollingInterval:T=4e3,timeout:O,...P})=>{let R=f,p=()=>{},$=rd({key:b,name:k,async request({method:f,params:b}){let k;let y=async(A=0)=>{let I=R[A]({...P,chain:w,retryCount:0,timeout:O});try{let w=await I.request({method:f,params:b});return p({method:f,params:b,response:w,transport:I,status:"success"}),w}catch(S){if(p({error:S,method:f,params:b,transport:I,status:"error"}),N(S)||A===R.length-1||!(k??=R.slice(A+1).some(b=>{let{include:k,exclude:A}=b({chain:w}).config.methods||{};return k?k.includes(f):!A||!A.includes(f)})))throw S;return y(A+1)}};return y()},retryCount:I,retryDelay:S,type:"fallback"},{onResponse:f=>p=f,transports:R.map(f=>f({chain:w,retryCount:0}))});if(A){let f="object"==typeof A?A:{};Zh({chain:w,interval:f.interval??T,onTransports:f=>R=f,ping:f.ping,sampleCount:f.sampleCount,timeout:f.timeout,transports:R,weights:f.weights})}return $}}function Vh(f){return!!("code"in f&&"number"==typeof f.code&&(f.code===Un.code||f.code===en.code||Aa.nodeMessage.test(f.message)||5e3===f.code))}function Zh({chain:f,interval:w=4e3,onTransports:b,ping:k,sampleCount:A=10,timeout:N=1e3,transports:I,weights:S={}}){let{stability:T=.7,latency:O=.3}=S,P=[],u=async()=>{let S=await Promise.all(I.map(async w=>{let b,A;let I=w({chain:f,retryCount:0,timeout:N}),S=Date.now();try{await (k?k({transport:I}):I.request({method:"net_listening"})),A=1}catch{A=0}finally{b=Date.now()}return{latency:b-S,success:A}}));P.push(S),P.length>A&&P.shift();let R=Math.max(...P.map(f=>Math.max(...f.map(({latency:f})=>f)))),$=I.map((f,w)=>{let b=P.map(f=>f[w].latency),k=1-b.reduce((f,w)=>f+w,0)/b.length/R,A=P.map(f=>f[w].success),N=A.reduce((f,w)=>f+w,0)/A.length;return 0===N?[0,w]:[O*k+T*N,w]}).sort((f,w)=>w[0]-f[0]);b($.map(([,f])=>I[f])),await td(w),u()};u()}let Gh=class Gh extends de{constructor(){super("No URL was provided to the Transport. Please provide a valid RPC URL to the Transport.",{docsPath:"/docs/clients/intro",name:"UrlRequiredError"})}};function qh(f,{errorInstance:w=Error("timed out"),timeout:b,signal:k}){return new Promise((A,N)=>{(async()=>{let I;try{let S=new AbortController;b>0&&(I=setTimeout(()=>{k?S.abort():N(w)},b)),A(await f({signal:S?.signal||null}))}catch(f){f?.name==="AbortError"&&N(w),N(f)}finally{clearTimeout(I)}})()})}function Kh(){return{current:0,take(){return this.current++},reset(){this.current=0}}}let rL=Kh();function Yh(f,w={}){return{async request(b){let{body:k,onRequest:A=w.onRequest,onResponse:N=w.onResponse,timeout:I=w.timeout??1e4}=b,S={...w.fetchOptions??{},...b.fetchOptions??{}},{headers:T,method:O,signal:P}=S;try{let w;let b=await qh(async({signal:w})=>{let b={...S,body:Array.isArray(k)?Tr(k.map(f=>({jsonrpc:"2.0",id:f.id??rL.take(),...f}))):Tr({jsonrpc:"2.0",id:k.id??rL.take(),...k}),headers:{"Content-Type":"application/json",...T},method:O||"POST",signal:P||(I>0?w:null)},N=new Request(f,b),R=await A?.(N,b)??{...b,url:f};return await fetch(R.url??f,R)},{errorInstance:new zl({body:k,url:f}),timeout:I,signal:!0});if(N&&await N(b),b.headers.get("Content-Type")?.startsWith("application/json"))w=await b.json();else{w=await b.text();try{w=JSON.parse(w||"{}")}catch(f){if(b.ok)throw f;w={error:w}}}if(!b.ok)throw new Kn({body:k,details:Tr(w.error)||b.statusText,headers:b.headers,status:b.status,url:f});return w}catch(w){throw w instanceof Kn||w instanceof zl?w:new Kn({body:k,cause:w,url:f})}}}}function Lo(f,w={}){let{batch:b,fetchOptions:k,key:A="http",methods:N,name:I="HTTP JSON-RPC",onFetchRequest:S,onFetchResponse:T,retryDelay:O,raw:P}=w;return({chain:R,retryCount:$,timeout:L})=>{let{batchSize:M=1e3,wait:U=0}="object"==typeof b?b:{},z=w.retryCount??$,D=L??w.timeout??1e4,j=f||R?.rpcUrls.default.http[0];if(!j)throw new Gh;let W=Yh(j,{fetchOptions:k,onRequest:S,onResponse:T,timeout:D});return rd({key:A,methods:N,name:I,async request({method:f,params:w}){let k={method:f,params:w},{schedule:A}=Dh({id:j,wait:U,shouldSplitBatch:f=>f.length>M,fn:f=>W.request({body:f}),sort:(f,w)=>f.id-w.id}),Z=async f=>b?A(f):[await W.request({body:f})],[{error:N,result:I}]=await Z(k);if(P)return{error:N,result:I};if(N)throw new Dl({body:k,error:N,url:j});return I},retryCount:z,retryDelay:O,timeout:D,type:"http"},{fetchOptions:k,url:j})}}function J(f){return{formatters:void 0,fees:void 0,serializers:void 0,...f}}function Xh(f){let{authorizationList:w}=f;if(w)for(let f of w){let{chainId:w}=f,b=f.address;if(!Ht(b))throw new ur({address:b});if(w<0)throw new Xn({chainId:w})}ka(f)}function Jh(f){let{blobVersionedHashes:w}=f;if(w){if(0===w.length)throw new ed;for(let f of w){let w=dr(f),b=So(th(f,0,1));if(32!==w)throw new $h({hash:f,size:w});if(1!==b)throw new Ph({hash:f,version:b})}}ka(f)}function ka(f){let{chainId:w,maxPriorityFeePerGas:b,maxFeePerGas:k,to:A}=f;if(w<=0)throw new Xn({chainId:w});if(A&&!Ht(A))throw new ur({address:A});if(k&&k>rE)throw new Yn({maxFeePerGas:k});if(b&&k&&b>k)throw new Sa({maxFeePerGas:k,maxPriorityFeePerGas:b})}function Qh(f){let{chainId:w,maxPriorityFeePerGas:b,gasPrice:k,maxFeePerGas:A,to:N}=f;if(w<=0)throw new Xn({chainId:w});if(N&&!Ht(N))throw new ur({address:N});if(b||A)throw new de("`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid EIP-2930 Transaction attribute.");if(k&&k>rE)throw new Yn({maxFeePerGas:k})}function ep(f){let{chainId:w,maxPriorityFeePerGas:b,gasPrice:k,maxFeePerGas:A,to:N}=f;if(N&&!Ht(N))throw new ur({address:N});if("u">typeof w&&w<=0)throw new Xn({chainId:w});if(b||A)throw new de("`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid Legacy Transaction attribute.");if(k&&k>rE)throw new Yn({maxFeePerGas:k})}function Jn(f){if(!f||0===f.length)return[];let w=[];for(let b=0;b<f.length;b++){let{address:k,storageKeys:A}=f[b];for(let f=0;f<A.length;f++)if(A[f].length-2!=64)throw new uh({storageKey:A[f]});if(!Ht(k,{strict:!1}))throw new ur({address:k});w.push([k,A])}return w}function tp(f,w){let b=Lh(f);return"eip1559"===b?ip(f,w):"eip2930"===b?op(f,w):"eip4844"===b?np(f,w):"eip7702"===b?rp(f,w):sp(f,w)}function rp(f,w){let{authorizationList:b,chainId:k,gas:A,nonce:N,to:I,value:S,maxFeePerGas:T,maxPriorityFeePerGas:O,accessList:P,data:R}=f;Xh(f);let $=Jn(P),L=ap(b);return dn(["0x04",hr([ie(k),N?ie(N):"0x",O?ie(O):"0x",T?ie(T):"0x",A?ie(A):"0x",I??"0x",S?ie(S):"0x",R??"0x",$,L,...un(f,w)])])}function np(f,w){let{chainId:b,gas:k,nonce:A,to:N,value:I,maxFeePerBlobGas:S,maxFeePerGas:T,maxPriorityFeePerGas:O,accessList:P,data:R}=f;Jh(f);let $=f.blobVersionedHashes,L=f.sidecars;if(f.blobs&&(typeof $>"u"||typeof L>"u")){let w="string"==typeof f.blobs[0]?f.blobs:f.blobs.map(f=>jt(f)),b=f.kzg,k=Zl({blobs:w,kzg:b});if(typeof $>"u"&&($=Th({commitments:k})),typeof L>"u"){let f=Gl({blobs:w,commitments:k,kzg:b});L=Rh({blobs:w,commitments:k,proofs:f})}}let M=Jn(P),U=[ie(b),A?ie(A):"0x",O?ie(O):"0x",T?ie(T):"0x",k?ie(k):"0x",N??"0x",I?ie(I):"0x",R??"0x",M,S?ie(S):"0x",$??[],...un(f,w)],z=[],D=[],j=[];if(L)for(let f=0;f<L.length;f++){let{blob:w,commitment:b,proof:k}=L[f];z.push(w),D.push(b),j.push(k)}return dn(["0x03",hr(L?[U,z,D,j]:U)])}function ip(f,w){let{chainId:b,gas:k,nonce:A,to:N,value:I,maxFeePerGas:S,maxPriorityFeePerGas:T,accessList:O,data:P}=f;ka(f);let R=Jn(O),$=[ie(b),A?ie(A):"0x",T?ie(T):"0x",S?ie(S):"0x",k?ie(k):"0x",N??"0x",I?ie(I):"0x",P??"0x",R,...un(f,w)];return dn(["0x02",hr($)])}function op(f,w){let{chainId:b,gas:k,data:A,nonce:N,to:I,value:S,accessList:T,gasPrice:O}=f;Qh(f);let P=Jn(T),R=[ie(b),N?ie(N):"0x",O?ie(O):"0x",k?ie(k):"0x",I??"0x",S?ie(S):"0x",A??"0x",P,...un(f,w)];return dn(["0x01",hr(R)])}function sp(f,w){let{chainId:b=0,gas:k,data:A,nonce:N,to:I,value:S,gasPrice:T}=f;ep(f);let O=[N?ie(N):"0x",T?ie(T):"0x",k?ie(k):"0x",I??"0x",S?ie(S):"0x",A??"0x"];if(w){let f=(()=>{if(w.v>=35n)return(w.v-35n)/2n>0?w.v:27n+(35n===w.v?0n:1n);if(b>0)return BigInt(2*b)+BigInt(35n+w.v-27n);let f=27n+(27n===w.v?0n:1n);if(w.v!==f)throw new lh({v:w.v});return f})(),k=sn(w.r),A=sn(w.s);O=[...O,ie(f),"0x00"===k?"0x":k,"0x00"===A?"0x":A]}else b>0&&(O=[...O,ie(b),"0x","0x"]);return hr(O)}function un(f,w){let b=w??f,{v:k,yParity:A}=b;if(typeof b.r>"u"||typeof b.s>"u"||typeof k>"u"&&typeof A>"u")return[];let N=sn(b.r),I=sn(b.s);return["number"==typeof A?A?ie(1):"0x":0n===k?"0x":1n===k?ie(1):27n===k?"0x":ie(1),"0x00"===N?"0x":N,"0x00"===I?"0x":I]}function ap(f){if(!f||0===f.length)return[];let w=[];for(let b of f){let{chainId:f,nonce:k,...A}=b,N=b.address;w.push([f?ie(f):"0x",N,k?ie(k):"0x",...un({},A)])}return w}let rB={"0x0":"reverted","0x1":"success"};function lp(f){let w={...f,blockNumber:f.blockNumber?BigInt(f.blockNumber):null,contractAddress:f.contractAddress?f.contractAddress:null,cumulativeGasUsed:f.cumulativeGasUsed?BigInt(f.cumulativeGasUsed):null,effectiveGasPrice:f.effectiveGasPrice?BigInt(f.effectiveGasPrice):null,gasUsed:f.gasUsed?BigInt(f.gasUsed):null,logs:f.logs?f.logs.map(f=>Uh(f)):null,to:f.to?f.to:null,transactionIndex:f.transactionIndex?So(f.transactionIndex):null,status:f.status?rB[f.status]:null,type:f.type?rk[f.type]||f.type:null};return f.blobGasPrice&&(w.blobGasPrice=BigInt(f.blobGasPrice)),f.blobGasUsed&&(w.blobGasUsed=BigInt(f.blobGasUsed)),w}let rM=To("transactionReceipt",lp),rU=new Uint8Array([7,4,13,1,10,6,15,3,12,0,9,5,2,14,11,8]),rz=new Uint8Array(Array(16).fill(0).map((f,w)=>w)),rD=rz.map(f=>(9*f+5)%16),rj=[rz],rW=[rD];for(let f=0;f<4;f++)for(let w of[rj,rW])w.push(w[f].map(f=>rU[f]));/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */let rH=BigInt(0),rF=BigInt(1),rV=BigInt(2);function Or(f){return f instanceof Uint8Array||ArrayBuffer.isView(f)&&"Uint8Array"===f.constructor.name}function Qn(f){if(!Or(f))throw Error("Uint8Array expected")}function hn(f,w){if("boolean"!=typeof w)throw Error(f+" boolean expected, got "+w)}let rZ=Array.from({length:256},(f,w)=>w.toString(16).padStart(2,"0"));function pn(f){Qn(f);let w="";for(let b=0;b<f.length;b++)w+=rZ[f[b]];return w}function fn(f){let w=f.toString(16);return 1&w.length?"0"+w:w}function Ta(f){if("string"!=typeof f)throw Error("hex string expected, got "+typeof f);return""===f?rH:BigInt("0x"+f)}let rq={_0:48,_9:57,A:65,F:70,a:97,f:102};function sd(f){return f>=rq._0&&f<=rq._9?f-rq._0:f>=rq.A&&f<=rq.F?f-(rq.A-10):f>=rq.a&&f<=rq.f?f-(rq.a-10):void 0}function gn(f){if("string"!=typeof f)throw Error("hex string expected, got "+typeof f);let w=f.length,b=w/2;if(w%2)throw Error("hex string expected, got unpadded hex of length "+w);let k=new Uint8Array(b);for(let w=0,A=0;w<b;w++,A+=2){let b=sd(f.charCodeAt(A)),N=sd(f.charCodeAt(A+1));if(void 0===b||void 0===N){let w=f[A]+f[A+1];throw Error('hex string expected, got non-hex character "'+w+'" at index '+A)}k[w]=16*b+N}return k}function $r(f){return Ta(pn(f))}function Oa(f){return Qn(f),Ta(pn(Uint8Array.from(f).reverse()))}function wn(f,w){return gn(f.toString(16).padStart(2*w,"0"))}function $a(f,w){return wn(f,w).reverse()}function mp(f){return gn(fn(f))}function xt(f,w,b){let k;if("string"==typeof w)try{k=gn(w)}catch(w){throw Error(f+" must be hex string or Uint8Array, cause: "+w)}else if(Or(w))k=Uint8Array.from(w);else throw Error(f+" must be hex string or Uint8Array");let A=k.length;if("number"==typeof b&&A!==b)throw Error(f+" of length "+b+" expected, got "+A);return k}function ei(...f){let w=0;for(let b=0;b<f.length;b++){let k=f[b];Qn(k),w+=k.length}let b=new Uint8Array(w);for(let w=0,k=0;w<f.length;w++){let A=f[w];b.set(A,k),k+=A.length}return b}function bp(f,w){if(f.length!==w.length)return!1;let b=0;for(let k=0;k<f.length;k++)b|=f[k]^w[k];return 0===b}function vp(f){if("string"!=typeof f)throw Error("string expected");return new Uint8Array(new TextEncoder().encode(f))}let Pa=f=>"bigint"==typeof f&&rH<=f;function Do(f,w,b){return Pa(f)&&Pa(w)&&Pa(b)&&w<=f&&f<b}function Pr(f,w,b,k){if(!Do(w,b,k))throw Error("expected valid "+f+": "+b+" <= n < "+k+", got "+w)}function ad(f){let w;for(w=0;f>rH;f>>=rF,w+=1);return w}function Cp(f,w){return f>>BigInt(w)&rF}function yp(f,w,b){return f|(b?rF:rH)<<BigInt(w)}let Ba=f=>(rV<<BigInt(f-1))-rF,Ra=f=>new Uint8Array(f),cd=f=>Uint8Array.from(f);function ld(f,w,b){if("number"!=typeof f||f<2)throw Error("hashLen must be a number");if("number"!=typeof w||w<2)throw Error("qByteLen must be a number");if("function"!=typeof b)throw Error("hmacFn must be a function");let k=Ra(f),A=Ra(f),N=0,s=()=>{k.fill(1),A.fill(0),N=0},a=(...f)=>b(A,k,...f),c=(f=Ra())=>{A=a(cd([0]),f),k=a(),0!==f.length&&(A=a(cd([1]),f),k=a())},l=()=>{if(N++>=1e3)throw Error("drbg: tried 1000 values");let f=0,b=[];for(;f<w;){k=a();let w=k.slice();b.push(w),f+=k.length}return ei(...b)};return(f,w)=>{let b;for(s(),c(f);!(b=w(l()));)c();return s(),b}}let rG={bigint:f=>"bigint"==typeof f,function:f=>"function"==typeof f,boolean:f=>"boolean"==typeof f,string:f=>"string"==typeof f,stringOrUint8Array:f=>"string"==typeof f||Or(f),isSafeInteger:f=>Number.isSafeInteger(f),array:f=>Array.isArray(f),field:(f,w)=>w.Fp.isValid(f),hash:f=>"function"==typeof f&&Number.isSafeInteger(f.outputLen)};function ti(f,w,b={}){let n=(w,b,k)=>{let A=rG[b];if("function"!=typeof A)throw Error("invalid validator function");let N=f[w];if(!(k&&void 0===N)&&!A(N,f))throw Error("param "+String(w)+" is invalid. Expected "+b+", got "+N)};for(let[f,b]of Object.entries(w))n(f,b,!1);for(let[f,w]of Object.entries(b))n(f,w,!0);return f}function La(f){let w=new WeakMap;return(b,...k)=>{let A=w.get(b);if(void 0!==A)return A;let N=f(b,...k);return w.set(b,N),N}}var rK=Object.freeze({__proto__:null,isBytes:Or,abytes:Qn,abool:hn,bytesToHex:pn,numberToHexUnpadded:fn,hexToNumber:Ta,hexToBytes:gn,bytesToNumberBE:$r,bytesToNumberLE:Oa,numberToBytesBE:wn,numberToBytesLE:$a,numberToVarBytesBE:mp,ensureBytes:xt,concatBytes:ei,equalBytes:bp,utf8ToBytes:vp,inRange:Do,aInRange:Pr,bitLen:ad,bitGet:Cp,bitSet:yp,bitMask:Ba,createHmacDrbg:ld,validateObject:ti,notImplemented:()=>{throw Error("not implemented")},memoized:La});function _p(){return"0.1.1"}let Ge=class Ge extends Error{constructor(f,w={}){let b=(()=>{if(w.cause instanceof Ge){if(w.cause.details)return w.cause.details;if(w.cause.shortMessage)return w.cause.shortMessage}return w.cause?.message?w.cause.message:w.details})(),k=w.cause instanceof Ge&&w.cause.docsPath||w.docsPath,A=`https://oxlib.sh${k??""}`,N=[f||"An error occurred.",...w.metaMessages?["",...w.metaMessages]:[],...b||k?["",b?`Details: ${b}`:void 0,k?`See: ${A}`:void 0]:[]].filter(f=>"string"==typeof f).join(`
`);super(N,w.cause?{cause:w.cause}:void 0),Object.defineProperty(this,"details",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"docs",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"docsPath",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"shortMessage",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"cause",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"BaseError"}),Object.defineProperty(this,"version",{enumerable:!0,configurable:!0,writable:!0,value:`ox@${_p()}`}),this.cause=w.cause,this.details=b,this.docs=A,this.docsPath=k,this.shortMessage=f}walk(f){return dd(this,f)}};function dd(f,w){return w?.(f)?f:f&&"object"==typeof f&&"cause"in f&&f.cause?dd(f.cause,w):w?null:f}function Ip(f,w){if(f.length>w)throw new Rp({givenSize:f.length,maxSize:w})}let rY={zero:48,nine:57,A:65,F:70,a:97,f:102};function ud(f){return f>=rY.zero&&f<=rY.nine?f-rY.zero:f>=rY.A&&f<=rY.F?f-(rY.A-10):f>=rY.a&&f<=rY.f?f-(rY.a-10):void 0}function Np(f,w={}){let{dir:b,size:k=32}=w;if(0===k)return f;if(f.length>k)throw new Lp({size:f.length,targetSize:k,type:"Bytes"});let A=new Uint8Array(k);for(let w=0;w<k;w++){let N="right"===b;A[N?w:k-w-1]=f[N?w:f.length-w-1]}return A}function Ua(f,w){if(Da(f)>w)throw new Fp({givenSize:Da(f),maxSize:w})}function hd(f,w={}){let{dir:b,size:k=32}=w;if(0===k)return f;let A=f.replace("0x","");if(A.length>2*k)throw new Hp({size:Math.ceil(A.length/2),targetSize:k,type:"Hex"});return`0x${A["right"===b?"padEnd":"padStart"](2*k,"0")}`}let rJ=new TextEncoder;function Tp(f){return f instanceof Uint8Array?f:"string"==typeof f?$p(f):Op(f)}function Op(f){return f instanceof Uint8Array?f:new Uint8Array(f)}function $p(f,w={}){let{size:b}=w,k=f;b&&(Ua(f,b),k=Ma(f,b));let A=k.slice(2);A.length%2&&(A=`0${A}`);let N=A.length/2,I=new Uint8Array(N);for(let f=0,w=0;f<N;f++){let b=ud(A.charCodeAt(w++)),k=ud(A.charCodeAt(w++));if(void 0===b||void 0===k)throw new Ge(`Invalid byte sequence ("${A[w-2]}${A[w-1]}" in "${A}").`);I[f]=16*b+k}return I}function Pp(f,w={}){let{size:b}=w,k=rJ.encode(f);return"number"==typeof b?(Ip(k,b),Bp(k,b)):k}function Bp(f,w){return Np(f,{dir:"right",size:w})}let Rp=class Rp extends Ge{constructor({givenSize:f,maxSize:w}){super(`Size cannot exceed \`${w}\` bytes. Given size: \`${f}\` bytes.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Bytes.SizeOverflowError"})}};let Lp=class Lp extends Ge{constructor({size:f,targetSize:w,type:b}){super(`${b.charAt(0).toUpperCase()}${b.slice(1).toLowerCase()} size (\`${f}\`) exceeds padding size (\`${w}\`).`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Bytes.SizeExceedsPaddingSizeError"})}};let rX=new TextEncoder,rQ=Array.from({length:256},(f,w)=>w.toString(16).padStart(2,"0"));function fd(...f){return`0x${f.reduce((f,w)=>f+w.replace("0x",""),"")}`}function Dp(f,w={}){let b=`0x${Number(f)}`;return"number"==typeof w.size?(Ua(b,w.size),zo(b,w.size)):b}function gd(f,w={}){let b="";for(let w=0;w<f.length;w++)b+=rQ[f[w]];let k=`0x${b}`;return"number"==typeof w.size?(Ua(k,w.size),Ma(k,w.size)):k}function zp(f,w={}){let b;let{signed:k,size:A}=w,N=BigInt(f);A?b=k?(1n<<8n*BigInt(A)-1n)-1n:2n**(8n*BigInt(A))-1n:"number"==typeof f&&(b=BigInt(Number.MAX_SAFE_INTEGER));let I="bigint"==typeof b&&k?-b-1n:0;if(b&&N>b||N<I){let w="bigint"==typeof f?"n":"";throw new jp({max:b?`${b}${w}`:void 0,min:`${I}${w}`,signed:k,size:A,value:`${f}${w}`})}let S=`0x${(k&&N<0?(1n<<BigInt(8*A))+BigInt(N):N).toString(16)}`;return A?zo(S,A):S}function Wp(f,w={}){return gd(rX.encode(f),w)}function zo(f,w){return hd(f,{dir:"left",size:w})}function Ma(f,w){return hd(f,{dir:"right",size:w})}function Da(f){return Math.ceil((f.length-2)/2)}let jp=class jp extends Ge{constructor({max:f,min:w,signed:b,size:k,value:A}){super(`Number \`${A}\` is not in safe${k?` ${8*k}-bit`:""}${b?" signed":" unsigned"} integer range ${f?`(\`${w}\` to \`${f}\`)`:`(above \`${w}\`)`}`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Hex.IntegerOutOfRangeError"})}};let Fp=class Fp extends Ge{constructor({givenSize:f,maxSize:w}){super(`Size cannot exceed \`${w}\` bytes. Given size: \`${f}\` bytes.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Hex.SizeOverflowError"})}};let Hp=class Hp extends Ge{constructor({size:f,targetSize:w,type:b}){super(`${b.charAt(0).toUpperCase()}${b.slice(1).toLowerCase()} size (\`${f}\`) exceeds padding size (\`${w}\`).`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Hex.SizeExceedsPaddingSizeError"})}};function Vp(f,w={}){let{as:b="string"==typeof f?"Hex":"Bytes"}=w,k=rg(Tp(f));return"Bytes"===b?k:gd(k)}let Zp=class Zp extends Map{constructor(f){super(),Object.defineProperty(this,"maxSize",{enumerable:!0,configurable:!0,writable:!0,value:void 0}),this.maxSize=f}get(f){let w=super.get(f);return super.has(f)&&void 0!==w&&(this.delete(f),super.set(f,w)),w}set(f,w){if(super.set(f,w),this.maxSize&&this.size>this.maxSize){let f=this.keys().next().value;f&&this.delete(f)}return this}};let r0={checksum:new Zp(8192)},r2=r0.checksum,r3=/^0x[a-fA-F0-9]{40}$/;function wd(f,w={}){let{strict:b=!0}=w;if(!r3.test(f))throw new md({address:f,cause:new Yp});if(b){if(f.toLowerCase()===f)return;if(Kp(f)!==f)throw new md({address:f,cause:new Xp})}}function Kp(f){if(r2.has(f))return r2.get(f);wd(f,{strict:!1});let w=f.substring(2).toLowerCase(),b=Vp(Pp(w),{as:"Bytes"}),k=w.split("");for(let f=0;f<40;f+=2)b[f>>1]>>4>=8&&k[f]&&(k[f]=k[f].toUpperCase()),(15&b[f>>1])>=8&&k[f+1]&&(k[f+1]=k[f+1].toUpperCase());let A=`0x${k.join("")}`;return r2.set(f,A),A}let md=class md extends Ge{constructor({address:f,cause:w}){super(`Address "${f}" is invalid.`,{cause:w}),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Address.InvalidAddressError"})}};let Yp=class Yp extends Ge{constructor(){super("Address is not a 20 byte (40 hexadecimal character) value."),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Address.InvalidInputError"})}};let Xp=class Xp extends Ge{constructor(){super("Address does not match its checksum counterpart."),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"Address.InvalidChecksumError"})}};let r5=/^(.*)\[([0-9]*)\]$/,r4=/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/,r6=/^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;function Wa(f,w){if(f.length!==w.length)throw new rf({expectedLength:f.length,givenLength:w.length});let b=[];for(let k=0;k<f.length;k++){let A=f[k],N=w[k];b.push(Wa.encode(A,N))}return fd(...b)}!function(f){function e(f,w,b=!1){if("address"===f)return wd(w),zo(w.toLowerCase(),b?32:0);if("string"===f)return Wp(w);if("bytes"===f)return w;if("bool"===f)return zo(Dp(w),b?32:1);let k=f.match(r6);if(k){let[f,A,N="256"]=k,I=Number.parseInt(N)/8;return zp(w,{size:b?32:I,signed:"int"===A})}let A=f.match(r4);if(A){let[f,k]=A;if(Number.parseInt(k)!==(w.length-2)/2)throw new tf({expectedSize:Number.parseInt(k),value:w});return Ma(w,b?32:0)}let N=f.match(r5);if(N&&Array.isArray(w)){let[f,b]=N,k=[];for(let f=0;f<w.length;f++)k.push(e(b,w[f],!0));return 0===k.length?"0x":fd(...k)}throw new nf(f)}f.encode=e}(Wa||(Wa={}));let tf=class tf extends Ge{constructor({expectedSize:f,value:w}){super(`Size of bytes "${w}" (bytes${Da(w)}) does not match expected size (bytes${f}).`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiParameters.BytesSizeMismatchError"})}};let rf=class rf extends Ge{constructor({expectedLength:f,givenLength:w}){super(["ABI encoding parameters/values length mismatch.",`Expected length (parameters): ${f}`,`Given length (values): ${w}`].join(`
`)),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiParameters.LengthMismatchError"})}};let nf=class nf extends Ge{constructor(f){super(`Type \`${f}\` is not a valid ABI Type.`),Object.defineProperty(this,"name",{enumerable:!0,configurable:!0,writable:!0,value:"AbiParameters.InvalidTypeError"})}};let bd=class bd extends va{constructor(f,w){super(),this.finished=!1,this.destroyed=!1,O1(f);let b=No(w);if(this.iHash=f.create(),"function"!=typeof this.iHash.update)throw Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let k=this.blockLen,A=new Uint8Array(k);A.set(b.length>k?f.create().update(b).digest():b);for(let f=0;f<A.length;f++)A[f]^=54;this.iHash.update(A),this.oHash=f.create();for(let f=0;f<A.length;f++)A[f]^=106;this.oHash.update(A),A.fill(0)}update(f){return cn(this),this.iHash.update(f),this}digestInto(f){cn(this),Gn(f,this.outputLen),this.finished=!0,this.iHash.digestInto(f),this.oHash.update(f),this.oHash.digestInto(f),this.destroy()}digest(){let f=new Uint8Array(this.oHash.outputLen);return this.digestInto(f),f}_cloneInto(f){f||(f=Object.create(Object.getPrototypeOf(this),{}));let{oHash:w,iHash:b,finished:k,destroyed:A,blockLen:N,outputLen:I}=this;return f.finished=k,f.destroyed=A,f.blockLen=N,f.outputLen=I,f.oHash=w._cloneInto(f.oHash),f.iHash=b._cloneInto(f.iHash),f}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}};let vd=(f,w,b)=>new bd(f,w).update(b).digest();vd.create=(f,w)=>new bd(f,w);let r8=BigInt(0),r7=BigInt(1),r9=BigInt(2),it=BigInt(3),is=BigInt(4),il=BigInt(5),ic=BigInt(8);function Je(f,w){let b=f%w;return b>=r8?b:w+b}function sf(f,w,b){if(w<r8)throw Error("invalid exponent, negatives unsupported");if(b<=r8)throw Error("invalid modulus");if(b===r7)return r8;let k=r7;for(;w>r8;)w&r7&&(k=k*f%b),f=f*f%b,w>>=r7;return k}function pt(f,w,b){let k=f;for(;w-- >r8;)k*=k,k%=b;return k}function Fa(f,w){if(f===r8)throw Error("invert: expected non-zero number");if(w<=r8)throw Error("invert: expected positive modulus, got "+w);let b=Je(f,w),k=w,A=r8,N=r7;for(;b!==r8;){let f=k/b,w=k%b,I=A-N*f;k=b,b=w,A=N,N=I}if(k!==r7)throw Error("invert: does not exist");return Je(A,w)}function af(f){let w,b,k;let A=(f-r7)/r9;for(w=f-r7,b=0;w%r9===r8;w/=r9,b++);for(k=r9;k<f&&sf(k,A,f)!==f-r7;k++)if(k>1e3)throw Error("Cannot find square root: likely non-prime P");if(1===b){let w=(f+r7)/is;return function(f,b){let k=f.pow(b,w);if(!f.eql(f.sqr(k),b))throw Error("Cannot find square root");return k}}let N=(w+r7)/r9;return function(f,I){if(f.pow(I,A)===f.neg(f.ONE))throw Error("Cannot find square root");let S=b,T=f.pow(f.mul(f.ONE,k),w),O=f.pow(I,N),P=f.pow(I,w);for(;!f.eql(P,f.ONE);){if(f.eql(P,f.ZERO))return f.ZERO;let w=1;for(let b=f.sqr(P);w<S&&!f.eql(b,f.ONE);w++)b=f.sqr(b);let b=f.pow(T,r7<<BigInt(S-w-1));T=f.sqr(b),O=f.mul(O,b),P=f.mul(P,T),S=w}return O}}function cf(f){if(f%is===it){let w=(f+r7)/is;return function(f,b){let k=f.pow(b,w);if(!f.eql(f.sqr(k),b))throw Error("Cannot find square root");return k}}if(f%ic===il){let w=(f-il)/ic;return function(f,b){let k=f.mul(b,r9),A=f.pow(k,w),N=f.mul(b,A),I=f.mul(f.mul(N,r9),A),S=f.mul(N,f.sub(I,f.ONE));if(!f.eql(f.sqr(S),b))throw Error("Cannot find square root");return S}}return af(f)}let id=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function df(f){let w=id.reduce((f,w)=>(f[w]="function",f),{ORDER:"bigint",MASK:"bigint",BYTES:"isSafeInteger",BITS:"isSafeInteger"});return ti(f,w)}function uf(f,w,b){if(b<r8)throw Error("invalid exponent, negatives unsupported");if(b===r8)return f.ONE;if(b===r7)return w;let k=f.ONE,A=w;for(;b>r8;)b&r7&&(k=f.mul(k,A)),A=f.sqr(A),b>>=r7;return k}function hf(f,w){let b=Array(w.length),k=w.reduce((w,k,A)=>f.is0(k)?w:(b[A]=w,f.mul(w,k)),f.ONE),A=f.inv(k);return w.reduceRight((w,k,A)=>f.is0(k)?w:(b[A]=f.mul(w,b[A]),f.mul(w,k)),A),b}function xd(f,w){let b=void 0!==w?w:f.toString(2).length;return{nBitLength:b,nByteLength:Math.ceil(b/8)}}function Ed(f,w,b=!1,k={}){let A;if(f<=r8)throw Error("invalid field: expected ORDER > 0, got "+f);let{nBitLength:N,nByteLength:I}=xd(f,w);if(I>2048)throw Error("invalid field: expected ORDER of <= 2048 bytes");let S=Object.freeze({ORDER:f,isLE:b,BITS:N,BYTES:I,MASK:Ba(N),ZERO:r8,ONE:r7,create:w=>Je(w,f),isValid:w=>{if("bigint"!=typeof w)throw Error("invalid field element: expected bigint, got "+typeof w);return r8<=w&&w<f},is0:f=>f===r8,isOdd:f=>(f&r7)===r7,neg:w=>Je(-w,f),eql:(f,w)=>f===w,sqr:w=>Je(w*w,f),add:(w,b)=>Je(w+b,f),sub:(w,b)=>Je(w-b,f),mul:(w,b)=>Je(w*b,f),pow:(f,w)=>uf(S,f,w),div:(w,b)=>Je(w*Fa(b,f),f),sqrN:f=>f*f,addN:(f,w)=>f+w,subN:(f,w)=>f-w,mulN:(f,w)=>f*w,inv:w=>Fa(w,f),sqrt:k.sqrt||(w=>(A||(A=cf(f)),A(S,w))),invertBatch:f=>hf(S,f),cmov:(f,w,b)=>b?w:f,toBytes:f=>b?$a(f,I):wn(f,I),fromBytes:f=>{if(f.length!==I)throw Error("Field.fromBytes: expected "+I+" bytes, got "+f.length);return b?Oa(f):$r(f)}});return Object.freeze(S)}function Ad(f){if("bigint"!=typeof f)throw Error("field order must be bigint");let w=f.toString(2).length;return Math.ceil(w/8)}function Sd(f){let w=Ad(f);return w+Math.ceil(w/2)}function pf(f,w,b=!1){let k=f.length,A=Ad(w),N=Sd(w);if(k<16||k<N||k>1024)throw Error("expected "+N+"-1024 bytes of input, got "+k);let I=b?Oa(f):$r(f),S=Je(I,w-r7)+r7;return b?$a(S,A):wn(S,A)}let iu=BigInt(0),iw=BigInt(1);function Ha(f,w){let b=w.negate();return f?b:w}function Id(f,w){if(!Number.isSafeInteger(f)||f<=0||f>w)throw Error("invalid window size, expected [1.."+w+"], got W="+f)}function Va(f,w){Id(f,w);let b=Math.ceil(w/f)+1,k=2**(f-1);return{windows:b,windowSize:k}}function ff(f,w){if(!Array.isArray(f))throw Error("array expected");f.forEach((f,b)=>{if(!(f instanceof w))throw Error("invalid point at index "+b)})}function gf(f,w){if(!Array.isArray(f))throw Error("array of scalars expected");f.forEach((f,b)=>{if(!w.isValid(f))throw Error("invalid scalar at index "+b)})}let im=new WeakMap,iv=new WeakMap;function Ga(f){return iv.get(f)||1}function wf(f,w){return{constTimeNegate:Ha,hasPrecomputes:f=>1!==Ga(f),unsafeLadder(w,b,k=f.ZERO){let A=w;for(;b>iu;)b&iw&&(k=k.add(A)),A=A.double(),b>>=iw;return k},precomputeWindow(f,b){let{windows:k,windowSize:A}=Va(b,w),N=[],I=f,S=I;for(let f=0;f<k;f++){S=I,N.push(S);for(let f=1;f<A;f++)S=S.add(I),N.push(S);I=S.double()}return N},wNAF(b,k,A){let{windows:N,windowSize:I}=Va(b,w),S=f.ZERO,T=f.BASE,O=BigInt(2**b-1),P=2**b,R=BigInt(b);for(let f=0;f<N;f++){let w=f*I,b=Number(A&O);A>>=R,b>I&&(b-=P,A+=iw);let N=w+Math.abs(b)-1,$=f%2!=0,L=b<0;0===b?T=T.add(Ha($,k[w])):S=S.add(Ha(L,k[N]))}return{p:S,f:T}},wNAFUnsafe(b,k,A,N=f.ZERO){let{windows:I,windowSize:S}=Va(b,w),T=BigInt(2**b-1),O=2**b,P=BigInt(b);for(let f=0;f<I;f++){let w=f*S;if(A===iu)break;let b=Number(A&T);if(A>>=P,b>S&&(b-=O,A+=iw),0===b)continue;let I=k[w+Math.abs(b)-1];b<0&&(I=I.negate()),N=N.add(I)}return N},getPrecomputes(f,w,b){let k=im.get(w);return k||(k=this.precomputeWindow(w,f),1!==f&&im.set(w,b(k))),k},wNAFCached(f,w,b){let k=Ga(f);return this.wNAF(k,this.getPrecomputes(k,f,b),w)},wNAFCachedUnsafe(f,w,b,k){let A=Ga(f);return 1===A?this.unsafeLadder(f,w,k):this.wNAFUnsafe(A,this.getPrecomputes(A,f,b),w,k)},setWindowSize(f,b){Id(b,w),iv.set(f,b),im.delete(f)}}}function mf(f,w,b,k){if(ff(b,f),gf(k,w),b.length!==k.length)throw Error("arrays of points and scalars must have equal length");let A=f.ZERO,N=ad(BigInt(b.length)),I=N>12?N-3:N>4?N-2:N?2:1,S=(1<<I)-1,T=Array(S+1).fill(A),O=Math.floor((w.BITS-1)/I)*I,P=A;for(let f=O;f>=0;f-=I){T.fill(A);for(let w=0;w<k.length;w++){let A=k[w],N=Number(A>>BigInt(f)&BigInt(S));T[N]=T[N].add(b[w])}let w=A;for(let f=T.length-1,b=A;f>0;f--)b=b.add(T[f]),w=w.add(b);if(P=P.add(w),0!==f)for(let f=0;f<I;f++)P=P.double()}return P}function kd(f){return df(f.Fp),ti(f,{n:"bigint",h:"bigint",Gx:"field",Gy:"field"},{nBitLength:"isSafeInteger",nByteLength:"isSafeInteger"}),Object.freeze({...xd(f.n,f.nBitLength),...f,p:f.Fp.ORDER})}function Td(f){void 0!==f.lowS&&hn("lowS",f.lowS),void 0!==f.prehash&&hn("prehash",f.prehash)}function bf(f){let w=kd(f);ti(w,{a:"field",b:"field"},{allowedPrivateKeyLengths:"array",wrapPrivateKey:"boolean",isTorsionFree:"function",clearCofactor:"function",allowInfinityPoint:"boolean",fromBytes:"function",toBytes:"function"});let{endo:b,Fp:k,a:A}=w;if(b){if(!k.eql(A,k.ZERO))throw Error("invalid endomorphism, can only be defined for Koblitz curves that have a=0");if("object"!=typeof b||"bigint"!=typeof b.beta||"function"!=typeof b.splitScalar)throw Error("invalid endomorphism, expected beta: bigint and splitScalar: function")}return Object.freeze({...w})}let{bytesToNumberBE:ib,hexToBytes:iy}=rK;let yf=class yf extends Error{constructor(f=""){super(f)}};let iC={Err:yf,_tlv:{encode:(f,w)=>{let{Err:b}=iC;if(f<0||f>256)throw new b("tlv.encode: wrong tag");if(1&w.length)throw new b("tlv.encode: unpadded data");let k=w.length/2,A=fn(k);if(A.length/2&128)throw new b("tlv.encode: long form length too big");let N=k>127?fn(A.length/2|128):"";return fn(f)+N+A+w},decode(f,w){let{Err:b}=iC,k=0;if(f<0||f>256)throw new b("tlv.encode: wrong tag");if(w.length<2||w[k++]!==f)throw new b("tlv.decode: wrong tlv");let A=w[k++],N=!!(128&A),I=0;if(N){let f=127&A;if(!f)throw new b("tlv.decode(long): indefinite length not supported");if(f>4)throw new b("tlv.decode(long): byte length is too big");let N=w.subarray(k,k+f);if(N.length!==f)throw new b("tlv.decode: length bytes not complete");if(0===N[0])throw new b("tlv.decode(long): zero leftmost byte");for(let f of N)I=I<<8|f;if(k+=f,I<128)throw new b("tlv.decode(long): not minimal encoding")}else I=A;let S=w.subarray(k,k+I);if(S.length!==I)throw new b("tlv.decode: wrong value length");return{v:S,l:w.subarray(k+I)}}},_int:{encode(f){let{Err:w}=iC;if(f<ix)throw new w("integer: negative integers are not allowed");let b=fn(f);if(8&Number.parseInt(b[0],16)&&(b="00"+b),1&b.length)throw new w("unexpected DER parsing assertion: unpadded hex");return b},decode(f){let{Err:w}=iC;if(128&f[0])throw new w("invalid signature integer: negative");if(0===f[0]&&!(128&f[1]))throw new w("invalid signature integer: unnecessary leading zero");return ib(f)}},toSig(f){let{Err:w,_int:b,_tlv:k}=iC,A="string"==typeof f?iy(f):f;Qn(A);let{v:N,l:I}=k.decode(48,A);if(I.length)throw new w("invalid signature: left bytes after parsing");let{v:S,l:T}=k.decode(2,N),{v:O,l:P}=k.decode(2,T);if(P.length)throw new w("invalid signature: left bytes after parsing");return{r:b.decode(S),s:b.decode(O)}},hexFromSig(f){let{_tlv:w,_int:b}=iC,k=w.encode(2,b.encode(f.r)),A=w.encode(2,b.encode(f.s));return w.encode(48,k+A)}},ix=BigInt(0),iE=BigInt(1);BigInt(2);let ik=BigInt(3);function xf(f){let w=bf(f),{Fp:b}=w,k=Ed(w.n,w.nBitLength),A=w.toBytes||((f,w,k)=>{let A=w.toAffine();return ei(Uint8Array.from([4]),b.toBytes(A.x),b.toBytes(A.y))}),N=w.fromBytes||(f=>{let w=f.subarray(1),k=b.fromBytes(w.subarray(0,b.BYTES)),A=b.fromBytes(w.subarray(b.BYTES,2*b.BYTES));return{x:k,y:A}});function s(f){let{a:k,b:A}=w,N=b.sqr(f),I=b.mul(N,f);return b.add(b.add(I,b.mul(f,k)),A)}if(!b.eql(b.sqr(w.Gy),s(w.Gx)))throw Error("bad generator point: equation left != right");function a(f){return Do(f,iE,w.n)}function c(f){let b;let{allowedPrivateKeyLengths:k,nByteLength:A,wrapPrivateKey:N,n:I}=w;if(k&&"bigint"!=typeof f){if(Or(f)&&(f=pn(f)),"string"!=typeof f||!k.includes(f.length))throw Error("invalid private key");f=f.padStart(2*A,"0")}try{b="bigint"==typeof f?f:$r(xt("private key",f,A))}catch{throw Error("invalid private key, expected hex or "+A+" bytes, got "+typeof f)}return N&&(b=Je(b,I)),Pr("private key",b,iE,I),b}function l(f){if(!(f instanceof h))throw Error("ProjectivePoint expected")}let I=La((f,w)=>{let{px:k,py:A,pz:N}=f;if(b.eql(N,b.ONE))return{x:k,y:A};let I=f.is0();null==w&&(w=I?b.ONE:b.inv(N));let S=b.mul(k,w),T=b.mul(A,w),O=b.mul(N,w);if(I)return{x:b.ZERO,y:b.ZERO};if(!b.eql(O,b.ONE))throw Error("invZ was invalid");return{x:S,y:T}}),S=La(f=>{if(f.is0()){if(w.allowInfinityPoint&&!b.is0(f.py))return;throw Error("bad point: ZERO")}let{x:k,y:A}=f.toAffine();if(!b.isValid(k)||!b.isValid(A))throw Error("bad point: x or y not FE");let N=b.sqr(A),I=s(k);if(!b.eql(N,I))throw Error("bad point: equation left != right");if(!f.isTorsionFree())throw Error("bad point: not in prime-order subgroup");return!0});let h=class h{constructor(f,w,k){if(this.px=f,this.py=w,this.pz=k,null==f||!b.isValid(f))throw Error("x required");if(null==w||!b.isValid(w))throw Error("y required");if(null==k||!b.isValid(k))throw Error("z required");Object.freeze(this)}static fromAffine(f){let{x:w,y:k}=f||{};if(!f||!b.isValid(w)||!b.isValid(k))throw Error("invalid affine point");if(f instanceof h)throw Error("projective point not allowed");let x=f=>b.eql(f,b.ZERO);return x(w)&&x(k)?h.ZERO:new h(w,k,b.ONE)}get x(){return this.toAffine().x}get y(){return this.toAffine().y}static normalizeZ(f){let w=b.invertBatch(f.map(f=>f.pz));return f.map((f,b)=>f.toAffine(w[b])).map(h.fromAffine)}static fromHex(f){let w=h.fromAffine(N(xt("pointHex",f)));return w.assertValidity(),w}static fromPrivateKey(f){return h.BASE.multiply(c(f))}static msm(f,w){return mf(h,k,f,w)}_setWindowSize(f){O.setWindowSize(this,f)}assertValidity(){S(this)}hasEvenY(){let{y:f}=this.toAffine();if(b.isOdd)return!b.isOdd(f);throw Error("Field doesn't support isOdd")}equals(f){l(f);let{px:w,py:k,pz:A}=this,{px:N,py:I,pz:S}=f,T=b.eql(b.mul(w,S),b.mul(N,A)),O=b.eql(b.mul(k,S),b.mul(I,A));return T&&O}negate(){return new h(this.px,b.neg(this.py),this.pz)}double(){let{a:f,b:k}=w,A=b.mul(k,ik),{px:N,py:I,pz:S}=this,T=b.ZERO,O=b.ZERO,P=b.ZERO,R=b.mul(N,N),$=b.mul(I,I),L=b.mul(S,S),M=b.mul(N,I);return M=b.add(M,M),P=b.mul(N,S),P=b.add(P,P),T=b.mul(f,P),O=b.mul(A,L),O=b.add(T,O),T=b.sub($,O),O=b.add($,O),O=b.mul(T,O),T=b.mul(M,T),P=b.mul(A,P),L=b.mul(f,L),M=b.sub(R,L),M=b.mul(f,M),M=b.add(M,P),P=b.add(R,R),R=b.add(P,R),R=b.add(R,L),R=b.mul(R,M),O=b.add(O,R),L=b.mul(I,S),L=b.add(L,L),R=b.mul(L,M),T=b.sub(T,R),P=b.mul(L,$),P=b.add(P,P),new h(T,O,P=b.add(P,P))}add(f){l(f);let{px:k,py:A,pz:N}=this,{px:I,py:S,pz:T}=f,O=b.ZERO,P=b.ZERO,R=b.ZERO,$=w.a,L=b.mul(w.b,ik),M=b.mul(k,I),U=b.mul(A,S),z=b.mul(N,T),D=b.add(k,A),j=b.add(I,S);D=b.mul(D,j),j=b.add(M,U),D=b.sub(D,j),j=b.add(k,N);let W=b.add(I,T);return j=b.mul(j,W),W=b.add(M,z),j=b.sub(j,W),W=b.add(A,N),O=b.add(S,T),W=b.mul(W,O),O=b.add(U,z),W=b.sub(W,O),R=b.mul($,j),O=b.mul(L,z),R=b.add(O,R),O=b.sub(U,R),R=b.add(U,R),P=b.mul(O,R),U=b.add(M,M),U=b.add(U,M),z=b.mul($,z),j=b.mul(L,j),U=b.add(U,z),z=b.sub(M,z),z=b.mul($,z),j=b.add(j,z),M=b.mul(U,j),P=b.add(P,M),M=b.mul(W,j),O=b.mul(D,O),O=b.sub(O,M),M=b.mul(D,U),R=b.mul(W,R),new h(O,P,R=b.add(R,M))}subtract(f){return this.add(f.negate())}is0(){return this.equals(h.ZERO)}wNAF(f){return O.wNAFCached(this,f,h.normalizeZ)}multiplyUnsafe(f){let{endo:k,n:A}=w;Pr("scalar",f,ix,A);let N=h.ZERO;if(f===ix)return N;if(this.is0()||f===iE)return this;if(!k||O.hasPrecomputes(this))return O.wNAFCachedUnsafe(this,f,h.normalizeZ);let{k1neg:I,k1:S,k2neg:T,k2:P}=k.splitScalar(f),R=N,$=N,L=this;for(;S>ix||P>ix;)S&iE&&(R=R.add(L)),P&iE&&($=$.add(L)),L=L.double(),S>>=iE,P>>=iE;return I&&(R=R.negate()),T&&($=$.negate()),$=new h(b.mul($.px,k.beta),$.py,$.pz),R.add($)}multiply(f){let k,A;let{endo:N,n:I}=w;if(Pr("scalar",f,iE,I),N){let{k1neg:w,k1:I,k2neg:S,k2:T}=N.splitScalar(f),{p:P,f:R}=this.wNAF(I),{p:$,f:L}=this.wNAF(T);P=O.constTimeNegate(w,P),$=O.constTimeNegate(S,$),$=new h(b.mul($.px,N.beta),$.py,$.pz),k=P.add($),A=R.add(L)}else{let{p:w,f:b}=this.wNAF(f);k=w,A=b}return h.normalizeZ([k,A])[0]}multiplyAndAddUnsafe(f,w,b){let k=h.BASE,E=(f,w)=>w!==ix&&w!==iE&&f.equals(k)?f.multiply(w):f.multiplyUnsafe(w),A=E(this,w).add(E(f,b));return A.is0()?void 0:A}toAffine(f){return I(this,f)}isTorsionFree(){let{h:f,isTorsionFree:b}=w;if(f===iE)return!0;if(b)return b(h,this);throw Error("isTorsionFree() has not been declared for the elliptic curve")}clearCofactor(){let{h:f,clearCofactor:b}=w;return f===iE?this:b?b(h,this):this.multiplyUnsafe(w.h)}toRawBytes(f=!0){return hn("isCompressed",f),this.assertValidity(),A(h,this,f)}toHex(f=!0){return hn("isCompressed",f),pn(this.toRawBytes(f))}};h.BASE=new h(w.Gx,w.Gy,b.ONE),h.ZERO=new h(b.ZERO,b.ONE,b.ZERO);let T=w.nBitLength,O=wf(h,w.endo?Math.ceil(T/2):T);return{CURVE:w,ProjectivePoint:h,normPrivateKeyToScalar:c,weierstrassEquation:s,isWithinCurveOrder:a}}function Ef(f){let w=kd(f);return ti(w,{hash:"hash",hmac:"function",randomBytes:"function"},{bits2int:"function",bits2int_modN:"function",lowS:"boolean"}),Object.freeze({lowS:!0,...w})}function Af(f){let w=Ef(f),{Fp:b,n:k}=w,A=b.BYTES+1,N=2*b.BYTES+1;function s(f){return Je(f,k)}let{ProjectivePoint:I,normPrivateKeyToScalar:S,weierstrassEquation:T,isWithinCurveOrder:O}=xf({...w,toBytes(f,w,k){let A=w.toAffine(),N=b.toBytes(A.x),I=ei;return hn("isCompressed",k),k?I(Uint8Array.from([w.hasEvenY()?2:3]),N):I(Uint8Array.from([4]),N,b.toBytes(A.y))},fromBytes(f){let w=f.length,k=f[0],I=f.subarray(1);if(w===A&&(2===k||3===k)){let f;let w=$r(I);if(!Do(w,iE,b.ORDER))throw Error("Point is not on curve");let A=T(w);try{f=b.sqrt(A)}catch(w){let f=w instanceof Error?": "+w.message:"";throw Error("Point is not on curve"+f)}let N=(f&iE)===iE;return(1&k)==1!==N&&(f=b.neg(f)),{x:w,y:f}}if(w===N&&4===k){let f=b.fromBytes(I.subarray(0,b.BYTES)),w=b.fromBytes(I.subarray(b.BYTES,2*b.BYTES));return{x:f,y:w}}throw Error("invalid Point, expected length of "+A+", or uncompressed "+N+", got "+w)}}),h=f=>pn(wn(f,w.nByteLength));function p(f){let w=k>>iE;return f>w}function v(f){return p(f)?s(-f):f}let m=(f,w,b)=>$r(f.slice(w,b));let g=class g{constructor(f,w,b){this.r=f,this.s=w,this.recovery=b,this.assertValidity()}static fromCompact(f){let b=w.nByteLength;return new g(m(f=xt("compactSignature",f,2*b),0,b),m(f,b,2*b))}static fromDER(f){let{r:w,s:b}=iC.toSig(xt("DER",f));return new g(w,b)}assertValidity(){Pr("r",this.r,iE,k),Pr("s",this.s,iE,k)}addRecoveryBit(f){return new g(this.r,this.s,f)}recoverPublicKey(f){let{r:A,s:N,recovery:S}=this,T=R(xt("msgHash",f));if(null==S||![0,1,2,3].includes(S))throw Error("recovery id invalid");let O=2===S||3===S?A+w.n:A;if(O>=b.ORDER)throw Error("recovery id 2 or 3 invalid");let P=(1&S)==0?"02":"03",$=I.fromHex(P+h(O)),L=Fa(O,k),M=s(-T*L),U=s(N*L),z=I.BASE.multiplyAndAddUnsafe($,M,U);if(!z)throw Error("point at infinify");return z.assertValidity(),z}hasHighS(){return p(this.s)}normalizeS(){return this.hasHighS()?new g(this.r,s(-this.s),this.recovery):this}toDERRawBytes(){return gn(this.toDERHex())}toDERHex(){return iC.hexFromSig({r:this.r,s:this.s})}toCompactRawBytes(){return gn(this.toCompactHex())}toCompactHex(){return h(this.r)+h(this.s)}};function y(f,w=!0){return I.fromPrivateKey(f).toRawBytes(w)}function x(f){let w=Or(f),b="string"==typeof f,k=(w||b)&&f.length;return w?k===A||k===N:b?k===2*A||k===2*N:f instanceof I}function E(f,w,b=!0){if(x(f))throw Error("first arg must be private key");if(!x(w))throw Error("second arg must be public key");return I.fromHex(w).multiply(S(f)).toRawBytes(b)}let P=w.bits2int||function(f){if(f.length>8192)throw Error("input is too large");let b=$r(f),k=8*f.length-w.nBitLength;return k>0?b>>BigInt(k):b},R=w.bits2int_modN||function(f){return s(P(f))},$=Ba(w.nBitLength);function Z(f){return Pr("num < 2^"+w.nBitLength,f,ix,$),wn(f,w.nByteLength)}function B(f,A,N=L){if(["recovered","canonical"].some(f=>f in N))throw Error("sign() legacy options not supported");let{hash:T,randomBytes:$}=w,{lowS:M,prehash:U,extraEntropy:z}=N;null==M&&(M=!0),f=xt("msgHash",f),Td(N),U&&(f=xt("prehashed msgHash",T(f)));let D=R(f),j=S(A),W=[Z(j),Z(D)];if(null!=z&&!1!==z){let f=!0===z?$(b.BYTES):z;W.push(xt("extraEntropy",f))}let q=ei(...W);return{seed:q,k2sig:function(f){let w=P(f);if(!O(w))return;let b=Fa(w,k),A=I.BASE.multiply(w).toAffine(),N=s(A.x);if(N===ix)return;let S=s(b*s(D+N*j));if(S===ix)return;let T=(A.x===N?0:2)|Number(A.y&iE),R=S;return M&&p(S)&&(R=v(S),T^=1),new g(N,R,T)}}}let L={lowS:w.lowS,prehash:!1},M={lowS:w.lowS,prehash:!1};function ee(f,b,k=L){let{seed:A,k2sig:N}=B(f,b,k);return ld(w.hash.outputLen,w.nByteLength,w.hmac)(A,N)}function pe(f,b,A,N=M){let S,T;b=xt("msgHash",b),A=xt("publicKey",A);let{lowS:O,prehash:P,format:$}=N;if(Td(N),"strict"in N)throw Error("options.strict was renamed to lowS");if(void 0!==$&&"compact"!==$&&"der"!==$)throw Error("format must be compact or der");let L="string"==typeof f||Or(f),U=!L&&!$&&"object"==typeof f&&null!==f&&"bigint"==typeof f.r&&"bigint"==typeof f.s;if(!L&&!U)throw Error("invalid signature, expected Uint8Array, hex string or Signature instance");try{if(U&&(S=new g(f.r,f.s)),L){try{"compact"!==$&&(S=g.fromDER(f))}catch(f){if(!(f instanceof iC.Err))throw f}S||"der"===$||(S=g.fromCompact(f))}T=I.fromHex(A)}catch{return!1}if(!S||O&&S.hasHighS())return!1;P&&(b=w.hash(b));let{r:z,s:D}=S,j=R(b),W=Fa(D,k),q=s(j*W),G=s(z*W),K=I.BASE.multiplyAndAddUnsafe(T,q,G)?.toAffine();return!!K&&s(K.x)===z}return I.BASE._setWindowSize(8),{CURVE:w,getPublicKey:y,getSharedSecret:E,sign:ee,verify:pe,ProjectivePoint:I,Signature:g,utils:{isValidPrivateKey(f){try{return S(f),!0}catch{return!1}},normPrivateKeyToScalar:S,randomPrivateKey:()=>{let f=Sd(w.n);return pf(w.randomBytes(f),w.n)},precompute:(f=8,w=I.BASE)=>(w._setWindowSize(f),w.multiply(BigInt(3)),w)}}}function Sf(f){return{hash:f,hmac:(w,...b)=>vd(f,w,W1(...b)),randomBytes:j1}}function _f(f,w){let r=w=>Af({...f,...Sf(w)});return{...r(w),create:r}}BigInt(4);let iA=BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),iN=BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),iI=BigInt(1),iS=BigInt(2),Bd=(f,w)=>(f+w/iS)/w;function Nf(f){let w=BigInt(3),b=BigInt(6),k=BigInt(11),A=BigInt(22),N=BigInt(23),I=BigInt(44),S=BigInt(88),T=f*f*f%iA,O=T*T*f%iA,P=pt(O,w,iA)*O%iA,R=pt(P,w,iA)*O%iA,$=pt(R,iS,iA)*T%iA,L=pt($,k,iA)*$%iA,M=pt(L,A,iA)*L%iA,U=pt(M,I,iA)*M%iA,z=pt(U,S,iA)*U%iA,D=pt(z,I,iA)*M%iA,j=pt(D,w,iA)*O%iA,W=pt(j,N,iA)*L%iA,q=pt(W,b,iA)*T%iA,G=pt(q,iS,iA);if(!i_.eql(i_.sqr(G),f))throw Error("Cannot find square root");return G}let i_=Ed(iA,void 0,void 0,{sqrt:Nf});_f({a:BigInt(0),b:BigInt(7),Fp:i_,n:iN,Gx:BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),Gy:BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),h:BigInt(1),lowS:!0,endo:{beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),splitScalar:f=>{let w=BigInt("0x3086d221a7d46bcde86c90e49284eb15"),b=-iI*BigInt("0xe4437ed6010e88286f547fa90abfe4c3"),k=BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),A=BigInt("0x100000000000000000000000000000000"),N=Bd(w*f,iN),I=Bd(-b*f,iN),S=Je(f-N*w-I*k,iN),T=Je(-N*b-I*w,iN),O=S>A,P=T>A;if(O&&(S=iN-S),P&&(T=iN-T),S>A||T>A)throw Error("splitScalar: Endomorphism failed, k="+f);return{k1neg:O,k1:S,k2neg:P,k2:T}}}},rT),BigInt(0);let iT={createBalance(f,w){let b={name:f.metadata.name||"",symbol:f.metadata.symbol||"",decimals:f.metadata.decimals||0,value:f.metadata.value||0,price:f.metadata.price||0,iconUrl:f.metadata.iconUrl||""};return{name:b.name,symbol:b.symbol,chainId:w,address:"native"===f.address?void 0:this.convertAddressToCAIP10Address(f.address,w),value:b.value,price:b.price,quantity:{decimals:b.decimals.toString(),numeric:this.convertHexToBalance({hex:f.balance,decimals:b.decimals})},iconUrl:b.iconUrl}},convertHexToBalance:({hex:f,decimals:w})=>Ml(BigInt(f),w),convertAddressToCAIP10Address:(f,w)=>`${w}:${f}`,createCAIP2ChainId:(f,w)=>`${w}:${parseInt(f,16)}`,getChainIdHexFromCAIP2ChainId(f){let w=f.split(":");if(w.length<2||!w[1])return"0x0";let b=w[1],k=parseInt(b,10);return isNaN(k)?"0x0":`0x${k.toString(16)}`},isWalletGetAssetsResponse(f){return"object"==typeof f&&null!==f&&Object.values(f).every(f=>Array.isArray(f)&&f.every(f=>this.isValidAsset(f)))},isValidAsset:f=>"object"==typeof f&&null!==f&&"string"==typeof f.address&&"string"==typeof f.balance&&("ERC20"===f.type||"NATIVE"===f.type)&&"object"==typeof f.metadata&&null!==f.metadata&&"string"==typeof f.metadata.name&&"string"==typeof f.metadata.symbol&&"number"==typeof f.metadata.decimals&&"number"==typeof f.metadata.price&&"string"==typeof f.metadata.iconUrl},iO={async getMyTokensWithBalance(f){let w=iH.state.address,b=iM.state.activeCaipNetwork;if(!w||!b)return[];if("eip155"===b.chainNamespace){let f=await this.getEIP155Balances(w,b);if(f)return this.filterLowQualityTokens(f)}let k=await ij.getBalance(w,b.caipNetworkId,f);return this.filterLowQualityTokens(k.balances)},async getEIP155Balances(f,w){try{let b=iT.getChainIdHexFromCAIP2ChainId(w.caipNetworkId);if(!(await tG.getCapabilities(f))?.[b]?.assetDiscovery?.supported)return null;let k=await tG.walletGetAssets({account:f,chainFilter:[b]});return iT.isWalletGetAssetsResponse(k)?(k[b]||[]).map(f=>iT.createBalance(f,w.caipNetworkId)):null}catch{return null}},filterLowQualityTokens:f=>f.filter(f=>"0"!==f.quantity.decimals),mapBalancesToSwapTokens:f=>f?.map(f=>({...f,address:f?.address?f.address:iM.getActiveNetworkTokenAddress(),decimals:parseInt(f.quantity.decimals,10),logoUri:f.iconUrl,eip2612:!1}))||[]},iP=xe({tokenBalances:[],loading:!1}),iR={state:iP,subscribe:f=>We(iP,()=>f(iP)),subscribeKey:(f,w)=>He(iP,f,w),setToken(f){f&&(iP.token=Ir(f))},setTokenAmount(f){iP.sendTokenAmount=f},setReceiverAddress(f){iP.receiverAddress=f},setReceiverProfileImageUrl(f){iP.receiverProfileImageUrl=f},setReceiverProfileName(f){iP.receiverProfileName=f},setGasPrice(f){iP.gasPrice=f},setGasPriceInUsd(f){iP.gasPriceInUSD=f},setNetworkBalanceInUsd(f){iP.networkBalanceInUSD=f},setLoading(f){iP.loading=f},sendToken(){switch(iM.state.activeCaipNetwork?.chainNamespace){case"eip155":this.sendEvmToken();return;case"solana":this.sendSolanaToken();return;default:throw Error("Unsupported chain")}},sendEvmToken(){let f=iM.state.activeChain,w=iH.state.preferredAccountTypes?.[f];this.state.token?.address&&this.state.sendTokenAmount&&this.state.receiverAddress?(tI.sendEvent({type:"track",event:"SEND_INITIATED",properties:{isSmartAccount:w===tD.ACCOUNT_TYPES.SMART_ACCOUNT,token:this.state.token.address,amount:this.state.sendTokenAmount,network:iM.state.activeCaipNetwork?.caipNetworkId||""}}),this.sendERC20Token({receiverAddress:this.state.receiverAddress,tokenAddress:this.state.token.address,sendTokenAmount:this.state.sendTokenAmount,decimals:this.state.token.quantity.decimals})):this.state.receiverAddress&&this.state.sendTokenAmount&&this.state.gasPrice&&this.state.token?.quantity.decimals&&(tI.sendEvent({type:"track",event:"SEND_INITIATED",properties:{isSmartAccount:w===tD.ACCOUNT_TYPES.SMART_ACCOUNT,token:this.state.token?.symbol,amount:this.state.sendTokenAmount,network:iM.state.activeCaipNetwork?.caipNetworkId||""}}),this.sendNativeToken({receiverAddress:this.state.receiverAddress,sendTokenAmount:this.state.sendTokenAmount,gasPrice:this.state.gasPrice,decimals:this.state.token.quantity.decimals}))},async fetchTokenBalance(f){iP.loading=!0;let w=iM.state.activeCaipNetwork?.caipNetworkId,b=iM.state.activeCaipNetwork?.chainNamespace,k=iM.state.activeCaipAddress,A=k?ts.getPlainAddress(k):void 0;if(iP.lastRetry&&!ts.isAllowedRetry(iP.lastRetry,30*ta.ONE_SEC_MS))return iP.loading=!1,[];try{if(A&&w&&b){let f=await iO.getMyTokensWithBalance();return iP.tokenBalances=f,iP.lastRetry=void 0,f}}catch(w){iP.lastRetry=Date.now(),f?.(w),tH.showError("Token Balance Unavailable")}finally{iP.loading=!1}return[]},fetchNetworkBalance(){if(0===iP.tokenBalances.length)return;let f=iO.mapBalancesToSwapTokens(iP.tokenBalances);if(!f)return;let w=f.find(f=>f.address===iM.getActiveNetworkTokenAddress());w&&(iP.networkBalanceInUSD=w?eG.multiply(w.quantity.numeric,w.price).toString():"0")},isInsufficientNetworkTokenForGas(f,w){let b=w||"0";return!!eG.bigNumber(f).eq(0)||eG.bigNumber(eG.bigNumber(b)).gt(f)},hasInsufficientGasFunds(){let f=iM.state.activeChain,w=!0;return iH.state.preferredAccountTypes?.[f]===tD.ACCOUNT_TYPES.SMART_ACCOUNT?w=!1:iP.networkBalanceInUSD&&(w=this.isInsufficientNetworkTokenForGas(iP.networkBalanceInUSD,iP.gasPriceInUSD)),w},async sendNativeToken(f){let w=iM.state.activeChain;t$.pushTransactionStack({view:"Account",goBack:!1});let b=f.receiverAddress,k=iH.state.address,A=tG.parseUnits(f.sendTokenAmount.toString(),Number(f.decimals));try{await tG.sendTransaction({chainNamespace:"eip155",to:b,address:k,data:"0x",value:A??BigInt(0),gasPrice:f.gasPrice}),tH.showSuccess("Transaction started"),tI.sendEvent({type:"track",event:"SEND_SUCCESS",properties:{isSmartAccount:iH.state.preferredAccountTypes?.[w]===tD.ACCOUNT_TYPES.SMART_ACCOUNT,token:this.state.token?.symbol||"",amount:f.sendTokenAmount,network:iM.state.activeCaipNetwork?.caipNetworkId||""}}),this.resetSend()}catch(k){console.error("SendController:sendERC20Token - failed to send native token",k);let b=k instanceof Error?k.message:"Unknown error";tI.sendEvent({type:"track",event:"SEND_ERROR",properties:{message:b,isSmartAccount:iH.state.preferredAccountTypes?.[w]===tD.ACCOUNT_TYPES.SMART_ACCOUNT,token:this.state.token?.symbol||"",amount:f.sendTokenAmount,network:iM.state.activeCaipNetwork?.caipNetworkId||""}}),tH.showError("Something went wrong")}},async sendERC20Token(f){t$.pushTransactionStack({view:"Account",goBack:!1});let w=tG.parseUnits(f.sendTokenAmount.toString(),Number(f.decimals));try{if(iH.state.address&&f.sendTokenAmount&&f.receiverAddress&&f.tokenAddress){let b=ts.getPlainAddress(f.tokenAddress);await tG.writeContract({fromAddress:iH.state.address,tokenAddress:b,args:[f.receiverAddress,w??BigInt(0)],method:"transfer",abi:eQ.getERC20Abi(b),chainNamespace:"eip155"}),tH.showSuccess("Transaction started"),this.resetSend()}}catch(b){console.error("SendController:sendERC20Token - failed to send erc20 token",b);let w=b instanceof Error?b.message:"Unknown error";tI.sendEvent({type:"track",event:"SEND_ERROR",properties:{message:w,isSmartAccount:iH.state.preferredAccountTypes?.eip155===tD.ACCOUNT_TYPES.SMART_ACCOUNT,token:this.state.token?.symbol||"",amount:f.sendTokenAmount,network:iM.state.activeCaipNetwork?.caipNetworkId||""}}),tH.showError("Something went wrong")}},sendSolanaToken(){if(!this.state.sendTokenAmount||!this.state.receiverAddress){tH.showError("Please enter a valid amount and receiver address");return}t$.pushTransactionStack({view:"Account",goBack:!1}),tG.sendTransaction({chainNamespace:"solana",to:this.state.receiverAddress,value:this.state.sendTokenAmount}).then(()=>{this.resetSend(),iH.fetchTokenBalance()}).catch(f=>{tH.showError("Failed to send transaction. Please try again."),console.error("SendController:sendToken - failed to send solana transaction",f)})},resetSend(){iP.token=void 0,iP.sendTokenAmount=void 0,iP.receiverAddress=void 0,iP.receiverProfileImageUrl=void 0,iP.receiverProfileName=void 0,iP.loading=!1,iP.tokenBalances=[]}},i$={currentTab:0,tokenBalance:[],smartAccountDeployed:!1,addressLabels:new Map,allAccounts:[],user:void 0},iL={caipNetwork:void 0,supportsAllNetworks:!0,smartAccountEnabledNetworks:[]},iB=xe({chains:o1(),activeCaipAddress:void 0,activeChain:void 0,activeCaipNetwork:void 0,noAdapters:!1,universalAdapter:{networkControllerClient:void 0,connectionControllerClient:void 0},isSwitchingNamespace:!1}),iM={state:iB,subscribe:f=>We(iB,()=>{f(iB)}),subscribeKey:(f,w)=>He(iB,f,w),subscribeChainProp(f,w,b){let k;return We(iB.chains,()=>{let A=b||iB.activeChain;if(A){let b=iB.chains.get(A)?.[f];k!==b&&(k=b,w(b))}})},initialize(f,w,b){let{chainId:k,namespace:A}=tn.getActiveNetworkProps(),N=w?.find(f=>f.id.toString()===k?.toString()),I=f.find(f=>f?.namespace===A)||f?.[0],S=new Set([...w?.map(f=>f.chainNamespace)??[]]);f?.length!==0&&I||(iB.noAdapters=!0),iB.noAdapters||(iB.activeChain=I?.namespace,iB.activeCaipNetwork=N,this.setChainNetworkData(I?.namespace,{caipNetwork:N}),iB.activeChain&&tY.set({activeChain:I?.namespace})),S.forEach(f=>{let k=w?.filter(w=>w.chainNamespace===f);iM.state.chains.set(f,{namespace:f,networkState:xe({...iL,caipNetwork:k?.[0]}),accountState:xe(i$),caipNetworks:k??[],...b}),this.setRequestedCaipNetworks(k??[],f)})},removeAdapter(f){if(iB.activeChain===f){let w=Array.from(iB.chains.entries()).find(([w])=>w!==f);if(w){let f=w[1]?.caipNetworks?.[0];f&&this.setActiveCaipNetwork(f)}}iB.chains.delete(f)},addAdapter(f,{networkControllerClient:w,connectionControllerClient:b},k){iB.chains.set(f.namespace,{namespace:f.namespace,networkState:{...iL,caipNetwork:k[0]},accountState:i$,caipNetworks:k,connectionControllerClient:b,networkControllerClient:w}),this.setRequestedCaipNetworks(k?.filter(w=>w.chainNamespace===f.namespace)??[],f.namespace)},addNetwork(f){let w=iB.chains.get(f.chainNamespace);if(w){let b=[...w.caipNetworks||[]];w.caipNetworks?.find(w=>w.id===f.id)||b.push(f),iB.chains.set(f.chainNamespace,{...w,caipNetworks:b}),this.setRequestedCaipNetworks(b,f.chainNamespace)}},removeNetwork(f,w){let b=iB.chains.get(f);if(b){let k=iB.activeCaipNetwork?.id===w,A=[...b.caipNetworks?.filter(f=>f.id!==w)||[]];k&&b?.caipNetworks?.[0]&&this.setActiveCaipNetwork(b.caipNetworks[0]),iB.chains.set(f,{...b,caipNetworks:A}),this.setRequestedCaipNetworks(A||[],f)}},setAdapterNetworkState(f,w){let b=iB.chains.get(f);b&&(b.networkState={...b.networkState||iL,...w},iB.chains.set(f,b))},setChainAccountData(f,w,b=!0){if(!f)throw Error("Chain is required to update chain account data");let k=iB.chains.get(f);if(k){let b={...k.accountState||i$,...w};iB.chains.set(f,{...k,accountState:b}),(1===iB.chains.size||iB.activeChain===f)&&(w.caipAddress&&(iB.activeCaipAddress=w.caipAddress),iH.replaceState(b))}},setChainNetworkData(f,w){if(!f)return;let b=iB.chains.get(f);if(b){let k={...b.networkState||iL,...w};iB.chains.set(f,{...b,networkState:k})}},setAccountProp(f,w,b,k=!0){this.setChainAccountData(b,{[f]:w},k),"status"===f&&"disconnected"===w&&b&&tz.removeConnectorId(b)},setActiveNamespace(f){iB.activeChain=f;let w=f?iB.chains.get(f):void 0,b=w?.networkState?.caipNetwork;b?.id&&f&&(iB.activeCaipAddress=w?.accountState?.caipAddress,iB.activeCaipNetwork=b,this.setChainNetworkData(f,{caipNetwork:b}),tn.setActiveCaipNetworkId(b?.caipNetworkId),tY.set({activeChain:f,selectedNetworkId:b?.caipNetworkId}))},setActiveCaipNetwork(f){if(!f)return;iB.activeChain!==f.chainNamespace&&this.setIsSwitchingNamespace(!0);let w=iB.chains.get(f.chainNamespace);iB.activeChain=f.chainNamespace,iB.activeCaipNetwork=f,this.setChainNetworkData(f.chainNamespace,{caipNetwork:f}),w?.accountState?.address?iB.activeCaipAddress=`${f.chainNamespace}:${f.id}:${w?.accountState?.address}`:iB.activeCaipAddress=void 0,this.setAccountProp("caipAddress",iB.activeCaipAddress,f.chainNamespace),w&&iH.replaceState(w.accountState),iR.resetSend(),tY.set({activeChain:iB.activeChain,selectedNetworkId:iB.activeCaipNetwork?.caipNetworkId}),tn.setActiveCaipNetworkId(f.caipNetworkId),this.checkIfSupportedNetwork(f.chainNamespace)||!ty.state.enableNetworkSwitch||ty.state.allowUnsupportedChain||tG.state.wcBasic||this.showUnsupportedChainUI()},addCaipNetwork(f){if(!f)return;let w=iB.chains.get(f.chainNamespace);w&&w?.caipNetworks?.push(f)},async switchActiveNamespace(f){if(!f)return;let w=f!==iM.state.activeChain,b=iM.getNetworkData(f)?.caipNetwork,k=iM.getCaipNetworkByNamespace(f,b?.id);w&&k&&await iM.switchActiveNetwork(k)},async switchActiveNetwork(f){iM.state.chains.get(iM.state.activeChain)?.caipNetworks?.some(f=>f.id===iB.activeCaipNetwork?.id)||t$.goBack();let w=this.getNetworkControllerClient(f.chainNamespace);w&&(await w.switchCaipNetwork(f),tI.sendEvent({type:"track",event:"SWITCH_NETWORK",properties:{network:f.caipNetworkId}}))},getNetworkControllerClient(f){let w=f||iB.activeChain,b=iB.chains.get(w);if(!b)throw Error("Chain adapter not found");if(!b.networkControllerClient)throw Error("NetworkController client not set");return b.networkControllerClient},getConnectionControllerClient(f){let w=f||iB.activeChain;if(!w)throw Error("Chain is required to get connection controller client");let b=iB.chains.get(w);if(!b?.connectionControllerClient)throw Error("ConnectionController client not set");return b.connectionControllerClient},getAccountProp(f,w){let b=iB.activeChain;if(w&&(b=w),!b)return;let k=iB.chains.get(b)?.accountState;if(k)return k[f]},getNetworkProp(f,w){let b=iB.chains.get(w)?.networkState;if(b)return b[f]},getRequestedCaipNetworks(f){let w=iB.chains.get(f),{approvedCaipNetworkIds:b=[],requestedCaipNetworks:k=[]}=w?.networkState||{};return ts.sortRequestedNetworks(b,k)},getAllRequestedCaipNetworks(){let f=[];return iB.chains.forEach(w=>{let b=this.getRequestedCaipNetworks(w.namespace);f.push(...b)}),f},setRequestedCaipNetworks(f,w){this.setAdapterNetworkState(w,{requestedCaipNetworks:f})},getAllApprovedCaipNetworkIds(){let f=[];return iB.chains.forEach(w=>{let b=this.getApprovedCaipNetworkIds(w.namespace);f.push(...b)}),f},getActiveCaipNetwork:()=>iB.activeCaipNetwork,getActiveCaipAddress:()=>iB.activeCaipAddress,getApprovedCaipNetworkIds:f=>iB.chains.get(f)?.networkState?.approvedCaipNetworkIds||[],async setApprovedCaipNetworksData(f){let w=await this.getNetworkControllerClient()?.getApprovedCaipNetworksData();this.setAdapterNetworkState(f,{approvedCaipNetworkIds:w?.approvedCaipNetworkIds,supportsAllNetworks:w?.supportsAllNetworks})},checkIfSupportedNetwork(f,w){let b=w||iB.activeCaipNetwork,k=this.getRequestedCaipNetworks(f);return!k.length||k?.some(f=>f.id===b?.id)},checkIfSupportedChainId(f){return!iB.activeChain||this.getRequestedCaipNetworks(iB.activeChain)?.some(w=>w.id===f)},setSmartAccountEnabledNetworks(f,w){this.setAdapterNetworkState(w,{smartAccountEnabledNetworks:f})},checkIfSmartAccountEnabled(){var f;let w=(f=iB.activeCaipNetwork?.caipNetworkId)?Number(f.split(":")[1]):void 0,b=iB.activeChain;return!!b&&!!w&&!!this.getNetworkProp("smartAccountEnabledNetworks",b)?.includes(Number(w))},getActiveNetworkTokenAddress(){let f=iB.activeCaipNetwork?.chainNamespace||"eip155",w=iB.activeCaipNetwork?.id||1,b=ta.NATIVE_TOKEN_ADDRESS[f];return`${f}:${w}:${b}`},showUnsupportedChainUI(){iV.open({view:"UnsupportedChain"})},checkIfNamesSupported(){let f=iB.activeCaipNetwork;return!!(f?.chainNamespace&&ta.NAMES_SUPPORTED_CHAIN_NAMESPACES.includes(f.chainNamespace))},resetNetwork(f){this.setAdapterNetworkState(f,{approvedCaipNetworkIds:void 0,supportsAllNetworks:!0,smartAccountEnabledNetworks:[]})},resetAccount(f){if(!f)throw Error("Chain is required to set account prop");iB.activeCaipAddress=void 0,this.setChainAccountData(f,{smartAccountDeployed:!1,currentTab:0,caipAddress:void 0,address:void 0,balance:void 0,balanceSymbol:void 0,profileName:void 0,profileImage:void 0,addressExplorerUrl:void 0,tokenBalance:[],connectedWalletInfo:void 0,preferredAccountTypes:void 0,socialProvider:void 0,socialWindow:void 0,farcasterUrl:void 0,allAccounts:[],user:void 0,status:"disconnected"}),tz.removeConnectorId(f)},async disconnect(f){let w=m1(f);try{iR.resetSend();let b=await Promise.allSettled(w.map(async([f,w])=>{try{let{caipAddress:b}=this.getAccountData(f)||{};b&&w.connectionControllerClient?.disconnect&&await w.connectionControllerClient.disconnect(f),this.resetAccount(f),this.resetNetwork(f)}catch(w){throw Error(`Failed to disconnect chain ${f}: ${w.message}`)}}));tG.resetWcConnection();let k=b.filter(f=>"rejected"===f.status);if(k.length>0)throw Error(k.map(f=>f.reason.message).join(", "));tn.deleteConnectedSocialProvider(),f?tz.removeConnectorId(f):tz.resetConnectorIds(),tI.sendEvent({type:"track",event:"DISCONNECT_SUCCESS",properties:{namespace:f||"all"}})}catch(f){console.error(f.message||"Failed to disconnect chains"),tI.sendEvent({type:"track",event:"DISCONNECT_ERROR",properties:{message:f.message||"Failed to disconnect chains"}})}},setIsSwitchingNamespace(f){iB.isSwitchingNamespace=f},getFirstCaipNetworkSupportsAuthConnector(){let f=[];if(iB.chains.forEach(w=>{eX.AUTH_CONNECTOR_SUPPORTED_CHAINS.find(f=>f===w.namespace)&&w.namespace&&f.push(w.namespace)}),f.length>0){let w=f[0];return w?iB.chains.get(w)?.caipNetworks?.[0]:void 0}},getAccountData:f=>f?iM.state.chains.get(f)?.accountState:iH.state,getNetworkData(f){let w=f||iB.activeChain;if(w)return iM.state.chains.get(w)?.networkState},getCaipNetworkByNamespace(f,w){if(!f)return;let b=iM.state.chains.get(f),k=b?.caipNetworks?.find(f=>f.id===w);return k||b?.networkState?.caipNetwork||b?.caipNetworks?.[0]},getRequestedCaipNetworkIds(){let f=tz.state.filterByNamespace;return(f?[iB.chains.get(f)]:Array.from(iB.chains.values())).flatMap(f=>f?.caipNetworks||[]).map(f=>f.caipNetworkId)},getCaipNetworks:f=>f?iM.getRequestedCaipNetworks(f):iM.getAllRequestedCaipNetworks()},iU={purchaseCurrencies:[{id:"2b92315d-eab7-5bef-84fa-089a131333f5",name:"USD Coin",symbol:"USDC",networks:[{name:"ethereum-mainnet",display_name:"Ethereum",chain_id:"1",contract_address:"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"},{name:"polygon-mainnet",display_name:"Polygon",chain_id:"137",contract_address:"0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"}]},{id:"2b92315d-eab7-5bef-84fa-089a131333f5",name:"Ether",symbol:"ETH",networks:[{name:"ethereum-mainnet",display_name:"Ethereum",chain_id:"1",contract_address:"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"},{name:"polygon-mainnet",display_name:"Polygon",chain_id:"137",contract_address:"0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"}]}],paymentCurrencies:[{id:"USD",payment_method_limits:[{id:"card",min:"10.00",max:"7500.00"},{id:"ach_bank_account",min:"10.00",max:"25000.00"}]},{id:"EUR",payment_method_limits:[{id:"card",min:"10.00",max:"7500.00"},{id:"ach_bank_account",min:"10.00",max:"25000.00"}]}]},iz=ts.getBlockchainApiUrl(),iD=xe({clientId:null,api:new Eo({baseUrl:iz,clientId:null}),supportedChains:{http:[],ws:[]}}),ij={state:iD,async get(f){let{st:w,sv:b}=ij.getSdkProperties(),k=ty.state.projectId,A={...f.params||{},st:w,sv:b,projectId:k};return iD.api.get({...f,params:A})},getSdkProperties(){let{sdkType:f,sdkVersion:w}=ty.state;return{st:f||"unknown",sv:w||"unknown"}},async isNetworkSupported(f){if(!f)return!1;try{iD.supportedChains.http.length||await ij.getSupportedNetworks()}catch{return!1}return iD.supportedChains.http.includes(f)},async getSupportedNetworks(){let f=await ij.get({path:"v1/supported-chains"});return iD.supportedChains=f,f},async fetchIdentity({address:f,caipNetworkId:w}){if(!await ij.isNetworkSupported(w))return{avatar:"",name:""};let b=tn.getIdentityFromCacheForAddress(f);if(b)return b;let k=await ij.get({path:`/v1/identity/${f}`,params:{sender:iM.state.activeCaipAddress?ts.getPlainAddress(iM.state.activeCaipAddress):void 0}});return tn.updateIdentityCache({address:f,identity:k,timestamp:Date.now()}),k},fetchTransactions:async({account:f,cursor:w,onramp:b,signal:k,cache:A,chainId:N})=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?ij.get({path:`/v1/account/${f}/history`,params:{cursor:w,onramp:b,chainId:N},signal:k,cache:A}):{data:[],next:void 0},fetchSwapQuote:async({amount:f,userAddress:w,from:b,to:k,gasPrice:A})=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?ij.get({path:"/v1/convert/quotes",headers:{"Content-Type":"application/json"},params:{amount:f,userAddress:w,from:b,to:k,gasPrice:A}}):{quotes:[]},fetchSwapTokens:async({chainId:f})=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?ij.get({path:"/v1/convert/tokens",params:{chainId:f}}):{tokens:[]},fetchTokenPrice:async({addresses:f})=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?iD.api.post({path:"/v1/fungible/price",body:{currency:"usd",addresses:f,projectId:ty.state.projectId},headers:{"Content-Type":"application/json"}}):{fungibles:[]},fetchSwapAllowance:async({tokenAddress:f,userAddress:w})=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?ij.get({path:"/v1/convert/allowance",params:{tokenAddress:f,userAddress:w},headers:{"Content-Type":"application/json"}}):{allowance:"0"},async fetchGasPrice({chainId:f}){let{st:w,sv:b}=ij.getSdkProperties();if(!await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId))throw Error("Network not supported for Gas Price");return ij.get({path:"/v1/convert/gas-price",headers:{"Content-Type":"application/json"},params:{chainId:f,st:w,sv:b}})},async generateSwapCalldata({amount:f,from:w,to:b,userAddress:k,disableEstimate:A}){if(!await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId))throw Error("Network not supported for Swaps");return iD.api.post({path:"/v1/convert/build-transaction",headers:{"Content-Type":"application/json"},body:{amount:f,eip155:{slippage:ta.CONVERT_SLIPPAGE_TOLERANCE},projectId:ty.state.projectId,from:w,to:b,userAddress:k,disableEstimate:A}})},async generateApproveCalldata({from:f,to:w,userAddress:b}){let{st:k,sv:A}=ij.getSdkProperties();if(!await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId))throw Error("Network not supported for Swaps");return ij.get({path:"/v1/convert/build-approve",headers:{"Content-Type":"application/json"},params:{userAddress:b,from:f,to:w,st:k,sv:A}})},async getBalance(f,w,b){let{st:k,sv:A}=ij.getSdkProperties();if(!await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId))return tH.showError("Token Balance Unavailable"),{balances:[]};let N=`${w}:${f}`,I=tn.getBalanceCacheForCaipAddress(N);if(I)return I;let S=await ij.get({path:`/v1/account/${f}/balance`,params:{currency:"usd",chainId:w,forceUpdate:b,st:k,sv:A}});return tn.updateBalanceCache({caipAddress:N,balance:S,timestamp:Date.now()}),S},lookupEnsName:async f=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?ij.get({path:`/v1/profile/account/${f}`,params:{apiVersion:"2"}}):{addresses:{},attributes:[]},reverseLookupEnsName:async({address:f})=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?ij.get({path:`/v1/profile/reverse/${f}`,params:{sender:iH.state.address,apiVersion:"2"}}):[],getEnsNameSuggestions:async f=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?ij.get({path:`/v1/profile/suggestions/${f}`,params:{zone:"reown.id"}}):{suggestions:[]},registerEnsName:async({coinType:f,address:w,message:b,signature:k})=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?iD.api.post({path:"/v1/profile/account",body:{coin_type:f,address:w,message:b,signature:k},headers:{"Content-Type":"application/json"}}):{success:!1},generateOnRampURL:async({destinationWallets:f,partnerUserId:w,defaultNetwork:b,purchaseAmount:k,paymentAmount:A})=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?(await iD.api.post({path:"/v1/generators/onrampurl",params:{projectId:ty.state.projectId},body:{destinationWallets:f,defaultNetwork:b,partnerUserId:w,defaultExperience:"buy",presetCryptoAmount:k,presetFiatAmount:A}})).url:"",async getOnrampOptions(){if(!await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId))return{paymentCurrencies:[],purchaseCurrencies:[]};try{return await ij.get({path:"/v1/onramp/options"})}catch{return iU}},async getOnrampQuote({purchaseCurrency:f,paymentCurrency:w,amount:b,network:k}){try{return await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?await iD.api.post({path:"/v1/onramp/quote",params:{projectId:ty.state.projectId},body:{purchaseCurrency:f,paymentCurrency:w,amount:b,network:k}}):null}catch{return{coinbaseFee:{amount:b,currency:w.id},networkFee:{amount:b,currency:w.id},paymentSubtotal:{amount:b,currency:w.id},paymentTotal:{amount:b,currency:w.id},purchaseAmount:{amount:b,currency:w.id},quoteId:"mocked-quote-id"}}},getSmartSessions:async f=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?ij.get({path:`/v1/sessions/${f}`}):[],revokeSmartSession:async(f,w,b)=>await ij.isNetworkSupported(iM.state.activeCaipNetwork?.caipNetworkId)?iD.api.post({path:`/v1/sessions/${f}/revoke`,params:{projectId:ty.state.projectId},body:{pci:w,signature:b}}):{success:!1},setClientId(f){iD.clientId=f,iD.api=new Eo({baseUrl:iz,clientId:f})}},iW=xe({currentTab:0,tokenBalance:[],smartAccountDeployed:!1,addressLabels:new Map,allAccounts:[]}),iH={state:iW,replaceState(f){f&&Object.assign(iW,Ir(f))},subscribe:f=>iM.subscribeChainProp("accountState",w=>{if(w)return f(w)}),subscribeKey(f,w,b){let k;return iM.subscribeChainProp("accountState",b=>{if(b){let A=b[f];k!==A&&(k=A,w(A))}},b)},setStatus(f,w){iM.setAccountProp("status",f,w)},getCaipAddress:f=>iM.getAccountProp("caipAddress",f),setCaipAddress(f,w){let b=f?ts.getPlainAddress(f):void 0;w===iM.state.activeChain&&(iM.state.activeCaipAddress=f),iM.setAccountProp("caipAddress",f,w),iM.setAccountProp("address",b,w)},setBalance(f,w,b){iM.setAccountProp("balance",f,b),iM.setAccountProp("balanceSymbol",w,b)},setProfileName(f,w){iM.setAccountProp("profileName",f,w)},setProfileImage(f,w){iM.setAccountProp("profileImage",f,w)},setUser(f,w){iM.setAccountProp("user",f,w)},setAddressExplorerUrl(f,w){iM.setAccountProp("addressExplorerUrl",f,w)},setSmartAccountDeployed(f,w){iM.setAccountProp("smartAccountDeployed",f,w)},setCurrentTab(f){iM.setAccountProp("currentTab",f,iM.state.activeChain)},setTokenBalance(f,w){f&&iM.setAccountProp("tokenBalance",f,w)},setShouldUpdateToAddress(f,w){iM.setAccountProp("shouldUpdateToAddress",f,w)},setAllAccounts(f,w){iM.setAccountProp("allAccounts",f,w)},addAddressLabel(f,w,b){let k=iM.getAccountProp("addressLabels",b)||new Map;k.set(f,w),iM.setAccountProp("addressLabels",k,b)},removeAddressLabel(f,w){let b=iM.getAccountProp("addressLabels",w)||new Map;b.delete(f),iM.setAccountProp("addressLabels",b,w)},setConnectedWalletInfo(f,w){iM.setAccountProp("connectedWalletInfo",f,w,!1)},setPreferredAccountType(f,w){iM.setAccountProp("preferredAccountTypes",{...iW.preferredAccountTypes,[w]:f},w)},setPreferredAccountTypes(f){iW.preferredAccountTypes=f},setSocialProvider(f,w){f&&iM.setAccountProp("socialProvider",f,w)},setSocialWindow(f,w){iM.setAccountProp("socialWindow",f?Ir(f):void 0,w)},setFarcasterUrl(f,w){iM.setAccountProp("farcasterUrl",f,w)},async fetchTokenBalance(f){iW.balanceLoading=!0;let w=iM.state.activeCaipNetwork?.caipNetworkId,b=iM.state.activeCaipNetwork?.chainNamespace,k=iM.state.activeCaipAddress,A=k?ts.getPlainAddress(k):void 0;if(iW.lastRetry&&!ts.isAllowedRetry(iW.lastRetry,30*ta.ONE_SEC_MS))return iW.balanceLoading=!1,[];try{if(A&&w&&b){let f=(await ij.getBalance(A,w)).balances.filter(f=>"0"!==f.quantity.decimals);return this.setTokenBalance(f,b),iW.lastRetry=void 0,iW.balanceLoading=!1,f}}catch(w){iW.lastRetry=Date.now(),f?.(w),tH.showError("Token Balance Unavailable")}finally{iW.balanceLoading=!1}return[]},resetAccount(f){iM.resetAccount(f)}},iF=xe({loading:!1,loadingNamespaceMap:new Map,open:!1,shake:!1,namespace:void 0}),iV={state:iF,subscribe:f=>We(iF,()=>f(iF)),subscribeKey:(f,w)=>He(iF,f,w),async open(f){let w="connected"===iH.state.status;tG.state.wcBasic?tP.prefetch({fetchNetworkImages:!1,fetchConnectorImages:!1}):await tP.prefetch({fetchConnectorImages:!w,fetchFeaturedWallets:!w,fetchRecommendedWallets:!w}),f?.namespace?(await iM.switchActiveNamespace(f.namespace),iV.setLoading(!0,f.namespace)):iV.setLoading(!0),tz.setFilterByNamespace(f?.namespace);let b=iM.getAccountData(f?.namespace)?.caipAddress;iM.state.noAdapters&&!b?ts.isMobile()?t$.reset("AllWallets"):t$.reset("ConnectingWalletConnectBasic"):f?.view?t$.reset(f.view,f.data):b?t$.reset("Account"):t$.reset("Connect"),iF.open=!0,tY.set({open:!0}),tI.sendEvent({type:"track",event:"MODAL_OPEN",properties:{connected:!!b}})},close(){let f=ty.state.enableEmbedded,w=!!iM.state.activeCaipAddress;iF.open&&tI.sendEvent({type:"track",event:"MODAL_CLOSE",properties:{connected:w}}),iF.open=!1,iV.clearLoading(),f?w?t$.replace("Account"):t$.push("Connect"):tY.set({open:!1}),tG.resetUri()},setLoading(f,w){w&&iF.loadingNamespaceMap.set(w,f),iF.loading=f,tY.set({loading:f})},clearLoading(){iF.loadingNamespaceMap.clear(),iF.loading=!1},shake(){iF.shake||(iF.shake=!0,setTimeout(()=>{iF.shake=!1},500))}},iZ={id:"2b92315d-eab7-5bef-84fa-089a131333f5",name:"USD Coin",symbol:"USDC",networks:[{name:"ethereum-mainnet",display_name:"Ethereum",chain_id:"1",contract_address:"0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"},{name:"polygon-mainnet",display_name:"Polygon",chain_id:"137",contract_address:"0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"}]};xe({providers:[{label:"Coinbase",name:"coinbase",feeRange:"1-2%",url:"",supportedChains:["eip155"]},{label:"Meld.io",name:"meld",feeRange:"1-2%",url:"https://meldcrypto.com",supportedChains:["eip155","solana"]}],selectedProvider:null,error:null,purchaseCurrency:iZ,paymentCurrency:{id:"USD",payment_method_limits:[{id:"card",min:"10.00",max:"7500.00"},{id:"ach_bank_account",min:"10.00",max:"25000.00"}]},purchaseCurrencies:[iZ],paymentCurrencies:[],quotesLoading:!1});let iq={initializing:!1,initialized:!1,loadingPrices:!1,loadingQuote:!1,loadingApprovalTransaction:!1,loadingBuildTransaction:!1,loadingTransaction:!1,fetchError:!1,approvalTransaction:void 0,swapTransaction:void 0,transactionError:void 0,sourceToken:void 0,sourceTokenAmount:"",sourceTokenPriceInUSD:0,toToken:void 0,toTokenAmount:"",toTokenPriceInUSD:0,networkPrice:"0",networkBalanceInUSD:"0",networkTokenSymbol:"",inputError:void 0,slippage:ta.CONVERT_SLIPPAGE_TOLERANCE,tokens:void 0,popularTokens:void 0,suggestedTokens:void 0,foundTokens:void 0,myTokensWithBalance:void 0,tokensPriceMap:{},gasFee:"0",gasPriceInUSD:0,priceImpact:void 0,maxSlippage:void 0,providerFee:void 0};xe(iq);let iG=xe({message:"",open:!1,triggerRect:{width:0,height:0,top:0,left:0},variant:"shade"}),iK={state:iG,subscribe:f=>We(iG,()=>f(iG)),subscribeKey:(f,w)=>He(iG,f,w),showTooltip({message:f,triggerRect:w,variant:b}){iG.open=!0,iG.message=f,iG.triggerRect=w,iG.variant=b},hide(){iG.open=!1,iG.message="",iG.triggerRect={width:0,height:0,top:0,left:0}}},iY={convertEVMChainIdToCoinType(f){if(f>=2147483648)throw Error("Invalid chainId");return(2147483648|f)>>>0}},iJ=xe({suggestions:[],loading:!1}),iX={state:iJ,subscribe:f=>We(iJ,()=>f(iJ)),subscribeKey:(f,w)=>He(iJ,f,w),async resolveName(f){try{return await ij.lookupEnsName(f)}catch(f){throw Error(f?.reasons?.[0]?.description||"Error resolving name")}},async isNameRegistered(f){try{return await ij.lookupEnsName(f),!0}catch{return!1}},async getSuggestions(f){try{iJ.loading=!0,iJ.suggestions=[];let w=await ij.getEnsNameSuggestions(f);return iJ.suggestions=w.suggestions.map(f=>({...f,name:f.name}))||[],iJ.suggestions}catch(w){let f=this.parseEnsApiError(w,"Error fetching name suggestions");throw Error(f)}finally{iJ.loading=!1}},async getNamesForAddress(f){try{if(!iM.state.activeCaipNetwork)return[];let w=tn.getEnsFromCacheForAddress(f);if(w)return w;let b=await ij.reverseLookupEnsName({address:f});return tn.updateEnsCache({address:f,ens:b,timestamp:Date.now()}),b}catch(w){let f=this.parseEnsApiError(w,"Error fetching names for address");throw Error(f)}},async registerName(f){let w=iM.state.activeCaipNetwork;if(!w)throw Error("Network not found");let b=iH.state.address,k=tz.getAuthConnector();if(!b||!k)throw Error("Address or auth connector not found");iJ.loading=!0;try{let k=JSON.stringify({name:f,attributes:{},timestamp:Math.floor(Date.now()/1e3)});t$.pushTransactionStack({view:"RegisterAccountNameSuccess",goBack:!1,replace:!0,onCancel(){iJ.loading=!1}});let A=await tG.signMessage(k),N=w.id;if(!N)throw Error("Network not found");let I=iY.convertEVMChainIdToCoinType(Number(N));await ij.registerEnsName({coinType:I,address:b,signature:A,message:k}),iH.setProfileName(f,w.chainNamespace),t$.replace("RegisterAccountNameSuccess")}catch(b){let w=this.parseEnsApiError(b,`Error registering name ${f}`);throw t$.replace("RegisterAccountName"),Error(w)}finally{iJ.loading=!1}},validateName:f=>/^[a-zA-Z0-9-]{4,}$/u.test(f),parseEnsApiError:(f,w)=>f?.reasons?.[0]?.description||w};xe({isLegalCheckboxChecked:!1});let iQ={METMASK_CONNECTOR_NAME:"MetaMask",TRUST_CONNECTOR_NAME:"Trust Wallet",SOLFLARE_CONNECTOR_NAME:"Solflare",PHANTOM_CONNECTOR_NAME:"Phantom",COIN98_CONNECTOR_NAME:"Coin98",MAGIC_EDEN_CONNECTOR_NAME:"Magic Eden",BACKPACK_CONNECTOR_NAME:"Backpack",BITGET_CONNECTOR_NAME:"Bitget Wallet",FRONTIER_CONNECTOR_NAME:"Frontier",XVERSE_CONNECTOR_NAME:"Xverse Wallet",LEATHER_CONNECTOR_NAME:"Leather",EIP155:"eip155",CONNECTOR_TYPE_WALLET_CONNECT:"WALLET_CONNECT",CONNECTOR_TYPE_INJECTED:"INJECTED",CONNECTOR_TYPE_ANNOUNCED:"ANNOUNCED"},i0={ConnectorExplorerIds:{[eX.CONNECTOR_ID.COINBASE]:"fd20dc426fb37566d803205b19bbc1d4096b248ac04548e3cfb6b3a38bd033aa",[eX.CONNECTOR_ID.COINBASE_SDK]:"fd20dc426fb37566d803205b19bbc1d4096b248ac04548e3cfb6b3a38bd033aa",[eX.CONNECTOR_ID.SAFE]:"225affb176778569276e484e1b92637ad061b01e13a048b35a9d280c3b58970f",[eX.CONNECTOR_ID.LEDGER]:"19177a98252e07ddfc9af2083ba8e07ef627cb6103467ffebb3f8f4205fd7927",[eX.CONNECTOR_ID.OKX]:"971e689d0a5be527bac79629b4ee9b925e82208e5168b733496a09c0faed0709",[iQ.METMASK_CONNECTOR_NAME]:"c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96",[iQ.TRUST_CONNECTOR_NAME]:"4622a2b2d6af1c9844944291e5e7351a6aa24cd7b23099efac1b2fd875da31a0",[iQ.SOLFLARE_CONNECTOR_NAME]:"1ca0bdd4747578705b1939af023d120677c64fe6ca76add81fda36e350605e79",[iQ.PHANTOM_CONNECTOR_NAME]:"a797aa35c0fadbfc1a53e7f675162ed5226968b44a19ee3d24385c64d1d3c393",[iQ.COIN98_CONNECTOR_NAME]:"2a3c89040ac3b723a1972a33a125b1db11e258a6975d3a61252cd64e6ea5ea01",[iQ.MAGIC_EDEN_CONNECTOR_NAME]:"8b830a2b724a9c3fbab63af6f55ed29c9dfa8a55e732dc88c80a196a2ba136c6",[iQ.BACKPACK_CONNECTOR_NAME]:"2bd8c14e035c2d48f184aaa168559e86b0e3433228d3c4075900a221785019b0",[iQ.BITGET_CONNECTOR_NAME]:"38f5d18bd8522c244bdd70cb4a68e0e718865155811c043f052fb9f1c51de662",[iQ.FRONTIER_CONNECTOR_NAME]:"85db431492aa2e8672e93f4ea7acf10c88b97b867b0d373107af63dc4880f041",[iQ.XVERSE_CONNECTOR_NAME]:"2a87d74ae02e10bdd1f51f7ce6c4e1cc53cd5f2c0b6b5ad0d7b3007d2b13de7b",[iQ.LEATHER_CONNECTOR_NAME]:"483afe1df1df63daf313109971ff3ef8356ddf1cc4e45877d205eee0b7893a13"},NetworkImageIds:{1:"ba0ba0cd-17c6-4806-ad93-f9d174f17900",42161:"3bff954d-5cb0-47a0-9a23-d20192e74600",43114:"30c46e53-e989-45fb-4549-be3bd4eb3b00",56:"93564157-2e8e-4ce7-81df-b264dbee9b00",250:"06b26297-fe0c-4733-5d6b-ffa5498aac00",10:"ab9c186a-c52f-464b-2906-ca59d760a400",137:"41d04d42-da3b-4453-8506-668cc0727900",5e3:"e86fae9b-b770-4eea-e520-150e12c81100",295:"6a97d510-cac8-4e58-c7ce-e8681b044c00",11155111:"e909ea0a-f92a-4512-c8fc-748044ea6800",84532:"a18a7ecd-e307-4360-4746-283182228e00",1301:"4eeea7ef-0014-4649-5d1d-07271a80f600",130:"2257980a-3463-48c6-cbac-a42d2a956e00",10143:"0a728e83-bacb-46db-7844-948f05434900",100:"02b53f6a-e3d4-479e-1cb4-21178987d100",9001:"f926ff41-260d-4028-635e-91913fc28e00",324:"b310f07f-4ef7-49f3-7073-2a0a39685800",314:"5a73b3dd-af74-424e-cae0-0de859ee9400",4689:"34e68754-e536-40da-c153-6ef2e7188a00",1088:"3897a66d-40b9-4833-162f-a2c90531c900",1284:"161038da-44ae-4ec7-1208-0ea569454b00",1285:"f1d73bb6-5450-4e18-38f7-fb6484264a00",7777777:"845c60df-d429-4991-e687-91ae45791600",42220:"ab781bbc-ccc6-418d-d32d-789b15da1f00",8453:"7289c336-3981-4081-c5f4-efc26ac64a00",1313161554:"3ff73439-a619-4894-9262-4470c773a100",2020:"b8101fc0-9c19-4b6f-ec65-f6dfff106e00",2021:"b8101fc0-9c19-4b6f-ec65-f6dfff106e00",80094:"e329c2c9-59b0-4a02-83e4-212ff3779900",2741:"fc2427d1-5af9-4a9c-8da5-6f94627cd900","5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp":"a1b58899-f671-4276-6a5e-56ca5bd59700","4uhcVJyU9pJkvQyS88uRDiswHXSCkY3z":"a1b58899-f671-4276-6a5e-56ca5bd59700",EtWTRABZaYq6iMfeYKouRu166VU2xqa1:"a1b58899-f671-4276-6a5e-56ca5bd59700","000000000019d6689c085ae165831e93":"0b4838db-0161-4ffe-022d-532bf03dba00","000000000933ea01ad0ee984209779ba":"39354064-d79b-420b-065d-f980c4b78200"},ConnectorImageIds:{[eX.CONNECTOR_ID.COINBASE]:"0c2840c3-5b04-4c44-9661-fbd4b49e1800",[eX.CONNECTOR_ID.COINBASE_SDK]:"0c2840c3-5b04-4c44-9661-fbd4b49e1800",[eX.CONNECTOR_ID.SAFE]:"461db637-8616-43ce-035a-d89b8a1d5800",[eX.CONNECTOR_ID.LEDGER]:"54a1aa77-d202-4f8d-0fb2-5d2bb6db0300",[eX.CONNECTOR_ID.WALLET_CONNECT]:"ef1a1fcf-7fe8-4d69-bd6d-fda1345b4400",[eX.CONNECTOR_ID.INJECTED]:"07ba87ed-43aa-4adf-4540-9e6a2b9cae00"},ConnectorNamesMap:{[eX.CONNECTOR_ID.INJECTED]:"Browser Wallet",[eX.CONNECTOR_ID.WALLET_CONNECT]:"WalletConnect",[eX.CONNECTOR_ID.COINBASE]:"Coinbase",[eX.CONNECTOR_ID.COINBASE_SDK]:"Coinbase",[eX.CONNECTOR_ID.LEDGER]:"Ledger",[eX.CONNECTOR_ID.SAFE]:"Safe"},ConnectorTypesMap:{[eX.CONNECTOR_ID.INJECTED]:"INJECTED",[eX.CONNECTOR_ID.WALLET_CONNECT]:"WALLET_CONNECT",[eX.CONNECTOR_ID.EIP6963]:"ANNOUNCED",[eX.CONNECTOR_ID.AUTH]:"AUTH"},WalletConnectRpcChainIds:[1,5,11155111,10,420,42161,421613,137,80001,42220,1313161554,1313161555,56,97,43114,43113,100,8453,84531,7777777,999,324,280]},i1={getCaipTokens(f){if(!f)return;let w={};return Object.entries(f).forEach(([f,b])=>{w[`${iQ.EIP155}:${f}`]=b}),w},isLowerCaseMatch:(f,w)=>f?.toLowerCase()===w?.toLowerCase()},i3={UniversalProviderErrors:{UNAUTHORIZED_DOMAIN_NOT_ALLOWED:{message:"Unauthorized: origin not allowed",alertErrorKey:"INVALID_APP_CONFIGURATION"},JWT_VALIDATION_ERROR:{message:"JWT validation error: JWT Token is not yet valid",alertErrorKey:"JWT_TOKEN_NOT_VALID"},INVALID_KEY:{message:"Unauthorized: invalid key",alertErrorKey:"INVALID_PROJECT_ID"}},ALERT_ERRORS:{SWITCH_NETWORK_NOT_FOUND:{shortMessage:"Network Not Found",longMessage:"Network not found - please make sure it is included in 'networks' array in createAppKit function"},INVALID_APP_CONFIGURATION:{shortMessage:"Invalid App Configuration",longMessage:()=>`Origin ${Bf()?window.origin:"unknown"} not found on Allowlist - update configuration on cloud.reown.com`},SOCIALS_TIMEOUT:{shortMessage:"Invalid App Configuration",longMessage:()=>"There was an issue loading the embedded wallet. Please verify that your domain is allowed at cloud.reown.com"},JWT_TOKEN_NOT_VALID:{shortMessage:"Session Expired",longMessage:"Invalid session found on UniversalProvider - please check your time settings and connect again"},INVALID_PROJECT_ID:{shortMessage:"Invalid App Configuration",longMessage:"Invalid Project ID - update configuration"},PROJECT_ID_NOT_CONFIGURED:{shortMessage:"Project ID Not Configured",longMessage:"Project ID Not Configured - update configuration on cloud.reown.com"}}};function Bf(){return"u">typeof window}function Rf(f){try{return JSON.stringify(f)}catch{return'"[Circular]"'}}var i5=Uf;function Uf(f,w,b){var k=b&&b.stringify||Rf;if("object"==typeof f&&null!==f){var A=w.length+1;if(1===A)return f;var N=Array(A);N[0]=k(f);for(var I=1;I<A;I++)N[I]=k(w[I]);return N.join(" ")}if("string"!=typeof f)return f;var S=w.length;if(0===S)return f;for(var T="",O=0,P=-1,R=f&&f.length||0,$=0;$<R;){if(37===f.charCodeAt($)&&$+1<R){switch(P=P>-1?P:0,f.charCodeAt($+1)){case 100:case 102:if(O>=S||null==w[O])break;P<$&&(T+=f.slice(P,$)),T+=Number(w[O]),P=$+2,$++;break;case 105:if(O>=S||null==w[O])break;P<$&&(T+=f.slice(P,$)),T+=Math.floor(Number(w[O])),P=$+2,$++;break;case 79:case 111:case 106:if(O>=S||void 0===w[O])break;P<$&&(T+=f.slice(P,$));var L=typeof w[O];if("string"===L){T+="'"+w[O]+"'",P=$+2,$++;break}if("function"===L){T+=w[O].name||"<anonymous>",P=$+2,$++;break}T+=k(w[O]),P=$+2,$++;break;case 115:if(O>=S)break;P<$&&(T+=f.slice(P,$)),T+=String(w[O]),P=$+2,$++;break;case 37:P<$&&(T+=f.slice(P,$)),T+="%",P=$+2,$++,O--}++O}++$}return -1===P?f:(P<R&&(T+=f.slice(P)),T)}var i4=Ot;let i6=Gf().console||{};function Df(f,w){return Array.isArray(f)?f.filter(function(f){return"!stdSerializers.err"!==f}):!0===f&&Object.keys(w)}function Ot(f){(f=f||{}).browser=f.browser||{};let w=f.browser.transmit;if(w&&"function"!=typeof w.send)throw Error("pino: transmit option must have a send function");let b=f.browser.write||i6;f.browser.write&&(f.browser.asObject=!0);let k=f.serializers||{},A=Df(f.browser.serialize,k),N=f.browser.serialize;Array.isArray(f.browser.serialize)&&f.browser.serialize.indexOf("!stdSerializers.err")>-1&&(N=!1),"function"==typeof b&&(b.error=b.fatal=b.warn=b.info=b.debug=b.trace=b),!1===f.enabled&&(f.level="silent");let I=f.level||"info",S=Object.create(b);S.log||(S.log=ni),Object.defineProperty(S,"levelVal",{get:d}),Object.defineProperty(S,"level",{get:u,set:h});let T={transmit:w,serialize:A,asObject:f.browser.asObject,levels:["error","fatal","warn","info","debug","trace"],timestamp:Hf(f)};function d(){return"silent"===this.level?1/0:this.levels.values[this.level]}function u(){return this._level}function h(f){if("silent"!==f&&!this.levels.values[f])throw Error("unknown level "+f);this._level=f,bn(T,S,"error","log"),bn(T,S,"fatal","error"),bn(T,S,"warn","error"),bn(T,S,"info","log"),bn(T,S,"debug","log"),bn(T,S,"trace","log")}function p(b,N){if(!b)throw Error("missing bindings for child Pino");N=N||{},A&&b.serializers&&(N.serializers=b.serializers);let I=N.serializers;if(A&&I){var S=Object.assign({},k,I),T=!0===f.browser.serialize?Object.keys(S):A;delete b.serializers,Vo([b],T,S,this._stdErrSerialize)}function x(f){this._childLevel=(0|f._childLevel)+1,this.error=vn(f,b,"error"),this.fatal=vn(f,b,"fatal"),this.warn=vn(f,b,"warn"),this.info=vn(f,b,"info"),this.debug=vn(f,b,"debug"),this.trace=vn(f,b,"trace"),S&&(this.serializers=S,this._serialize=T),w&&(this._logEvent=Qa([].concat(f._logEvent.bindings,b)))}return x.prototype=this,new x(this)}return S.levels=Ot.levels,S.level=I,S.setMaxListeners=S.getMaxListeners=S.emit=S.addListener=S.on=S.prependListener=S.once=S.prependOnceListener=S.removeListener=S.removeAllListeners=S.listeners=S.listenerCount=S.eventNames=S.write=S.flush=ni,S.serializers=k,S._serialize=A,S._stdErrSerialize=N,S.child=p,w&&(S._logEvent=Qa()),S}function bn(f,w,b,k){let A=Object.getPrototypeOf(w);w[b]=w.levelVal>w.levels.values[b]?ni:A[b]?A[b]:i6[b]||i6[k]||ni,zf(f,w,b)}function zf(f,w,b){var k;(f.transmit||w[b]!==ni)&&(w[b]=(k=w[b],function(){let A=f.timestamp(),N=Array(arguments.length),I=Object.getPrototypeOf&&Object.getPrototypeOf(this)===i6?i6:this;for(var S=0;S<N.length;S++)N[S]=arguments[S];if(f.serialize&&!f.asObject&&Vo(N,this._serialize,this.serializers,this._stdErrSerialize),f.asObject?k.call(I,Wf(this,b,N,A)):k.apply(I,N),f.transmit){let k=f.transmit.level||w.level,I=Ot.levels.values[k],S=Ot.levels.values[b];if(S<I)return;jf(this,{ts:A,methodLevel:b,methodValue:S,transmitLevel:k,transmitValue:Ot.levels.values[f.transmit.level||w.level],send:f.transmit.send,val:w.levelVal},N)}}))}function Wf(f,w,b,k){f._serialize&&Vo(b,f._serialize,f.serializers,f._stdErrSerialize);let A=b.slice(),N=A[0],I={};k&&(I.time=k),I.level=Ot.levels.values[w];let S=(0|f._childLevel)+1;if(S<1&&(S=1),null!==N&&"object"==typeof N){for(;S--&&"object"==typeof A[0];)Object.assign(I,A.shift());N=A.length?i5(A.shift(),A):void 0}else"string"==typeof N&&(N=i5(A.shift(),A));return void 0!==N&&(I.msg=N),I}function Vo(f,w,b,k){for(let A in f)if(k&&f[A]instanceof Error)f[A]=Ot.stdSerializers.err(f[A]);else if("object"==typeof f[A]&&!Array.isArray(f[A]))for(let k in f[A])w&&w.indexOf(k)>-1&&k in b&&(f[A][k]=b[k](f[A][k]))}function vn(f,w,b){return function(){let k=Array(1+arguments.length);k[0]=w;for(var A=1;A<k.length;A++)k[A]=arguments[A-1];return f[b].apply(this,k)}}function jf(f,w,b){let k=w.send,A=w.ts,N=w.methodLevel,I=w.methodValue,S=w.val,T=f._logEvent.bindings;Vo(b,f._serialize||Object.keys(f.serializers),f.serializers,void 0===f._stdErrSerialize||f._stdErrSerialize),f._logEvent.ts=A,f._logEvent.messages=b.filter(function(f){return -1===T.indexOf(f)}),f._logEvent.level.label=N,f._logEvent.level.value=I,k(N,f._logEvent,S),f._logEvent=Qa(T)}function Qa(f){return{ts:0,messages:[],bindings:f||[],level:{label:"",value:0}}}function Ff(f){let w={type:f.constructor.name,msg:f.message,stack:f.stack};for(let b in f)void 0===w[b]&&(w[b]=f[b]);return w}function Hf(f){return"function"==typeof f.timestamp?f.timestamp:!1===f.timestamp?jd:Fd}function Zo(){return{}}function ec(f){return f}function ni(){}function jd(){return!1}function Fd(){return Date.now()}function Vf(){return Math.round(Date.now()/1e3)}function Zf(){return new Date(Date.now()).toISOString()}function Gf(){function t(f){return"u">typeof f&&f}try{return"u">typeof globalThis||Object.defineProperty(Object.prototype,"globalThis",{get:function(){return delete Object.prototype.globalThis,this.globalThis=this},configurable:!0}),globalThis}catch{return t(self)||t(window)||t(this)||{}}}Ot.levels={values:{fatal:60,error:50,warn:40,info:30,debug:20,trace:10},labels:{10:"trace",20:"debug",30:"info",40:"warn",50:"error",60:"fatal"}},Ot.stdSerializers={mapHttpRequest:Zo,mapHttpResponse:Zo,wrapRequestSerializer:ec,wrapResponseSerializer:ec,wrapErrorSerializer:ec,req:Zo,res:Zo,err:Ff},Ot.stdTimeFunctions=Object.assign({},{nullTime:jd,epochTime:Fd,unixTime:Vf,isoTime:Zf});let qf=f=>JSON.stringify(f,(f,w)=>"bigint"==typeof w?w.toString()+"n":w);function Hd(f){return"string"==typeof f?f:qf(f)||""}let i8={level:"info"};let Yf=class Yf{constructor(f){this.nodeValue=f,this.sizeInBytes=new TextEncoder().encode(this.nodeValue).length,this.next=null}get value(){return this.nodeValue}get size(){return this.sizeInBytes}};let Vd=class Vd{constructor(f){this.head=null,this.tail=null,this.lengthInNodes=0,this.maxSizeInBytes=f,this.sizeInBytes=0}append(f){let w=new Yf(f);if(w.size>this.maxSizeInBytes)throw Error(`[LinkedList] Value too big to insert into list: ${f} with size ${w.size}`);for(;this.size+w.size>this.maxSizeInBytes;)this.shift();this.head?this.tail&&(this.tail.next=w):this.head=w,this.tail=w,this.lengthInNodes++,this.sizeInBytes+=w.size}shift(){if(!this.head)return;let f=this.head;this.head=this.head.next,this.head||(this.tail=null),this.lengthInNodes--,this.sizeInBytes-=f.size}toArray(){let f=[],w=this.head;for(;null!==w;)f.push(w.value),w=w.next;return f}get length(){return this.lengthInNodes}get size(){return this.sizeInBytes}toOrderedArray(){return Array.from(this)}[Symbol.iterator](){let f=this.head;return{next:()=>{if(!f)return{done:!0,value:null};let w=f.value;return f=f.next,{done:!1,value:w}}}}};let Zd=class Zd{constructor(f,w=1024e3){this.level=f??"error",this.levelValue=i4.levels.values[this.level],this.MAX_LOG_SIZE_IN_BYTES=w,this.logs=new Vd(this.MAX_LOG_SIZE_IN_BYTES)}forwardToConsole(f,w){w===i4.levels.values.error?console.error(f):w===i4.levels.values.warn?console.warn(f):w===i4.levels.values.debug?console.debug(f):w===i4.levels.values.trace?console.trace(f):console.log(f)}appendToLogs(f){this.logs.append(Hd({timestamp:new Date().toISOString(),log:f}));let w="string"==typeof f?JSON.parse(f).level:f.level;w>=this.levelValue&&this.forwardToConsole(f,w)}getLogs(){return this.logs}clearLogs(){this.logs=new Vd(this.MAX_LOG_SIZE_IN_BYTES)}getLogArray(){return Array.from(this.logs)}logsToBlob(f){let w=this.getLogArray();return w.push(Hd({extraMetadata:f})),new Blob(w,{type:"application/json"})}};let Xf=class Xf{constructor(f,w=1024e3){this.baseChunkLogger=new Zd(f,w)}write(f){this.baseChunkLogger.appendToLogs(f)}getLogs(){return this.baseChunkLogger.getLogs()}clearLogs(){this.baseChunkLogger.clearLogs()}getLogArray(){return this.baseChunkLogger.getLogArray()}logsToBlob(f){return this.baseChunkLogger.logsToBlob(f)}downloadLogsBlobInBrowser(f){let w=URL.createObjectURL(this.logsToBlob(f)),b=document.createElement("a");b.href=w,b.download=`walletconnect-logs-${new Date().toISOString()}.txt`,document.body.appendChild(b),b.click(),document.body.removeChild(b),URL.revokeObjectURL(w)}};let Jf=class Jf{constructor(f,w=1024e3){this.baseChunkLogger=new Zd(f,w)}write(f){this.baseChunkLogger.appendToLogs(f)}getLogs(){return this.baseChunkLogger.getLogs()}clearLogs(){this.baseChunkLogger.clearLogs()}getLogArray(){return this.baseChunkLogger.getLogArray()}logsToBlob(f){return this.baseChunkLogger.logsToBlob(f)}};var i7=Object.defineProperty,i9=Object.defineProperties,ar=Object.getOwnPropertyDescriptors,ai=Object.getOwnPropertySymbols,aa=Object.prototype.hasOwnProperty,as=Object.prototype.propertyIsEnumerable,qd=(f,w,b)=>w in f?i7(f,w,{enumerable:!0,configurable:!0,writable:!0,value:b}):f[w]=b,Go=(f,w)=>{for(var b in w||(w={}))aa.call(w,b)&&qd(f,b,w[b]);if(ai)for(var b of ai(w))as.call(w,b)&&qd(f,b,w[b]);return f},qo=(f,w)=>i9(f,ar(w));function ig(f){return qo(Go({},f),{level:f?.level||i8.level})}function og(f){var w,b;let k=new Xf(null==(w=f.opts)?void 0:w.level,f.maxSizeInBytes);return{logger:i4(qo(Go({},f.opts),{level:"trace",browser:qo(Go({},null==(b=f.opts)?void 0:b.browser),{write:f=>k.write(f)})})),chunkLoggerController:k}}function sg(f){var w;let b=new Jf(null==(w=f.opts)?void 0:w.level,f.maxSizeInBytes);return{logger:i4(qo(Go({},f.opts),{level:"trace"})),chunkLoggerController:b}}function ag(f){return"u">typeof f.loggerOverride&&"string"!=typeof f.loggerOverride?{logger:f.loggerOverride,chunkLoggerController:null}:"u">typeof window?og(f):sg(f)}let al={createLogger(f,w="error"){let b=ig({level:w}),{logger:k}=ag({opts:b});return k.error=(...w)=>{for(let b of w)if(b instanceof Error){f(b,...w);return}f(void 0,...w)},k}};function Kd(f,w){let b=new URL("https://rpc.walletconnect.org/v1/");return b.searchParams.set("chainId",f),b.searchParams.set("projectId",w),b.toString()}let ac=["near:mainnet","solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp","eip155:1101","eip155:56","eip155:42161","eip155:7777777","eip155:59144","eip155:324","solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1","eip155:5000","solana:4sgjmw1sunhzsxgspuhpqldx6wiyjntz","eip155:80084","eip155:5003","eip155:100","eip155:8453","eip155:42220","eip155:1313161555","eip155:17000","eip155:1","eip155:300","eip155:1313161554","eip155:1329","eip155:84532","eip155:421614","eip155:11155111","eip155:8217","eip155:43114","solana:4uhcVJyU9pJkvQyS88uRDiswHXSCkY3z","eip155:999999999","eip155:11155420","eip155:80002","eip155:97","eip155:43113","eip155:137","eip155:10","eip155:1301","bip122:000000000019d6689c085ae165831e93","bip122:000000000933ea01ad0ee984209779ba"],au={extendRpcUrlWithProjectId(f,w){let b=!1;try{b="rpc.walletconnect.org"===new URL(f).host}catch{b=!1}if(b){let b=new URL(f);return b.searchParams.has("projectId")||b.searchParams.set("projectId",w),b.toString()}return f},isCaipNetwork:f=>"chainNamespace"in f&&"caipNetworkId"in f,getChainNamespace(f){return this.isCaipNetwork(f)?f.chainNamespace:eX.CHAIN.EVM},getCaipNetworkId(f){return this.isCaipNetwork(f)?f.caipNetworkId:`${eX.CHAIN.EVM}:${f.id}`},getDefaultRpcUrl(f,w,b){let k=f.rpcUrls?.default?.http?.[0];return ac.includes(w)?Kd(w,b):k||""},extendCaipNetwork(f,{customNetworkImageUrls:w,projectId:b,customRpcUrls:k}){let A=this.getChainNamespace(f),N=this.getCaipNetworkId(f),I=f.rpcUrls.default.http?.[0],S=this.getDefaultRpcUrl(f,N,b),T=f?.rpcUrls?.chainDefault?.http?.[0]||I,O=k?.[N]?.map(f=>f.url)||[],P=[...O,S],R=[...O];return T&&!R.includes(T)&&R.push(T),{...f,chainNamespace:A,caipNetworkId:N,assets:{imageId:i0.NetworkImageIds[f.id],imageUrl:w?.[f.id]},rpcUrls:{...f.rpcUrls,default:{http:P},chainDefault:{http:R}}}},extendCaipNetworks:(f,{customNetworkImageUrls:w,projectId:b,customRpcUrls:k})=>f.map(f=>au.extendCaipNetwork(f,{customNetworkImageUrls:w,customRpcUrls:k,projectId:b})),getViemTransport(f,w,b){let k=[];return b?.forEach(f=>{k.push(Lo(f.url,f.config))}),ac.includes(f.caipNetworkId)&&k.push(Lo(Kd(f.caipNetworkId,w),{fetchOptions:{headers:{"Content-Type":"text/plain"}}})),f?.rpcUrls?.default?.http?.forEach(f=>{k.push(Lo(f))}),nd(k)},extendWagmiTransports(f,w,b){if(ac.includes(f.caipNetworkId)){let k=this.getDefaultRpcUrl(f,f.caipNetworkId,w);return nd([b,Lo(k)])}return b},getUnsupportedNetwork:f=>({id:f.split(":")[1],caipNetworkId:f,name:eX.UNSUPPORTED_NETWORK_NAME,chainNamespace:f.split(":")[0],nativeCurrency:{name:"",decimals:0,symbol:""},rpcUrls:{default:{http:[]}}}),getCaipNetworkFromStorage(f){let w=tn.getActiveCaipNetworkId(),b=iM.getAllRequestedCaipNetworks(),k=Array.from(iM.state.chains?.keys()||[]),A=w?.split(":")[0],N=!!A&&k.includes(A),I=b?.find(f=>f.caipNetworkId===w);return N&&!I&&w?this.getUnsupportedNetwork(w):I||f||b?.[0]}},ah={eip155:void 0,solana:void 0,polkadot:void 0,bip122:void 0},aw=xe({providers:{...ah},providerIds:{...ah}}),am={state:aw,subscribeKey:(f,w)=>He(aw,f,w),subscribe:f=>We(aw,()=>{f(aw)}),subscribeProviders:f=>We(aw.providers,()=>f(aw.providers)),setProvider(f,w){w&&(aw.providers[f]=Ir(w))},getProvider:f=>aw.providers[f],setProviderId(f,w){w&&(aw.providerIds[f]=w)},getProviderId(f){if(f)return aw.providerIds[f]},reset(){aw.providers={...ah},aw.providerIds={...ah}},resetChain(f){aw.providers[f]=void 0,aw.providerIds[f]=void 0}};(eu=eg||(eg={})).Google="google",eu.Github="github",eu.Apple="apple",eu.Facebook="facebook",eu.X="x",eu.Discord="discord",eu.Farcaster="farcaster";let av={ACCOUNT_TABS:[{label:"Tokens"},{label:"NFTs"},{label:"Activity"}],SECURE_SITE_ORIGIN:("u">typeof ev&&"u">typeof ev.env?ev.env.NEXT_PUBLIC_SECURE_SITE_ORIGIN:void 0)||"https://secure.walletconnect.org",VIEW_DIRECTION:{Next:"next",Prev:"prev"},DEFAULT_CONNECT_METHOD_ORDER:["email","social","wallet"],ANIMATION_DURATIONS:{HeaderText:120,ModalHeight:150,ViewTransition:150}},ab={filterOutDuplicatesByRDNS(f){let w=ty.state.enableEIP6963?tz.state.connectors:[],b=tn.getRecentWallets(),k=w.map(f=>f.info?.rdns).filter(Boolean),A=b.map(f=>f.rdns).filter(Boolean),N=k.concat(A);if(N.includes("io.metamask.mobile")&&ts.isMobile()){let f=N.indexOf("io.metamask.mobile");N[f]="io.metamask"}return f.filter(f=>!N.includes(String(f?.rdns)))},filterOutDuplicatesByIds(f){let w=tz.state.connectors.filter(f=>"ANNOUNCED"===f.type||"INJECTED"===f.type),b=tn.getRecentWallets(),k=w.map(f=>f.explorerId),A=b.map(f=>f.id),N=k.concat(A);return f.filter(f=>!N.includes(f?.id))},filterOutDuplicateWallets(f){let w=this.filterOutDuplicatesByRDNS(f);return this.filterOutDuplicatesByIds(w)},markWalletsAsInstalled(f){let{connectors:w}=tz.state,b=w.filter(f=>"ANNOUNCED"===f.type).reduce((f,w)=>(w.info?.rdns&&(f[w.info.rdns]=!0),f),{});return f.map(f=>({...f,installed:!!f.rdns&&!!b[f.rdns??""]})).sort((f,w)=>Number(w.installed)-Number(f.installed))},getConnectOrderMethod(f,w){let b=f?.connectMethodsOrder||ty.state.features?.connectMethodsOrder,k=w||tz.state.connectors;if(b)return b;let{injected:A,announced:N}=ay.getConnectorsByType(k,tP.state.recommended,tP.state.featured),I=A.filter(ay.showConnector),S=N.filter(ay.showConnector);return I.length||S.length?["wallet","email","social"]:av.DEFAULT_CONNECT_METHOD_ORDER},isExcluded(f){let w=!!f.rdns&&tP.state.excludedWallets.some(w=>w.rdns===f.rdns),b=!!f.name&&tP.state.excludedWallets.some(w=>i1.isLowerCaseMatch(w.name,f.name));return w||b}},ay={getConnectorsByType(f,w,b){let{customWallets:k}=ty.state,A=tn.getRecentWallets(),N=ab.filterOutDuplicateWallets(w),I=ab.filterOutDuplicateWallets(b),S=f.filter(f=>"MULTI_CHAIN"===f.type),T=f.filter(f=>"ANNOUNCED"===f.type),O=f.filter(f=>"INJECTED"===f.type),P=f.filter(f=>"EXTERNAL"===f.type);return{custom:k,recent:A,external:P,multiChain:S,announced:T,injected:O,recommended:N,featured:I}},showConnector(f){let w=f.info?.rdns,b=!!w&&tP.state.excludedWallets.some(f=>!!f.rdns&&f.rdns===w),k=!!f.name&&tP.state.excludedWallets.some(w=>i1.isLowerCaseMatch(w.name,f.name));return!("INJECTED"===f.type&&(!ts.isMobile()&&"Browser Wallet"===f.name||!w&&!tG.checkInstalled()||b||k)||("ANNOUNCED"===f.type||"EXTERNAL"===f.type)&&(b||k))},getIsConnectedWithWC:()=>Array.from(iM.state.chains.values()).some(f=>tz.getConnectorId(f.namespace)===eX.CONNECTOR_ID.WALLET_CONNECT),getConnectorTypeOrder({recommended:f,featured:w,custom:b,recent:k,announced:A,injected:N,multiChain:I,external:S,overriddenConnectors:T=ty.state.features?.connectorTypeOrder??[]}){let O=ay.getIsConnectedWithWC(),P=[{type:"walletConnect",isEnabled:ty.state.enableWalletConnect&&!O},{type:"recent",isEnabled:k.length>0},{type:"injected",isEnabled:[...N,...A,...I].length>0},{type:"featured",isEnabled:w.length>0},{type:"custom",isEnabled:b&&b.length>0},{type:"external",isEnabled:S.length>0},{type:"recommended",isEnabled:f.length>0}].filter(f=>f.isEnabled),R=new Set(P.map(f=>f.type)),$=T.filter(f=>R.has(f)).map(f=>({type:f,isEnabled:!0})),L=P.filter(({type:f})=>!$.some(({type:w})=>w===f));return Array.from(new Set([...$,...L].map(({type:f})=>f)))}},aC=globalThis,ax=aC.ShadowRoot&&(void 0===aC.ShadyCSS||aC.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,aE=Symbol(),ak=new WeakMap;/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Jd=class Jd{constructor(f,w,b){if(this._$cssResult$=!0,b!==aE)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=f,this.t=w}get styleSheet(){let f=this.o,w=this.t;if(ax&&void 0===f){let b=void 0!==w&&1===w.length;b&&(f=ak.get(w)),void 0===f&&((this.o=f=new CSSStyleSheet).replaceSync(this.cssText),b&&ak.set(w,f))}return f}toString(){return this.cssText}};let wt=f=>new Jd("string"==typeof f?f:f+"",void 0,aE),te=(f,...w)=>{let b=1===f.length?f[0]:w.reduce((w,b,k)=>w+(f=>{if(!0===f._$cssResult$)return f.cssText;if("number"==typeof f)return f;throw Error("Value passed to 'css' function must be a 'css' function result: "+f+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(b)+f[k+1],f[0]);return new Jd(b,f,aE)},dg=(f,w)=>{if(ax)f.adoptedStyleSheets=w.map(f=>f instanceof CSSStyleSheet?f:f.styleSheet);else for(let b of w){let w=document.createElement("style"),k=aC.litNonce;void 0!==k&&w.setAttribute("nonce",k),w.textContent=b.cssText,f.appendChild(w)}},aA=ax?f=>f:f=>f instanceof CSSStyleSheet?(f=>{let w="";for(let b of f.cssRules)w+=b.cssText;return wt(w)})(f):f,{is:aN,defineProperty:aI,getOwnPropertyDescriptor:aS,getOwnPropertyNames:a_,getOwnPropertySymbols:aT,getPrototypeOf:aO}=Object,aP=globalThis,aR=aP.trustedTypes,a$=aR?aR.emptyScript:"",aL=aP.reactiveElementPolyfillSupport,ii=(f,w)=>f,aB={toAttribute(f,w){switch(w){case Boolean:f=f?a$:null;break;case Object:case Array:f=null==f?f:JSON.stringify(f)}return f},fromAttribute(f,w){let b=f;switch(w){case Boolean:b=null!==f;break;case Number:b=null===f?null:Number(f);break;case Object:case Array:try{b=JSON.parse(f)}catch{b=null}}return b}},oc=(f,w)=>!aN(f,w),aM={attribute:!0,type:String,converter:aB,reflect:!1,useDefault:!1,hasChanged:oc};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),aP.litPropertyMetadata??=new WeakMap;let yn=class yn extends HTMLElement{static addInitializer(f){this._$Ei(),(this.l??=[]).push(f)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(f,w=aM){if(w.state&&(w.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(f)&&((w=Object.create(w)).wrapped=!0),this.elementProperties.set(f,w),!w.noAccessor){let b=Symbol(),k=this.getPropertyDescriptor(f,b,w);void 0!==k&&aI(this.prototype,f,k)}}static getPropertyDescriptor(f,w,b){let{get:k,set:A}=aS(this.prototype,f)??{get(){return this[w]},set(f){this[w]=f}};return{get:k,set(w){let N=k?.call(this);A?.call(this,w),this.requestUpdate(f,N,b)},configurable:!0,enumerable:!0}}static getPropertyOptions(f){return this.elementProperties.get(f)??aM}static _$Ei(){if(this.hasOwnProperty(ii("elementProperties")))return;let f=aO(this);f.finalize(),void 0!==f.l&&(this.l=[...f.l]),this.elementProperties=new Map(f.elementProperties)}static finalize(){if(this.hasOwnProperty(ii("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ii("properties"))){let f=this.properties,w=[...a_(f),...aT(f)];for(let b of w)this.createProperty(b,f[b])}let f=this[Symbol.metadata];if(null!==f){let w=litPropertyMetadata.get(f);if(void 0!==w)for(let[f,b]of w)this.elementProperties.set(f,b)}for(let[f,w]of(this._$Eh=new Map,this.elementProperties)){let b=this._$Eu(f,w);void 0!==b&&this._$Eh.set(b,f)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(f){let w=[];if(Array.isArray(f)){let b=new Set(f.flat(1/0).reverse());for(let f of b)w.unshift(aA(f))}else void 0!==f&&w.push(aA(f));return w}static _$Eu(f,w){let b=w.attribute;return!1===b?void 0:"string"==typeof b?b:"string"==typeof f?f.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(f=>this.enableUpdating=f),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(f=>f(this))}addController(f){(this._$EO??=new Set).add(f),void 0!==this.renderRoot&&this.isConnected&&f.hostConnected?.()}removeController(f){this._$EO?.delete(f)}_$E_(){let f=new Map,w=this.constructor.elementProperties;for(let b of w.keys())this.hasOwnProperty(b)&&(f.set(b,this[b]),delete this[b]);f.size>0&&(this._$Ep=f)}createRenderRoot(){let f=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return dg(f,this.constructor.elementStyles),f}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(f=>f.hostConnected?.())}enableUpdating(f){}disconnectedCallback(){this._$EO?.forEach(f=>f.hostDisconnected?.())}attributeChangedCallback(f,w,b){this._$AK(f,b)}_$ET(f,w){let b=this.constructor.elementProperties.get(f),k=this.constructor._$Eu(f,b);if(void 0!==k&&!0===b.reflect){let A=(b.converter?.toAttribute!==void 0?b.converter:aB).toAttribute(w,b.type);this._$Em=f,null==A?this.removeAttribute(k):this.setAttribute(k,A),this._$Em=null}}_$AK(f,w){let b=this.constructor,k=b._$Eh.get(f);if(void 0!==k&&this._$Em!==k){let f=b.getPropertyOptions(k),A="function"==typeof f.converter?{fromAttribute:f.converter}:f.converter?.fromAttribute!==void 0?f.converter:aB;this._$Em=k,this[k]=A.fromAttribute(w,f.type)??this._$Ej?.get(k)??null,this._$Em=null}}requestUpdate(f,w,b){if(void 0!==f){let k=this.constructor,A=this[f];if(!(((b??=k.getPropertyOptions(f)).hasChanged??oc)(A,w)||b.useDefault&&b.reflect&&A===this._$Ej?.get(f)&&!this.hasAttribute(k._$Eu(f,b))))return;this.C(f,w,b)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(f,w,{useDefault:b,reflect:k,wrapped:A},N){b&&!(this._$Ej??=new Map).has(f)&&(this._$Ej.set(f,N??w??this[f]),!0!==A||void 0!==N)||(this._$AL.has(f)||(this.hasUpdated||b||(w=void 0),this._$AL.set(f,w)),!0===k&&this._$Em!==f&&(this._$Eq??=new Set).add(f))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(f){Promise.reject(f)}let f=this.scheduleUpdate();return null!=f&&await f,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[f,w]of this._$Ep)this[f]=w;this._$Ep=void 0}let f=this.constructor.elementProperties;if(f.size>0)for(let[w,b]of f){let{wrapped:f}=b,k=this[w];!0!==f||this._$AL.has(w)||void 0===k||this.C(w,void 0,b,k)}}let f=!1,w=this._$AL;try{(f=this.shouldUpdate(w))?(this.willUpdate(w),this._$EO?.forEach(f=>f.hostUpdate?.()),this.update(w)):this._$EM()}catch(w){throw f=!1,this._$EM(),w}f&&this._$AE(w)}willUpdate(f){}_$AE(f){this._$EO?.forEach(f=>f.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(f)),this.updated(f)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(f){return!0}update(f){this._$Eq&&=this._$Eq.forEach(f=>this._$ET(f,this[f])),this._$EM()}updated(f){}firstUpdated(f){}};yn.elementStyles=[],yn.shadowRootOptions={mode:"open"},yn[ii("elementProperties")]=new Map,yn[ii("finalized")]=new Map,aL?.({ReactiveElement:yn}),(aP.reactiveElementVersions??=[]).push("2.1.0");let aU=globalThis,az=aU.trustedTypes,aD=az?az.createPolicy("lit-html",{createHTML:f=>f}):void 0,aj="$lit$",aW=`lit$${Math.random().toFixed(9).slice(2)}$`,aH="?"+aW,aF=`<${aH}>`,aV=document,oi=()=>aV.createComment(""),si=f=>null===f||"object"!=typeof f&&"function"!=typeof f,aZ=Array.isArray,Cg=f=>aZ(f)||"function"==typeof f?.[Symbol.iterator],aq=`[ 	
\f\r]`,aG=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,aK=/-->/g,aY=/>/g,aJ=RegExp(`>|${aq}(?:([^\\s"'>=/]+)(${aq}*=${aq}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),aX=/'/g,aQ=/"/g,a1=/^(?:script|style|textarea|title)$/i,du=f=>(w,...b)=>({_$litType$:f,strings:w,values:b}),a2=du(1),a3=du(2),a5=Symbol.for("lit-noChange"),a4=Symbol.for("lit-nothing"),a6=new WeakMap,a8=aV.createTreeWalker(aV,129);function hu(f,w){if(!aZ(f)||!f.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==aD?aD.createHTML(w):w}let yg=(f,w)=>{let b=f.length-1,k=[],A,N=2===w?"<svg>":3===w?"<math>":"",I=aG;for(let w=0;w<b;w++){let b=f[w],S,T,O=-1,P=0;for(;P<b.length&&(I.lastIndex=P,null!==(T=I.exec(b)));)P=I.lastIndex,I===aG?"!--"===T[1]?I=aK:void 0!==T[1]?I=aY:void 0!==T[2]?(a1.test(T[2])&&(A=RegExp("</"+T[2],"g")),I=aJ):void 0!==T[3]&&(I=aJ):I===aJ?">"===T[0]?(I=A??aG,O=-1):void 0===T[1]?O=-2:(O=I.lastIndex-T[2].length,S=T[1],I=void 0===T[3]?aJ:'"'===T[3]?aQ:aX):I===aQ||I===aX?I=aJ:I===aK||I===aY?I=aG:(I=aJ,A=void 0);let R=I===aJ&&f[w+1].startsWith("/>")?" ":"";N+=I===aG?b+aF:O>=0?(k.push(S),b.slice(0,O)+aj+b.slice(O)+aW+R):b+aW+(-2===O?w:R)}return[hu(f,N+(f[b]||"<?>")+(2===w?"</svg>":3===w?"</math>":"")),k]};let fo=class fo{constructor({strings:f,_$litType$:w},b){let k;this.parts=[];let A=0,N=0,I=f.length-1,S=this.parts,[T,O]=yg(f,w);if(this.el=fo.createElement(T,b),a8.currentNode=this.el.content,2===w||3===w){let f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;null!==(k=a8.nextNode())&&S.length<I;){if(1===k.nodeType){if(k.hasAttributes())for(let f of k.getAttributeNames())if(f.endsWith(aj)){let w=O[N++],b=k.getAttribute(f).split(aW),I=/([.?@])?(.*)/.exec(w);S.push({type:1,index:A,name:I[2],strings:b,ctor:"."===I[1]?Eg:"?"===I[1]?Ag:"@"===I[1]?Sg:es}),k.removeAttribute(f)}else f.startsWith(aW)&&(S.push({type:6,index:A}),k.removeAttribute(f));if(a1.test(k.tagName)){let f=k.textContent.split(aW),w=f.length-1;if(w>0){k.textContent=az?az.emptyScript:"";for(let b=0;b<w;b++)k.append(f[b],oi()),a8.nextNode(),S.push({type:2,index:++A});k.append(f[w],oi())}}}else if(8===k.nodeType){if(k.data===aH)S.push({type:2,index:A});else{let f=-1;for(;-1!==(f=k.data.indexOf(aW,f+1));)S.push({type:7,index:A}),f+=aW.length-1}}A++}}static createElement(f,w){let b=aV.createElement("template");return b.innerHTML=f,b}};function xn(f,w,b=f,k){if(w===a5)return w;let A=void 0!==k?b._$Co?.[k]:b._$Cl,N=si(w)?void 0:w._$litDirective$;return A?.constructor!==N&&(A?._$AO?.(!1),void 0===N?A=void 0:(A=new N(f))._$AT(f,b,k),void 0!==k?(b._$Co??=[])[k]=A:b._$Cl=A),void 0!==A&&(w=xn(f,A._$AS(f,w.values),A,k)),w}let xg=class xg{constructor(f,w){this._$AV=[],this._$AN=void 0,this._$AD=f,this._$AM=w}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(f){let{el:{content:w},parts:b}=this._$AD,k=(f?.creationScope??aV).importNode(w,!0);a8.currentNode=k;let A=a8.nextNode(),N=0,I=0,S=b[0];for(;void 0!==S;){if(N===S.index){let w;2===S.type?w=new go(A,A.nextSibling,this,f):1===S.type?w=new S.ctor(A,S.name,S.strings,this,f):6===S.type&&(w=new _g(A,this,f)),this._$AV.push(w),S=b[++I]}N!==S?.index&&(A=a8.nextNode(),N++)}return a8.currentNode=aV,k}p(f){let w=0;for(let b of this._$AV)void 0!==b&&(void 0!==b.strings?(b._$AI(f,b,w),w+=b.strings.length-2):b._$AI(f[w])),w++}};let go=class go{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(f,w,b,k){this.type=2,this._$AH=a4,this._$AN=void 0,this._$AA=f,this._$AB=w,this._$AM=b,this.options=k,this._$Cv=k?.isConnected??!0}get parentNode(){let f=this._$AA.parentNode,w=this._$AM;return void 0!==w&&f?.nodeType===11&&(f=w.parentNode),f}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(f,w=this){si(f=xn(this,f,w))?f===a4||null==f||""===f?(this._$AH!==a4&&this._$AR(),this._$AH=a4):f!==this._$AH&&f!==a5&&this._(f):void 0!==f._$litType$?this.$(f):void 0!==f.nodeType?this.T(f):Cg(f)?this.k(f):this._(f)}O(f){return this._$AA.parentNode.insertBefore(f,this._$AB)}T(f){this._$AH!==f&&(this._$AR(),this._$AH=this.O(f))}_(f){this._$AH!==a4&&si(this._$AH)?this._$AA.nextSibling.data=f:this.T(aV.createTextNode(f)),this._$AH=f}$(f){let{values:w,_$litType$:b}=f,k="number"==typeof b?this._$AC(f):(void 0===b.el&&(b.el=fo.createElement(hu(b.h,b.h[0]),this.options)),b);if(this._$AH?._$AD===k)this._$AH.p(w);else{let f=new xg(k,this),b=f.u(this.options);f.p(w),this.T(b),this._$AH=f}}_$AC(f){let w=a6.get(f.strings);return void 0===w&&a6.set(f.strings,w=new fo(f)),w}k(f){aZ(this._$AH)||(this._$AH=[],this._$AR());let w=this._$AH,b,k=0;for(let A of f)k===w.length?w.push(b=new go(this.O(oi()),this.O(oi()),this,this.options)):b=w[k],b._$AI(A),k++;k<w.length&&(this._$AR(b&&b._$AB.nextSibling,k),w.length=k)}_$AR(f=this._$AA.nextSibling,w){for(this._$AP?.(!1,!0,w);f&&f!==this._$AB;){let w=f.nextSibling;f.remove(),f=w}}setConnected(f){void 0===this._$AM&&(this._$Cv=f,this._$AP?.(f))}};let es=class es{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(f,w,b,k,A){this.type=1,this._$AH=a4,this._$AN=void 0,this.element=f,this.name=w,this._$AM=k,this.options=A,b.length>2||""!==b[0]||""!==b[1]?(this._$AH=Array(b.length-1).fill(new String),this.strings=b):this._$AH=a4}_$AI(f,w=this,b,k){let A=this.strings,N=!1;if(void 0===A)(N=!si(f=xn(this,f,w,0))||f!==this._$AH&&f!==a5)&&(this._$AH=f);else{let k,I;let S=f;for(f=A[0],k=0;k<A.length-1;k++)(I=xn(this,S[b+k],w,k))===a5&&(I=this._$AH[k]),N||=!si(I)||I!==this._$AH[k],I===a4?f=a4:f!==a4&&(f+=(I??"")+A[k+1]),this._$AH[k]=I}N&&!k&&this.j(f)}j(f){f===a4?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,f??"")}};let Eg=class Eg extends es{constructor(){super(...arguments),this.type=3}j(f){this.element[this.name]=f===a4?void 0:f}};let Ag=class Ag extends es{constructor(){super(...arguments),this.type=4}j(f){this.element.toggleAttribute(this.name,!!f&&f!==a4)}};let Sg=class Sg extends es{constructor(f,w,b,k,A){super(f,w,b,k,A),this.type=5}_$AI(f,w=this){if((f=xn(this,f,w,0)??a4)===a5)return;let b=this._$AH,k=f===a4&&b!==a4||f.capture!==b.capture||f.once!==b.once||f.passive!==b.passive,A=f!==a4&&(b===a4||k);k&&this.element.removeEventListener(this.name,this,b),A&&this.element.addEventListener(this.name,this,f),this._$AH=f}handleEvent(f){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,f):this._$AH.handleEvent(f)}};let _g=class _g{constructor(f,w,b){this.element=f,this.type=6,this._$AN=void 0,this._$AM=w,this.options=b}get _$AU(){return this._$AM._$AU}_$AI(f){xn(this,f)}};let a7=aU.litHtmlPolyfillSupport;a7?.(fo,go),(aU.litHtmlVersions??=[]).push("3.3.0");let Ng=(f,w,b)=>{let k=b?.renderBefore??w,A=k._$litPart$;if(void 0===A){let f=b?.renderBefore??null;k._$litPart$=A=new go(w.insertBefore(oi(),f),f,void 0,b??{})}return A._$AI(f),A},a9=globalThis;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let V=class V extends yn{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let f=super.createRenderRoot();return this.renderOptions.renderBefore??=f.firstChild,f}update(f){let w=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(f),this._$Do=Ng(w,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return a5}};V._$litElement$=!0,V.finalized=!0,a9.litElementHydrateSupport?.({LitElement:V});let oe=a9.litElementPolyfillSupport;function Tg(f,w){A=document.createElement("style"),N=document.createElement("style"),I=document.createElement("style"),A.textContent=En(f).core.cssText,N.textContent=En(f).dark.cssText,I.textContent=En(f).light.cssText,document.head.appendChild(A),document.head.appendChild(N),document.head.appendChild(I),pu(w)}function pu(f){N&&I&&("light"===f?(N.removeAttribute("media"),I.media="enabled"):(I.removeAttribute("media"),N.media="enabled"))}function Og(f){A&&N&&I&&(A.textContent=En(f).core.cssText,N.textContent=En(f).dark.cssText,I.textContent=En(f).light.cssText)}function En(f){return{core:te`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
      @keyframes w3m-shake {
        0% {
          transform: scale(1) rotate(0deg);
        }
        20% {
          transform: scale(1) rotate(-1deg);
        }
        40% {
          transform: scale(1) rotate(1.5deg);
        }
        60% {
          transform: scale(1) rotate(-1.5deg);
        }
        80% {
          transform: scale(1) rotate(1deg);
        }
        100% {
          transform: scale(1) rotate(0deg);
        }
      }
      @keyframes w3m-iframe-fade-out {
        0% {
          opacity: 1;
        }
        100% {
          opacity: 0;
        }
      }
      @keyframes w3m-iframe-zoom-in {
        0% {
          transform: translateY(50px);
          opacity: 0;
        }
        100% {
          transform: translateY(0px);
          opacity: 1;
        }
      }
      @keyframes w3m-iframe-zoom-in-mobile {
        0% {
          transform: scale(0.95);
          opacity: 0;
        }
        100% {
          transform: scale(1);
          opacity: 1;
        }
      }
      :root {
        --w3m-modal-width: 360px;
        --w3m-color-mix-strength: ${wt(f?.["--w3m-color-mix-strength"]?`${f["--w3m-color-mix-strength"]}%`:"0%")};
        --w3m-font-family: ${wt(f?.["--w3m-font-family"]||"Inter, Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;")};
        --w3m-font-size-master: ${wt(f?.["--w3m-font-size-master"]||"10px")};
        --w3m-border-radius-master: ${wt(f?.["--w3m-border-radius-master"]||"4px")};
        --w3m-z-index: ${wt(f?.["--w3m-z-index"]||999)};

        --wui-font-family: var(--w3m-font-family);

        --wui-font-size-mini: calc(var(--w3m-font-size-master) * 0.8);
        --wui-font-size-micro: var(--w3m-font-size-master);
        --wui-font-size-tiny: calc(var(--w3m-font-size-master) * 1.2);
        --wui-font-size-small: calc(var(--w3m-font-size-master) * 1.4);
        --wui-font-size-paragraph: calc(var(--w3m-font-size-master) * 1.6);
        --wui-font-size-medium: calc(var(--w3m-font-size-master) * 1.8);
        --wui-font-size-large: calc(var(--w3m-font-size-master) * 2);
        --wui-font-size-title-6: calc(var(--w3m-font-size-master) * 2.2);
        --wui-font-size-medium-title: calc(var(--w3m-font-size-master) * 2.4);
        --wui-font-size-2xl: calc(var(--w3m-font-size-master) * 4);

        --wui-border-radius-5xs: var(--w3m-border-radius-master);
        --wui-border-radius-4xs: calc(var(--w3m-border-radius-master) * 1.5);
        --wui-border-radius-3xs: calc(var(--w3m-border-radius-master) * 2);
        --wui-border-radius-xxs: calc(var(--w3m-border-radius-master) * 3);
        --wui-border-radius-xs: calc(var(--w3m-border-radius-master) * 4);
        --wui-border-radius-s: calc(var(--w3m-border-radius-master) * 5);
        --wui-border-radius-m: calc(var(--w3m-border-radius-master) * 7);
        --wui-border-radius-l: calc(var(--w3m-border-radius-master) * 9);
        --wui-border-radius-3xl: calc(var(--w3m-border-radius-master) * 20);

        --wui-font-weight-light: 400;
        --wui-font-weight-regular: 500;
        --wui-font-weight-medium: 600;
        --wui-font-weight-bold: 700;

        --wui-letter-spacing-2xl: -1.6px;
        --wui-letter-spacing-medium-title: -0.96px;
        --wui-letter-spacing-title-6: -0.88px;
        --wui-letter-spacing-large: -0.8px;
        --wui-letter-spacing-medium: -0.72px;
        --wui-letter-spacing-paragraph: -0.64px;
        --wui-letter-spacing-small: -0.56px;
        --wui-letter-spacing-tiny: -0.48px;
        --wui-letter-spacing-micro: -0.2px;
        --wui-letter-spacing-mini: -0.16px;

        --wui-spacing-0: 0px;
        --wui-spacing-4xs: 2px;
        --wui-spacing-3xs: 4px;
        --wui-spacing-xxs: 6px;
        --wui-spacing-2xs: 7px;
        --wui-spacing-xs: 8px;
        --wui-spacing-1xs: 10px;
        --wui-spacing-s: 12px;
        --wui-spacing-m: 14px;
        --wui-spacing-l: 16px;
        --wui-spacing-2l: 18px;
        --wui-spacing-xl: 20px;
        --wui-spacing-xxl: 24px;
        --wui-spacing-2xl: 32px;
        --wui-spacing-3xl: 40px;
        --wui-spacing-4xl: 90px;
        --wui-spacing-5xl: 95px;

        --wui-icon-box-size-xxs: 14px;
        --wui-icon-box-size-xs: 20px;
        --wui-icon-box-size-sm: 24px;
        --wui-icon-box-size-md: 32px;
        --wui-icon-box-size-mdl: 36px;
        --wui-icon-box-size-lg: 40px;
        --wui-icon-box-size-2lg: 48px;
        --wui-icon-box-size-xl: 64px;

        --wui-icon-size-inherit: inherit;
        --wui-icon-size-xxs: 10px;
        --wui-icon-size-xs: 12px;
        --wui-icon-size-sm: 14px;
        --wui-icon-size-md: 16px;
        --wui-icon-size-mdl: 18px;
        --wui-icon-size-lg: 20px;
        --wui-icon-size-xl: 24px;
        --wui-icon-size-xxl: 28px;

        --wui-wallet-image-size-inherit: inherit;
        --wui-wallet-image-size-sm: 40px;
        --wui-wallet-image-size-md: 56px;
        --wui-wallet-image-size-lg: 80px;

        --wui-visual-size-size-inherit: inherit;
        --wui-visual-size-sm: 40px;
        --wui-visual-size-md: 55px;
        --wui-visual-size-lg: 80px;

        --wui-box-size-md: 100px;
        --wui-box-size-lg: 120px;

        --wui-ease-out-power-2: cubic-bezier(0, 0, 0.22, 1);
        --wui-ease-out-power-1: cubic-bezier(0, 0, 0.55, 1);

        --wui-ease-in-power-3: cubic-bezier(0.66, 0, 1, 1);
        --wui-ease-in-power-2: cubic-bezier(0.45, 0, 1, 1);
        --wui-ease-in-power-1: cubic-bezier(0.3, 0, 1, 1);

        --wui-ease-inout-power-1: cubic-bezier(0.45, 0, 0.55, 1);

        --wui-duration-lg: 200ms;
        --wui-duration-md: 125ms;
        --wui-duration-sm: 75ms;

        --wui-path-network-sm: path(
          'M15.4 2.1a5.21 5.21 0 0 1 5.2 0l11.61 6.7a5.21 5.21 0 0 1 2.61 4.52v13.4c0 1.87-1 3.59-2.6 4.52l-11.61 6.7c-1.62.93-3.6.93-5.22 0l-11.6-6.7a5.21 5.21 0 0 1-2.61-4.51v-13.4c0-1.87 1-3.6 2.6-4.52L15.4 2.1Z'
        );

        --wui-path-network-md: path(
          'M43.4605 10.7248L28.0485 1.61089C25.5438 0.129705 22.4562 0.129705 19.9515 1.61088L4.53951 10.7248C2.03626 12.2051 0.5 14.9365 0.5 17.886V36.1139C0.5 39.0635 2.03626 41.7949 4.53951 43.2752L19.9515 52.3891C22.4562 53.8703 25.5438 53.8703 28.0485 52.3891L43.4605 43.2752C45.9637 41.7949 47.5 39.0635 47.5 36.114V17.8861C47.5 14.9365 45.9637 12.2051 43.4605 10.7248Z'
        );

        --wui-path-network-lg: path(
          'M78.3244 18.926L50.1808 2.45078C45.7376 -0.150261 40.2624 -0.150262 35.8192 2.45078L7.6756 18.926C3.23322 21.5266 0.5 26.3301 0.5 31.5248V64.4752C0.5 69.6699 3.23322 74.4734 7.6756 77.074L35.8192 93.5492C40.2624 96.1503 45.7376 96.1503 50.1808 93.5492L78.3244 77.074C82.7668 74.4734 85.5 69.6699 85.5 64.4752V31.5248C85.5 26.3301 82.7668 21.5266 78.3244 18.926Z'
        );

        --wui-width-network-sm: 36px;
        --wui-width-network-md: 48px;
        --wui-width-network-lg: 86px;

        --wui-height-network-sm: 40px;
        --wui-height-network-md: 54px;
        --wui-height-network-lg: 96px;

        --wui-icon-size-network-xs: 12px;
        --wui-icon-size-network-sm: 16px;
        --wui-icon-size-network-md: 24px;
        --wui-icon-size-network-lg: 42px;

        --wui-color-inherit: inherit;

        --wui-color-inverse-100: #fff;
        --wui-color-inverse-000: #000;

        --wui-cover: rgba(20, 20, 20, 0.8);

        --wui-color-modal-bg: var(--wui-color-modal-bg-base);

        --wui-color-accent-100: var(--wui-color-accent-base-100);
        --wui-color-accent-090: var(--wui-color-accent-base-090);
        --wui-color-accent-080: var(--wui-color-accent-base-080);

        --wui-color-success-100: var(--wui-color-success-base-100);
        --wui-color-success-125: var(--wui-color-success-base-125);

        --wui-color-warning-100: var(--wui-color-warning-base-100);

        --wui-color-error-100: var(--wui-color-error-base-100);
        --wui-color-error-125: var(--wui-color-error-base-125);

        --wui-color-blue-100: var(--wui-color-blue-base-100);
        --wui-color-blue-90: var(--wui-color-blue-base-90);

        --wui-icon-box-bg-error-100: var(--wui-icon-box-bg-error-base-100);
        --wui-icon-box-bg-blue-100: var(--wui-icon-box-bg-blue-base-100);
        --wui-icon-box-bg-success-100: var(--wui-icon-box-bg-success-base-100);
        --wui-icon-box-bg-inverse-100: var(--wui-icon-box-bg-inverse-base-100);

        --wui-all-wallets-bg-100: var(--wui-all-wallets-bg-100);

        --wui-avatar-border: var(--wui-avatar-border-base);

        --wui-thumbnail-border: var(--wui-thumbnail-border-base);

        --wui-wallet-button-bg: var(--wui-wallet-button-bg-base);

        --wui-box-shadow-blue: var(--wui-color-accent-glass-020);
      }

      @supports (background: color-mix(in srgb, white 50%, black)) {
        :root {
          --wui-color-modal-bg: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-modal-bg-base)
          );

          --wui-box-shadow-blue: color-mix(in srgb, var(--wui-color-accent-100) 20%, transparent);

          --wui-color-accent-100: color-mix(
            in srgb,
            var(--wui-color-accent-base-100) 100%,
            transparent
          );
          --wui-color-accent-090: color-mix(
            in srgb,
            var(--wui-color-accent-base-100) 90%,
            transparent
          );
          --wui-color-accent-080: color-mix(
            in srgb,
            var(--wui-color-accent-base-100) 80%,
            transparent
          );
          --wui-color-accent-glass-090: color-mix(
            in srgb,
            var(--wui-color-accent-base-100) 90%,
            transparent
          );
          --wui-color-accent-glass-080: color-mix(
            in srgb,
            var(--wui-color-accent-base-100) 80%,
            transparent
          );
          --wui-color-accent-glass-020: color-mix(
            in srgb,
            var(--wui-color-accent-base-100) 20%,
            transparent
          );
          --wui-color-accent-glass-015: color-mix(
            in srgb,
            var(--wui-color-accent-base-100) 15%,
            transparent
          );
          --wui-color-accent-glass-010: color-mix(
            in srgb,
            var(--wui-color-accent-base-100) 10%,
            transparent
          );
          --wui-color-accent-glass-005: color-mix(
            in srgb,
            var(--wui-color-accent-base-100) 5%,
            transparent
          );
          --wui-color-accent-002: color-mix(
            in srgb,
            var(--wui-color-accent-base-100) 2%,
            transparent
          );

          --wui-color-fg-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-100)
          );
          --wui-color-fg-125: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-125)
          );
          --wui-color-fg-150: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-150)
          );
          --wui-color-fg-175: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-175)
          );
          --wui-color-fg-200: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-200)
          );
          --wui-color-fg-225: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-225)
          );
          --wui-color-fg-250: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-250)
          );
          --wui-color-fg-275: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-275)
          );
          --wui-color-fg-300: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-300)
          );
          --wui-color-fg-325: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-325)
          );
          --wui-color-fg-350: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-fg-350)
          );

          --wui-color-bg-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-100)
          );
          --wui-color-bg-125: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-125)
          );
          --wui-color-bg-150: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-150)
          );
          --wui-color-bg-175: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-175)
          );
          --wui-color-bg-200: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-200)
          );
          --wui-color-bg-225: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-225)
          );
          --wui-color-bg-250: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-250)
          );
          --wui-color-bg-275: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-275)
          );
          --wui-color-bg-300: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-300)
          );
          --wui-color-bg-325: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-325)
          );
          --wui-color-bg-350: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-bg-350)
          );

          --wui-color-success-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-success-base-100)
          );
          --wui-color-success-125: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-success-base-125)
          );

          --wui-color-warning-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-warning-base-100)
          );

          --wui-color-error-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-error-base-100)
          );
          --wui-color-blue-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-blue-base-100)
          );
          --wui-color-blue-90: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-blue-base-90)
          );
          --wui-color-error-125: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-color-error-base-125)
          );

          --wui-icon-box-bg-error-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-icon-box-bg-error-base-100)
          );
          --wui-icon-box-bg-accent-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-icon-box-bg-blue-base-100)
          );
          --wui-icon-box-bg-success-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-icon-box-bg-success-base-100)
          );
          --wui-icon-box-bg-inverse-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-icon-box-bg-inverse-base-100)
          );

          --wui-all-wallets-bg-100: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-all-wallets-bg-100)
          );

          --wui-avatar-border: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-avatar-border-base)
          );

          --wui-thumbnail-border: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-thumbnail-border-base)
          );

          --wui-wallet-button-bg: color-mix(
            in srgb,
            var(--w3m-color-mix) var(--w3m-color-mix-strength),
            var(--wui-wallet-button-bg-base)
          );
        }
      }
    `,light:te`
      :root {
        --w3m-color-mix: ${wt(f?.["--w3m-color-mix"]||"#fff")};
        --w3m-accent: ${wt(ir(f,"dark")["--w3m-accent"])};
        --w3m-default: #fff;

        --wui-color-modal-bg-base: ${wt(ir(f,"dark")["--w3m-background"])};
        --wui-color-accent-base-100: var(--w3m-accent);

        --wui-color-blueberry-100: hsla(230, 100%, 67%, 1);
        --wui-color-blueberry-090: hsla(231, 76%, 61%, 1);
        --wui-color-blueberry-080: hsla(230, 59%, 55%, 1);
        --wui-color-blueberry-050: hsla(231, 100%, 70%, 0.1);

        --wui-color-fg-100: #e4e7e7;
        --wui-color-fg-125: #d0d5d5;
        --wui-color-fg-150: #a8b1b1;
        --wui-color-fg-175: #a8b0b0;
        --wui-color-fg-200: #949e9e;
        --wui-color-fg-225: #868f8f;
        --wui-color-fg-250: #788080;
        --wui-color-fg-275: #788181;
        --wui-color-fg-300: #6e7777;
        --wui-color-fg-325: #9a9a9a;
        --wui-color-fg-350: #363636;

        --wui-color-bg-100: #141414;
        --wui-color-bg-125: #191a1a;
        --wui-color-bg-150: #1e1f1f;
        --wui-color-bg-175: #222525;
        --wui-color-bg-200: #272a2a;
        --wui-color-bg-225: #2c3030;
        --wui-color-bg-250: #313535;
        --wui-color-bg-275: #363b3b;
        --wui-color-bg-300: #3b4040;
        --wui-color-bg-325: #252525;
        --wui-color-bg-350: #ffffff;

        --wui-color-success-base-100: #26d962;
        --wui-color-success-base-125: #30a46b;

        --wui-color-warning-base-100: #f3a13f;

        --wui-color-error-base-100: #f25a67;
        --wui-color-error-base-125: #df4a34;

        --wui-color-blue-base-100: rgba(102, 125, 255, 1);
        --wui-color-blue-base-90: rgba(102, 125, 255, 0.9);

        --wui-color-success-glass-001: rgba(38, 217, 98, 0.01);
        --wui-color-success-glass-002: rgba(38, 217, 98, 0.02);
        --wui-color-success-glass-005: rgba(38, 217, 98, 0.05);
        --wui-color-success-glass-010: rgba(38, 217, 98, 0.1);
        --wui-color-success-glass-015: rgba(38, 217, 98, 0.15);
        --wui-color-success-glass-020: rgba(38, 217, 98, 0.2);
        --wui-color-success-glass-025: rgba(38, 217, 98, 0.25);
        --wui-color-success-glass-030: rgba(38, 217, 98, 0.3);
        --wui-color-success-glass-060: rgba(38, 217, 98, 0.6);
        --wui-color-success-glass-080: rgba(38, 217, 98, 0.8);

        --wui-color-success-glass-reown-020: rgba(48, 164, 107, 0.2);

        --wui-color-warning-glass-reown-020: rgba(243, 161, 63, 0.2);

        --wui-color-error-glass-001: rgba(242, 90, 103, 0.01);
        --wui-color-error-glass-002: rgba(242, 90, 103, 0.02);
        --wui-color-error-glass-005: rgba(242, 90, 103, 0.05);
        --wui-color-error-glass-010: rgba(242, 90, 103, 0.1);
        --wui-color-error-glass-015: rgba(242, 90, 103, 0.15);
        --wui-color-error-glass-020: rgba(242, 90, 103, 0.2);
        --wui-color-error-glass-025: rgba(242, 90, 103, 0.25);
        --wui-color-error-glass-030: rgba(242, 90, 103, 0.3);
        --wui-color-error-glass-060: rgba(242, 90, 103, 0.6);
        --wui-color-error-glass-080: rgba(242, 90, 103, 0.8);

        --wui-color-error-glass-reown-020: rgba(223, 74, 52, 0.2);

        --wui-color-gray-glass-001: rgba(255, 255, 255, 0.01);
        --wui-color-gray-glass-002: rgba(255, 255, 255, 0.02);
        --wui-color-gray-glass-005: rgba(255, 255, 255, 0.05);
        --wui-color-gray-glass-010: rgba(255, 255, 255, 0.1);
        --wui-color-gray-glass-015: rgba(255, 255, 255, 0.15);
        --wui-color-gray-glass-020: rgba(255, 255, 255, 0.2);
        --wui-color-gray-glass-025: rgba(255, 255, 255, 0.25);
        --wui-color-gray-glass-030: rgba(255, 255, 255, 0.3);
        --wui-color-gray-glass-060: rgba(255, 255, 255, 0.6);
        --wui-color-gray-glass-080: rgba(255, 255, 255, 0.8);
        --wui-color-gray-glass-090: rgba(255, 255, 255, 0.9);

        --wui-color-dark-glass-100: rgba(42, 42, 42, 1);

        --wui-icon-box-bg-error-base-100: #3c2426;
        --wui-icon-box-bg-blue-base-100: #20303f;
        --wui-icon-box-bg-success-base-100: #1f3a28;
        --wui-icon-box-bg-inverse-base-100: #243240;

        --wui-all-wallets-bg-100: #222b35;

        --wui-avatar-border-base: #252525;

        --wui-thumbnail-border-base: #252525;

        --wui-wallet-button-bg-base: var(--wui-color-bg-125);

        --w3m-card-embedded-shadow-color: rgb(17 17 18 / 25%);
      }
    `,dark:te`
      :root {
        --w3m-color-mix: ${wt(f?.["--w3m-color-mix"]||"#000")};
        --w3m-accent: ${wt(ir(f,"light")["--w3m-accent"])};
        --w3m-default: #000;

        --wui-color-modal-bg-base: ${wt(ir(f,"light")["--w3m-background"])};
        --wui-color-accent-base-100: var(--w3m-accent);

        --wui-color-blueberry-100: hsla(231, 100%, 70%, 1);
        --wui-color-blueberry-090: hsla(231, 97%, 72%, 1);
        --wui-color-blueberry-080: hsla(231, 92%, 74%, 1);

        --wui-color-fg-100: #141414;
        --wui-color-fg-125: #2d3131;
        --wui-color-fg-150: #474d4d;
        --wui-color-fg-175: #636d6d;
        --wui-color-fg-200: #798686;
        --wui-color-fg-225: #828f8f;
        --wui-color-fg-250: #8b9797;
        --wui-color-fg-275: #95a0a0;
        --wui-color-fg-300: #9ea9a9;
        --wui-color-fg-325: #9a9a9a;
        --wui-color-fg-350: #d0d0d0;

        --wui-color-bg-100: #ffffff;
        --wui-color-bg-125: #f5fafa;
        --wui-color-bg-150: #f3f8f8;
        --wui-color-bg-175: #eef4f4;
        --wui-color-bg-200: #eaf1f1;
        --wui-color-bg-225: #e5eded;
        --wui-color-bg-250: #e1e9e9;
        --wui-color-bg-275: #dce7e7;
        --wui-color-bg-300: #d8e3e3;
        --wui-color-bg-325: #f3f3f3;
        --wui-color-bg-350: #202020;

        --wui-color-success-base-100: #26b562;
        --wui-color-success-base-125: #30a46b;

        --wui-color-warning-base-100: #f3a13f;

        --wui-color-error-base-100: #f05142;
        --wui-color-error-base-125: #df4a34;

        --wui-color-blue-base-100: rgba(102, 125, 255, 1);
        --wui-color-blue-base-90: rgba(102, 125, 255, 0.9);

        --wui-color-success-glass-001: rgba(38, 181, 98, 0.01);
        --wui-color-success-glass-002: rgba(38, 181, 98, 0.02);
        --wui-color-success-glass-005: rgba(38, 181, 98, 0.05);
        --wui-color-success-glass-010: rgba(38, 181, 98, 0.1);
        --wui-color-success-glass-015: rgba(38, 181, 98, 0.15);
        --wui-color-success-glass-020: rgba(38, 181, 98, 0.2);
        --wui-color-success-glass-025: rgba(38, 181, 98, 0.25);
        --wui-color-success-glass-030: rgba(38, 181, 98, 0.3);
        --wui-color-success-glass-060: rgba(38, 181, 98, 0.6);
        --wui-color-success-glass-080: rgba(38, 181, 98, 0.8);

        --wui-color-success-glass-reown-020: rgba(48, 164, 107, 0.2);

        --wui-color-warning-glass-reown-020: rgba(243, 161, 63, 0.2);

        --wui-color-error-glass-001: rgba(240, 81, 66, 0.01);
        --wui-color-error-glass-002: rgba(240, 81, 66, 0.02);
        --wui-color-error-glass-005: rgba(240, 81, 66, 0.05);
        --wui-color-error-glass-010: rgba(240, 81, 66, 0.1);
        --wui-color-error-glass-015: rgba(240, 81, 66, 0.15);
        --wui-color-error-glass-020: rgba(240, 81, 66, 0.2);
        --wui-color-error-glass-025: rgba(240, 81, 66, 0.25);
        --wui-color-error-glass-030: rgba(240, 81, 66, 0.3);
        --wui-color-error-glass-060: rgba(240, 81, 66, 0.6);
        --wui-color-error-glass-080: rgba(240, 81, 66, 0.8);

        --wui-color-error-glass-reown-020: rgba(223, 74, 52, 0.2);

        --wui-icon-box-bg-error-base-100: #f4dfdd;
        --wui-icon-box-bg-blue-base-100: #d9ecfb;
        --wui-icon-box-bg-success-base-100: #daf0e4;
        --wui-icon-box-bg-inverse-base-100: #dcecfc;

        --wui-all-wallets-bg-100: #e8f1fa;

        --wui-avatar-border-base: #f3f4f4;

        --wui-thumbnail-border-base: #eaefef;

        --wui-wallet-button-bg-base: var(--wui-color-bg-125);

        --wui-color-gray-glass-001: rgba(0, 0, 0, 0.01);
        --wui-color-gray-glass-002: rgba(0, 0, 0, 0.02);
        --wui-color-gray-glass-005: rgba(0, 0, 0, 0.05);
        --wui-color-gray-glass-010: rgba(0, 0, 0, 0.1);
        --wui-color-gray-glass-015: rgba(0, 0, 0, 0.15);
        --wui-color-gray-glass-020: rgba(0, 0, 0, 0.2);
        --wui-color-gray-glass-025: rgba(0, 0, 0, 0.25);
        --wui-color-gray-glass-030: rgba(0, 0, 0, 0.3);
        --wui-color-gray-glass-060: rgba(0, 0, 0, 0.6);
        --wui-color-gray-glass-080: rgba(0, 0, 0, 0.8);
        --wui-color-gray-glass-090: rgba(0, 0, 0, 0.9);

        --wui-color-dark-glass-100: rgba(233, 233, 233, 1);

        --w3m-card-embedded-shadow-color: rgb(224 225 233 / 25%);
      }
    `}}oe?.({LitElement:V}),(a9.litElementVersions??=[]).push("4.2.0");let or=te`
  *,
  *::after,
  *::before,
  :host {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-style: normal;
    text-rendering: optimizeSpeed;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-tap-highlight-color: transparent;
    font-family: var(--wui-font-family);
    backface-visibility: hidden;
  }
`,oa=te`
  button,
  a {
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    transition:
      color var(--wui-duration-lg) var(--wui-ease-out-power-1),
      background-color var(--wui-duration-lg) var(--wui-ease-out-power-1),
      border var(--wui-duration-lg) var(--wui-ease-out-power-1),
      border-radius var(--wui-duration-lg) var(--wui-ease-out-power-1),
      box-shadow var(--wui-duration-lg) var(--wui-ease-out-power-1);
    will-change: background-color, color, border, box-shadow, border-radius;
    outline: none;
    border: none;
    column-gap: var(--wui-spacing-3xs);
    background-color: transparent;
    text-decoration: none;
  }

  wui-flex {
    transition: border-radius var(--wui-duration-lg) var(--wui-ease-out-power-1);
    will-change: border-radius;
  }

  button:disabled > wui-wallet-image,
  button:disabled > wui-all-wallets-image,
  button:disabled > wui-network-image,
  button:disabled > wui-image,
  button:disabled > wui-transaction-visual,
  button:disabled > wui-logo {
    filter: grayscale(1);
  }

  @media (hover: hover) and (pointer: fine) {
    button:hover:enabled {
      background-color: var(--wui-color-gray-glass-005);
    }

    button:active:enabled {
      background-color: var(--wui-color-gray-glass-010);
    }
  }

  button:disabled > wui-icon-box {
    opacity: 0.5;
  }

  input {
    border: none;
    outline: none;
    appearance: none;
  }
`,os=te`
  .wui-color-inherit {
    color: var(--wui-color-inherit);
  }

  .wui-color-accent-100 {
    color: var(--wui-color-accent-100);
  }

  .wui-color-error-100 {
    color: var(--wui-color-error-100);
  }

  .wui-color-blue-100 {
    color: var(--wui-color-blue-100);
  }

  .wui-color-blue-90 {
    color: var(--wui-color-blue-90);
  }

  .wui-color-error-125 {
    color: var(--wui-color-error-125);
  }

  .wui-color-success-100 {
    color: var(--wui-color-success-100);
  }

  .wui-color-success-125 {
    color: var(--wui-color-success-125);
  }

  .wui-color-inverse-100 {
    color: var(--wui-color-inverse-100);
  }

  .wui-color-inverse-000 {
    color: var(--wui-color-inverse-000);
  }

  .wui-color-fg-100 {
    color: var(--wui-color-fg-100);
  }

  .wui-color-fg-200 {
    color: var(--wui-color-fg-200);
  }

  .wui-color-fg-300 {
    color: var(--wui-color-fg-300);
  }

  .wui-color-fg-325 {
    color: var(--wui-color-fg-325);
  }

  .wui-color-fg-350 {
    color: var(--wui-color-fg-350);
  }

  .wui-bg-color-inherit {
    background-color: var(--wui-color-inherit);
  }

  .wui-bg-color-blue-100 {
    background-color: var(--wui-color-accent-100);
  }

  .wui-bg-color-error-100 {
    background-color: var(--wui-color-error-100);
  }

  .wui-bg-color-error-125 {
    background-color: var(--wui-color-error-125);
  }

  .wui-bg-color-success-100 {
    background-color: var(--wui-color-success-100);
  }

  .wui-bg-color-success-125 {
    background-color: var(--wui-color-success-100);
  }

  .wui-bg-color-inverse-100 {
    background-color: var(--wui-color-inverse-100);
  }

  .wui-bg-color-inverse-000 {
    background-color: var(--wui-color-inverse-000);
  }

  .wui-bg-color-fg-100 {
    background-color: var(--wui-color-fg-100);
  }

  .wui-bg-color-fg-200 {
    background-color: var(--wui-color-fg-200);
  }

  .wui-bg-color-fg-300 {
    background-color: var(--wui-color-fg-300);
  }

  .wui-color-fg-325 {
    background-color: var(--wui-color-fg-325);
  }

  .wui-color-fg-350 {
    background-color: var(--wui-color-fg-350);
  }
`,ol={getSpacingStyles:(f,w)=>Array.isArray(f)?f[w]?`var(--wui-spacing-${f[w]})`:void 0:"string"==typeof f?`var(--wui-spacing-${f})`:void 0,getFormattedDate:f=>new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}).format(f),getHostName(f){try{return new URL(f).hostname}catch{return""}},getTruncateString:({string:f,charsStart:w,charsEnd:b,truncate:k})=>f.length<=w+b?f:"end"===k?`${f.substring(0,w)}...`:"start"===k?`...${f.substring(f.length-b)}`:`${f.substring(0,Math.floor(w))}...${f.substring(f.length-Math.floor(b))}`,generateAvatarColors(f){let w=f.toLowerCase().replace(/^0x/iu,"").replace(/[^a-f0-9]/gu,"").substring(0,6).padEnd(6,"0"),b=this.hexToRgb(w),k=getComputedStyle(document.documentElement).getPropertyValue("--w3m-border-radius-master"),A=100-3*Number(k?.replace("px","")),N=`${A}% ${A}% at 65% 40%`,I=[];for(let f=0;f<5;f+=1){let w=this.tintColor(b,.15*f);I.push(`rgb(${w[0]}, ${w[1]}, ${w[2]})`)}return`
    --local-color-1: ${I[0]};
    --local-color-2: ${I[1]};
    --local-color-3: ${I[2]};
    --local-color-4: ${I[3]};
    --local-color-5: ${I[4]};
    --local-radial-circle: ${N}
   `},hexToRgb(f){let w=parseInt(f,16);return[w>>16&255,w>>8&255,255&w]},tintColor(f,w){let[b,k,A]=f;return[Math.round(b+(255-b)*w),Math.round(k+(255-k)*w),Math.round(A+(255-A)*w)]},isNumber:f=>/^[0-9]+$/u.test(f),getColorTheme:f=>f||("u">typeof window&&window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)")?.matches?"dark":"light":"dark"),splitBalance(f){let w=f.split(".");return 2===w.length?[w[0],w[1]]:["0","00"]},roundNumber:(f,w,b)=>f.toString().length>=w?Number(f).toFixed(b):f,formatNumberToLocalString:(f,w=2)=>void 0===f?"0.00":"number"==typeof f?f.toLocaleString("en-US",{maximumFractionDigits:w,minimumFractionDigits:w}):parseFloat(f).toLocaleString("en-US",{maximumFractionDigits:w,minimumFractionDigits:w})};function $g(f,w){let{kind:b,elements:k}=w;return{kind:b,elements:k,finisher(w){customElements.get(f)||customElements.define(f,w)}}}function Pg(f,w){return customElements.get(f)||customElements.define(f,w),w}function F(f){return function(w){return"function"==typeof w?Pg(f,w):$g(f,w)}}var od=function(f){if(f.length>=255)throw TypeError("Alphabet too long");let w=new Uint8Array(256);for(let f=0;f<w.length;f++)w[f]=255;for(let b=0;b<f.length;b++){let k=f.charAt(b),A=k.charCodeAt(0);if(255!==w[A])throw TypeError(k+" is ambiguous");w[A]=b}let b=f.length,k=f.charAt(0),A=Math.log(b)/Math.log(256),N=Math.log(256)/Math.log(b);function a(f){if("string"!=typeof f)throw TypeError("Expected String");if(0===f.length)return new Uint8Array;let N=0,I=0,S=0;for(;f[N]===k;)I++,N++;let T=(f.length-N)*A+1>>>0,O=new Uint8Array(T);for(;N<f.length;){let k=f.charCodeAt(N);if(k>255)return;let A=w[k];if(255===A)return;let I=0;for(let f=T-1;(0!==A||I<S)&&-1!==f;f--,I++)A+=b*O[f]>>>0,O[f]=A%256>>>0,A=A/256>>>0;if(0!==A)throw Error("Non-zero carry");S=I,N++}let P=T-S;for(;P!==T&&0===O[P];)P++;let R=new Uint8Array(I+(T-P)),$=I;for(;P!==T;)R[$++]=O[P++];return R}function c(f){let w=a(f);if(w)return w;throw Error("Non-base"+b+" character")}return{encode:function(w){if(w instanceof Uint8Array||(ArrayBuffer.isView(w)?w=new Uint8Array(w.buffer,w.byteOffset,w.byteLength):Array.isArray(w)&&(w=Uint8Array.from(w))),!(w instanceof Uint8Array))throw TypeError("Expected Uint8Array");if(0===w.length)return"";let A=0,I=0,S=0,T=w.length;for(;S!==T&&0===w[S];)S++,A++;let O=(T-S)*N+1>>>0,P=new Uint8Array(O);for(;S!==T;){let f=w[S],k=0;for(let w=O-1;(0!==f||k<I)&&-1!==w;w--,k++)f+=256*P[w]>>>0,P[w]=f%b>>>0,f=f/b>>>0;if(0!==f)throw Error("Non-zero carry");I=k,S++}let R=O-I;for(;R!==O&&0===P[R];)R++;let $=k.repeat(A);for(;R<O;++R)$+=f.charAt(P[R]);return $},decodeUnsafe:a,decode:c}}("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz");let ou={ERROR_CODE_UNRECOGNIZED_CHAIN_ID:4902,ERROR_CODE_DEFAULT:5e3,ERROR_INVALID_CHAIN_ID:32603},of={block:rN({format:f=>({transactions:f.transactions?.map(f=>{if("string"==typeof f)return f;let w=$o(f);return"0x7e"===w.typeHex&&(w.isSystemTx=f.isSystemTx,w.mint=f.mint?Wt(f.mint):void 0,w.sourceHash=f.sourceHash,w.type="deposit"),w}),stateRoot:f.stateRoot})}),transaction:rA({format(f){let w={};return"0x7e"===f.type&&(w.isSystemTx=f.isSystemTx,w.mint=f.mint?Wt(f.mint):void 0,w.sourceHash=f.sourceHash,w.type="deposit"),w}}),transactionReceipt:rM({format:f=>({l1GasPrice:f.l1GasPrice?Wt(f.l1GasPrice):null,l1GasUsed:f.l1GasUsed?Wt(f.l1GasUsed):null,l1Fee:f.l1Fee?Wt(f.l1Fee):null,l1FeeScalar:f.l1FeeScalar?Number(f.l1FeeScalar):null})})};function gu(f,w){return zg(f)?Dg(f):tp(f,w)}function Dg(f){Wg(f);let{sourceHash:w,data:b,from:k,gas:A,isSystemTx:N,mint:I,to:S,value:T}=f,O=[w,k,S??"0x",I?ie(I):"0x",T?ie(T):"0x",A?ie(A):"0x",N?"0x1":"0x",b??"0x"];return dn(["0x7e",hr(O)])}function zg(f){return"deposit"===f.type||"u">typeof f.sourceHash}function Wg(f){let{from:w,to:b}=f;if(w&&!Ht(w))throw new ur({address:w});if(b&&!Ht(b))throw new ur({address:b})}let ow={contracts:{gasPriceOracle:{address:"0x420000000000000000000000000000000000000F"},l1Block:{address:"0x4200000000000000000000000000000000000015"},l2CrossDomainMessenger:{address:"0x4200000000000000000000000000000000000007"},l2Erc721Bridge:{address:"0x4200000000000000000000000000000000000014"},l2StandardBridge:{address:"0x4200000000000000000000000000000000000010"},l2ToL1MessagePasser:{address:"0x4200000000000000000000000000000000000016"}},formatters:of,serializers:{transaction:gu}};function wu(f){return 0===f||0n===f||null==f||"0"===f||""===f||"string"==typeof f&&("0x"===sn(f).toLowerCase()||"0x00"===sn(f).toLowerCase())}function Zg(f){return"u">typeof f.maxFeePerGas&&"u">typeof f.maxPriorityFeePerGas}function mu(f){return"cip64"===f.type||Zg(f)&&!wu(f.feeCurrency)}ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,J({id:53456,name:"BirdLayer",nativeCurrency:{decimals:18,name:"Ether",symbol:"ETH"},rpcUrls:{default:{http:["https://rpc.birdlayer.xyz","https://rpc1.birdlayer.xyz"],webSocket:["wss://rpc.birdlayer.xyz/ws"]}},blockExplorers:{default:{name:"BirdLayer Explorer",url:"https://scan.birdlayer.xyz"}}}),ow.contracts,J({...ow,id:60808,name:"BOB",nativeCurrency:{decimals:18,name:"ETH",symbol:"ETH"},rpcUrls:{default:{http:["https://rpc.gobob.xyz"],webSocket:["wss://rpc.gobob.xyz"]}},blockExplorers:{default:{name:"BOB Explorer",url:"https://explorer.gobob.xyz"}},contracts:{...ow.contracts,multicall3:{address:"0xcA11bde05977b3631167028862bE2a173976CA11",blockCreated:23131},l2OutputOracle:{1:{address:"0xdDa53E23f8a32640b04D7256e651C1db98dB11C1",blockCreated:4462615}},portal:{1:{address:"0x8AdeE124447435fE03e3CD24dF3f4cAE32E65a3E",blockCreated:4462615}}},sourceId:1}),J({...ow,id:808813,name:"BOB Sepolia",nativeCurrency:{decimals:18,name:"ETH",symbol:"ETH"},rpcUrls:{default:{http:["https://bob-sepolia.rpc.gobob.xyz"],webSocket:["wss://bob-sepolia.rpc.gobob.xyz"]}},blockExplorers:{default:{name:"BOB Sepolia Explorer",url:"https://bob-sepolia.explorer.gobob.xyz"}},contracts:{...ow.contracts,multicall3:{address:"0xcA11bde05977b3631167028862bE2a173976CA11",blockCreated:35677},l2OutputOracle:{11155111:{address:"0x14D0069452b4AE2b250B395b8adAb771E4267d2f",blockCreated:4462615}},portal:{11155111:{address:"0x867B1Aa872b9C8cB5E9F7755feDC45BB24Ad0ae4",blockCreated:4462615}}},testnet:!0,sourceId:11155111}),rN({format:f=>({transactions:f.transactions?.map(f=>"string"==typeof f?f:{...$o(f),...f.gatewayFee?{gatewayFee:Wt(f.gatewayFee),gatewayFeeRecipient:f.gatewayFeeRecipient}:{},feeCurrency:f.feeCurrency}),...f.randomness?{randomness:f.randomness}:{}})}),rA({format(f){if("0x7e"===f.type)return{isSystemTx:f.isSystemTx,mint:f.mint?Wt(f.mint):void 0,sourceHash:f.sourceHash,type:"deposit"};let w={feeCurrency:f.feeCurrency};return"0x7b"===f.type?w.type="cip64":("0x7c"===f.type&&(w.type="cip42"),w.gatewayFee=f.gatewayFee?Wt(f.gatewayFee):null,w.gatewayFeeRecipient=f.gatewayFeeRecipient),w}}),rx({format(f){let w={};return f.feeCurrency&&(w.feeCurrency=f.feeCurrency),mu(f)&&(w.type="0x7b"),w}});function Yg(f,w){Jg(f);let{chainId:b,gas:k,nonce:A,to:N,value:I,maxFeePerGas:S,maxPriorityFeePerGas:T,accessList:O,feeCurrency:P,data:R}=f,$=[ie(b),A?ie(A):"0x",T?ie(T):"0x",S?ie(S):"0x",k?ie(k):"0x",N??"0x",I?ie(I):"0x",R??"0x",Jn(O),P,...un(f,w)];return dn(["0x7b",hr($)])}function Jg(f){let{chainId:w,maxPriorityFeePerGas:b,gasPrice:k,maxFeePerGas:A,to:N,feeCurrency:I}=f;if(w<=0)throw new Xn({chainId:w});if(N&&!Ht(N))throw new ur({address:N});if(k)throw new de("`gasPrice` is not a valid CIP-64 Transaction attribute.");if(!wu(A)&&A>rE)throw new Yn({maxFeePerGas:A});if(!wu(b)&&!wu(A)&&b>A)throw new Sa({maxFeePerGas:A,maxPriorityFeePerGas:b});if(!wu(I)&&!Ht(I))throw new de("`feeCurrency` MUST be a token address for CIP-64 transactions.");if(wu(I))throw new de("`feeCurrency` must be provided for CIP-64 transactions.")}function _n(f){return{formatters:void 0,fees:void 0,serializers:void 0,...f}}J({id:44,name:"Crab Network",nativeCurrency:{decimals:18,name:"Crab Network Native Token",symbol:"CRAB"},rpcUrls:{default:{http:["https://crab-rpc.darwinia.network"],webSocket:["wss://crab-rpc.darwinia.network"]}},blockExplorers:{default:{name:"Blockscout",url:"https://crab-scan.darwinia.network"}},contracts:{multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:3032593}}}),J({id:66665,name:"Creator",nativeCurrency:{decimals:18,name:"Ether",symbol:"ETH"},rpcUrls:{default:{http:["https://rpc.creatorchain.io"]}},blockExplorers:{default:{name:"Explorer",url:"https://explorer.creatorchain.io"}},contracts:{multicall3:{address:"0xcA11bde05977b3631167028862bE2a173976CA11"}},testnet:!0}),ow.contracts,ow.contracts,J({id:53457,name:"DODOchain Testnet",nativeCurrency:{decimals:18,name:"DODO",symbol:"DODO"},rpcUrls:{default:{http:["https://dodochain-testnet.alt.technology"],webSocket:["wss://dodochain-testnet.alt.technology/ws"]}},blockExplorers:{default:{name:"DODOchain Testnet (Sepolia) Explorer",url:"https://testnet-scan.dodochain.com"}},testnet:!0}),ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,J({...ow,id:3397901,network:"funkiSepolia",name:"Funki Sepolia Sandbox",nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:["https://funki-testnet.alt.technology"]}},blockExplorers:{default:{name:"Funki Sepolia Sandbox Explorer",url:"https://sepolia-sandbox.funkichain.com/"}},testnet:!0,contracts:{...ow.contracts,multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:1620204}},sourceId:11155111}),J({...ow,name:"Garnet Testnet",testnet:!0,id:17069,sourceId:17e3,nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:["https://rpc.garnetchain.com"],webSocket:["wss://rpc.garnetchain.com"]}},blockExplorers:{default:{name:"Blockscout",url:"https://explorer.garnetchain.com"}},contracts:{...ow.contracts,multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11"},portal:{17e3:{address:"0x57ee40586fbE286AfC75E67cb69511A6D9aF5909",blockCreated:1274684}},l2OutputOracle:{17e3:{address:"0xCb8E7AC561b8EF04F2a15865e9fbc0766FEF569B",blockCreated:1274684}},l1StandardBridge:{17e3:{address:"0x09bcDd311FE398F80a78BE37E489f5D440DB95DE",blockCreated:1274684}}}}),ow.contracts,ow.contracts,J({id:701,name:"Koi Network",nativeCurrency:{decimals:18,name:"Koi Network Native Token",symbol:"KRING"},rpcUrls:{default:{http:["https://koi-rpc.darwinia.network"],webSocket:["wss://koi-rpc.darwinia.network"]}},blockExplorers:{default:{name:"Blockscout",url:"https://koi-scan.darwinia.network"}},contracts:{multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11",blockCreated:180001}},testnet:!0}),ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,J({...ow,name:"Pyrope Testnet",testnet:!0,id:695569,sourceId:11155111,nativeCurrency:{name:"Ether",symbol:"ETH",decimals:18},rpcUrls:{default:{http:["https://rpc.pyropechain.com"],webSocket:["wss://rpc.pyropechain.com"]}},blockExplorers:{default:{name:"Blockscout",url:"https://pyrope.blockscout.com"}},contracts:{...ow.contracts,l1StandardBridge:{11155111:{address:"0xC24932c31D9621aE9e792576152B7ef010cFC2F8"}}}}),J({...ow,name:"Redstone",id:690,sourceId:1,nativeCurrency:{decimals:18,name:"Ether",symbol:"ETH"},rpcUrls:{default:{http:["https://rpc.redstonechain.com"],webSocket:["wss://rpc.redstonechain.com"]}},blockExplorers:{default:{name:"Blockscout",url:"https://explorer.redstone.xyz"}},contracts:{...ow.contracts,multicall3:{address:"0xca11bde05977b3631167028862be2a173976ca11"},portal:{1:{address:"0xC7bCb0e8839a28A1cFadd1CF716de9016CdA51ae",blockCreated:19578329}},l2OutputOracle:{1:{address:"0xa426A052f657AEEefc298b3B5c35a470e4739d69",blockCreated:19578337}},l1StandardBridge:{1:{address:"0xc473ca7E02af24c129c2eEf51F2aDf0411c1Df69",blockCreated:19578331}}}}),ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts,ow.contracts;let om=_n({id:"5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",name:"Solana",network:"solana-mainnet",nativeCurrency:{name:"Solana",symbol:"SOL",decimals:9},rpcUrls:{default:{http:["https://rpc.walletconnect.org/v1"]}},blockExplorers:{default:{name:"Solscan",url:"https://solscan.io"}},testnet:!1,chainNamespace:"solana",caipNetworkId:"solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",deprecatedCaipNetworkId:"solana:4sGjMW1sUnHzSxGspuhpqLDx6wiyjNtZ"}),ov=_n({id:"EtWTRABZaYq6iMfeYKouRu166VU2xqa1",name:"Solana Devnet",network:"solana-devnet",nativeCurrency:{name:"Solana",symbol:"SOL",decimals:9},rpcUrls:{default:{http:["https://rpc.walletconnect.org/v1"]}},blockExplorers:{default:{name:"Solscan",url:"https://solscan.io"}},testnet:!0,chainNamespace:"solana",caipNetworkId:"solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1",deprecatedCaipNetworkId:"solana:8E9rvCKLFQia2Y35HXjjpWzj8weVo44K"});_n({id:"4uhcVJyU9pJkvQyS88uRDiswHXSCkY3z",name:"Solana Testnet",network:"solana-testnet",nativeCurrency:{name:"Solana",symbol:"SOL",decimals:9},rpcUrls:{default:{http:["https://rpc.walletconnect.org/v1"]}},blockExplorers:{default:{name:"Solscan",url:"https://solscan.io"}},testnet:!0,chainNamespace:"solana",caipNetworkId:"solana:4uhcVJyU9pJkvQyS88uRDiswHXSCkY3z"}),_n({id:"000000000019d6689c085ae165831e93",caipNetworkId:"bip122:000000000019d6689c085ae165831e93",chainNamespace:"bip122",name:"Bitcoin",nativeCurrency:{name:"Bitcoin",symbol:"BTC",decimals:8},rpcUrls:{default:{http:["https://rpc.walletconnect.org/v1"]}}}),_n({id:"000000000933ea01ad0ee984209779ba",caipNetworkId:"bip122:000000000933ea01ad0ee984209779ba",chainNamespace:"bip122",name:"Bitcoin Testnet",nativeCurrency:{name:"Bitcoin",symbol:"BTC",decimals:8},rpcUrls:{default:{http:["https://rpc.walletconnect.org/v1"]}},testnet:!0});let ob={solana:["solana_signMessage","solana_signTransaction","solana_requestAccounts","solana_getAccounts","solana_signAllTransactions","solana_signAndSendTransaction"],eip155:["eth_accounts","eth_requestAccounts","eth_sendRawTransaction","eth_sign","eth_signTransaction","eth_signTypedData","eth_signTypedData_v3","eth_signTypedData_v4","eth_sendTransaction","personal_sign","wallet_switchEthereumChain","wallet_addEthereumChain","wallet_getPermissions","wallet_requestPermissions","wallet_registerOnboarding","wallet_watchAsset","wallet_scanQRCode","wallet_getCallsStatus","wallet_showCallsStatus","wallet_sendCalls","wallet_getCapabilities","wallet_grantPermissions","wallet_revokePermissions","wallet_getAssets"],bip122:["sendTransfer","signMessage","signPsbt","getAccountAddresses"]},oy={getMethodsByChainNamespace:f=>ob[f]||[],createDefaultNamespace(f){return{methods:this.getMethodsByChainNamespace(f),events:["accountsChanged","chainChanged"],chains:[],rpcMap:{}}},applyNamespaceOverrides(f,w){if(!w)return{...f};let b={...f},k=new Set;if(w.methods&&Object.keys(w.methods).forEach(f=>k.add(f)),w.chains&&Object.keys(w.chains).forEach(f=>k.add(f)),w.events&&Object.keys(w.events).forEach(f=>k.add(f)),w.rpcMap&&Object.keys(w.rpcMap).forEach(f=>{let[w]=f.split(":");w&&k.add(w)}),k.forEach(f=>{b[f]||(b[f]=this.createDefaultNamespace(f))}),w.methods&&Object.entries(w.methods).forEach(([f,w])=>{b[f]&&(b[f].methods=w)}),w.chains&&Object.entries(w.chains).forEach(([f,w])=>{b[f]&&(b[f].chains=w)}),w.events&&Object.entries(w.events).forEach(([f,w])=>{b[f]&&(b[f].events=w)}),w.rpcMap){let f=new Set;Object.entries(w.rpcMap).forEach(([w,k])=>{let[A,N]=w.split(":");A&&N&&b[A]&&(b[A].rpcMap||(b[A].rpcMap={}),f.has(A)||(b[A].rpcMap={},f.add(A)),b[A].rpcMap[N]=k)})}return b},createNamespaces(f,w){let b=f.reduce((f,w)=>{let{id:b,chainNamespace:k,rpcUrls:A}=w,N=A.default.http[0];f[k]||(f[k]=this.createDefaultNamespace(k));let I=`${k}:${b}`,S=f[k];switch(S.chains.push(I),I){case om.caipNetworkId:S.chains.push(om.deprecatedCaipNetworkId);break;case ov.caipNetworkId:S.chains.push(ov.deprecatedCaipNetworkId)}return S?.rpcMap&&N&&(S.rpcMap[b]=N),f},{});return this.applyNamespaceOverrides(b,w)},resolveReownName:async f=>{let w=await iX.resolveName(f);return(Object.values(w?.addresses)||[])[0]?.address||!1},getChainsFromNamespaces:(f={})=>Object.values(f).flatMap(f=>{let w=f.chains||[],b=f.accounts.map(f=>{let[w,b]=f.split(":");return`${w}:${b}`});return Array.from(new Set([...w,...b]))}),isSessionEventData:f=>"object"==typeof f&&null!==f&&"id"in f&&"topic"in f&&"params"in f&&"object"==typeof f.params&&null!==f.params&&"chainId"in f.params&&"event"in f.params&&"object"==typeof f.params.event&&null!==f.params.event};let Au=class Au{constructor({provider:f,namespace:w}){this.id=eX.CONNECTOR_ID.WALLET_CONNECT,this.name=i0.ConnectorNamesMap[eX.CONNECTOR_ID.WALLET_CONNECT],this.type="WALLET_CONNECT",this.imageId=i0.ConnectorImageIds[eX.CONNECTOR_ID.WALLET_CONNECT],this.getCaipNetworks=iM.getCaipNetworks.bind(iM),this.caipNetworks=this.getCaipNetworks(),this.provider=f,this.chain=w}get chains(){return this.getCaipNetworks()}async connectWalletConnect(){if(!await this.authenticate()){let f=this.getCaipNetworks(),w=ty.state.universalProviderConfigOverride,b=oy.createNamespaces(f,w);await this.provider.connect({optionalNamespaces:b})}return{clientId:await this.provider.client.core.crypto.getClientId(),session:this.provider.session}}async disconnect(){await this.provider.disconnect()}async authenticate(){let f=this.chains.map(f=>f.caipNetworkId);return tF.universalProviderAuthenticate({universalProvider:this.provider,chains:f,methods:oC})}};let oC=["eth_accounts","eth_requestAccounts","eth_sendRawTransaction","eth_sign","eth_signTransaction","eth_signTypedData","eth_signTypedData_v3","eth_signTypedData_v4","eth_sendTransaction","personal_sign","wallet_switchEthereumChain","wallet_addEthereumChain","wallet_getPermissions","wallet_requestPermissions","wallet_registerOnboarding","wallet_watchAsset","wallet_scanQRCode","wallet_getCallsStatus","wallet_sendCalls","wallet_getCapabilities","wallet_grantPermissions","wallet_revokePermissions","wallet_getAssets"];let i2=class i2{constructor(f){this.availableConnectors=[],this.eventListeners=new Map,this.getCaipNetworks=f=>iM.getCaipNetworks(f),f&&this.construct(f)}construct(f){this.projectId=f.projectId,this.namespace=f.namespace,this.adapterType=f.adapterType}get connectors(){return this.availableConnectors}get networks(){return this.getCaipNetworks(this.namespace)}setAuthProvider(f){this.addConnector({id:eX.CONNECTOR_ID.AUTH,type:"AUTH",name:eX.CONNECTOR_NAMES.AUTH,provider:f,imageId:i0.ConnectorImageIds[eX.CONNECTOR_ID.AUTH],chain:this.namespace,chains:[]})}addConnector(...f){let w=new Set;this.availableConnectors=[...f,...this.availableConnectors].filter(f=>!w.has(f.id)&&(w.add(f.id),!0)),this.emit("connectors",this.availableConnectors)}setStatus(f,w){iH.setStatus(f,w)}on(f,w){this.eventListeners.has(f)||this.eventListeners.set(f,new Set),this.eventListeners.get(f)?.add(w)}off(f,w){let b=this.eventListeners.get(f);b&&b.delete(w)}removeAllEventListeners(){this.eventListeners.forEach(f=>{f.clear()})}emit(f,w){let b=this.eventListeners.get(f);b&&b.forEach(f=>f(w))}async connectWalletConnect(f){return{clientId:(await this.getWalletConnectConnector().connectWalletConnect()).clientId}}async switchNetwork(f){let{caipNetwork:w,providerType:b}=f;if(!f.provider)return;let k="provider"in f.provider?f.provider.provider:f.provider;if("WALLET_CONNECT"===b){k.setDefaultChain(w.caipNetworkId);return}if(k&&"AUTH"===b){let f=iH.state.preferredAccountTypes?.[w.chainNamespace];await k.switchNetwork(w.caipNetworkId);let b=await k.getUser({chainId:w.caipNetworkId,preferredAccountType:f});this.emit("switchNetwork",b)}}getWalletConnectConnector(){let f=this.connectors.find(f=>f instanceof Au);if(!f)throw Error("WalletConnectConnector not found");return f}};let o2=class o2 extends i2{setUniversalProvider(f){this.addConnector(new Au({provider:f,caipNetworks:this.getCaipNetworks(),namespace:this.namespace}))}async connect(f){return Promise.resolve({id:"WALLET_CONNECT",type:"WALLET_CONNECT",chainId:Number(f.chainId),provider:this.provider,address:""})}async disconnect(){try{await this.getWalletConnectConnector().disconnect()}catch(f){console.warn("UniversalAdapter:disconnect - error",f)}}async getAccounts({namespace:f}){let w=this.provider?.session?.namespaces?.[f]?.accounts?.map(f=>{let[,,w]=f.split(":");return w}).filter((f,w,b)=>b.indexOf(f)===w)||[];return Promise.resolve({accounts:w.map(w=>ts.createAccount(f,w,"bip122"===f?"payment":"eoa"))})}async syncConnectors(){return Promise.resolve()}async getBalance(f){if(!(f.caipNetwork&&ta.BALANCE_SUPPORTED_CHAINS.includes(f.caipNetwork?.chainNamespace))||f.caipNetwork?.testnet)return{balance:"0.00",symbol:f.caipNetwork?.nativeCurrency.symbol||""};if(iH.state.balanceLoading&&f.chainId===iM.state.activeCaipNetwork?.id)return{balance:iH.state.balance||"0.00",symbol:iH.state.balanceSymbol||""};let w=(await iH.fetchTokenBalance()).find(w=>w.chainId===`${f.caipNetwork?.chainNamespace}:${f.chainId}`&&w.symbol===f.caipNetwork?.nativeCurrency.symbol);return{balance:w?.quantity.numeric||"0.00",symbol:w?.symbol||f.caipNetwork?.nativeCurrency.symbol||""}}async signMessage(f){let{provider:w,message:b,address:k}=f;if(!w)throw Error("UniversalAdapter:signMessage - provider is undefined");return{signature:iM.state.activeCaipNetwork?.chainNamespace===eX.CHAIN.SOLANA?(await w.request({method:"solana_signMessage",params:{message:od.encode(new TextEncoder().encode(b)),pubkey:k}},iM.state.activeCaipNetwork?.caipNetworkId)).signature:await w.request({method:"personal_sign",params:[b,k]},iM.state.activeCaipNetwork?.caipNetworkId)}}async estimateGas(){return Promise.resolve({gas:BigInt(0)})}async getProfile(){return Promise.resolve({profileImage:"",profileName:""})}async sendTransaction(){return Promise.resolve({hash:""})}walletGetAssets(f){return Promise.resolve({})}async writeContract(){return Promise.resolve({hash:""})}async getEnsAddress(){return Promise.resolve({address:!1})}parseUnits(){return 0n}formatUnits(){return"0"}async getCapabilities(){return Promise.resolve({})}async grantPermissions(){return Promise.resolve({})}async revokePermissions(){return Promise.resolve("0x")}async syncConnection(){return Promise.resolve({id:"WALLET_CONNECT",type:"WALLET_CONNECT",chainId:1,provider:this.provider,address:""})}async switchNetwork(f){let{caipNetwork:w}=f,b=this.getWalletConnectConnector();if(w.chainNamespace===eX.CHAIN.EVM)try{await b.provider?.request({method:"wallet_switchEthereumChain",params:[{chainId:ie(w.id)}]})}catch(f){if(f.code===ou.ERROR_CODE_UNRECOGNIZED_CHAIN_ID||f.code===ou.ERROR_INVALID_CHAIN_ID||f.code===ou.ERROR_CODE_DEFAULT||f?.data?.originalError?.code===ou.ERROR_CODE_UNRECOGNIZED_CHAIN_ID)try{await b.provider?.request({method:"wallet_addEthereumChain",params:[{chainId:ie(w.id),rpcUrls:[w?.rpcUrls.chainDefault?.http],chainName:w.name,nativeCurrency:w.nativeCurrency,blockExplorerUrls:[w.blockExplorers?.default.url]}]})}catch{throw Error("Chain is not supported")}}b.provider.setDefaultChain(w.caipNetworkId)}getWalletConnectProvider(){return this.connectors.find(f=>"WALLET_CONNECT"===f.type)?.provider}};let s2=class s2{constructor(f){this.chainNamespaces=[],this.reportedAlertErrors={},this.getCaipNetwork=(f,w)=>{if(f){let b=iM.getNetworkData(f)?.requestedCaipNetworks?.find(f=>f.id===w);if(b)return b;let k=iM.getNetworkData(f)?.caipNetwork;return k||iM.getRequestedCaipNetworks(f).filter(w=>w.chainNamespace===f)?.[0]}return iM.state.activeCaipNetwork||this.defaultCaipNetwork},this.getCaipNetworkId=()=>{let f=this.getCaipNetwork();if(f)return f.id},this.getCaipNetworks=f=>iM.getCaipNetworks(f),this.getActiveChainNamespace=()=>iM.state.activeChain,this.setRequestedCaipNetworks=(f,w)=>{iM.setRequestedCaipNetworks(f,w)},this.getApprovedCaipNetworkIds=()=>iM.getAllApprovedCaipNetworkIds(),this.getCaipAddress=f=>iM.state.activeChain!==f&&f?iM.getAccountProp("caipAddress",f):iM.state.activeCaipAddress,this.setClientId=f=>{ij.setClientId(f)},this.getProvider=f=>am.getProvider(f),this.getProviderType=f=>am.getProviderId(f),this.getPreferredAccountType=f=>iH.state.preferredAccountTypes?.[f],this.setCaipAddress=(f,w)=>{iH.setCaipAddress(f,w)},this.setBalance=(f,w,b)=>{iH.setBalance(f,w,b)},this.setProfileName=(f,w)=>{iH.setProfileName(f,w)},this.setProfileImage=(f,w)=>{iH.setProfileImage(f,w)},this.setUser=(f,w)=>{iH.setUser(f,w),ty.state.enableEmbedded&&iV.close()},this.resetAccount=f=>{iH.resetAccount(f)},this.setCaipNetwork=f=>{iM.setActiveCaipNetwork(f)},this.setCaipNetworkOfNamespace=(f,w)=>{iM.setChainNetworkData(w,{caipNetwork:f})},this.setAllAccounts=(f,w)=>{iH.setAllAccounts(f,w),ty.setHasMultipleAddresses(f?.length>1)},this.setStatus=(f,w)=>{iH.setStatus(f,w),tz.isConnected()?tn.setConnectionStatus("connected"):tn.setConnectionStatus("disconnected")},this.getAddressByChainNamespace=f=>iM.getAccountProp("address",f),this.setConnectors=f=>{let w=[...tz.state.allConnectors,...f];tz.setConnectors(w)},this.fetchIdentity=f=>ij.fetchIdentity(f),this.getReownName=f=>iX.getNamesForAddress(f),this.getConnectors=()=>tz.getConnectors(),this.getConnectorImage=f=>tm.getConnectorImage(f),this.setConnectedWalletInfo=(f,w)=>{let b=am.getProviderId(w),k=f?{...f,type:b}:void 0;iH.setConnectedWalletInfo(k,w)},this.getIsConnectedState=()=>!!iM.state.activeCaipAddress,this.addAddressLabel=(f,w,b)=>{iH.addAddressLabel(f,w,b)},this.removeAddressLabel=(f,w)=>{iH.removeAddressLabel(f,w)},this.getAddress=f=>iM.state.activeChain!==f&&f?iM.getAccountProp("address",f):iH.state.address,this.setApprovedCaipNetworksData=f=>iM.setApprovedCaipNetworksData(f),this.resetNetwork=f=>{iM.resetNetwork(f)},this.addConnector=f=>{tz.addConnector(f)},this.resetWcConnection=()=>{tG.resetWcConnection()},this.setAddressExplorerUrl=(f,w)=>{iH.setAddressExplorerUrl(f,w)},this.setSmartAccountDeployed=(f,w)=>{iH.setSmartAccountDeployed(f,w)},this.setSmartAccountEnabledNetworks=(f,w)=>{iM.setSmartAccountEnabledNetworks(f,w)},this.setPreferredAccountType=(f,w)=>{iH.setPreferredAccountType(f,w)},this.setEIP6963Enabled=f=>{ty.setEIP6963Enabled(f)},this.handleUnsafeRPCRequest=()=>{this.isOpen()?this.isTransactionStackEmpty()||this.redirect("ApproveTransaction"):this.open({view:"ApproveTransaction"})},this.options=f,this.version=f.sdkVersion,this.caipNetworks=this.extendCaipNetworks(f),this.chainNamespaces=this.getChainNamespacesSet(f.adapters,this.caipNetworks),this.defaultCaipNetwork=this.extendDefaultCaipNetwork(f),this.chainAdapters=this.createAdapters(f.adapters),this.initialize(f)}getChainNamespacesSet(f,w){let b=f?.map(f=>f.namespace).filter(f=>!!f);if(b?.length)return[...new Set(b)];let k=w?.map(f=>f.chainNamespace);return[...new Set(k)]}async initialize(f){this.initControllers(f),await this.initChainAdapters(),await this.injectModalUi(),this.sendInitializeEvent(f),tY.set({initialized:!0}),await this.syncExistingConnection()}sendInitializeEvent(f){let{...w}=f;delete w.adapters,delete w.universalProvider,tI.sendEvent({type:"track",event:"INITIALIZE",properties:{...w,networks:f.networks.map(f=>f.id),siweConfig:{options:f.siweConfig?.options||{}}}})}initControllers(f){this.initializeOptionsController(f),this.initializeChainController(f),this.initializeThemeController(f),this.initializeConnectionController(f),this.initializeConnectorController()}initializeThemeController(f){f.themeMode&&tB.setThemeMode(f.themeMode),f.themeVariables&&tB.setThemeVariables(f.themeVariables)}initializeChainController(f){if(!this.connectionControllerClient||!this.networkControllerClient)throw Error("ConnectionControllerClient and NetworkControllerClient must be set");iM.initialize(f.adapters??[],this.caipNetworks,{connectionControllerClient:this.connectionControllerClient,networkControllerClient:this.networkControllerClient});let w=this.getDefaultNetwork();w&&iM.setActiveCaipNetwork(w)}initializeConnectionController(f){tG.setWcBasic(f.basic??!1)}initializeConnectorController(){tz.initialize(this.chainNamespaces)}initializeOptionsController(f){ty.setDebug(!1!==f.debug),ty.setEnableWalletConnect(!1!==f.enableWalletConnect),ty.setEnableWalletGuide(!1!==f.enableWalletGuide),ty.setEnableWallets(!1!==f.enableWallets),ty.setEIP6963Enabled(!1!==f.enableEIP6963),ty.setEnableNetworkSwitch(!1!==f.enableNetworkSwitch),ty.setEnableAuthLogger(!1!==f.enableAuthLogger),ty.setCustomRpcUrls(f.customRpcUrls),ty.setSdkVersion(f.sdkVersion),ty.setProjectId(f.projectId),ty.setEnableEmbedded(f.enableEmbedded),ty.setAllWallets(f.allWallets),ty.setIncludeWalletIds(f.includeWalletIds),ty.setExcludeWalletIds(f.excludeWalletIds),ty.setFeaturedWalletIds(f.featuredWalletIds),ty.setTokens(f.tokens),ty.setTermsConditionsUrl(f.termsConditionsUrl),ty.setPrivacyPolicyUrl(f.privacyPolicyUrl),ty.setCustomWallets(f.customWallets),ty.setFeatures(f.features),ty.setAllowUnsupportedChain(f.allowUnsupportedChain),ty.setUniversalProviderConfigOverride(f.universalProviderConfigOverride),ty.setDefaultAccountTypes(f.defaultAccountTypes);let w=tn.getPreferredAccountTypes(),b={...ty.state.defaultAccountTypes,...w};iH.setPreferredAccountTypes(b);let k=this.getDefaultMetaData();if(!f.metadata&&k&&(f.metadata=k),ty.setMetadata(f.metadata),ty.setDisableAppend(f.disableAppend),ty.setEnableEmbedded(f.enableEmbedded),ty.setSIWX(f.siwx),!f.projectId){tx.open(i3.ALERT_ERRORS.PROJECT_ID_NOT_CONFIGURED,"error");return}if(f.adapters?.find(f=>f.namespace===eX.CHAIN.EVM)&&f.siweConfig){if(f.siwx)throw Error("Cannot set both `siweConfig` and `siwx` options");ty.setSIWX(f.siweConfig.mapToSIWX())}}getDefaultMetaData(){return"u">typeof window&&"u">typeof document?{name:document.getElementsByTagName("title")?.[0]?.textContent||"",description:document.querySelector('meta[property="og:description"]')?.content||"",url:window.location.origin,icons:[document.querySelector('link[rel~="icon"]')?.href||""]}:null}setUnsupportedNetwork(f){let w=this.getActiveChainNamespace();if(w){let b=au.getUnsupportedNetwork(`${w}:${f}`);iM.setActiveCaipNetwork(b)}}getDefaultNetwork(){return au.getCaipNetworkFromStorage(this.defaultCaipNetwork)}extendCaipNetwork(f,w){return au.extendCaipNetwork(f,{customNetworkImageUrls:w.chainImages,projectId:w.projectId})}extendCaipNetworks(f){return au.extendCaipNetworks(f.networks,{customNetworkImageUrls:f.chainImages,customRpcUrls:f.customRpcUrls,projectId:f.projectId})}extendDefaultCaipNetwork(f){let w=f.networks.find(w=>w.id===f.defaultNetwork?.id);return w?au.extendCaipNetwork(w,{customNetworkImageUrls:f.chainImages,customRpcUrls:f.customRpcUrls,projectId:f.projectId}):void 0}createClients(){this.connectionControllerClient={connectWalletConnect:async()=>{let f=iM.state.activeChain,w=this.getAdapter(f),b=this.getCaipNetwork(f)?.id;if(!w)throw Error("Adapter not found");let k=await w.connectWalletConnect(b);this.close(),this.setClientId(k?.clientId||null),tn.setConnectedNamespaces([...iM.state.chains.keys()]),this.chainNamespaces.forEach(f=>{tz.setConnectorId(iQ.CONNECTOR_TYPE_WALLET_CONNECT,f)}),await this.syncWalletConnectAccount()},connectExternal:async({id:f,info:w,type:b,provider:k,chain:A,caipNetwork:N})=>{let I=iM.state.activeChain,S=A||I,T=this.getAdapter(S);if(A&&A!==I&&!N){let f=this.getCaipNetworks().find(f=>f.chainNamespace===A);f&&this.setCaipNetwork(f)}if(!T)throw Error("Adapter not found");let O=this.getCaipNetwork(S),P=await T.connect({id:f,info:w,type:b,provider:k,chainId:N?.id||O?.id,rpcUrl:N?.rpcUrls?.default?.http?.[0]||O?.rpcUrls?.default?.http?.[0]});if(!P)return;tn.addConnectedNamespace(S),this.syncProvider({...P,chainNamespace:S});let{accounts:R}=await T.getAccounts({namespace:S,id:f});this.setAllAccounts(R,S),this.setStatus("connected",S)},reconnectExternal:async({id:f,info:w,type:b,provider:k})=>{let A=iM.state.activeChain,N=this.getAdapter(A);N?.reconnect&&(await N?.reconnect({id:f,info:w,type:b,provider:k,chainId:this.getCaipNetwork()?.id}),tn.addConnectedNamespace(A))},disconnect:async f=>{let w=f||iM.state.activeChain,b=this.getAdapter(w),k=am.getProvider(w),A=am.getProviderId(w);await b?.disconnect({provider:k,providerType:A}),tn.removeConnectedNamespace(w),am.resetChain(w),this.setUser(void 0,w),this.setStatus("disconnected",w)},checkInstalled:f=>f?f.some(f=>!!window.ethereum?.[String(f)]):!!window.ethereum,signMessage:async f=>(await this.getAdapter(iM.state.activeChain)?.signMessage({message:f,address:iH.state.address,provider:am.getProvider(iM.state.activeChain)}))?.signature||"",sendTransaction:async f=>{if(f.chainNamespace===eX.CHAIN.EVM){let w=this.getAdapter(iM.state.activeChain),b=am.getProvider(iM.state.activeChain);return(await w?.sendTransaction({...f,caipNetwork:this.getCaipNetwork(),provider:b}))?.hash||""}return""},estimateGas:async f=>{if(f.chainNamespace===eX.CHAIN.EVM){let w=this.getAdapter(iM.state.activeChain),b=am.getProvider(iM.state.activeChain),k=this.getCaipNetwork();if(!k)throw Error("CaipNetwork is undefined");return(await w?.estimateGas({...f,provider:b,caipNetwork:k}))?.gas||0n}return 0n},getEnsAvatar:async()=>(await this.getAdapter(iM.state.activeChain)?.getProfile({address:iH.state.address,chainId:Number(this.getCaipNetwork()?.id)}))?.profileImage||!1,getEnsAddress:async f=>{let w=this.getAdapter(iM.state.activeChain),b=this.getCaipNetwork();return b&&(await w?.getEnsAddress({name:f,caipNetwork:b}))?.address||!1},writeContract:async f=>{let w=this.getAdapter(iM.state.activeChain),b=this.getCaipNetwork(),k=this.getCaipAddress(),A=am.getProvider(iM.state.activeChain);if(!b||!k)throw Error("CaipNetwork or CaipAddress is undefined");return(await w?.writeContract({...f,caipNetwork:b,provider:A,caipAddress:k}))?.hash},parseUnits:(f,w)=>this.getAdapter(iM.state.activeChain)?.parseUnits({value:f,decimals:w})??0n,formatUnits:(f,w)=>this.getAdapter(iM.state.activeChain)?.formatUnits({value:f,decimals:w})??"0",getCapabilities:async f=>await this.getAdapter(iM.state.activeChain)?.getCapabilities(f),grantPermissions:async f=>await this.getAdapter(iM.state.activeChain)?.grantPermissions(f),revokePermissions:async f=>{let w=this.getAdapter(iM.state.activeChain);return w?.revokePermissions?await w.revokePermissions(f):"0x"},walletGetAssets:async f=>await this.getAdapter(iM.state.activeChain)?.walletGetAssets(f)??{}},this.networkControllerClient={switchCaipNetwork:async f=>await this.switchCaipNetwork(f),getApprovedCaipNetworksData:async()=>this.getApprovedCaipNetworksData()},tG.setClient(this.connectionControllerClient)}getApprovedCaipNetworksData(){if(am.getProviderId(iM.state.activeChain)===iQ.CONNECTOR_TYPE_WALLET_CONNECT){let f=this.universalProvider?.session?.namespaces;return{supportsAllNetworks:this.universalProvider?.session?.peer?.metadata.name==="MetaMask Wallet",approvedCaipNetworkIds:this.getChainsFromNamespaces(f)}}return{supportsAllNetworks:!0,approvedCaipNetworkIds:[]}}async switchCaipNetwork(f){if(!f)return;let w=f.chainNamespace;if(this.getAddressByChainNamespace(f.chainNamespace)){let b=am.getProvider(w),k=am.getProviderId(w);if(f.chainNamespace===iM.state.activeChain)await this.getAdapter(w)?.switchNetwork({caipNetwork:f,provider:b,providerType:k});else if(this.setCaipNetwork(f),k===iQ.CONNECTOR_TYPE_WALLET_CONNECT)this.syncWalletConnectAccount();else{let b=this.getAddressByChainNamespace(w);b&&this.syncAccount({address:b,chainId:f.id,chainNamespace:w})}}else this.setCaipNetwork(f)}getChainsFromNamespaces(f={}){return Object.values(f).flatMap(f=>{let w=f.chains||[],b=f.accounts.map(f=>{let{chainId:w,chainNamespace:b}=e0.parseCaipAddress(f);return`${b}:${w}`});return Array.from(new Set([...w,...b]))})}createAdapters(f){return this.createClients(),this.chainNamespaces.reduce((w,b)=>{let k=f?.find(f=>f.namespace===b);return k?(k.construct({namespace:b,projectId:this.options?.projectId,networks:this.getCaipNetworks()}),w[b]=k):w[b]=new o2({namespace:b,networks:this.getCaipNetworks()}),w},{})}async initChainAdapter(f){this.onConnectors(f),this.listenAdapter(f),this.chainAdapters?.[f].syncConnectors(this.options,this),await this.createUniversalProviderForAdapter(f)}async initChainAdapters(){await Promise.all(this.chainNamespaces.map(async f=>{await this.initChainAdapter(f)}))}onConnectors(f){this.getAdapter(f)?.on("connectors",this.setConnectors.bind(this))}listenAdapter(f){let w=this.getAdapter(f);if(!w)return;let b=tn.getConnectionStatus();"connected"===b?this.setStatus("connecting",f):("disconnected"===b&&tn.clearAddressCache(),this.setStatus(b,f)),w.on("switchNetwork",({address:w,chainId:b})=>{let k=this.getCaipNetworks().find(f=>f.id===b||f.caipNetworkId===b),A=iM.state.activeChain===f,N=iM.getAccountProp("address",f);if(k){let b=A&&w?w:N;b&&this.syncAccount({address:b,chainId:k.id,chainNamespace:f})}else this.setUnsupportedNetwork(b)}),w.on("disconnect",this.disconnect.bind(this,f)),w.on("pendingTransactions",()=>{let f=iH.state.address,w=iM.state.activeCaipNetwork;f&&w?.id&&this.updateNativeBalance(f,w.id,w.chainNamespace)}),w.on("accountChanged",({address:w,chainId:b})=>{let k=iM.state.activeChain===f;k&&b?this.syncAccount({address:w,chainId:b,chainNamespace:f}):k&&iM.state.activeCaipNetwork?.id?this.syncAccount({address:w,chainId:iM.state.activeCaipNetwork?.id,chainNamespace:f}):this.syncAccountInfo(w,b,f)})}async createUniversalProviderForAdapter(f){await this.getUniversalProvider(),this.universalProvider&&this.chainAdapters?.[f]?.setUniversalProvider?.(this.universalProvider)}async syncExistingConnection(){await Promise.allSettled(this.chainNamespaces.map(f=>this.syncNamespaceConnection(f)))}async syncNamespaceConnection(f){try{let w=tz.getConnectorId(f);switch(this.setStatus("connecting",f),w){case eX.CONNECTOR_ID.WALLET_CONNECT:await this.syncWalletConnectAccount();break;case eX.CONNECTOR_ID.AUTH:break;default:await this.syncAdapterConnection(f)}}catch(w){console.warn("AppKit couldn't sync existing connection",w),this.setStatus("disconnected",f)}}async syncAdapterConnection(f){let w=this.getAdapter(f),b=tz.getConnectorId(f),k=this.getCaipNetwork(f),A=tz.getConnectors(f).find(f=>f.id===b);try{if(!w||!A)throw Error(`Adapter or connector not found for namespace ${f}`);if(!k?.id)throw Error("CaipNetwork not found");let b=await w?.syncConnection({namespace:f,id:A.id,chainId:k.id,rpcUrl:k?.rpcUrls?.default?.http?.[0]});if(b){let k=await w?.getAccounts({namespace:f,id:A.id});k&&k.accounts.length>0?this.setAllAccounts(k.accounts,f):this.setAllAccounts([ts.createAccount(f,b.address,"eoa")],f),this.syncProvider({...b,chainNamespace:f}),await this.syncAccount({...b,chainNamespace:f}),this.setStatus("connected",f)}else this.setStatus("disconnected",f)}catch{this.setStatus("disconnected",f)}}async syncWalletConnectAccount(){let f=this.chainNamespaces.map(async f=>{let w=this.getAdapter(f),b=this.universalProvider?.session?.namespaces?.[f]?.accounts||[],k=iM.state.activeCaipNetwork?.id,A=b.find(f=>{let{chainId:w}=e0.parseCaipAddress(f);return w===k?.toString()})||b[0];if(A){let b=e0.validateCaipAddress(A),{chainId:k,address:N}=e0.parseCaipAddress(b);if(am.setProviderId(f,iQ.CONNECTOR_TYPE_WALLET_CONNECT),this.caipNetworks&&iM.state.activeCaipNetwork&&w?.namespace!==eX.CHAIN.EVM){let b=w?.getWalletConnectProvider({caipNetworks:this.getCaipNetworks(),provider:this.universalProvider,activeCaipNetwork:iM.state.activeCaipNetwork});am.setProvider(f,b)}else am.setProvider(f,this.universalProvider);tz.setConnectorId(eX.CONNECTOR_ID.WALLET_CONNECT,f),tn.addConnectedNamespace(f),this.syncWalletConnectAccounts(f),await this.syncAccount({address:N,chainId:k,chainNamespace:f})}else this.setStatus("disconnected",f);await iM.setApprovedCaipNetworksData(f)});await Promise.all(f)}syncWalletConnectAccounts(f){let w=this.universalProvider?.session?.namespaces?.[f]?.accounts?.map(f=>{let{address:w}=e0.parseCaipAddress(f);return w}).filter((f,w,b)=>b.indexOf(f)===w);w&&this.setAllAccounts(w.map(w=>ts.createAccount(f,w,"bip122"===f?"payment":"eoa")),f)}syncProvider({type:f,provider:w,id:b,chainNamespace:k}){am.setProviderId(k,f),am.setProvider(k,w),tz.setConnectorId(b,k)}async syncAccount(f){let w=f.chainNamespace===iM.state.activeChain,b=iM.getCaipNetworkByNamespace(f.chainNamespace,f.chainId),{address:k,chainId:A,chainNamespace:N}=f,{chainId:I}=tn.getActiveNetworkProps(),S=A||I,T=iM.state.activeCaipNetwork?.name===eX.UNSUPPORTED_NETWORK_NAME,O=iM.getNetworkProp("supportsAllNetworks",N);if(this.setStatus("connected",N),!(T&&!O)&&S){let f=this.getCaipNetworks().find(f=>f.id.toString()===S.toString()),A=this.getCaipNetworks().find(f=>f.chainNamespace===N);if(!O&&!f&&!A){let w=this.getApprovedCaipNetworkIds()||[],b=w.find(f=>e0.parseCaipNetworkId(f)?.chainId===S.toString()),k=w.find(f=>e0.parseCaipNetworkId(f)?.chainNamespace===N);f=this.getCaipNetworks().find(f=>f.caipNetworkId===b),A=this.getCaipNetworks().find(f=>f.caipNetworkId===k||"deprecatedCaipNetworkId"in f&&f.deprecatedCaipNetworkId===k)}let I=f||A;I?.chainNamespace===iM.state.activeChain?ty.state.enableNetworkSwitch&&!ty.state.allowUnsupportedChain&&iM.state.activeCaipNetwork?.name===eX.UNSUPPORTED_NETWORK_NAME?iM.showUnsupportedChainUI():this.setCaipNetwork(I):w||b&&this.setCaipNetworkOfNamespace(b,N),this.syncConnectedWalletInfo(N),i1.isLowerCaseMatch(k,iH.state.address)||this.syncAccountInfo(k,I?.id,N),w?await this.syncBalance({address:k,chainId:I?.id,chainNamespace:N}):await this.syncBalance({address:k,chainId:b?.id,chainNamespace:N})}}async syncAccountInfo(f,w,b){let k=this.getCaipAddress(b),A=w||k?.split(":")[1];if(!A)return;let N=`${b}:${A}:${f}`;this.setCaipAddress(N,b),await this.syncIdentity({address:f,chainId:A,chainNamespace:b})}async syncReownName(f,w){try{let b=await this.getReownName(f);if(b[0]){let f=b[0];this.setProfileName(f.name,w)}else this.setProfileName(null,w)}catch{this.setProfileName(null,w)}}syncConnectedWalletInfo(f){let w=tz.getConnectorId(f),b=am.getProviderId(f);if(b===iQ.CONNECTOR_TYPE_ANNOUNCED||b===iQ.CONNECTOR_TYPE_INJECTED){if(w){let b=this.getConnectors().find(f=>f.id===w);if(b){let{info:w,name:k,imageUrl:A}=b,N=A||this.getConnectorImage(b);this.setConnectedWalletInfo({name:k,icon:N,...w},f)}}}else if(b===iQ.CONNECTOR_TYPE_WALLET_CONNECT){let w=am.getProvider(f);w?.session&&this.setConnectedWalletInfo({...w.session.peer.metadata,name:w.session.peer.metadata.name,icon:w.session.peer.metadata.icons?.[0]},f)}else if(w){if(w===eX.CONNECTOR_ID.COINBASE){let w=this.getConnectors().find(f=>f.id===eX.CONNECTOR_ID.COINBASE);this.setConnectedWalletInfo({name:"Coinbase Wallet",icon:this.getConnectorImage(w)},f)}else this.setConnectedWalletInfo({name:w},f)}}async syncBalance(f){var w,b;(w=this.getCaipNetworks(),b=f.chainNamespace,w?.filter(f=>f.chainNamespace===b)||[]).find(w=>w.id.toString()===f.chainId?.toString())&&f.chainId&&await this.updateNativeBalance(f.address,f.chainId,f.chainNamespace)}async updateNativeBalance(f,w,b){let k=this.getAdapter(b),A=iM.getCaipNetworkByNamespace(b,w);if(k){let N=await k.getBalance({address:f,chainId:w,caipNetwork:A,tokens:this.options.tokens});this.setBalance(N.balance,N.symbol,b)}}async initializeUniversalAdapter(){let f=al.createLogger((f,...w)=>{f&&this.handleAlertError(f),console.error(...w)}),w={projectId:this.options?.projectId,metadata:{name:this.options?.metadata?this.options?.metadata.name:"",description:this.options?.metadata?this.options?.metadata.description:"",url:this.options?.metadata?this.options?.metadata.url:"",icons:this.options?.metadata?this.options?.metadata.icons:[""]},logger:f};ty.setManualWCControl(!!this.options?.manualWCControl),this.universalProvider=this.options.universalProvider??await em.Z.init(w),this.listenWalletConnect()}listenWalletConnect(){this.universalProvider&&(this.universalProvider.on("display_uri",f=>{tG.setUri(f)}),this.universalProvider.on("connect",tG.finalizeWcConnection),this.universalProvider.on("disconnect",()=>{this.chainNamespaces.forEach(f=>{this.resetAccount(f)}),tG.resetWcConnection()}),this.universalProvider.on("chainChanged",f=>{let w=this.getCaipNetworks().find(w=>w.id==f),b=this.getCaipNetwork();if(!w){this.setUnsupportedNetwork(f);return}b?.id!==w?.id&&this.setCaipNetwork(w)}),this.universalProvider.on("session_event",f=>{if(oy.isSessionEventData(f)){let{name:w,data:b}=f.params.event;"accountsChanged"===w&&Array.isArray(b)&&ts.isCaipAddress(b[0])&&this.syncAccount(e0.parseCaipAddress(b[0]))}}))}createUniversalProvider(){return!this.universalProviderInitPromise&&ts.isClient()&&this.options?.projectId&&(this.universalProviderInitPromise=this.initializeUniversalAdapter()),this.universalProviderInitPromise}async getUniversalProvider(){if(!this.universalProvider)try{await this.createUniversalProvider()}catch(f){tI.sendEvent({type:"error",event:"INTERNAL_SDK_ERROR",properties:{errorType:"UniversalProviderInitError",errorMessage:f instanceof Error?f.message:"Unknown",uncaught:!1}}),console.error("AppKit:getUniversalProvider - Cannot create provider",f)}return this.universalProvider}handleAlertError(f){let w=Object.entries(i3.UniversalProviderErrors).find(([,{message:w}])=>f.message.includes(w)),[b,k]=w??[],{message:A,alertErrorKey:N}=k??{};if(b&&A&&!this.reportedAlertErrors[b]){let f=i3.ALERT_ERRORS[N];f&&(tx.open(f,"error"),this.reportedAlertErrors[b]=!0)}}getAdapter(f){if(f)return this.chainAdapters?.[f]}createAdapter(f){if(!f)return;let w=f.namespace;w&&(this.createClients(),f.namespace=w,f.construct({namespace:w,projectId:this.options?.projectId,networks:this.getCaipNetworks()}),this.chainNamespaces.includes(w)||this.chainNamespaces.push(w),this.chainAdapters&&(this.chainAdapters[w]=f))}async open(f){return(await this.injectModalUi(),f?.uri&&tG.setUri(f.uri),f?.arguments&&f?.view==="Swap")?iV.open({...f,data:{swap:f.arguments}}):iV.open(f)}async close(){await this.injectModalUi(),iV.close()}setLoading(f,w){iV.setLoading(f,w)}async disconnect(f){await tG.disconnect(f)}getError(){return""}getChainId(){return iM.state.activeCaipNetwork?.id}async switchNetwork(f){let w=this.getCaipNetworks().find(w=>w.id===f.id);if(!w){tx.open(i3.ALERT_ERRORS.SWITCH_NETWORK_NOT_FOUND,"error");return}await iM.switchActiveNetwork(w)}getWalletProvider(){return iM.state.activeChain?am.state.providers[iM.state.activeChain]:null}getWalletProviderType(){return am.getProviderId(iM.state.activeChain)}subscribeProviders(f){return am.subscribeProviders(f)}getThemeMode(){return tB.state.themeMode}getThemeVariables(){return tB.state.themeVariables}setThemeMode(f){tB.setThemeMode(f),pu(tB.state.themeMode)}setTermsConditionsUrl(f){ty.setTermsConditionsUrl(f)}setPrivacyPolicyUrl(f){ty.setPrivacyPolicyUrl(f)}setThemeVariables(f){tB.setThemeVariables(f),Og(tB.state.themeVariables)}subscribeTheme(f){return tB.subscribe(f)}getWalletInfo(){return iH.state.connectedWalletInfo}getAccount(f){let w=tz.getAuthConnector(f),b=iM.getAccountData(f),k=iM.state.activeChain;if(b)return{allAccounts:b.allAccounts,caipAddress:b.caipAddress,address:ts.getPlainAddress(b.caipAddress),isConnected:!!b.caipAddress,status:b.status,embeddedWalletInfo:w?{user:b.user?{...b.user,username:tn.getConnectedSocialUsername()}:void 0,authProvider:b.socialProvider||"email",accountType:b.preferredAccountTypes?.[f||k],isSmartAccountDeployed:!!b.smartAccountDeployed}:void 0}}subscribeAccount(f,w){let n=()=>{let b=this.getAccount(w);b&&f(b)};w?iM.subscribeChainProp("accountState",n,w):iM.subscribe(n),tz.subscribe(n)}subscribeNetwork(f){return iM.subscribe(({activeCaipNetwork:w})=>{f({caipNetwork:w,chainId:w?.id,caipNetworkId:w?.caipNetworkId})})}subscribeWalletInfo(f){return iH.subscribeKey("connectedWalletInfo",f)}subscribeShouldUpdateToAddress(f){iH.subscribeKey("shouldUpdateToAddress",f)}subscribeCaipNetworkChange(f){iM.subscribeKey("activeCaipNetwork",f)}getState(){return tY.state}subscribeState(f){return tY.subscribe(f)}showErrorMessage(f){tH.showError(f)}showSuccessMessage(f){tH.showSuccess(f)}getEvent(){return{...tI.state}}subscribeEvents(f){return tI.subscribe(f)}replace(f){t$.replace(f)}redirect(f){t$.push(f)}popTransactionStack(f){t$.popTransactionStack(f)}isOpen(){return iV.state.open}isTransactionStackEmpty(){return 0===t$.state.transactionStack.length}isTransactionShouldReplaceView(){return t$.state.transactionStack[t$.state.transactionStack.length-1]?.replace}static getInstance(){return this.instance}updateFeatures(f){ty.setFeatures(f)}updateOptions(f){let w={...ty.state||{},...f};ty.setOptions(w)}setConnectMethodsOrder(f){ty.setConnectMethodsOrder(f)}setWalletFeaturesOrder(f){ty.setWalletFeaturesOrder(f)}setCollapseWallets(f){ty.setCollapseWallets(f)}setSocialsOrder(f){ty.setSocialsOrder(f)}getConnectMethodsOrder(){return ab.getConnectOrderMethod(ty.state.features,tz.getConnectors())}addNetwork(f,w){if(this.chainAdapters&&!this.chainAdapters[f])throw Error(`Adapter for namespace ${f} doesn't exist`);let b=this.extendCaipNetwork(w,this.options);this.getCaipNetworks().find(f=>f.id===b.id)||iM.addNetwork(b)}removeNetwork(f,w){if(this.chainAdapters&&!this.chainAdapters[f])throw Error(`Adapter for namespace ${f} doesn't exist`);this.getCaipNetworks().find(f=>f.id===w)&&iM.removeNetwork(f,w)}};let ox=!1;let _u=class _u extends s2{async open(f){tz.isConnected()||await super.open(f)}async close(){await super.close(),this.options.manualWCControl&&tG.finalizeWcConnection()}async syncIdentity(f){return Promise.resolve()}async syncBalance(f){return Promise.resolve()}async injectModalUi(){if(!ox&&ts.isClient()){if(await Promise.resolve().then(function(){return s9}),await Promise.resolve().then(function(){return lO}),!document.querySelector("w3m-modal")){let f=document.createElement("w3m-modal");ty.state.disableAppend||ty.state.enableEmbedded||document.body.insertAdjacentElement("beforeend",f)}ox=!0}}};var oE=Object.freeze({__proto__:null,createAppKit:function(f){return new _u({...f,basic:!0,sdkVersion:"html-core-1.7.3"})},AppKit:_u}),ok=Object.defineProperty,oA=Object.defineProperties,oN=Object.getOwnPropertyDescriptors,oI=Object.getOwnPropertySymbols,oS=Object.prototype.hasOwnProperty,o_=Object.prototype.propertyIsEnumerable,Nu=(f,w,b)=>w in f?ok(f,w,{enumerable:!0,configurable:!0,writable:!0,value:b}):f[w]=b,g2=(f,w)=>{for(var b in w||(w={}))oS.call(w,b)&&Nu(f,b,w[b]);if(oI)for(var b of oI(w))o_.call(w,b)&&Nu(f,b,w[b]);return f},w2=(f,w)=>oA(f,oN(w));function m2(f){if(f)return{"--w3m-font-family":f["--wcm-font-family"],"--w3m-accent":f["--wcm-accent-color"],"--w3m-color-mix":f["--wcm-background-color"],"--w3m-z-index":f["--wcm-z-index"]?Number(f["--wcm-z-index"]):void 0,"--w3m-qr-color":f["--wcm-accent-color"],"--w3m-font-size-master":f["--wcm-text-medium-regular-size"],"--w3m-border-radius-master":f["--wcm-container-border-radius"],"--w3m-color-mix-strength":0}}let b2=f=>{let[w,b]=f.split(":");return _n({id:b,caipNetworkId:f,chainNamespace:w,name:"",nativeCurrency:{name:"",symbol:"",decimals:8},rpcUrls:{default:{http:["https://rpc.walletconnect.org/v1"]}}})};var oT=Object.freeze({__proto__:null,convertWCMToAppKitOptions:function(f){var w,b,k,A,N,I,S;let T=null==(w=f.chains)?void 0:w.map(b2).filter(Boolean);if(0===T.length)throw Error("At least one chain must be specified");let O=T.find(w=>{var b;return w.id===(null==(b=f.defaultChain)?void 0:b.id)}),P={projectId:f.projectId,networks:T,themeMode:f.themeMode,themeVariables:m2(f.themeVariables),chainImages:f.chainImages,connectorImages:f.walletImages,defaultNetwork:O,metadata:w2(g2({},f.metadata),{name:(null==(b=f.metadata)?void 0:b.name)||"WalletConnect",description:(null==(k=f.metadata)?void 0:k.description)||"Connect to WalletConnect-compatible wallets",url:(null==(A=f.metadata)?void 0:A.url)||"https://walletconnect.org",icons:(null==(N=f.metadata)?void 0:N.icons)||["https://walletconnect.org/walletconnect-logo.png"]}),showWallets:!0,featuredWalletIds:"NONE"===f.explorerRecommendedWalletIds?[]:Array.isArray(f.explorerRecommendedWalletIds)?f.explorerRecommendedWalletIds:[],excludeWalletIds:"ALL"===f.explorerExcludedWalletIds?[]:Array.isArray(f.explorerExcludedWalletIds)?f.explorerExcludedWalletIds:[],enableEIP6963:!1,enableInjected:!1,enableCoinbase:!0,enableWalletConnect:!0,features:{email:!1,socials:!1}};if(null!=(I=f.mobileWallets)&&I.length||null!=(S=f.desktopWallets)&&S.length){let w=[...(f.mobileWallets||[]).map(f=>({id:f.id,name:f.name,links:f.links})),...(f.desktopWallets||[]).map(f=>({id:f.id,name:f.name,links:{native:f.links.native,universal:f.links.universal}}))],b=[...P.featuredWalletIds||[],...P.excludeWalletIds||[]],k=w.filter(f=>!b.includes(f.id));k.length&&(P.customWallets=k)}return P}});/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let oO={attribute:!0,type:String,converter:aB,reflect:!1,hasChanged:oc},x2=(f=oO,w,b)=>{let{kind:k,metadata:A}=b,N=globalThis.litPropertyMetadata.get(A);if(void 0===N&&globalThis.litPropertyMetadata.set(A,N=new Map),"setter"===k&&((f=Object.create(f)).wrapped=!0),N.set(b.name,f),"accessor"===k){let{name:k}=b;return{set(b){let A=w.get.call(this);w.set.call(this,b),this.requestUpdate(k,A,f)},init(w){return void 0!==w&&this.C(k,void 0,f,w),w}}}if("setter"===k){let{name:k}=b;return function(b){let A=this[k];w.call(this,b),this.requestUpdate(k,A,f)}}throw Error("Unsupported decorator location: "+k)};function C(f){return(w,b)=>"object"==typeof b?x2(f,w,b):((f,w,b)=>{let k=w.hasOwnProperty(b);return w.constructor.createProperty(b,f),k?Object.getOwnPropertyDescriptor(w,b):void 0})(f,w,b)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function H(f){return C({...f,state:!0,attribute:!1})}var oP=te`
  :host {
    display: flex;
    width: inherit;
    height: inherit;
  }
`,lt=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let oR=class extends V{render(){return this.style.cssText=`
      flex-direction: ${this.flexDirection};
      flex-wrap: ${this.flexWrap};
      flex-basis: ${this.flexBasis};
      flex-grow: ${this.flexGrow};
      flex-shrink: ${this.flexShrink};
      align-items: ${this.alignItems};
      justify-content: ${this.justifyContent};
      column-gap: ${this.columnGap&&`var(--wui-spacing-${this.columnGap})`};
      row-gap: ${this.rowGap&&`var(--wui-spacing-${this.rowGap})`};
      gap: ${this.gap&&`var(--wui-spacing-${this.gap})`};
      padding-top: ${this.padding&&ol.getSpacingStyles(this.padding,0)};
      padding-right: ${this.padding&&ol.getSpacingStyles(this.padding,1)};
      padding-bottom: ${this.padding&&ol.getSpacingStyles(this.padding,2)};
      padding-left: ${this.padding&&ol.getSpacingStyles(this.padding,3)};
      margin-top: ${this.margin&&ol.getSpacingStyles(this.margin,0)};
      margin-right: ${this.margin&&ol.getSpacingStyles(this.margin,1)};
      margin-bottom: ${this.margin&&ol.getSpacingStyles(this.margin,2)};
      margin-left: ${this.margin&&ol.getSpacingStyles(this.margin,3)};
    `,a2`<slot></slot>`}};oR.styles=[or,oP],lt([C()],oR.prototype,"flexDirection",void 0),lt([C()],oR.prototype,"flexWrap",void 0),lt([C()],oR.prototype,"flexBasis",void 0),lt([C()],oR.prototype,"flexGrow",void 0),lt([C()],oR.prototype,"flexShrink",void 0),lt([C()],oR.prototype,"alignItems",void 0),lt([C()],oR.prototype,"justifyContent",void 0),lt([C()],oR.prototype,"columnGap",void 0),lt([C()],oR.prototype,"rowGap",void 0),lt([C()],oR.prototype,"gap",void 0),lt([C()],oR.prototype,"padding",void 0),lt([C()],oR.prototype,"margin",void 0),oR=lt([F("wui-flex")],oR);let re=f=>f??a4,A2=f=>null===f||"object"!=typeof f&&"function"!=typeof f,S2=f=>void 0===f.strings,pc=f=>(...w)=>({_$litDirective$:f,values:w});/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Tu=class Tu{constructor(f){}get _$AU(){return this._$AM._$AU}_$AT(f,w,b){this._$Ct=f,this._$AM=w,this._$Ci=b}_$AS(f,w){return this.update(f,w)}update(f,w){return this.render(...w)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */;let xi=(f,w)=>{let b=f._$AN;if(void 0===b)return!1;for(let f of b)f._$AO?.(w,!1),xi(f,w);return!0},Is=f=>{let w,b;do{if(void 0===(w=f._$AM))break;(b=w._$AN).delete(f),f=w}while(b?.size===0)},Ou=f=>{for(let w;w=f._$AM;f=w){let b=w._$AN;if(void 0===b)w._$AN=b=new Set;else if(b.has(f))break;b.add(f),N2(w)}};function _2(f){void 0!==this._$AN?(Is(this),this._$AM=f,Ou(this)):this._$AM=f}function I2(f,w=!1,b=0){let k=this._$AH,A=this._$AN;if(void 0!==A&&0!==A.size){if(w){if(Array.isArray(k))for(let f=b;f<k.length;f++)xi(k[f],!1),Is(k[f]);else null!=k&&(xi(k,!1),Is(k))}else xi(this,f)}}let N2=f=>{2==f.type&&(f._$AP??=I2,f._$AQ??=_2)};let $u=class $u extends Tu{constructor(){super(...arguments),this._$AN=void 0}_$AT(f,w,b){super._$AT(f,w,b),Ou(this),this.isConnected=f._$AU}_$AO(f,w=!0){f!==this.isConnected&&(this.isConnected=f,f?this.reconnected?.():this.disconnected?.()),w&&(xi(this,f),Is(this))}setValue(f){if(S2(this._$Ct))this._$Ct._$AI(f,this);else{let w=[...this._$Ct._$AH];w[this._$Ci]=f,this._$Ct._$AI(w,this,0)}}disconnected(){}reconnected(){}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */;let k2=class k2{constructor(f){this.G=f}disconnect(){this.G=void 0}reconnect(f){this.G=f}deref(){return this.G}};let T2=class T2{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){this.Y??=new Promise(f=>this.Z=f)}resume(){this.Z?.(),this.Y=this.Z=void 0}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */;let Pu=f=>!A2(f)&&"function"==typeof f.then;let O2=class O2 extends $u{constructor(){super(...arguments),this._$Cwt=1073741823,this._$Cbt=[],this._$CK=new k2(this),this._$CX=new T2}render(...f){return f.find(f=>!Pu(f))??a5}update(f,w){let b=this._$Cbt,k=b.length;this._$Cbt=w;let A=this._$CK,N=this._$CX;this.isConnected||this.disconnected();for(let f=0;f<w.length&&!(f>this._$Cwt);f++){let I=w[f];if(!Pu(I))return this._$Cwt=f,I;f<k&&I===b[f]||(this._$Cwt=1073741823,k=0,Promise.resolve(I).then(async f=>{for(;N.get();)await N.get();let w=A.deref();if(void 0!==w){let b=w._$Cbt.indexOf(I);b>-1&&b<w._$Cwt&&(w._$Cwt=b,w.setValue(f))}}))}return a5}disconnected(){this._$CK.disconnect(),this._$CX.pause()}reconnected(){this._$CK.reconnect(this),this._$CX.resume()}};let o$=pc(O2);let P2=class P2{constructor(){this.cache=new Map}set(f,w){this.cache.set(f,w)}get(f){return this.cache.get(f)}has(f){return this.cache.has(f)}delete(f){this.cache.delete(f)}clear(){this.cache.clear()}};let oL=new P2;var oB=te`
  :host {
    display: flex;
    aspect-ratio: var(--local-aspect-ratio);
    color: var(--local-color);
    width: var(--local-width);
  }

  svg {
    width: inherit;
    height: inherit;
    object-fit: contain;
    object-position: center;
  }

  .fallback {
    width: var(--local-width);
    height: var(--local-height);
  }
`,Ei=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let oM={add:async()=>(await Promise.resolve().then(function(){return lR})).addSvg,allWallets:async()=>(await Promise.resolve().then(function(){return lL})).allWalletsSvg,arrowBottomCircle:async()=>(await Promise.resolve().then(function(){return lM})).arrowBottomCircleSvg,appStore:async()=>(await Promise.resolve().then(function(){return lz})).appStoreSvg,apple:async()=>(await Promise.resolve().then(function(){return lj})).appleSvg,arrowBottom:async()=>(await Promise.resolve().then(function(){return lH})).arrowBottomSvg,arrowLeft:async()=>(await Promise.resolve().then(function(){return lV})).arrowLeftSvg,arrowRight:async()=>(await Promise.resolve().then(function(){return lq})).arrowRightSvg,arrowTop:async()=>(await Promise.resolve().then(function(){return lK})).arrowTopSvg,bank:async()=>(await Promise.resolve().then(function(){return lJ})).bankSvg,browser:async()=>(await Promise.resolve().then(function(){return lQ})).browserSvg,card:async()=>(await Promise.resolve().then(function(){return l1})).cardSvg,checkmark:async()=>(await Promise.resolve().then(function(){return l3})).checkmarkSvg,checkmarkBold:async()=>(await Promise.resolve().then(function(){return l4})).checkmarkBoldSvg,chevronBottom:async()=>(await Promise.resolve().then(function(){return l8})).chevronBottomSvg,chevronLeft:async()=>(await Promise.resolve().then(function(){return l9})).chevronLeftSvg,chevronRight:async()=>(await Promise.resolve().then(function(){return ct})).chevronRightSvg,chevronTop:async()=>(await Promise.resolve().then(function(){return ci})).chevronTopSvg,chromeStore:async()=>(await Promise.resolve().then(function(){return cl})).chromeStoreSvg,clock:async()=>(await Promise.resolve().then(function(){return cu})).clockSvg,close:async()=>(await Promise.resolve().then(function(){return cg})).closeSvg,compass:async()=>(await Promise.resolve().then(function(){return cm})).compassSvg,coinPlaceholder:async()=>(await Promise.resolve().then(function(){return cb})).coinPlaceholderSvg,copy:async()=>(await Promise.resolve().then(function(){return cC})).copySvg,cursor:async()=>(await Promise.resolve().then(function(){return cE})).cursorSvg,cursorTransparent:async()=>(await Promise.resolve().then(function(){return cA})).cursorTransparentSvg,desktop:async()=>(await Promise.resolve().then(function(){return cI})).desktopSvg,disconnect:async()=>(await Promise.resolve().then(function(){return c_})).disconnectSvg,discord:async()=>(await Promise.resolve().then(function(){return cO})).discordSvg,etherscan:async()=>(await Promise.resolve().then(function(){return cR})).etherscanSvg,extension:async()=>(await Promise.resolve().then(function(){return cL})).extensionSvg,externalLink:async()=>(await Promise.resolve().then(function(){return cM})).externalLinkSvg,facebook:async()=>(await Promise.resolve().then(function(){return cz})).facebookSvg,farcaster:async()=>(await Promise.resolve().then(function(){return cj})).farcasterSvg,filters:async()=>(await Promise.resolve().then(function(){return cH})).filtersSvg,github:async()=>(await Promise.resolve().then(function(){return cV})).githubSvg,google:async()=>(await Promise.resolve().then(function(){return cq})).googleSvg,helpCircle:async()=>(await Promise.resolve().then(function(){return cK})).helpCircleSvg,image:async()=>(await Promise.resolve().then(function(){return cJ})).imageSvg,id:async()=>(await Promise.resolve().then(function(){return cQ})).idSvg,infoCircle:async()=>(await Promise.resolve().then(function(){return c1})).infoCircleSvg,lightbulb:async()=>(await Promise.resolve().then(function(){return c3})).lightbulbSvg,mail:async()=>(await Promise.resolve().then(function(){return c4})).mailSvg,mobile:async()=>(await Promise.resolve().then(function(){return c8})).mobileSvg,more:async()=>(await Promise.resolve().then(function(){return c9})).moreSvg,networkPlaceholder:async()=>(await Promise.resolve().then(function(){return di})).networkPlaceholderSvg,nftPlaceholder:async()=>(await Promise.resolve().then(function(){return dc})).nftPlaceholderSvg,off:async()=>(await Promise.resolve().then(function(){return dw})).offSvg,playStore:async()=>(await Promise.resolve().then(function(){return dv})).playStoreSvg,plus:async()=>(await Promise.resolve().then(function(){return dy})).plusSvg,qrCode:async()=>(await Promise.resolve().then(function(){return dx})).qrCodeIcon,recycleHorizontal:async()=>(await Promise.resolve().then(function(){return dk})).recycleHorizontalSvg,refresh:async()=>(await Promise.resolve().then(function(){return dN})).refreshSvg,search:async()=>(await Promise.resolve().then(function(){return dS})).searchSvg,send:async()=>(await Promise.resolve().then(function(){return dT})).sendSvg,swapHorizontal:async()=>(await Promise.resolve().then(function(){return dP})).swapHorizontalSvg,swapHorizontalMedium:async()=>(await Promise.resolve().then(function(){return d$})).swapHorizontalMediumSvg,swapHorizontalBold:async()=>(await Promise.resolve().then(function(){return dB})).swapHorizontalBoldSvg,swapHorizontalRoundedBold:async()=>(await Promise.resolve().then(function(){return dU})).swapHorizontalRoundedBoldSvg,swapVertical:async()=>(await Promise.resolve().then(function(){return dD})).swapVerticalSvg,telegram:async()=>(await Promise.resolve().then(function(){return dW})).telegramSvg,threeDots:async()=>(await Promise.resolve().then(function(){return dF})).threeDotsSvg,twitch:async()=>(await Promise.resolve().then(function(){return dZ})).twitchSvg,twitter:async()=>(await Promise.resolve().then(function(){return dG})).xSvg,twitterIcon:async()=>(await Promise.resolve().then(function(){return dY})).twitterIconSvg,verify:async()=>(await Promise.resolve().then(function(){return dX})).verifySvg,verifyFilled:async()=>(await Promise.resolve().then(function(){return d0})).verifyFilledSvg,wallet:async()=>(await Promise.resolve().then(function(){return d2})).walletSvg,walletConnect:async()=>(await Promise.resolve().then(function(){return d6})).walletConnectSvg,walletConnectLightBrown:async()=>(await Promise.resolve().then(function(){return d6})).walletConnectLightBrownSvg,walletConnectBrown:async()=>(await Promise.resolve().then(function(){return d6})).walletConnectBrownSvg,walletPlaceholder:async()=>(await Promise.resolve().then(function(){return d7})).walletPlaceholderSvg,warningCircle:async()=>(await Promise.resolve().then(function(){return ue})).warningCircleSvg,x:async()=>(await Promise.resolve().then(function(){return dG})).xSvg,info:async()=>(await Promise.resolve().then(function(){return ui})).infoSvg,exclamationTriangle:async()=>(await Promise.resolve().then(function(){return us})).exclamationTriangleSvg,reown:async()=>(await Promise.resolve().then(function(){return uc})).reownSvg};async function R2(f){if(oL.has(f))return oL.get(f);let w=(oM[f]??oM.copy)();return oL.set(f,w),w}let oU=class extends V{constructor(){super(...arguments),this.size="md",this.name="copy",this.color="fg-300",this.aspectRatio="1 / 1"}render(){return this.style.cssText=`
      --local-color: var(--wui-color-${this.color});
      --local-width: var(--wui-icon-size-${this.size});
      --local-aspect-ratio: ${this.aspectRatio}
    `,a2`${o$(R2(this.name),a2`<div class="fallback"></div>`)}`}};oU.styles=[or,os,oB],Ei([C()],oU.prototype,"size",void 0),Ei([C()],oU.prototype,"name",void 0),Ei([C()],oU.prototype,"color",void 0),Ei([C()],oU.prototype,"aspectRatio",void 0),oU=Ei([F("wui-icon")],oU);let oz=pc(class extends Tu{constructor(f){if(super(f),1!==f.type||"class"!==f.name||f.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(f){return" "+Object.keys(f).filter(w=>f[w]).join(" ")+" "}update(f,[w]){if(void 0===this.st){for(let b in this.st=new Set,void 0!==f.strings&&(this.nt=new Set(f.strings.join(" ").split(/\s/).filter(f=>""!==f))),w)w[b]&&!this.nt?.has(b)&&this.st.add(b);return this.render(w)}let b=f.element.classList;for(let f of this.st)f in w||(b.remove(f),this.st.delete(f));for(let f in w){let k=!!w[f];k===this.st.has(f)||this.nt?.has(f)||(k?(b.add(f),this.st.add(f)):(b.remove(f),this.st.delete(f)))}return a5}});var oD=te`
  :host {
    display: inline-flex !important;
  }

  slot {
    width: 100%;
    display: inline-block;
    font-style: normal;
    font-family: var(--wui-font-family);
    font-feature-settings:
      'tnum' on,
      'lnum' on,
      'case' on;
    line-height: 130%;
    font-weight: var(--wui-font-weight-regular);
    overflow: inherit;
    text-overflow: inherit;
    text-align: var(--local-align);
    color: var(--local-color);
  }

  .wui-line-clamp-1 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
  }

  .wui-line-clamp-2 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .wui-font-medium-400 {
    font-size: var(--wui-font-size-medium);
    font-weight: var(--wui-font-weight-light);
    letter-spacing: var(--wui-letter-spacing-medium);
  }

  .wui-font-medium-600 {
    font-size: var(--wui-font-size-medium);
    letter-spacing: var(--wui-letter-spacing-medium);
  }

  .wui-font-title-600 {
    font-size: var(--wui-font-size-title);
    letter-spacing: var(--wui-letter-spacing-title);
  }

  .wui-font-title-6-600 {
    font-size: var(--wui-font-size-title-6);
    letter-spacing: var(--wui-letter-spacing-title-6);
  }

  .wui-font-mini-700 {
    font-size: var(--wui-font-size-mini);
    letter-spacing: var(--wui-letter-spacing-mini);
    text-transform: uppercase;
  }

  .wui-font-large-500,
  .wui-font-large-600,
  .wui-font-large-700 {
    font-size: var(--wui-font-size-large);
    letter-spacing: var(--wui-letter-spacing-large);
  }

  .wui-font-2xl-500,
  .wui-font-2xl-600,
  .wui-font-2xl-700 {
    font-size: var(--wui-font-size-2xl);
    letter-spacing: var(--wui-letter-spacing-2xl);
  }

  .wui-font-paragraph-400,
  .wui-font-paragraph-500,
  .wui-font-paragraph-600,
  .wui-font-paragraph-700 {
    font-size: var(--wui-font-size-paragraph);
    letter-spacing: var(--wui-letter-spacing-paragraph);
  }

  .wui-font-small-400,
  .wui-font-small-500,
  .wui-font-small-600 {
    font-size: var(--wui-font-size-small);
    letter-spacing: var(--wui-letter-spacing-small);
  }

  .wui-font-tiny-400,
  .wui-font-tiny-500,
  .wui-font-tiny-600 {
    font-size: var(--wui-font-size-tiny);
    letter-spacing: var(--wui-letter-spacing-tiny);
  }

  .wui-font-micro-700,
  .wui-font-micro-600 {
    font-size: var(--wui-font-size-micro);
    letter-spacing: var(--wui-letter-spacing-micro);
    text-transform: uppercase;
  }

  .wui-font-tiny-400,
  .wui-font-small-400,
  .wui-font-medium-400,
  .wui-font-paragraph-400 {
    font-weight: var(--wui-font-weight-light);
  }

  .wui-font-large-700,
  .wui-font-paragraph-700,
  .wui-font-micro-700,
  .wui-font-mini-700 {
    font-weight: var(--wui-font-weight-bold);
  }

  .wui-font-medium-600,
  .wui-font-medium-title-600,
  .wui-font-title-6-600,
  .wui-font-large-600,
  .wui-font-paragraph-600,
  .wui-font-small-600,
  .wui-font-tiny-600,
  .wui-font-micro-600 {
    font-weight: var(--wui-font-weight-medium);
  }

  :host([disabled]) {
    opacity: 0.4;
  }
`,Ai=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let oj=class extends V{constructor(){super(...arguments),this.variant="paragraph-500",this.color="fg-300",this.align="left",this.lineClamp=void 0}render(){let f={[`wui-font-${this.variant}`]:!0,[`wui-color-${this.color}`]:!0,[`wui-line-clamp-${this.lineClamp}`]:!!this.lineClamp};return this.style.cssText=`
      --local-align: ${this.align};
      --local-color: var(--wui-color-${this.color});
    `,a2`<slot class=${oz(f)}></slot>`}};oj.styles=[or,oD],Ai([C()],oj.prototype,"variant",void 0),Ai([C()],oj.prototype,"color",void 0),Ai([C()],oj.prototype,"align",void 0),Ai([C()],oj.prototype,"lineClamp",void 0),oj=Ai([F("wui-text")],oj);var oW=te`
  :host {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    background-color: var(--wui-color-gray-glass-020);
    border-radius: var(--local-border-radius);
    border: var(--local-border);
    box-sizing: content-box;
    width: var(--local-size);
    height: var(--local-size);
    min-height: var(--local-size);
    min-width: var(--local-size);
  }

  @supports (background: color-mix(in srgb, white 50%, black)) {
    :host {
      background-color: color-mix(in srgb, var(--local-bg-value) var(--local-bg-mix), transparent);
    }
  }
`,Xt=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let oH=class extends V{constructor(){super(...arguments),this.size="md",this.backgroundColor="accent-100",this.iconColor="accent-100",this.background="transparent",this.border=!1,this.borderColor="wui-color-bg-125",this.icon="copy"}render(){let f=this.iconSize||this.size,w="lg"===this.size,b="xl"===this.size,k="gray"===this.background,A="opaque"===this.background,N="accent-100"===this.backgroundColor&&A||"success-100"===this.backgroundColor&&A||"error-100"===this.backgroundColor&&A||"inverse-100"===this.backgroundColor&&A,I=`var(--wui-color-${this.backgroundColor})`;return N?I=`var(--wui-icon-box-bg-${this.backgroundColor})`:k&&(I=`var(--wui-color-gray-${this.backgroundColor})`),this.style.cssText=`
       --local-bg-value: ${I};
       --local-bg-mix: ${N||k?"100%":w?"12%":"16%"};
       --local-border-radius: var(--wui-border-radius-${w?"xxs":b?"s":"3xl"});
       --local-size: var(--wui-icon-box-size-${this.size});
       --local-border: ${"wui-color-bg-125"===this.borderColor?"2px":"1px"} solid ${this.border?`var(--${this.borderColor})`:"transparent"}
   `,a2` <wui-icon color=${this.iconColor} size=${f} name=${this.icon}></wui-icon> `}};oH.styles=[or,oa,oW],Xt([C()],oH.prototype,"size",void 0),Xt([C()],oH.prototype,"backgroundColor",void 0),Xt([C()],oH.prototype,"iconColor",void 0),Xt([C()],oH.prototype,"iconSize",void 0),Xt([C()],oH.prototype,"background",void 0),Xt([C({type:Boolean})],oH.prototype,"border",void 0),Xt([C()],oH.prototype,"borderColor",void 0),Xt([C()],oH.prototype,"icon",void 0),oH=Xt([F("wui-icon-box")],oH);var oF=te`
  :host {
    display: block;
    width: var(--local-width);
    height: var(--local-height);
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    border-radius: inherit;
  }
`,Ns=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let oV=class extends V{constructor(){super(...arguments),this.src="./path/to/image.jpg",this.alt="Image",this.size=void 0}render(){return this.style.cssText=`
      --local-width: ${this.size?`var(--wui-icon-size-${this.size});`:"100%"};
      --local-height: ${this.size?`var(--wui-icon-size-${this.size});`:"100%"};
      `,a2`<img src=${this.src} alt=${this.alt} @error=${this.handleImageError} />`}handleImageError(){this.dispatchEvent(new CustomEvent("onLoadError",{bubbles:!0,composed:!0}))}};oV.styles=[or,os,oF],Ns([C()],oV.prototype,"src",void 0),Ns([C()],oV.prototype,"alt",void 0),Ns([C()],oV.prototype,"size",void 0),oV=Ns([F("wui-image")],oV);var oZ=te`
  :host {
    position: relative;
    background-color: var(--wui-color-gray-glass-002);
    display: flex;
    justify-content: center;
    align-items: center;
    width: var(--local-size);
    height: var(--local-size);
    border-radius: inherit;
    border-radius: var(--local-border-radius);
  }

  :host > wui-flex {
    overflow: hidden;
    border-radius: inherit;
    border-radius: var(--local-border-radius);
  }

  :host::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: inherit;
    border: 1px solid var(--wui-color-gray-glass-010);
    pointer-events: none;
  }

  :host([name='Extension'])::after {
    border: 1px solid var(--wui-color-accent-glass-010);
  }

  :host([data-wallet-icon='allWallets']) {
    background-color: var(--wui-all-wallets-bg-100);
  }

  :host([data-wallet-icon='allWallets'])::after {
    border: 1px solid var(--wui-color-accent-glass-010);
  }

  wui-icon[data-parent-size='inherit'] {
    width: 75%;
    height: 75%;
    align-items: center;
  }

  wui-icon[data-parent-size='sm'] {
    width: 18px;
    height: 18px;
  }

  wui-icon[data-parent-size='md'] {
    width: 24px;
    height: 24px;
  }

  wui-icon[data-parent-size='lg'] {
    width: 42px;
    height: 42px;
  }

  wui-icon[data-parent-size='full'] {
    width: 100%;
    height: 100%;
  }

  :host > wui-icon-box {
    position: absolute;
    overflow: hidden;
    right: -1px;
    bottom: -2px;
    z-index: 1;
    border: 2px solid var(--wui-color-bg-150, #1e1f1f);
    padding: 1px;
  }
`,jr=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let oq=class extends V{constructor(){super(...arguments),this.size="md",this.name="",this.installed=!1,this.badgeSize="xs"}render(){let f="xxs";return f="lg"===this.size?"m":"md"===this.size?"xs":"xxs",this.style.cssText=`
       --local-border-radius: var(--wui-border-radius-${f});
       --local-size: var(--wui-wallet-image-size-${this.size});
   `,this.walletIcon&&(this.dataset.walletIcon=this.walletIcon),a2`
      <wui-flex justifyContent="center" alignItems="center"> ${this.templateVisual()} </wui-flex>
    `}templateVisual(){return this.imageSrc?a2`<wui-image src=${this.imageSrc} alt=${this.name}></wui-image>`:this.walletIcon?a2`<wui-icon
        data-parent-size="md"
        size="md"
        color="inherit"
        name=${this.walletIcon}
      ></wui-icon>`:a2`<wui-icon
      data-parent-size=${this.size}
      size="inherit"
      color="inherit"
      name="walletPlaceholder"
    ></wui-icon>`}};oq.styles=[oa,or,oZ],jr([C()],oq.prototype,"size",void 0),jr([C()],oq.prototype,"name",void 0),jr([C()],oq.prototype,"imageSrc",void 0),jr([C()],oq.prototype,"walletIcon",void 0),jr([C({type:Boolean})],oq.prototype,"installed",void 0),jr([C()],oq.prototype,"badgeSize",void 0),oq=jr([F("wui-wallet-image")],oq);var oG=te`
  :host {
    position: relative;
    border-radius: var(--wui-border-radius-xxs);
    width: 40px;
    height: 40px;
    overflow: hidden;
    background: var(--wui-color-gray-glass-002);
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--wui-spacing-4xs);
    padding: 3.75px !important;
  }

  :host::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: inherit;
    border: 1px solid var(--wui-color-gray-glass-010);
    pointer-events: none;
  }

  :host > wui-wallet-image {
    width: 14px;
    height: 14px;
    border-radius: var(--wui-border-radius-5xs);
  }

  :host > wui-flex {
    padding: 2px;
    position: fixed;
    overflow: hidden;
    left: 34px;
    bottom: 8px;
    background: var(--dark-background-150, #1e1f1f);
    border-radius: 50%;
    z-index: 2;
    display: flex;
  }
`,Uu=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let oK=class extends V{constructor(){super(...arguments),this.walletImages=[]}render(){let f=this.walletImages.length<4;return a2`${this.walletImages.slice(0,4).map(({src:f,walletName:w})=>a2`
            <wui-wallet-image
              size="inherit"
              imageSrc=${f}
              name=${re(w)}
            ></wui-wallet-image>
          `)}
      ${f?[...Array(4-this.walletImages.length)].map(()=>a2` <wui-wallet-image size="inherit" name=""></wui-wallet-image>`):null}
      <wui-flex>
        <wui-icon-box
          size="xxs"
          iconSize="xxs"
          iconcolor="success-100"
          backgroundcolor="success-100"
          icon="checkmark"
          background="opaque"
        ></wui-icon-box>
      </wui-flex>`}};oK.styles=[or,oG],Uu([C({type:Array})],oK.prototype,"walletImages",void 0),oK=Uu([F("wui-all-wallets-image")],oK);var oY=te`
  :host {
    display: flex;
    justify-content: center;
    align-items: center;
    height: var(--wui-spacing-m);
    padding: 0 var(--wui-spacing-3xs) !important;
    border-radius: var(--wui-border-radius-5xs);
    transition:
      border-radius var(--wui-duration-lg) var(--wui-ease-out-power-1),
      background-color var(--wui-duration-lg) var(--wui-ease-out-power-1);
    will-change: border-radius, background-color;
  }

  :host > wui-text {
    transform: translateY(5%);
  }

  :host([data-variant='main']) {
    background-color: var(--wui-color-accent-glass-015);
    color: var(--wui-color-accent-100);
  }

  :host([data-variant='shade']) {
    background-color: var(--wui-color-gray-glass-010);
    color: var(--wui-color-fg-200);
  }

  :host([data-variant='success']) {
    background-color: var(--wui-icon-box-bg-success-100);
    color: var(--wui-color-success-100);
  }

  :host([data-variant='error']) {
    background-color: var(--wui-icon-box-bg-error-100);
    color: var(--wui-color-error-100);
  }

  :host([data-size='lg']) {
    padding: 11px 5px !important;
  }

  :host([data-size='lg']) > wui-text {
    transform: translateY(2%);
  }
`,wc=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let oJ=class extends V{constructor(){super(...arguments),this.variant="main",this.size="lg"}render(){this.dataset.variant=this.variant,this.dataset.size=this.size;let f="md"===this.size?"mini-700":"micro-700";return a2`
      <wui-text data-variant=${this.variant} variant=${f} color="inherit">
        <slot></slot>
      </wui-text>
    `}};oJ.styles=[or,oY],wc([C()],oJ.prototype,"variant",void 0),wc([C()],oJ.prototype,"size",void 0),oJ=wc([F("wui-tag")],oJ);var oX=te`
  button {
    column-gap: var(--wui-spacing-s);
    padding: 7px var(--wui-spacing-l) 7px var(--wui-spacing-xs);
    width: 100%;
    background-color: var(--wui-color-gray-glass-002);
    border-radius: var(--wui-border-radius-xs);
    color: var(--wui-color-fg-100);
  }

  button > wui-text:nth-child(2) {
    display: flex;
    flex: 1;
  }

  button:disabled {
    background-color: var(--wui-color-gray-glass-015);
    color: var(--wui-color-gray-glass-015);
  }

  button:disabled > wui-tag {
    background-color: var(--wui-color-gray-glass-010);
    color: var(--wui-color-fg-300);
  }

  wui-icon {
    color: var(--wui-color-fg-200) !important;
  }
`,tt=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let oQ=class extends V{constructor(){super(...arguments),this.walletImages=[],this.imageSrc="",this.name="",this.tabIdx=void 0,this.installed=!1,this.disabled=!1,this.showAllWallets=!1,this.loading=!1,this.loadingSpinnerColor="accent-100"}render(){return a2`
      <button ?disabled=${this.disabled} tabindex=${re(this.tabIdx)}>
        ${this.templateAllWallets()} ${this.templateWalletImage()}
        <wui-text variant="paragraph-500" color="inherit">${this.name}</wui-text>
        ${this.templateStatus()}
      </button>
    `}templateAllWallets(){return this.showAllWallets&&this.imageSrc?a2` <wui-all-wallets-image .imageeSrc=${this.imageSrc}> </wui-all-wallets-image> `:this.showAllWallets&&this.walletIcon?a2` <wui-wallet-image .walletIcon=${this.walletIcon} size="sm"> </wui-wallet-image> `:null}templateWalletImage(){return!this.showAllWallets&&this.imageSrc?a2`<wui-wallet-image
        size="sm"
        imageSrc=${this.imageSrc}
        name=${this.name}
        .installed=${this.installed}
      ></wui-wallet-image>`:this.showAllWallets||this.imageSrc?null:a2`<wui-wallet-image size="sm" name=${this.name}></wui-wallet-image>`}templateStatus(){return this.loading?a2`<wui-loading-spinner
        size="lg"
        color=${this.loadingSpinnerColor}
      ></wui-loading-spinner>`:this.tagLabel&&this.tagVariant?a2`<wui-tag variant=${this.tagVariant}>${this.tagLabel}</wui-tag>`:this.icon?a2`<wui-icon color="inherit" size="sm" name=${this.icon}></wui-icon>`:null}};oQ.styles=[or,oa,oX],tt([C({type:Array})],oQ.prototype,"walletImages",void 0),tt([C()],oQ.prototype,"imageSrc",void 0),tt([C()],oQ.prototype,"name",void 0),tt([C()],oQ.prototype,"tagLabel",void 0),tt([C()],oQ.prototype,"tagVariant",void 0),tt([C()],oQ.prototype,"icon",void 0),tt([C()],oQ.prototype,"walletIcon",void 0),tt([C()],oQ.prototype,"tabIdx",void 0),tt([C({type:Boolean})],oQ.prototype,"installed",void 0),tt([C({type:Boolean})],oQ.prototype,"disabled",void 0),tt([C({type:Boolean})],oQ.prototype,"showAllWallets",void 0),tt([C({type:Boolean})],oQ.prototype,"loading",void 0),tt([C({type:String})],oQ.prototype,"loadingSpinnerColor",void 0),oQ=tt([F("wui-list-wallet")],oQ);var _i=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let o0=class extends V{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=tz.state.connectors,this.count=tP.state.count,this.isFetchingRecommendedWallets=tP.state.isFetchingRecommendedWallets,this.unsubscribe.push(tz.subscribeKey("connectors",f=>this.connectors=f),tP.subscribeKey("count",f=>this.count=f),tP.subscribeKey("isFetchingRecommendedWallets",f=>this.isFetchingRecommendedWallets=f))}disconnectedCallback(){this.unsubscribe.forEach(f=>f())}render(){let f=this.connectors.find(f=>"walletConnect"===f.id),{allWallets:w}=ty.state;if(!f||"HIDE"===w||"ONLY_MOBILE"===w&&!ts.isMobile())return null;let b=tP.state.featured.length,k=this.count+b,A=k<10?k:10*Math.floor(k/10),N=A<k?`${A}+`:`${A}`;return a2`
      <wui-list-wallet
        name="All Wallets"
        walletIcon="allWallets"
        showAllWallets
        @click=${this.onAllWallets.bind(this)}
        tagLabel=${N}
        tagVariant="shade"
        data-testid="all-wallets"
        tabIdx=${re(this.tabIdx)}
        .loading=${this.isFetchingRecommendedWallets}
        loadingSpinnerColor=${this.isFetchingRecommendedWallets?"fg-300":"accent-100"}
      ></wui-list-wallet>
    `}onAllWallets(){tI.sendEvent({type:"track",event:"CLICK_ALL_WALLETS"}),t$.push("AllWallets")}};_i([C()],o0.prototype,"tabIdx",void 0),_i([H()],o0.prototype,"connectors",void 0),_i([H()],o0.prototype,"count",void 0),_i([H()],o0.prototype,"isFetchingRecommendedWallets",void 0),o0=_i([F("w3m-all-wallets-widget")],o0);var mc=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let o3=class extends V{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=tz.state.connectors,this.unsubscribe.push(tz.subscribeKey("connectors",f=>this.connectors=f))}disconnectedCallback(){this.unsubscribe.forEach(f=>f())}render(){let f=this.connectors.filter(f=>"ANNOUNCED"===f.type);return f?.length?a2`
      <wui-flex flexDirection="column" gap="xs">
        ${f.filter(ay.showConnector).map(f=>a2`
              <wui-list-wallet
                imageSrc=${re(tm.getConnectorImage(f))}
                name=${f.name??"Unknown"}
                @click=${()=>this.onConnector(f)}
                tagVariant="success"
                tagLabel="installed"
                data-testid=${`wallet-selector-${f.id}`}
                .installed=${!0}
                tabIdx=${re(this.tabIdx)}
              >
              </wui-list-wallet>
            `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnector(f){"walletConnect"===f.id?ts.isMobile()?t$.push("AllWallets"):t$.push("ConnectingWalletConnect"):t$.push("ConnectingExternal",{connector:f})}};mc([C()],o3.prototype,"tabIdx",void 0),mc([H()],o3.prototype,"connectors",void 0),o3=mc([F("w3m-connect-announced-widget")],o3);var Os=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let o5=class extends V{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=tz.state.connectors,this.loading=!1,this.unsubscribe.push(tz.subscribeKey("connectors",f=>this.connectors=f)),ts.isTelegram()&&ts.isIos()&&(this.loading=!tG.state.wcUri,this.unsubscribe.push(tG.subscribeKey("wcUri",f=>this.loading=!f)))}disconnectedCallback(){this.unsubscribe.forEach(f=>f())}render(){let{customWallets:f}=ty.state;if(!f?.length)return this.style.cssText="display: none",null;let w=this.filterOutDuplicateWallets(f);return a2`<wui-flex flexDirection="column" gap="xs">
      ${w.map(f=>a2`
          <wui-list-wallet
            imageSrc=${re(tm.getWalletImage(f))}
            name=${f.name??"Unknown"}
            @click=${()=>this.onConnectWallet(f)}
            data-testid=${`wallet-selector-${f.id}`}
            tabIdx=${re(this.tabIdx)}
            ?loading=${this.loading}
          >
          </wui-list-wallet>
        `)}
    </wui-flex>`}filterOutDuplicateWallets(f){let w=tn.getRecentWallets(),b=this.connectors.map(f=>f.info?.rdns).filter(Boolean),k=w.map(f=>f.rdns).filter(Boolean),A=b.concat(k);if(A.includes("io.metamask.mobile")&&ts.isMobile()){let f=A.indexOf("io.metamask.mobile");A[f]="io.metamask"}return f.filter(f=>!A.includes(String(f?.rdns)))}onConnectWallet(f){this.loading||t$.push("ConnectingWalletConnect",{wallet:f})}};Os([C()],o5.prototype,"tabIdx",void 0),Os([H()],o5.prototype,"connectors",void 0),Os([H()],o5.prototype,"loading",void 0),o5=Os([F("w3m-connect-custom-widget")],o5);var bc=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let o4=class extends V{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=tz.state.connectors,this.unsubscribe.push(tz.subscribeKey("connectors",f=>this.connectors=f))}disconnectedCallback(){this.unsubscribe.forEach(f=>f())}render(){let f=this.connectors.filter(f=>"EXTERNAL"===f.type).filter(ay.showConnector).filter(f=>f.id!==eX.CONNECTOR_ID.COINBASE_SDK);return f?.length?a2`
      <wui-flex flexDirection="column" gap="xs">
        ${f.map(f=>a2`
            <wui-list-wallet
              imageSrc=${re(tm.getConnectorImage(f))}
              .installed=${!0}
              name=${f.name??"Unknown"}
              data-testid=${`wallet-selector-external-${f.id}`}
              @click=${()=>this.onConnector(f)}
              tabIdx=${re(this.tabIdx)}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnector(f){t$.push("ConnectingExternal",{connector:f})}};bc([C()],o4.prototype,"tabIdx",void 0),bc([H()],o4.prototype,"connectors",void 0),o4=bc([F("w3m-connect-external-widget")],o4);var vc=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let o6=class extends V{constructor(){super(...arguments),this.tabIdx=void 0,this.wallets=[]}render(){return this.wallets.length?a2`
      <wui-flex flexDirection="column" gap="xs">
        ${this.wallets.map(f=>a2`
            <wui-list-wallet
              data-testid=${`wallet-selector-featured-${f.id}`}
              imageSrc=${re(tm.getWalletImage(f))}
              name=${f.name??"Unknown"}
              @click=${()=>this.onConnectWallet(f)}
              tabIdx=${re(this.tabIdx)}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnectWallet(f){tz.selectWalletConnector(f)}};vc([C()],o6.prototype,"tabIdx",void 0),vc([C()],o6.prototype,"wallets",void 0),o6=vc([F("w3m-connect-featured-widget")],o6);var Cc=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let o8=class extends V{constructor(){super(...arguments),this.tabIdx=void 0,this.connectors=[]}render(){let f=this.connectors;return f?.length&&(1!==f.length||f[0]?.name!=="Browser Wallet"||ts.isMobile())?a2`
      <wui-flex flexDirection="column" gap="xs">
        ${f.map(f=>{let w=f.info?.rdns;return ts.isMobile()||"Browser Wallet"!==f.name?w||tG.checkInstalled()?ay.showConnector(f)?a2`
            <wui-list-wallet
              imageSrc=${re(tm.getConnectorImage(f))}
              .installed=${!0}
              name=${f.name??"Unknown"}
              tagVariant="success"
              tagLabel="installed"
              data-testid=${`wallet-selector-${f.id}`}
              @click=${()=>this.onConnector(f)}
              tabIdx=${re(this.tabIdx)}
            >
            </wui-list-wallet>
          `:null:(this.style.cssText="display: none",null):null})}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnector(f){tz.setActiveConnector(f),t$.push("ConnectingExternal",{connector:f})}};Cc([C()],o8.prototype,"tabIdx",void 0),Cc([C()],o8.prototype,"connectors",void 0),o8=Cc([F("w3m-connect-injected-widget")],o8);var yc=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let o7=class extends V{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=tz.state.connectors,this.unsubscribe.push(tz.subscribeKey("connectors",f=>this.connectors=f))}disconnectedCallback(){this.unsubscribe.forEach(f=>f())}render(){let f=this.connectors.filter(f=>"MULTI_CHAIN"===f.type&&"WalletConnect"!==f.name);return f?.length?a2`
      <wui-flex flexDirection="column" gap="xs">
        ${f.map(f=>a2`
            <wui-list-wallet
              imageSrc=${re(tm.getConnectorImage(f))}
              .installed=${!0}
              name=${f.name??"Unknown"}
              tagVariant="shade"
              tagLabel="multichain"
              data-testid=${`wallet-selector-${f.id}`}
              @click=${()=>this.onConnector(f)}
              tabIdx=${re(this.tabIdx)}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnector(f){tz.setActiveConnector(f),t$.push("ConnectingMultiChain")}};yc([C()],o7.prototype,"tabIdx",void 0),yc([H()],o7.prototype,"connectors",void 0),o7=yc([F("w3m-connect-multi-chain-widget")],o7);var Ls=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let o9=class extends V{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=tz.state.connectors,this.loading=!1,this.unsubscribe.push(tz.subscribeKey("connectors",f=>this.connectors=f)),ts.isTelegram()&&ts.isIos()&&(this.loading=!tG.state.wcUri,this.unsubscribe.push(tG.subscribeKey("wcUri",f=>this.loading=!f)))}render(){let f=tn.getRecentWallets().filter(f=>!ab.isExcluded(f)).filter(f=>!this.hasWalletConnector(f)).filter(f=>this.isWalletCompatibleWithCurrentChain(f));return f.length?a2`
      <wui-flex flexDirection="column" gap="xs">
        ${f.map(f=>a2`
            <wui-list-wallet
              imageSrc=${re(tm.getWalletImage(f))}
              name=${f.name??"Unknown"}
              @click=${()=>this.onConnectWallet(f)}
              tagLabel="recent"
              tagVariant="shade"
              tabIdx=${re(this.tabIdx)}
              ?loading=${this.loading}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnectWallet(f){this.loading||tz.selectWalletConnector(f)}hasWalletConnector(f){return this.connectors.some(w=>w.id===f.id||w.name===f.name)}isWalletCompatibleWithCurrentChain(f){let w=iM.state.activeChain;return!w||!f.chains||f.chains.some(f=>{let b=f.split(":")[0];return w===b})}};Ls([C()],o9.prototype,"tabIdx",void 0),Ls([H()],o9.prototype,"connectors",void 0),Ls([H()],o9.prototype,"loading",void 0),o9=Ls([F("w3m-connect-recent-widget")],o9);var Us=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let ne=class extends V{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.wallets=[],this.loading=!1,ts.isTelegram()&&ts.isIos()&&(this.loading=!tG.state.wcUri,this.unsubscribe.push(tG.subscribeKey("wcUri",f=>this.loading=!f)))}render(){let{connectors:f}=tz.state,{customWallets:w,featuredWalletIds:b}=ty.state,k=tn.getRecentWallets(),A=f.find(f=>"walletConnect"===f.id),N=f.filter(f=>"INJECTED"===f.type||"ANNOUNCED"===f.type||"MULTI_CHAIN"===f.type).filter(f=>"Browser Wallet"!==f.name);if(!A)return null;if(b||w||!this.wallets.length)return this.style.cssText="display: none",null;let I=N.length+k.length,S=ab.filterOutDuplicateWallets(this.wallets).slice(0,Math.max(0,2-I));return S.length?a2`
      <wui-flex flexDirection="column" gap="xs">
        ${S.map(f=>a2`
            <wui-list-wallet
              imageSrc=${re(tm.getWalletImage(f))}
              name=${f?.name??"Unknown"}
              @click=${()=>this.onConnectWallet(f)}
              tabIdx=${re(this.tabIdx)}
              ?loading=${this.loading}
            >
            </wui-list-wallet>
          `)}
      </wui-flex>
    `:(this.style.cssText="display: none",null)}onConnectWallet(f){if(this.loading)return;let w=tz.getConnector(f.id,f.rdns);w?t$.push("ConnectingExternal",{connector:w}):t$.push("ConnectingWalletConnect",{wallet:f})}};Us([C()],ne.prototype,"tabIdx",void 0),Us([C()],ne.prototype,"wallets",void 0),Us([H()],ne.prototype,"loading",void 0),ne=Us([F("w3m-connect-recommended-widget")],ne);var Ms=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let nr=class extends V{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=tz.state.connectors,this.connectorImages=tu.state.connectorImages,this.unsubscribe.push(tz.subscribeKey("connectors",f=>this.connectors=f),tu.subscribeKey("connectorImages",f=>this.connectorImages=f))}disconnectedCallback(){this.unsubscribe.forEach(f=>f())}render(){if(ts.isMobile())return this.style.cssText="display: none",null;let f=this.connectors.find(f=>"walletConnect"===f.id);if(!f)return this.style.cssText="display: none",null;let w=f.imageUrl||this.connectorImages[f?.imageId??""];return a2`
      <wui-list-wallet
        imageSrc=${re(w)}
        name=${f.name??"Unknown"}
        @click=${()=>this.onConnector(f)}
        tagLabel="qr code"
        tagVariant="main"
        tabIdx=${re(this.tabIdx)}
        data-testid="wallet-selector-walletconnect"
      >
      </wui-list-wallet>
    `}onConnector(f){tz.setActiveConnector(f),t$.push("ConnectingWalletConnect")}};Ms([C()],nr.prototype,"tabIdx",void 0),Ms([H()],nr.prototype,"connectors",void 0),Ms([H()],nr.prototype,"connectorImages",void 0),nr=Ms([F("w3m-connect-walletconnect-widget")],nr);var na=te`
  :host {
    margin-top: var(--wui-spacing-3xs);
  }
  wui-separator {
    margin: var(--wui-spacing-m) calc(var(--wui-spacing-m) * -1) var(--wui-spacing-xs)
      calc(var(--wui-spacing-m) * -1);
    width: calc(100% + var(--wui-spacing-s) * 2);
  }
`,Oi=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let nn=class extends V{constructor(){super(),this.unsubscribe=[],this.tabIdx=void 0,this.connectors=tz.state.connectors,this.recommended=tP.state.recommended,this.featured=tP.state.featured,this.unsubscribe.push(tz.subscribeKey("connectors",f=>this.connectors=f),tP.subscribeKey("recommended",f=>this.recommended=f),tP.subscribeKey("featured",f=>this.featured=f))}disconnectedCallback(){this.unsubscribe.forEach(f=>f())}render(){return a2`
      <wui-flex flexDirection="column" gap="xs"> ${this.connectorListTemplate()} </wui-flex>
    `}connectorListTemplate(){let{custom:f,recent:w,announced:b,injected:k,multiChain:A,recommended:N,featured:I,external:S}=ay.getConnectorsByType(this.connectors,this.recommended,this.featured);return ay.getConnectorTypeOrder({custom:f,recent:w,announced:b,injected:k,multiChain:A,recommended:N,featured:I,external:S}).map(f=>{switch(f){case"injected":return a2`
            ${A.length?a2`<w3m-connect-multi-chain-widget
                  tabIdx=${re(this.tabIdx)}
                ></w3m-connect-multi-chain-widget>`:null}
            ${b.length?a2`<w3m-connect-announced-widget
                  tabIdx=${re(this.tabIdx)}
                ></w3m-connect-announced-widget>`:null}
            ${k.length?a2`<w3m-connect-injected-widget
                  .connectors=${k}
                  tabIdx=${re(this.tabIdx)}
                ></w3m-connect-injected-widget>`:null}
          `;case"walletConnect":return a2`<w3m-connect-walletconnect-widget
            tabIdx=${re(this.tabIdx)}
          ></w3m-connect-walletconnect-widget>`;case"recent":return a2`<w3m-connect-recent-widget
            tabIdx=${re(this.tabIdx)}
          ></w3m-connect-recent-widget>`;case"featured":return a2`<w3m-connect-featured-widget
            .wallets=${I}
            tabIdx=${re(this.tabIdx)}
          ></w3m-connect-featured-widget>`;case"custom":return a2`<w3m-connect-custom-widget
            tabIdx=${re(this.tabIdx)}
          ></w3m-connect-custom-widget>`;case"external":return a2`<w3m-connect-external-widget
            tabIdx=${re(this.tabIdx)}
          ></w3m-connect-external-widget>`;case"recommended":return a2`<w3m-connect-recommended-widget
            .wallets=${N}
            tabIdx=${re(this.tabIdx)}
          ></w3m-connect-recommended-widget>`;default:return console.warn(`Unknown connector type: ${f}`),null}})}};nn.styles=na,Oi([C()],nn.prototype,"tabIdx",void 0),Oi([H()],nn.prototype,"connectors",void 0),Oi([H()],nn.prototype,"recommended",void 0),Oi([H()],nn.prototype,"featured",void 0),nn=Oi([F("w3m-connector-list")],nn);var ns=te`
  :host {
    display: inline-flex;
    background-color: var(--wui-color-gray-glass-002);
    border-radius: var(--wui-border-radius-3xl);
    padding: var(--wui-spacing-3xs);
    position: relative;
    height: 36px;
    min-height: 36px;
    overflow: hidden;
  }

  :host::before {
    content: '';
    position: absolute;
    pointer-events: none;
    top: 4px;
    left: 4px;
    display: block;
    width: var(--local-tab-width);
    height: 28px;
    border-radius: var(--wui-border-radius-3xl);
    background-color: var(--wui-color-gray-glass-002);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-002);
    transform: translateX(calc(var(--local-tab) * var(--local-tab-width)));
    transition: transform var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: background-color, opacity;
  }

  :host([data-type='flex'])::before {
    left: 3px;
    transform: translateX(calc((var(--local-tab) * 34px) + (var(--local-tab) * 4px)));
  }

  :host([data-type='flex']) {
    display: flex;
    padding: 0px 0px 0px 12px;
    gap: 4px;
  }

  :host([data-type='flex']) > button > wui-text {
    position: absolute;
    left: 18px;
    opacity: 0;
  }

  button[data-active='true'] > wui-icon,
  button[data-active='true'] > wui-text {
    color: var(--wui-color-fg-100);
  }

  button[data-active='false'] > wui-icon,
  button[data-active='false'] > wui-text {
    color: var(--wui-color-fg-200);
  }

  button[data-active='true']:disabled,
  button[data-active='false']:disabled {
    background-color: transparent;
    opacity: 0.5;
    cursor: not-allowed;
  }

  button[data-active='true']:disabled > wui-text {
    color: var(--wui-color-fg-200);
  }

  button[data-active='false']:disabled > wui-text {
    color: var(--wui-color-fg-300);
  }

  button > wui-icon,
  button > wui-text {
    pointer-events: none;
    transition: color var(--wui-e ase-out-power-1) var(--wui-duration-md);
    will-change: color;
  }

  button {
    width: var(--local-tab-width);
    transition: background-color var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: background-color;
  }

  :host([data-type='flex']) > button {
    width: 34px;
    position: relative;
    display: flex;
    justify-content: flex-start;
  }

  button:hover:enabled,
  button:active:enabled {
    background-color: transparent !important;
  }

  button:hover:enabled > wui-icon,
  button:active:enabled > wui-icon {
    transition: all var(--wui-ease-out-power-1) var(--wui-duration-lg);
    color: var(--wui-color-fg-125);
  }

  button:hover:enabled > wui-text,
  button:active:enabled > wui-text {
    transition: all var(--wui-ease-out-power-1) var(--wui-duration-lg);
    color: var(--wui-color-fg-125);
  }

  button {
    border-radius: var(--wui-border-radius-3xl);
  }
`,vr=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let nl=class extends V{constructor(){super(...arguments),this.tabs=[],this.onTabChange=()=>null,this.buttons=[],this.disabled=!1,this.localTabWidth="100px",this.activeTab=0,this.isDense=!1}render(){return this.isDense=this.tabs.length>3,this.style.cssText=`
      --local-tab: ${this.activeTab};
      --local-tab-width: ${this.localTabWidth};
    `,this.dataset.type=this.isDense?"flex":"block",this.tabs.map((f,w)=>{let b=w===this.activeTab;return a2`
        <button
          ?disabled=${this.disabled}
          @click=${()=>this.onTabClick(w)}
          data-active=${b}
          data-testid="tab-${f.label?.toLowerCase()}"
        >
          ${this.iconTemplate(f)}
          <wui-text variant="small-600" color="inherit"> ${f.label} </wui-text>
        </button>
      `})}firstUpdated(){this.shadowRoot&&this.isDense&&(this.buttons=[...this.shadowRoot.querySelectorAll("button")],setTimeout(()=>{this.animateTabs(0,!0)},0))}iconTemplate(f){return f.icon?a2`<wui-icon size="xs" color="inherit" name=${f.icon}></wui-icon>`:null}onTabClick(f){this.buttons&&this.animateTabs(f,!1),this.activeTab=f,this.onTabChange(f)}animateTabs(f,w){let b=this.buttons[this.activeTab],k=this.buttons[f],A=b?.querySelector("wui-text"),N=k?.querySelector("wui-text"),I=k?.getBoundingClientRect(),S=N?.getBoundingClientRect();b&&A&&!w&&f!==this.activeTab&&(A.animate([{opacity:0}],{duration:50,easing:"ease",fill:"forwards"}),b.animate([{width:"34px"}],{duration:500,easing:"ease",fill:"forwards"})),k&&I&&S&&N&&(f!==this.activeTab||w)&&(this.localTabWidth=`${Math.round(I.width+S.width)+6}px`,k.animate([{width:`${I.width+S.width}px`}],{duration:w?0:500,fill:"forwards",easing:"ease"}),N.animate([{opacity:1}],{duration:w?0:125,delay:w?0:200,fill:"forwards",easing:"ease"}))}};nl.styles=[or,oa,ns],vr([C({type:Array})],nl.prototype,"tabs",void 0),vr([C()],nl.prototype,"onTabChange",void 0),vr([C({type:Array})],nl.prototype,"buttons",void 0),vr([C({type:Boolean})],nl.prototype,"disabled",void 0),vr([C()],nl.prototype,"localTabWidth",void 0),vr([H()],nl.prototype,"activeTab",void 0),vr([H()],nl.prototype,"isDense",void 0),nl=vr([F("wui-tabs")],nl);var Ds=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let nc=class extends V{constructor(){super(),this.platformTabs=[],this.unsubscribe=[],this.platforms=[],this.onSelectPlatfrom=void 0,this.buffering=!1,this.unsubscribe.push(tG.subscribeKey("buffering",f=>this.buffering=f))}disconnectCallback(){this.unsubscribe.forEach(f=>f())}render(){let f=this.generateTabs();return a2`
      <wui-flex justifyContent="center" .padding=${["0","0","l","0"]}>
        <wui-tabs
          ?disabled=${this.buffering}
          .tabs=${f}
          .onTabChange=${this.onTabChange.bind(this)}
        ></wui-tabs>
      </wui-flex>
    `}generateTabs(){let f=this.platforms.map(f=>"browser"===f?{label:"Browser",icon:"extension",platform:"browser"}:"mobile"===f?{label:"Mobile",icon:"mobile",platform:"mobile"}:"qrcode"===f?{label:"Mobile",icon:"mobile",platform:"qrcode"}:"web"===f?{label:"Webapp",icon:"browser",platform:"web"}:"desktop"===f?{label:"Desktop",icon:"desktop",platform:"desktop"}:{label:"Browser",icon:"extension",platform:"unsupported"});return this.platformTabs=f.map(({platform:f})=>f),f}onTabChange(f){let w=this.platformTabs[f];w&&this.onSelectPlatfrom?.(w)}};Ds([C({type:Array})],nc.prototype,"platforms",void 0),Ds([C()],nc.prototype,"onSelectPlatfrom",void 0),Ds([H()],nc.prototype,"buffering",void 0),nc=Ds([F("w3m-connecting-header")],nc);var nu=te`
  :host {
    display: flex;
  }

  :host([data-size='sm']) > svg {
    width: 12px;
    height: 12px;
  }

  :host([data-size='md']) > svg {
    width: 16px;
    height: 16px;
  }

  :host([data-size='lg']) > svg {
    width: 24px;
    height: 24px;
  }

  :host([data-size='xl']) > svg {
    width: 32px;
    height: 32px;
  }

  svg {
    animation: rotate 2s linear infinite;
  }

  circle {
    fill: none;
    stroke: var(--local-color);
    stroke-width: 4px;
    stroke-dasharray: 1, 124;
    stroke-dashoffset: 0;
    stroke-linecap: round;
    animation: dash 1.5s ease-in-out infinite;
  }

  :host([data-size='md']) > svg > circle {
    stroke-width: 6px;
  }

  :host([data-size='sm']) > svg > circle {
    stroke-width: 8px;
  }

  @keyframes rotate {
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: 1, 124;
      stroke-dashoffset: 0;
    }

    50% {
      stroke-dasharray: 90, 124;
      stroke-dashoffset: -35;
    }

    100% {
      stroke-dashoffset: -125;
    }
  }
`,xc=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let ng=class extends V{constructor(){super(...arguments),this.color="accent-100",this.size="lg"}render(){return this.style.cssText=`--local-color: ${"inherit"===this.color?"inherit":`var(--wui-color-${this.color})`}`,this.dataset.size=this.size,a2`<svg viewBox="25 25 50 50">
      <circle r="20" cy="50" cx="50"></circle>
    </svg>`}};ng.styles=[or,nu],xc([C()],ng.prototype,"color",void 0),xc([C()],ng.prototype,"size",void 0),ng=xc([F("wui-loading-spinner")],ng);var nw=te`
  :host {
    width: var(--local-width);
    position: relative;
  }

  button {
    border: none;
    border-radius: var(--local-border-radius);
    width: var(--local-width);
    white-space: nowrap;
  }

  /* -- Sizes --------------------------------------------------- */
  button[data-size='md'] {
    padding: 8.2px var(--wui-spacing-l) 9px var(--wui-spacing-l);
    height: 36px;
  }

  button[data-size='md'][data-icon-left='true'][data-icon-right='false'] {
    padding: 8.2px var(--wui-spacing-l) 9px var(--wui-spacing-s);
  }

  button[data-size='md'][data-icon-right='true'][data-icon-left='false'] {
    padding: 8.2px var(--wui-spacing-s) 9px var(--wui-spacing-l);
  }

  button[data-size='lg'] {
    padding: var(--wui-spacing-m) var(--wui-spacing-2l);
    height: 48px;
  }

  /* -- Variants --------------------------------------------------------- */
  button[data-variant='main'] {
    background-color: var(--wui-color-accent-100);
    color: var(--wui-color-inverse-100);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  button[data-variant='inverse'] {
    background-color: var(--wui-color-inverse-100);
    color: var(--wui-color-inverse-000);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  button[data-variant='accent'] {
    background-color: var(--wui-color-accent-glass-010);
    color: var(--wui-color-accent-100);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-005);
  }

  button[data-variant='accent-error'] {
    background: var(--wui-color-error-glass-015);
    color: var(--wui-color-error-100);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-error-glass-010);
  }

  button[data-variant='accent-success'] {
    background: var(--wui-color-success-glass-015);
    color: var(--wui-color-success-100);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-success-glass-010);
  }

  button[data-variant='neutral'] {
    background: transparent;
    color: var(--wui-color-fg-100);
    border: none;
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-005);
  }

  /* -- Focus states --------------------------------------------------- */
  button[data-variant='main']:focus-visible:enabled {
    background-color: var(--wui-color-accent-090);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0 0 0 4px var(--wui-color-accent-glass-020);
  }
  button[data-variant='inverse']:focus-visible:enabled {
    background-color: var(--wui-color-inverse-100);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-gray-glass-010),
      0 0 0 4px var(--wui-color-accent-glass-020);
  }
  button[data-variant='accent']:focus-visible:enabled {
    background-color: var(--wui-color-accent-glass-010);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0 0 0 4px var(--wui-color-accent-glass-020);
  }
  button[data-variant='accent-error']:focus-visible:enabled {
    background: var(--wui-color-error-glass-015);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-error-100),
      0 0 0 4px var(--wui-color-error-glass-020);
  }
  button[data-variant='accent-success']:focus-visible:enabled {
    background: var(--wui-color-success-glass-015);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-success-100),
      0 0 0 4px var(--wui-color-success-glass-020);
  }
  button[data-variant='neutral']:focus-visible:enabled {
    background: var(--wui-color-gray-glass-005);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-gray-glass-010),
      0 0 0 4px var(--wui-color-gray-glass-002);
  }

  /* -- Hover & Active states ----------------------------------------------------------- */
  @media (hover: hover) and (pointer: fine) {
    button[data-variant='main']:hover:enabled {
      background-color: var(--wui-color-accent-090);
    }

    button[data-variant='main']:active:enabled {
      background-color: var(--wui-color-accent-080);
    }

    button[data-variant='accent']:hover:enabled {
      background-color: var(--wui-color-accent-glass-015);
    }

    button[data-variant='accent']:active:enabled {
      background-color: var(--wui-color-accent-glass-020);
    }

    button[data-variant='accent-error']:hover:enabled {
      background: var(--wui-color-error-glass-020);
      color: var(--wui-color-error-100);
    }

    button[data-variant='accent-error']:active:enabled {
      background: var(--wui-color-error-glass-030);
      color: var(--wui-color-error-100);
    }

    button[data-variant='accent-success']:hover:enabled {
      background: var(--wui-color-success-glass-020);
      color: var(--wui-color-success-100);
    }

    button[data-variant='accent-success']:active:enabled {
      background: var(--wui-color-success-glass-030);
      color: var(--wui-color-success-100);
    }

    button[data-variant='neutral']:hover:enabled {
      background: var(--wui-color-gray-glass-002);
    }

    button[data-variant='neutral']:active:enabled {
      background: var(--wui-color-gray-glass-005);
    }

    button[data-size='lg'][data-icon-left='true'][data-icon-right='false'] {
      padding-left: var(--wui-spacing-m);
    }

    button[data-size='lg'][data-icon-right='true'][data-icon-left='false'] {
      padding-right: var(--wui-spacing-m);
    }
  }

  /* -- Disabled state --------------------------------------------------- */
  button:disabled {
    background-color: var(--wui-color-gray-glass-002);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-002);
    color: var(--wui-color-gray-glass-020);
    cursor: not-allowed;
  }

  button > wui-text {
    transition: opacity var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: opacity;
    opacity: var(--local-opacity-100);
  }

  ::slotted(*) {
    transition: opacity var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: opacity;
    opacity: var(--local-opacity-100);
  }

  wui-loading-spinner {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    opacity: var(--local-opacity-000);
  }
`,Pt=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let nv={main:"inverse-100",inverse:"inverse-000",accent:"accent-100","accent-error":"error-100","accent-success":"success-100",neutral:"fg-100",disabled:"gray-glass-020"},nb={lg:"paragraph-600",md:"small-600"},ny={lg:"md",md:"md"},nC=class extends V{constructor(){super(...arguments),this.size="lg",this.disabled=!1,this.fullWidth=!1,this.loading=!1,this.variant="main",this.hasIconLeft=!1,this.hasIconRight=!1,this.borderRadius="m"}render(){this.style.cssText=`
    --local-width: ${this.fullWidth?"100%":"auto"};
    --local-opacity-100: ${this.loading?0:1};
    --local-opacity-000: ${this.loading?1:0};
    --local-border-radius: var(--wui-border-radius-${this.borderRadius});
    `;let f=this.textVariant??nb[this.size];return a2`
      <button
        data-variant=${this.variant}
        data-icon-left=${this.hasIconLeft}
        data-icon-right=${this.hasIconRight}
        data-size=${this.size}
        ?disabled=${this.disabled}
      >
        ${this.loadingTemplate()}
        <slot name="iconLeft" @slotchange=${()=>this.handleSlotLeftChange()}></slot>
        <wui-text variant=${f} color="inherit">
          <slot></slot>
        </wui-text>
        <slot name="iconRight" @slotchange=${()=>this.handleSlotRightChange()}></slot>
      </button>
    `}handleSlotLeftChange(){this.hasIconLeft=!0}handleSlotRightChange(){this.hasIconRight=!0}loadingTemplate(){if(this.loading){let f=ny[this.size],w=this.disabled?nv.disabled:nv[this.variant];return a2`<wui-loading-spinner color=${w} size=${f}></wui-loading-spinner>`}return a2``}};nC.styles=[or,oa,nw],Pt([C()],nC.prototype,"size",void 0),Pt([C({type:Boolean})],nC.prototype,"disabled",void 0),Pt([C({type:Boolean})],nC.prototype,"fullWidth",void 0),Pt([C({type:Boolean})],nC.prototype,"loading",void 0),Pt([C()],nC.prototype,"variant",void 0),Pt([C({type:Boolean})],nC.prototype,"hasIconLeft",void 0),Pt([C({type:Boolean})],nC.prototype,"hasIconRight",void 0),Pt([C()],nC.prototype,"borderRadius",void 0),Pt([C()],nC.prototype,"textVariant",void 0),nC=Pt([F("wui-button")],nC);var nx=te`
  button {
    padding: var(--wui-spacing-4xs) var(--wui-spacing-xxs);
    border-radius: var(--wui-border-radius-3xs);
    background-color: transparent;
    color: var(--wui-color-accent-100);
  }

  button:disabled {
    background-color: transparent;
    color: var(--wui-color-gray-glass-015);
  }

  button:hover {
    background-color: var(--wui-color-gray-glass-005);
  }
`,zs=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let nE=class extends V{constructor(){super(...arguments),this.tabIdx=void 0,this.disabled=!1,this.color="inherit"}render(){return a2`
      <button ?disabled=${this.disabled} tabindex=${re(this.tabIdx)}>
        <slot name="iconLeft"></slot>
        <wui-text variant="small-600" color=${this.color}>
          <slot></slot>
        </wui-text>
        <slot name="iconRight"></slot>
      </button>
    `}};nE.styles=[or,oa,nx],zs([C()],nE.prototype,"tabIdx",void 0),zs([C({type:Boolean})],nE.prototype,"disabled",void 0),zs([C()],nE.prototype,"color",void 0),nE=zs([F("wui-link")],nE);var nk=te`
  :host {
    display: block;
    width: var(--wui-box-size-md);
    height: var(--wui-box-size-md);
  }

  svg {
    width: var(--wui-box-size-md);
    height: var(--wui-box-size-md);
  }

  rect {
    fill: none;
    stroke: var(--wui-color-accent-100);
    stroke-width: 4px;
    stroke-linecap: round;
    animation: dash 1s linear infinite;
  }

  @keyframes dash {
    to {
      stroke-dashoffset: 0px;
    }
  }
`,Du=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let nA=class extends V{constructor(){super(...arguments),this.radius=36}render(){return this.svgLoaderTemplate()}svgLoaderTemplate(){let f=this.radius>50?50:this.radius,w=36-f;return a2`
      <svg viewBox="0 0 110 110" width="110" height="110">
        <rect
          x="2"
          y="2"
          width="106"
          height="106"
          rx=${f}
          stroke-dasharray="${116+w} ${245+w}"
          stroke-dashoffset=${360+1.75*w}
        />
      </svg>
    `}};nA.styles=[or,nk],Du([C({type:Number})],nA.prototype,"radius",void 0),nA=Du([F("wui-loading-thumbnail")],nA);var nN=te`
  button {
    border: none;
    border-radius: var(--wui-border-radius-3xl);
  }

  button[data-variant='main'] {
    background-color: var(--wui-color-accent-100);
    color: var(--wui-color-inverse-100);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  button[data-variant='accent'] {
    background-color: var(--wui-color-accent-glass-010);
    color: var(--wui-color-accent-100);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-005);
  }

  button[data-variant='gray'] {
    background-color: transparent;
    color: var(--wui-color-fg-200);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  button[data-variant='shade'] {
    background-color: transparent;
    color: var(--wui-color-accent-100);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  button[data-size='sm'] {
    height: 32px;
    padding: 0 var(--wui-spacing-s);
  }

  button[data-size='md'] {
    height: 40px;
    padding: 0 var(--wui-spacing-l);
  }

  button[data-size='sm'] > wui-image {
    width: 16px;
    height: 16px;
  }

  button[data-size='md'] > wui-image {
    width: 24px;
    height: 24px;
  }

  button[data-size='sm'] > wui-icon {
    width: 12px;
    height: 12px;
  }

  button[data-size='md'] > wui-icon {
    width: 14px;
    height: 14px;
  }

  wui-image {
    border-radius: var(--wui-border-radius-3xl);
    overflow: hidden;
  }

  button.disabled > wui-icon,
  button.disabled > wui-image {
    filter: grayscale(1);
  }

  button[data-variant='main'] > wui-image {
    box-shadow: inset 0 0 0 1px var(--wui-color-accent-090);
  }

  button[data-variant='shade'] > wui-image,
  button[data-variant='gray'] > wui-image {
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-010);
  }

  @media (hover: hover) and (pointer: fine) {
    button[data-variant='main']:focus-visible {
      background-color: var(--wui-color-accent-090);
    }

    button[data-variant='main']:hover:enabled {
      background-color: var(--wui-color-accent-090);
    }

    button[data-variant='main']:active:enabled {
      background-color: var(--wui-color-accent-080);
    }

    button[data-variant='accent']:hover:enabled {
      background-color: var(--wui-color-accent-glass-015);
    }

    button[data-variant='accent']:active:enabled {
      background-color: var(--wui-color-accent-glass-020);
    }

    button[data-variant='shade']:focus-visible,
    button[data-variant='gray']:focus-visible,
    button[data-variant='shade']:hover,
    button[data-variant='gray']:hover {
      background-color: var(--wui-color-gray-glass-002);
    }

    button[data-variant='gray']:active,
    button[data-variant='shade']:active {
      background-color: var(--wui-color-gray-glass-005);
    }
  }

  button.disabled {
    color: var(--wui-color-gray-glass-020);
    background-color: var(--wui-color-gray-glass-002);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-002);
    pointer-events: none;
  }
`,Hr=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let nI=class extends V{constructor(){super(...arguments),this.variant="accent",this.imageSrc="",this.disabled=!1,this.icon="externalLink",this.size="md",this.text=""}render(){let f="sm"===this.size?"small-600":"paragraph-600";return a2`
      <button
        class=${this.disabled?"disabled":""}
        data-variant=${this.variant}
        data-size=${this.size}
      >
        ${this.imageSrc?a2`<wui-image src=${this.imageSrc}></wui-image>`:null}
        <wui-text variant=${f} color="inherit"> ${this.text} </wui-text>
        <wui-icon name=${this.icon} color="inherit" size="inherit"></wui-icon>
      </button>
    `}};nI.styles=[or,oa,nN],Hr([C()],nI.prototype,"variant",void 0),Hr([C()],nI.prototype,"imageSrc",void 0),Hr([C({type:Boolean})],nI.prototype,"disabled",void 0),Hr([C()],nI.prototype,"icon",void 0),Hr([C()],nI.prototype,"size",void 0),Hr([C()],nI.prototype,"text",void 0),nI=Hr([F("wui-chip-button")],nI);var nS=te`
  wui-flex {
    width: 100%;
    background-color: var(--wui-color-gray-glass-002);
    border-radius: var(--wui-border-radius-xs);
  }
`,js=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let n_=class extends V{constructor(){super(...arguments),this.disabled=!1,this.label="",this.buttonLabel=""}render(){return a2`
      <wui-flex
        justifyContent="space-between"
        alignItems="center"
        .padding=${["1xs","2l","1xs","2l"]}
      >
        <wui-text variant="paragraph-500" color="fg-200">${this.label}</wui-text>
        <wui-chip-button size="sm" variant="shade" text=${this.buttonLabel} icon="chevronRight">
        </wui-chip-button>
      </wui-flex>
    `}};n_.styles=[or,oa,nS],js([C({type:Boolean})],n_.prototype,"disabled",void 0),js([C()],n_.prototype,"label",void 0),js([C()],n_.prototype,"buttonLabel",void 0),n_=js([F("wui-cta-button")],n_);var nT=te`
  :host {
    display: block;
    padding: 0 var(--wui-spacing-xl) var(--wui-spacing-xl);
  }
`,zu=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let nO=class extends V{constructor(){super(...arguments),this.wallet=void 0}render(){if(!this.wallet)return this.style.display="none",null;let{name:f,app_store:w,play_store:b,chrome_store:k,homepage:A}=this.wallet,N=ts.isMobile(),I=ts.isIos(),S=ts.isAndroid(),T=[w,b,A,k].filter(Boolean).length>1,O=ol.getTruncateString({string:f,charsStart:12,charsEnd:0,truncate:"end"});return T&&!N?a2`
        <wui-cta-button
          label=${`Don't have ${O}?`}
          buttonLabel="Get"
          @click=${()=>t$.push("Downloads",{wallet:this.wallet})}
        ></wui-cta-button>
      `:!T&&A?a2`
        <wui-cta-button
          label=${`Don't have ${O}?`}
          buttonLabel="Get"
          @click=${this.onHomePage.bind(this)}
        ></wui-cta-button>
      `:w&&I?a2`
        <wui-cta-button
          label=${`Don't have ${O}?`}
          buttonLabel="Get"
          @click=${this.onAppStore.bind(this)}
        ></wui-cta-button>
      `:b&&S?a2`
        <wui-cta-button
          label=${`Don't have ${O}?`}
          buttonLabel="Get"
          @click=${this.onPlayStore.bind(this)}
        ></wui-cta-button>
      `:(this.style.display="none",null)}onAppStore(){this.wallet?.app_store&&ts.openHref(this.wallet.app_store,"_blank")}onPlayStore(){this.wallet?.play_store&&ts.openHref(this.wallet.play_store,"_blank")}onHomePage(){this.wallet?.homepage&&ts.openHref(this.wallet.homepage,"_blank")}};nO.styles=[nT],zu([C({type:Object})],nO.prototype,"wallet",void 0),nO=zu([F("w3m-mobile-download-links")],nO);var nP=te`
  @keyframes shake {
    0% {
      transform: translateX(0);
    }
    25% {
      transform: translateX(3px);
    }
    50% {
      transform: translateX(-3px);
    }
    75% {
      transform: translateX(3px);
    }
    100% {
      transform: translateX(0);
    }
  }

  wui-flex:first-child:not(:only-child) {
    position: relative;
  }

  wui-loading-thumbnail {
    position: absolute;
  }

  wui-icon-box {
    position: absolute;
    right: calc(var(--wui-spacing-3xs) * -1);
    bottom: calc(var(--wui-spacing-3xs) * -1);
    opacity: 0;
    transform: scale(0.5);
    transition-property: opacity, transform;
    transition-duration: var(--wui-duration-lg);
    transition-timing-function: var(--wui-ease-out-power-2);
    will-change: opacity, transform;
  }

  wui-text[align='center'] {
    width: 100%;
    padding: 0px var(--wui-spacing-l);
  }

  [data-error='true'] wui-icon-box {
    opacity: 1;
    transform: scale(1);
  }

  [data-error='true'] > wui-flex:first-child {
    animation: shake 250ms cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  }

  [data-retry='false'] wui-link {
    display: none;
  }

  [data-retry='true'] wui-link {
    display: block;
    opacity: 1;
  }
`,St=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let ze=class ze extends V{constructor(){super(),this.wallet=t$.state.data?.wallet,this.connector=t$.state.data?.connector,this.timeout=void 0,this.secondaryBtnIcon="refresh",this.onConnect=void 0,this.onRender=void 0,this.onAutoConnect=void 0,this.isWalletConnect=!0,this.unsubscribe=[],this.imageSrc=tm.getWalletImage(this.wallet)??tm.getConnectorImage(this.connector),this.name=this.wallet?.name??this.connector?.name??"Wallet",this.isRetrying=!1,this.uri=tG.state.wcUri,this.error=tG.state.wcError,this.ready=!1,this.showRetry=!1,this.secondaryBtnLabel="Try again",this.secondaryLabel="Accept connection request in the wallet",this.buffering=!1,this.isLoading=!1,this.isMobile=!1,this.onRetry=void 0,this.unsubscribe.push(tG.subscribeKey("wcUri",f=>{this.uri=f,this.isRetrying&&this.onRetry&&(this.isRetrying=!1,this.onConnect?.())}),tG.subscribeKey("wcError",f=>this.error=f),tG.subscribeKey("buffering",f=>this.buffering=f)),(ts.isTelegram()||ts.isSafari())&&ts.isIos()&&tG.state.wcUri&&this.onConnect?.()}firstUpdated(){this.onAutoConnect?.(),this.showRetry=!this.onAutoConnect}disconnectedCallback(){this.unsubscribe.forEach(f=>f()),clearTimeout(this.timeout)}render(){this.onRender?.(),this.onShowRetry();let f=this.error?"Connection can be declined if a previous request is still active":this.secondaryLabel,w=`Continue in ${this.name}`;return this.buffering&&(w="Connecting..."),this.error&&(w="Connection declined"),a2`
      <wui-flex
        data-error=${re(this.error)}
        data-retry=${this.showRetry}
        flexDirection="column"
        alignItems="center"
        .padding=${["3xl","xl","xl","xl"]}
        gap="xl"
      >
        <wui-flex justifyContent="center" alignItems="center">
          <wui-wallet-image size="lg" imageSrc=${re(this.imageSrc)}></wui-wallet-image>

          ${this.error?null:this.loaderTemplate()}

          <wui-icon-box
            backgroundColor="error-100"
            background="opaque"
            iconColor="error-100"
            icon="close"
            size="sm"
            border
            borderColor="wui-color-bg-125"
          ></wui-icon-box>
        </wui-flex>

        <wui-flex flexDirection="column" alignItems="center" gap="xs">
          <wui-text variant="paragraph-500" color=${this.error?"error-100":"fg-100"}>
            ${w}
          </wui-text>
          <wui-text align="center" variant="small-500" color="fg-200">${f}</wui-text>
        </wui-flex>

        ${this.secondaryBtnLabel?a2`
              <wui-button
                variant="accent"
                size="md"
                ?disabled=${this.isRetrying||!this.error&&this.buffering||this.isLoading}
                @click=${this.onTryAgain.bind(this)}
                data-testid="w3m-connecting-widget-secondary-button"
              >
                <wui-icon color="inherit" slot="iconLeft" name=${this.secondaryBtnIcon}></wui-icon>
                ${this.secondaryBtnLabel}
              </wui-button>
            `:null}
      </wui-flex>

      ${this.isWalletConnect?a2`
            <wui-flex .padding=${["0","xl","xl","xl"]} justifyContent="center">
              <wui-link @click=${this.onCopyUri} color="fg-200" data-testid="wui-link-copy">
                <wui-icon size="xs" color="fg-200" slot="iconLeft" name="copy"></wui-icon>
                Copy link
              </wui-link>
            </wui-flex>
          `:null}

      <w3m-mobile-download-links .wallet=${this.wallet}></w3m-mobile-download-links>
    `}onShowRetry(){this.error&&!this.showRetry&&(this.showRetry=!0,this.shadowRoot?.querySelector("wui-button")?.animate([{opacity:0},{opacity:1}],{fill:"forwards",easing:"ease"}))}onTryAgain(){this.buffering||(tG.setWcError(!1),this.onRetry?(this.isRetrying=!0,this.onRetry?.()):this.onConnect?.())}loaderTemplate(){let f=tB.state.themeVariables["--w3m-border-radius-master"],w=f?parseInt(f.replace("px",""),10):4;return a2`<wui-loading-thumbnail radius=${9*w}></wui-loading-thumbnail>`}onCopyUri(){try{this.uri&&(ts.copyToClopboard(this.uri),tH.showSuccess("Link copied"))}catch{tH.showError("Failed to copy")}}};ze.styles=nP,St([H()],ze.prototype,"isRetrying",void 0),St([H()],ze.prototype,"uri",void 0),St([H()],ze.prototype,"error",void 0),St([H()],ze.prototype,"ready",void 0),St([H()],ze.prototype,"showRetry",void 0),St([H()],ze.prototype,"secondaryBtnLabel",void 0),St([H()],ze.prototype,"secondaryLabel",void 0),St([H()],ze.prototype,"buffering",void 0),St([H()],ze.prototype,"isLoading",void 0),St([C({type:Boolean})],ze.prototype,"isMobile",void 0),St([C()],ze.prototype,"onRetry",void 0);let nR=class extends ze{constructor(){if(super(),!this.wallet)throw Error("w3m-connecting-wc-browser: No wallet provided");this.onConnect=this.onConnectProxy.bind(this),this.onAutoConnect=this.onConnectProxy.bind(this),tI.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"browser"}})}async onConnectProxy(){try{this.error=!1;let{connectors:f}=tz.state,w=f.find(f=>"ANNOUNCED"===f.type&&f.info?.rdns===this.wallet?.rdns||"INJECTED"===f.type||f.name===this.wallet?.name);if(w)await tG.connectExternal(w,w.chain);else throw Error("w3m-connecting-wc-browser: No connector found");iV.close(),tI.sendEvent({type:"track",event:"CONNECT_SUCCESS",properties:{method:"browser",name:this.wallet?.name||"Unknown"}})}catch(f){tI.sendEvent({type:"track",event:"CONNECT_ERROR",properties:{message:f?.message??"Unknown"}}),this.error=!0}}};nR=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I}([F("w3m-connecting-wc-browser")],nR);let n$=class extends ze{constructor(){if(super(),!this.wallet)throw Error("w3m-connecting-wc-desktop: No wallet provided");this.onConnect=this.onConnectProxy.bind(this),this.onRender=this.onRenderProxy.bind(this),tI.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"desktop"}})}onRenderProxy(){!this.ready&&this.uri&&(this.ready=!0,this.onConnect?.())}onConnectProxy(){if(this.wallet?.desktop_link&&this.uri)try{this.error=!1;let{desktop_link:f,name:w}=this.wallet,{redirect:b,href:k}=ts.formatNativeUrl(f,this.uri);tG.setWcLinking({name:w,href:k}),tG.setRecentWallet(this.wallet),ts.openHref(b,"_blank")}catch{this.error=!0}}};n$=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I}([F("w3m-connecting-wc-desktop")],n$);let nL=class extends ze{constructor(){if(super(),this.btnLabelTimeout=void 0,this.labelTimeout=void 0,this.onRender=()=>{!this.ready&&this.uri&&(this.ready=!0,this.onConnect?.())},this.onConnect=()=>{if(this.wallet?.mobile_link&&this.uri)try{this.error=!1;let{mobile_link:f,name:w}=this.wallet,{redirect:b,href:k}=ts.formatNativeUrl(f,this.uri);tG.setWcLinking({name:w,href:k}),tG.setRecentWallet(this.wallet);let A=ts.isIframe()?"_top":"_self";ts.openHref(b,A),clearTimeout(this.labelTimeout),this.secondaryLabel=ta.CONNECT_LABELS.MOBILE}catch(f){tI.sendEvent({type:"track",event:"CONNECT_PROXY_ERROR",properties:{message:f instanceof Error?f.message:"Error parsing the deeplink",uri:this.uri,mobile_link:this.wallet.mobile_link,name:this.wallet.name}}),this.error=!0}},!this.wallet)throw Error("w3m-connecting-wc-mobile: No wallet provided");this.initializeStateAndTimers(),document.addEventListener("visibilitychange",this.onBuffering.bind(this)),tI.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"mobile"}})}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this.onBuffering.bind(this)),clearTimeout(this.btnLabelTimeout),clearTimeout(this.labelTimeout)}initializeStateAndTimers(){this.secondaryBtnLabel=void 0,this.secondaryLabel=ta.CONNECT_LABELS.MOBILE,this.btnLabelTimeout=setTimeout(()=>{this.secondaryBtnLabel="Try again",this.secondaryLabel=ta.CONNECT_LABELS.MOBILE},ta.FIVE_SEC_MS),this.labelTimeout=setTimeout(()=>{this.secondaryLabel="Hold tight... it's taking longer than expected"},ta.THREE_SEC_MS)}onBuffering(){let f=ts.isIos();document?.visibilityState==="visible"&&!this.error&&f&&(tG.setBuffering(!0),setTimeout(()=>{tG.setBuffering(!1)},5e3))}onTryAgain(){this.buffering||(clearTimeout(this.btnLabelTimeout),clearTimeout(this.labelTimeout),this.initializeStateAndTimers(),tG.setWcError(!1),this.onConnect())}};nL=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I}([F("w3m-connecting-wc-mobile")],nL);var nB={},nM={},nU={};let nz=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];nU.getSymbolSize=function(f){if(!f)throw Error('"version" cannot be null or undefined');if(f<1||f>40)throw Error('"version" should be in range from 1 to 40');return 4*f+17},nU.getSymbolTotalCodewords=function(f){return nz[f]},nU.getBCHDigit=function(f){let w=0;for(;0!==f;)w++,f>>>=1;return w},nU.setToSJISFunction=function(f){if("function"!=typeof f)throw Error('"toSJISFunc" is not a valid function.');S=f},nU.isKanjiModeEnabled=function(){return"u">typeof S},nU.toSJIS=function(f){return S(f)};var nD={};function Vu(){this.buffer=[],this.length=0}!function(f){function e(w){if("string"!=typeof w)throw Error("Param is not a string");switch(w.toLowerCase()){case"l":case"low":return f.L;case"m":case"medium":return f.M;case"q":case"quartile":return f.Q;case"h":case"high":return f.H;default:throw Error("Unknown EC Level: "+w)}}f.L={bit:1},f.M={bit:0},f.Q={bit:3},f.H={bit:2},f.isValid=function(f){return f&&"u">typeof f.bit&&f.bit>=0&&f.bit<4},f.from=function(w,b){if(f.isValid(w))return w;try{return e(w)}catch{return b}}}(nD),Vu.prototype={get:function(f){return(this.buffer[Math.floor(f/8)]>>>7-f%8&1)==1},put:function(f,w){for(let b=0;b<w;b++)this.putBit((f>>>w-b-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(f){let w=Math.floor(this.length/8);this.buffer.length<=w&&this.buffer.push(0),f&&(this.buffer[w]|=128>>>this.length%8),this.length++}};var nj=Vu;function Ri(f){if(!f||f<1)throw Error("BitMatrix size must be defined and greater than 0");this.size=f,this.data=new Uint8Array(f*f),this.reservedBit=new Uint8Array(f*f)}Ri.prototype.set=function(f,w,b,k){let A=f*this.size+w;this.data[A]=b,k&&(this.reservedBit[A]=!0)},Ri.prototype.get=function(f,w){return this.data[f*this.size+w]},Ri.prototype.xor=function(f,w,b){this.data[f*this.size+w]^=b},Ri.prototype.isReserved=function(f,w){return this.reservedBit[f*this.size+w]};var nW=Ri,nH={};!function(f){let w=nU.getSymbolSize;f.getRowColCoords=function(f){if(1===f)return[];let b=Math.floor(f/7)+2,k=w(f),A=145===k?26:2*Math.ceil((k-13)/(2*b-2)),N=[k-7];for(let f=1;f<b-1;f++)N[f]=N[f-1]-A;return N.push(6),N.reverse()},f.getPositions=function(w){let b=[],k=f.getRowColCoords(w),A=k.length;for(let f=0;f<A;f++)for(let w=0;w<A;w++)0===f&&0===w||0===f&&w===A-1||f===A-1&&0===w||b.push([k[f],k[w]]);return b}}(nH);var nF={};let nV=nU.getSymbolSize;nF.getPositions=function(f){let w=nV(f);return[[0,0],[w-7,0],[0,w-7]]};var nZ={};!function(f){f.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};let w={N1:3,N2:3,N3:40,N4:10};function r(w,b,k){switch(w){case f.Patterns.PATTERN000:return(b+k)%2==0;case f.Patterns.PATTERN001:return b%2==0;case f.Patterns.PATTERN010:return k%3==0;case f.Patterns.PATTERN011:return(b+k)%3==0;case f.Patterns.PATTERN100:return(Math.floor(b/2)+Math.floor(k/3))%2==0;case f.Patterns.PATTERN101:return b*k%2+b*k%3==0;case f.Patterns.PATTERN110:return(b*k%2+b*k%3)%2==0;case f.Patterns.PATTERN111:return(b*k%3+(b+k)%2)%2==0;default:throw Error("bad maskPattern:"+w)}}f.isValid=function(f){return null!=f&&""!==f&&!isNaN(f)&&f>=0&&f<=7},f.from=function(w){return f.isValid(w)?parseInt(w,10):void 0},f.getPenaltyN1=function(f){let b=f.size,k=0,A=0,N=0,I=null,S=null;for(let T=0;T<b;T++){A=N=0,I=S=null;for(let O=0;O<b;O++){let b=f.get(T,O);b===I?A++:(A>=5&&(k+=w.N1+(A-5)),I=b,A=1),(b=f.get(O,T))===S?N++:(N>=5&&(k+=w.N1+(N-5)),S=b,N=1)}A>=5&&(k+=w.N1+(A-5)),N>=5&&(k+=w.N1+(N-5))}return k},f.getPenaltyN2=function(f){let b=f.size,k=0;for(let w=0;w<b-1;w++)for(let A=0;A<b-1;A++){let b=f.get(w,A)+f.get(w,A+1)+f.get(w+1,A)+f.get(w+1,A+1);(4===b||0===b)&&k++}return k*w.N2},f.getPenaltyN3=function(f){let b=f.size,k=0,A=0,N=0;for(let w=0;w<b;w++){A=N=0;for(let I=0;I<b;I++)A=A<<1&2047|f.get(w,I),I>=10&&(1488===A||93===A)&&k++,N=N<<1&2047|f.get(I,w),I>=10&&(1488===N||93===N)&&k++}return k*w.N3},f.getPenaltyN4=function(f){let b=0,k=f.data.length;for(let w=0;w<k;w++)b+=f.data[w];return Math.abs(Math.ceil(100*b/k/5)-10)*w.N4},f.applyMask=function(f,w){let b=w.size;for(let k=0;k<b;k++)for(let A=0;A<b;A++)w.isReserved(A,k)||w.xor(A,k,r(f,A,k))},f.getBestMask=function(w,b){let k=Object.keys(f.Patterns).length,A=0,N=1/0;for(let I=0;I<k;I++){b(I),f.applyMask(I,w);let k=f.getPenaltyN1(w)+f.getPenaltyN2(w)+f.getPenaltyN3(w)+f.getPenaltyN4(w);f.applyMask(I,w),k<N&&(N=k,A=I)}return A}}(nZ);var nq={};let nG=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],nK=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];nq.getBlocksCount=function(f,w){switch(w){case nD.L:return nG[(f-1)*4+0];case nD.M:return nG[(f-1)*4+1];case nD.Q:return nG[(f-1)*4+2];case nD.H:return nG[(f-1)*4+3];default:return}},nq.getTotalCodewordsCount=function(f,w){switch(w){case nD.L:return nK[(f-1)*4+0];case nD.M:return nK[(f-1)*4+1];case nD.Q:return nK[(f-1)*4+2];case nD.H:return nK[(f-1)*4+3];default:return}};var nY={},nJ={};let nX=new Uint8Array(512),nQ=new Uint8Array(256);function Ac(f){this.genPoly=void 0,this.degree=f,this.degree&&this.initialize(this.degree)}(function(){let f=1;for(let w=0;w<255;w++)nX[w]=f,nQ[f]=w,256&(f<<=1)&&(f^=285);for(let f=255;f<512;f++)nX[f]=nX[f-255]})(),nJ.log=function(f){if(f<1)throw Error("log("+f+")");return nQ[f]},nJ.exp=function(f){return nX[f]},nJ.mul=function(f,w){return 0===f||0===w?0:nX[nQ[f]+nQ[w]]},nY.mul=function(f,w){let b=new Uint8Array(f.length+w.length-1);for(let k=0;k<f.length;k++)for(let A=0;A<w.length;A++)b[k+A]^=nJ.mul(f[k],w[A]);return b},nY.mod=function(f,w){let b=new Uint8Array(f);for(;b.length-w.length>=0;){let f=b[0];for(let k=0;k<w.length;k++)b[k]^=nJ.mul(w[k],f);let k=0;for(;k<b.length&&0===b[k];)k++;b=b.slice(k)}return b},nY.generateECPolynomial=function(f){let w=new Uint8Array([1]);for(let b=0;b<f;b++)w=nY.mul(w,new Uint8Array([1,nJ.exp(b)]));return w},Ac.prototype.initialize=function(f){this.degree=f,this.genPoly=nY.generateECPolynomial(this.degree)},Ac.prototype.encode=function(f){if(!this.genPoly)throw Error("Encoder not initialized");let w=new Uint8Array(f.length+this.degree);w.set(f);let b=nY.mod(w,this.genPoly),k=this.degree-b.length;if(k>0){let f=new Uint8Array(this.degree);return f.set(b,k),f}return b};var n0=Ac,n2={},n3={},n5={};n5.isValid=function(f){return!isNaN(f)&&f>=1&&f<=40};var n4={};let n6="[0-9]+",n8="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";n8=n8.replace(/u/g,"\\u");let n7="(?:(?![A-Z0-9 $%*+\\-./:]|"+n8+`)(?:.|[\r
]))+`;n4.KANJI=RegExp(n8,"g"),n4.BYTE_KANJI=RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),n4.BYTE=RegExp(n7,"g"),n4.NUMERIC=RegExp(n6,"g"),n4.ALPHANUMERIC=RegExp("[A-Z $%*+\\-./:]+","g");let n9=RegExp("^"+n8+"$"),se=RegExp("^"+n6+"$"),st=RegExp("^[A-Z0-9 $%*+\\-./:]+$");n4.testKanji=function(f){return n9.test(f)},n4.testNumeric=function(f){return se.test(f)},n4.testAlphanumeric=function(f){return st.test(f)},function(f){function n(w){if("string"!=typeof w)throw Error("Param is not a string");switch(w.toLowerCase()){case"numeric":return f.NUMERIC;case"alphanumeric":return f.ALPHANUMERIC;case"kanji":return f.KANJI;case"byte":return f.BYTE;default:throw Error("Unknown mode: "+w)}}f.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},f.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},f.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},f.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},f.MIXED={bit:-1},f.getCharCountIndicator=function(f,w){if(!f.ccBits)throw Error("Invalid mode: "+f);if(!n5.isValid(w))throw Error("Invalid version: "+w);return w>=1&&w<10?f.ccBits[0]:w<27?f.ccBits[1]:f.ccBits[2]},f.getBestModeForData=function(w){return n4.testNumeric(w)?f.NUMERIC:n4.testAlphanumeric(w)?f.ALPHANUMERIC:n4.testKanji(w)?f.KANJI:f.BYTE},f.toString=function(f){if(f&&f.id)return f.id;throw Error("Invalid mode")},f.isValid=function(f){return f&&f.bit&&f.ccBits},f.from=function(w,b){if(f.isValid(w))return w;try{return n(w)}catch{return b}}}(n3),function(f){let w=nU.getBCHDigit(7973);function c(w,b,k){for(let A=1;A<=40;A++)if(b<=f.getCapacity(A,k,w))return A}function l(f,w){return n3.getCharCountIndicator(f,w)+4}function d(f,w){let b=0;return f.forEach(function(f){let k=l(f.mode,w);b+=k+f.getBitsLength()}),b}function u(w,b){for(let k=1;k<=40;k++)if(d(w,k)<=f.getCapacity(k,b,n3.MIXED))return k}f.from=function(f,w){return n5.isValid(f)?parseInt(f,10):w},f.getCapacity=function(f,w,b){if(!n5.isValid(f))throw Error("Invalid QR Code version");typeof b>"u"&&(b=n3.BYTE);let k=nU.getSymbolTotalCodewords(f),A=nq.getTotalCodewordsCount(f,w),N=(k-A)*8;if(b===n3.MIXED)return N;let I=N-l(b,f);switch(b){case n3.NUMERIC:return Math.floor(I/10*3);case n3.ALPHANUMERIC:return Math.floor(I/11*2);case n3.KANJI:return Math.floor(I/13);case n3.BYTE:default:return Math.floor(I/8)}},f.getBestVersionForData=function(f,w){let b;let k=nD.from(w,nD.M);if(Array.isArray(f)){if(f.length>1)return u(f,k);if(0===f.length)return 1;b=f[0]}else b=f;return c(b.mode,b.getLength(),k)},f.getEncodedBits=function(f){if(!n5.isValid(f)||f<7)throw Error("Invalid QR Code version");let b=f<<12;for(;nU.getBCHDigit(b)-w>=0;)b^=7973<<nU.getBCHDigit(b)-w;return f<<12|b}}(n2);var sr={};let sa=nU.getBCHDigit(1335);sr.getEncodedBits=function(f,w){let b=f.bit<<3|w,k=b<<10;for(;nU.getBCHDigit(k)-sa>=0;)k^=1335<<nU.getBCHDigit(k)-sa;return(b<<10|k)^21522};var ss={};function On(f){this.mode=n3.NUMERIC,this.data=f.toString()}On.getBitsLength=function(f){return 10*Math.floor(f/3)+(f%3?f%3*3+1:0)},On.prototype.getLength=function(){return this.data.length},On.prototype.getBitsLength=function(){return On.getBitsLength(this.data.length)},On.prototype.write=function(f){let w,b;for(w=0;w+3<=this.data.length;w+=3)b=parseInt(this.data.substr(w,3),10),f.put(b,10);let k=this.data.length-w;k>0&&(b=parseInt(this.data.substr(w),10),f.put(b,3*k+1))};var sl=On;let sc=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function $n(f){this.mode=n3.ALPHANUMERIC,this.data=f}$n.getBitsLength=function(f){return 11*Math.floor(f/2)+6*(f%2)},$n.prototype.getLength=function(){return this.data.length},$n.prototype.getBitsLength=function(){return $n.getBitsLength(this.data.length)},$n.prototype.write=function(f){let w;for(w=0;w+2<=this.data.length;w+=2){let b=45*sc.indexOf(this.data[w]);b+=sc.indexOf(this.data[w+1]),f.put(b,11)}this.data.length%2&&f.put(sc.indexOf(this.data[w]),6)};var su=$n;let yw=function(f){for(var w=[],b=f.length,k=0;k<b;k++){var A=f.charCodeAt(k);if(A>=55296&&A<=56319&&b>k+1){var N=f.charCodeAt(k+1);N>=56320&&N<=57343&&(A=(A-55296)*1024+N-56320+65536,k+=1)}if(A<128){w.push(A);continue}if(A<2048){w.push(A>>6|192),w.push(63&A|128);continue}if(A<55296||A>=57344&&A<65536){w.push(A>>12|224),w.push(A>>6&63|128),w.push(63&A|128);continue}if(A>=65536&&A<=1114111){w.push(A>>18|240),w.push(A>>12&63|128),w.push(A>>6&63|128),w.push(63&A|128);continue}w.push(239,191,189)}return new Uint8Array(w).buffer};function Pn(f){this.mode=n3.BYTE,"string"==typeof f&&(f=yw(f)),this.data=new Uint8Array(f)}Pn.getBitsLength=function(f){return 8*f},Pn.prototype.getLength=function(){return this.data.length},Pn.prototype.getBitsLength=function(){return Pn.getBitsLength(this.data.length)},Pn.prototype.write=function(f){for(let w=0,b=this.data.length;w<b;w++)f.put(this.data[w],8)};var sh=Pn;function Bn(f){this.mode=n3.KANJI,this.data=f}Bn.getBitsLength=function(f){return 13*f},Bn.prototype.getLength=function(){return this.data.length},Bn.prototype.getBitsLength=function(){return Bn.getBitsLength(this.data.length)},Bn.prototype.write=function(f){let w;for(w=0;w<this.data.length;w++){let b=nU.toSJIS(this.data[w]);if(b>=33088&&b<=40956)b-=33088;else if(b>=57408&&b<=60351)b-=49472;else throw Error("Invalid SJIS character: "+this.data[w]+`
Make sure your charset is UTF-8`);b=(b>>>8&255)*192+(255&b),f.put(b,13)}};var sw=Bn,sm={exports:{}};function Bw(f,w){let b=f.size,k=nF.getPositions(w);for(let w=0;w<k.length;w++){let A=k[w][0],N=k[w][1];for(let w=-1;w<=7;w++)if(!(A+w<=-1||b<=A+w))for(let k=-1;k<=7;k++)N+k<=-1||b<=N+k||(w>=0&&w<=6&&(0===k||6===k)||k>=0&&k<=6&&(0===w||6===w)||w>=2&&w<=4&&k>=2&&k<=4?f.set(A+w,N+k,!0,!0):f.set(A+w,N+k,!1,!0))}}function Rw(f){let w=f.size;for(let b=8;b<w-8;b++){let w=b%2==0;f.set(b,6,w,!0),f.set(6,b,w,!0)}}function Lw(f,w){let b=nH.getPositions(w);for(let w=0;w<b.length;w++){let k=b[w][0],A=b[w][1];for(let w=-2;w<=2;w++)for(let b=-2;b<=2;b++)-2===w||2===w||-2===b||2===b||0===w&&0===b?f.set(k+w,A+b,!0,!0):f.set(k+w,A+b,!1,!0)}}function Uw(f,w){let b,k,A;let N=f.size,I=n2.getEncodedBits(w);for(let w=0;w<18;w++)b=Math.floor(w/3),k=w%3+N-8-3,A=(I>>w&1)==1,f.set(b,k,A,!0),f.set(k,b,A,!0)}function $c(f,w,b){let k,A;let N=f.size,I=sr.getEncodedBits(w,b);for(k=0;k<15;k++)A=(I>>k&1)==1,k<6?f.set(k,8,A,!0):k<8?f.set(k+1,8,A,!0):f.set(N-15+k,8,A,!0),k<8?f.set(8,N-k-1,A,!0):k<9?f.set(8,15-k-1+1,A,!0):f.set(8,15-k-1,A,!0);f.set(N-8,8,1,!0)}function Mw(f,w){let b=f.size,k=-1,A=b-1,N=7,I=0;for(let S=b-1;S>0;S-=2)for(6===S&&S--;;){for(let b=0;b<2;b++)if(!f.isReserved(A,S-b)){let k=!1;I<w.length&&(k=(w[I]>>>N&1)==1),f.set(A,S-b,k),-1==--N&&(I++,N=7)}if((A+=k)<0||b<=A){A-=k,k=-k;break}}}function Dw(f,w,b){let k=new nj;b.forEach(function(w){k.put(w.mode.bit,4),k.put(w.getLength(),n3.getCharCountIndicator(w.mode,f)),w.write(k)});let A=nU.getSymbolTotalCodewords(f),N=nq.getTotalCodewordsCount(f,w),I=(A-N)*8;for(k.getLengthInBits()+4<=I&&k.put(0,4);k.getLengthInBits()%8!=0;)k.putBit(0);let S=(I-k.getLengthInBits())/8;for(let f=0;f<S;f++)k.put(f%2?17:236,8);return zw(k,f,w)}function zw(f,w,b){let k=nU.getSymbolTotalCodewords(w),A=nq.getTotalCodewordsCount(w,b),N=k-A,I=nq.getBlocksCount(w,b),S=k%I,T=I-S,O=Math.floor(k/I),P=Math.floor(N/I),R=P+1,$=O-P,L=new n0($),M=0,U=Array(I),z=Array(I),D=0,j=new Uint8Array(f.buffer);for(let f=0;f<I;f++){let w=f<T?P:R;U[f]=j.slice(M,M+w),z[f]=L.encode(U[f]),M+=w,D=Math.max(D,w)}let W=new Uint8Array(k),q=0,G,K;for(G=0;G<D;G++)for(K=0;K<I;K++)G<U[K].length&&(W[q++]=U[K][G]);for(G=0;G<$;G++)for(K=0;K<I;K++)W[q++]=z[K][G];return W}function Ww(f,w,b,k){let A;if(Array.isArray(f))A=ss.fromArray(f);else if("string"==typeof f){let k=w;if(!k){let w=ss.rawSplit(f);k=n2.getBestVersionForData(w,b)}A=ss.fromString(f,k||40)}else throw Error("Invalid data");let N=n2.getBestVersionForData(A,b);if(!N)throw Error("The amount of data is too big to be stored in a QR Code");if(w){if(w<N)throw Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+N+`.
`)}else w=N;let I=Dw(w,b,A),S=nU.getSymbolSize(w),T=new nW(S);return Bw(T,w),Rw(T),Lw(T,w),$c(T,b,0),w>=7&&Uw(T,w),Mw(T,I),isNaN(k)&&(k=nZ.getBestMask(T,$c.bind(null,T,b))),nZ.applyMask(k,T),$c(T,b,k),{modules:T,version:w,errorCorrectionLevel:b,maskPattern:k,segments:A}}eh={single_source_shortest_paths:function(f,w,b){var k,A,N,I,S,T,O,P={},R={};R[w]=0;var $=eh.PriorityQueue.make();for($.push(w,0);!$.empty();)for(N in A=(k=$.pop()).value,I=k.cost,S=f[A]||{})S.hasOwnProperty(N)&&(T=I+S[N],O=R[N],(typeof R[N]>"u"||O>T)&&(R[N]=T,$.push(N,T),P[N]=A));if("u">typeof b&&typeof R[b]>"u")throw Error(["Could not find a path from ",w," to ",b,"."].join(""));return P},extract_shortest_path_from_predecessor_list:function(f,w){for(var b=[],k=w;k;)b.push(k),f[k],k=f[k];return b.reverse(),b},find_path:function(f,w,b){var k=eh.single_source_shortest_paths(f,w,b);return eh.extract_shortest_path_from_predecessor_list(k,b)},PriorityQueue:{make:function(f){var w,b=eh.PriorityQueue,k={};for(w in f=f||{},b)b.hasOwnProperty(w)&&(k[w]=b[w]);return k.queue=[],k.sorter=f.sorter||b.default_sorter,k},default_sorter:function(f,w){return f.cost-w.cost},push:function(f,w){this.queue.push({value:f,cost:w}),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return 0===this.queue.length}}},sm.exports=eh,function(f){let w=sm.exports;function l(f){return unescape(encodeURIComponent(f)).length}function d(f,w,b){let k;let A=[];for(;null!==(k=f.exec(b));)A.push({data:k[0],index:k.index,mode:w,length:k[0].length});return A}function u(f){let w,b;let k=d(n4.NUMERIC,n3.NUMERIC,f),A=d(n4.ALPHANUMERIC,n3.ALPHANUMERIC,f);return nU.isKanjiModeEnabled()?(w=d(n4.BYTE,n3.BYTE,f),b=d(n4.KANJI,n3.KANJI,f)):(w=d(n4.BYTE_KANJI,n3.BYTE,f),b=[]),k.concat(A,w,b).sort(function(f,w){return f.index-w.index}).map(function(f){return{data:f.data,mode:f.mode,length:f.length}})}function h(f,w){switch(w){case n3.NUMERIC:return sl.getBitsLength(f);case n3.ALPHANUMERIC:return su.getBitsLength(f);case n3.KANJI:return sw.getBitsLength(f);case n3.BYTE:return sh.getBitsLength(f)}}function p(f){return f.reduce(function(f,w){let b=f.length-1>=0?f[f.length-1]:null;return b&&b.mode===w.mode?f[f.length-1].data+=w.data:f.push(w),f},[])}function v(f){let w=[];for(let b=0;b<f.length;b++){let k=f[b];switch(k.mode){case n3.NUMERIC:w.push([k,{data:k.data,mode:n3.ALPHANUMERIC,length:k.length},{data:k.data,mode:n3.BYTE,length:k.length}]);break;case n3.ALPHANUMERIC:w.push([k,{data:k.data,mode:n3.BYTE,length:k.length}]);break;case n3.KANJI:w.push([k,{data:k.data,mode:n3.BYTE,length:l(k.data)}]);break;case n3.BYTE:w.push([{data:k.data,mode:n3.BYTE,length:l(k.data)}])}}return w}function m(f,w){let b={},k={start:{}},A=["start"];for(let N=0;N<f.length;N++){let I=f[N],S=[];for(let f=0;f<I.length;f++){let T=I[f],O=""+N+f;S.push(O),b[O]={node:T,lastCount:0},k[O]={};for(let f=0;f<A.length;f++){let N=A[f];b[N]&&b[N].node.mode===T.mode?(k[N][O]=h(b[N].lastCount+T.length,T.mode)-h(b[N].lastCount,T.mode),b[N].lastCount+=T.length):(b[N]&&(b[N].lastCount=T.length),k[N][O]=h(T.length,T.mode)+4+n3.getCharCountIndicator(T.mode,w))}}A=S}for(let f=0;f<A.length;f++)k[A[f]].end=0;return{map:k,table:b}}function g(f,w){let b;let k=n3.getBestModeForData(f);if((b=n3.from(w,k))!==n3.BYTE&&b.bit<k.bit)throw Error('"'+f+'" cannot be encoded with mode '+n3.toString(b)+`.
 Suggested mode is: `+n3.toString(k));switch(b!==n3.KANJI||nU.isKanjiModeEnabled()||(b=n3.BYTE),b){case n3.NUMERIC:return new sl(f);case n3.ALPHANUMERIC:return new su(f);case n3.KANJI:return new sw(f);case n3.BYTE:return new sh(f)}}f.fromArray=function(f){return f.reduce(function(f,w){return"string"==typeof w?f.push(g(w,null)):w.data&&f.push(g(w.data,w.mode)),f},[])},f.fromString=function(b,k){let A=u(b,nU.isKanjiModeEnabled()),N=v(A),I=m(N,k),S=w.find_path(I.map,"start","end"),T=[];for(let f=1;f<S.length-1;f++)T.push(I.table[S[f]].node);return f.fromArray(p(T))},f.rawSplit=function(w){return f.fromArray(u(w,nU.isKanjiModeEnabled()))}}(ss),nM.create=function(f,w){if(typeof f>"u"||""===f)throw Error("No input text");let b=nD.M,k,A;return"u">typeof w&&(b=nD.from(w.errorCorrectionLevel,nD.M),k=n2.from(w.version),A=nZ.from(w.maskPattern),w.toSJISFunc&&nU.setToSJISFunction(w.toSJISFunc)),Ww(f,k,b,A)};var sv={},sb={};(function(f){function e(f){if("number"==typeof f&&(f=f.toString()),"string"!=typeof f)throw Error("Color should be defined as hex string");let w=f.slice().replace("#","").split("");if(w.length<3||5===w.length||w.length>8)throw Error("Invalid hex color: "+f);(3===w.length||4===w.length)&&(w=Array.prototype.concat.apply([],w.map(function(f){return[f,f]}))),6===w.length&&w.push("F","F");let b=parseInt(w.join(""),16);return{r:b>>24&255,g:b>>16&255,b:b>>8&255,a:255&b,hex:"#"+w.slice(0,6).join("")}}f.getOptions=function(f){f||(f={}),f.color||(f.color={});let w=typeof f.margin>"u"||null===f.margin||f.margin<0?4:f.margin,b=f.width&&f.width>=21?f.width:void 0,k=f.scale||4;return{width:b,scale:b?4:k,margin:w,color:{dark:e(f.color.dark||"#000000ff"),light:e(f.color.light||"#ffffffff")},type:f.type,rendererOpts:f.rendererOpts||{}}},f.getScale=function(f,w){return w.width&&w.width>=f+2*w.margin?w.width/(f+2*w.margin):w.scale},f.getImageWidth=function(w,b){let k=f.getScale(w,b);return Math.floor((w+2*b.margin)*k)},f.qrToImageData=function(w,b,k){let A=b.modules.size,N=b.modules.data,I=f.getScale(A,k),S=Math.floor((A+2*k.margin)*I),T=k.margin*I,O=[k.color.light,k.color.dark];for(let f=0;f<S;f++)for(let b=0;b<S;b++){let P=(f*S+b)*4,R=k.color.light;if(f>=T&&b>=T&&f<S-T&&b<S-T){let w=Math.floor((f-T)/I),k=Math.floor((b-T)/I);R=O[N[w*A+k]?1:0]}w[P++]=R.r,w[P++]=R.g,w[P++]=R.b,w[P]=R.a}}})(sb),function(f){function r(f,w,b){f.clearRect(0,0,w.width,w.height),w.style||(w.style={}),w.height=b,w.width=b,w.style.height=b+"px",w.style.width=b+"px"}function n(){try{return document.createElement("canvas")}catch{throw Error("You need to specify a canvas element")}}f.render=function(f,w,b){let k=b,A=w;!(typeof k>"u")||w&&w.getContext||(k=w,w=void 0),w||(A=n()),k=sb.getOptions(k);let N=sb.getImageWidth(f.modules.size,k),I=A.getContext("2d"),S=I.createImageData(N,N);return sb.qrToImageData(S.data,f,k),r(I,A,N),I.putImageData(S,0,0),A},f.renderToDataURL=function(w,b,k){let A=k;!(typeof A>"u")||b&&b.getContext||(A=b,b=void 0),A||(A={});let N=f.render(w,b,A),I=A.type||"image/png",S=A.rendererOpts||{};return N.toDataURL(I,S.quality)}}(sv);var sy={};function a0(f,w){let b=f.a/255,k=w+'="'+f.hex+'"';return b<1?k+" "+w+'-opacity="'+b.toFixed(2).slice(1)+'"':k}function Bc(f,w,b){let k=f+w;return"u">typeof b&&(k+=" "+b),k}function Fw(f,w,b){let k="",A=0,N=!1,I=0;for(let S=0;S<f.length;S++){let T=Math.floor(S%w),O=Math.floor(S/w);T||N||(N=!0),f[S]?(I++,S>0&&T>0&&f[S-1]||(k+=N?Bc("M",T+b,.5+O+b):Bc("m",A,0),A=0,N=!1),T+1<w&&f[S+1]||(k+=Bc("h",I),I=0)):A++}return k}function Lc(f,w,b,k,A){let N=[].slice.call(arguments,1),I=N.length,S="function"==typeof N[I-1];if(!S&&!("function"==typeof Promise&&Promise.prototype&&Promise.prototype.then))throw Error("Callback required as last argument");if(S){if(I<2)throw Error("Too few arguments provided");2===I?(A=b,b=w,w=k=void 0):3===I&&(w.getContext&&typeof A>"u"?(A=k,k=void 0):(A=k,k=b,b=w,w=void 0))}else{if(I<1)throw Error("Too few arguments provided");return 1===I?(b=w,w=k=void 0):2!==I||w.getContext||(k=b,b=w,w=void 0),new Promise(function(A,N){try{let N=nM.create(b,k);A(f(N,w,k))}catch(f){N(f)}})}try{let N=nM.create(b,k);A(null,f(N,w,k))}catch(f){A(f)}}function Uc(f,w,b){return f!==w&&(f-w<0?w-f:f-w)<=b+.1}function Gw(f,w){let b=Array.prototype.slice.call(nB.create(f,{errorCorrectionLevel:w}).modules.data,0),k=Math.sqrt(b.length);return b.reduce((f,w,b)=>(b%k==0?f.push([w]):f[f.length-1].push(w))&&f,[])}sy.render=function(f,w,b){let k=sb.getOptions(w),A=f.modules.size,N=f.modules.data,I=A+2*k.margin,S=k.color.light.a?"<path "+a0(k.color.light,"fill")+' d="M0 0h'+I+"v"+I+'H0z"/>':"",T="<path "+a0(k.color.dark,"stroke")+' d="'+Fw(N,A,k.margin)+'"/>',O='<svg xmlns="http://www.w3.org/2000/svg" '+(k.width?'width="'+k.width+'" height="'+k.width+'" ':"")+('viewBox="0 0 '+I)+" "+I+'" shape-rendering="crispEdges">'+S+T+`</svg>
`;return"function"==typeof b&&b(null,O),O},nB.create=nM.create,nB.toCanvas=Lc.bind(null,sv.render),nB.toDataURL=Lc.bind(null,sv.renderToDataURL),nB.toString=Lc.bind(null,function(f,w,b){return sy.render(f,b)});let sC={generate({uri:f,size:w,logoSize:b,dotColor:k="#141414"}){let A=[],N=Gw(f,"Q"),I=w/N.length,S=[{x:0,y:0},{x:1,y:0},{x:0,y:1}];S.forEach(({x:f,y:w})=>{let b=(N.length-7)*I*f,T=(N.length-7)*I*w;for(let f=0;f<S.length;f+=1){let w=I*(7-2*f);A.push(a3`
            <rect
              fill=${2===f?k:"transparent"}
              width=${0===f?w-5:w}
              rx= ${0===f?(w-5)*.45:.45*w}
              ry= ${0===f?(w-5)*.45:.45*w}
              stroke=${k}
              stroke-width=${0===f?5:0}
              height=${0===f?w-5:w}
              x= ${0===f?T+I*f+2.5:T+I*f}
              y= ${0===f?b+I*f+2.5:b+I*f}
            />
          `)}});let T=Math.floor((b+25)/I),O=N.length/2-T/2,P=N.length/2+T/2-1,R=[];N.forEach((f,w)=>{f.forEach((f,b)=>{if(N[w][b]&&!(w<7&&b<7||w>N.length-8&&b<7||w<7&&b>N.length-8)&&!(w>O&&w<P&&b>O&&b<P)){let f=w*I+I/2,k=b*I+I/2;R.push([f,k])}})});let $={};return R.forEach(([f,w])=>{$[f]?$[f]?.push(w):$[f]=[w]}),Object.entries($).map(([f,w])=>{let b=w.filter(f=>w.every(w=>!Uc(f,w,I)));return[Number(f),b]}).forEach(([f,w])=>{w.forEach(w=>{A.push(a3`<circle cx=${f} cy=${w} fill=${k} r=${I/2.5} />`)})}),Object.entries($).filter(([f,w])=>w.length>1).map(([f,w])=>{let b=w.filter(f=>w.some(w=>Uc(f,w,I)));return[Number(f),b]}).map(([f,w])=>{w.sort((f,w)=>f<w?-1:1);let b=[];for(let f of w){let w=b.find(w=>w.some(w=>Uc(f,w,I)));w?w.push(f):b.push([f])}return[f,b.map(f=>[f[0],f[f.length-1]])]}).forEach(([f,w])=>{w.forEach(([w,b])=>{A.push(a3`
              <line
                x1=${f}
                x2=${f}
                y1=${w}
                y2=${b}
                stroke=${k}
                stroke-width=${I/1.25}
                stroke-linecap="round"
              />
            `)})}),A}};var sx=te`
  :host {
    position: relative;
    user-select: none;
    display: block;
    overflow: hidden;
    aspect-ratio: 1 / 1;
    width: var(--local-size);
  }

  :host([data-theme='dark']) {
    border-radius: clamp(0px, var(--wui-border-radius-l), 40px);
    background-color: var(--wui-color-inverse-100);
    padding: var(--wui-spacing-l);
  }

  :host([data-theme='light']) {
    box-shadow: 0 0 0 1px var(--wui-color-bg-125);
    background-color: var(--wui-color-bg-125);
  }

  :host([data-clear='true']) > wui-icon {
    display: none;
  }

  svg:first-child,
  wui-image,
  wui-icon {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translateY(-50%) translateX(-50%);
  }

  wui-image {
    width: 25%;
    height: 25%;
    border-radius: var(--wui-border-radius-xs);
  }

  wui-icon {
    width: 100%;
    height: 100%;
    color: var(--local-icon-color) !important;
    transform: translateY(-50%) translateX(-50%) scale(0.25);
  }
`,tr=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sE=class extends V{constructor(){super(...arguments),this.uri="",this.size=0,this.theme="dark",this.imageSrc=void 0,this.alt=void 0,this.arenaClear=void 0,this.farcaster=void 0}render(){return this.dataset.theme=this.theme,this.dataset.clear=String(this.arenaClear),this.style.cssText=`
     --local-size: ${this.size}px;
     --local-icon-color: ${this.color??"#3396ff"}
    `,a2`${this.templateVisual()} ${this.templateSvg()}`}templateSvg(){let f="light"===this.theme?this.size:this.size-32;return a3`
      <svg height=${f} width=${f}>
        ${sC.generate({uri:this.uri,size:f,logoSize:this.arenaClear?0:f/4,dotColor:this.color})}
      </svg>
    `}templateVisual(){return this.imageSrc?a2`<wui-image src=${this.imageSrc} alt=${this.alt??"logo"}></wui-image>`:this.farcaster?a2`<wui-icon
        class="farcaster"
        size="inherit"
        color="inherit"
        name="farcaster"
      ></wui-icon>`:a2`<wui-icon size="inherit" color="inherit" name="walletConnect"></wui-icon>`}};sE.styles=[or,sx],tr([C()],sE.prototype,"uri",void 0),tr([C({type:Number})],sE.prototype,"size",void 0),tr([C()],sE.prototype,"theme",void 0),tr([C()],sE.prototype,"imageSrc",void 0),tr([C()],sE.prototype,"alt",void 0),tr([C()],sE.prototype,"color",void 0),tr([C({type:Boolean})],sE.prototype,"arenaClear",void 0),tr([C({type:Boolean})],sE.prototype,"farcaster",void 0),sE=tr([F("wui-qr-code")],sE);var sk=te`
  :host {
    display: block;
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-005);
    background: linear-gradient(
      120deg,
      var(--wui-color-bg-200) 5%,
      var(--wui-color-bg-200) 48%,
      var(--wui-color-bg-300) 55%,
      var(--wui-color-bg-300) 60%,
      var(--wui-color-bg-300) calc(60% + 10px),
      var(--wui-color-bg-200) calc(60% + 12px),
      var(--wui-color-bg-200) 100%
    );
    background-size: 250%;
    animation: shimmer 3s linear infinite reverse;
  }

  :host([variant='light']) {
    background: linear-gradient(
      120deg,
      var(--wui-color-bg-150) 5%,
      var(--wui-color-bg-150) 48%,
      var(--wui-color-bg-200) 55%,
      var(--wui-color-bg-200) 60%,
      var(--wui-color-bg-200) calc(60% + 10px),
      var(--wui-color-bg-150) calc(60% + 12px),
      var(--wui-color-bg-150) 100%
    );
    background-size: 250%;
  }

  @keyframes shimmer {
    from {
      background-position: -250% 0;
    }
    to {
      background-position: 250% 0;
    }
  }
`,Mi=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sA=class extends V{constructor(){super(...arguments),this.width="",this.height="",this.borderRadius="m",this.variant="default"}render(){return this.style.cssText=`
      width: ${this.width};
      height: ${this.height};
      border-radius: clamp(0px,var(--wui-border-radius-${this.borderRadius}), 40px);
    `,a2`<slot></slot>`}};sA.styles=[sk],Mi([C()],sA.prototype,"width",void 0),Mi([C()],sA.prototype,"height",void 0),Mi([C()],sA.prototype,"borderRadius",void 0),Mi([C()],sA.prototype,"variant",void 0),sA=Mi([F("wui-shimmer")],sA);var sN=te`
  .reown-logo {
    height: var(--wui-spacing-xxl);
  }
`;let sI=class extends V{render(){return a2`
      <wui-flex
        justifyContent="center"
        alignItems="center"
        gap="xs"
        .padding=${["0","0","l","0"]}
      >
        <wui-text variant="small-500" color="fg-100"> UX by </wui-text>
        <wui-icon name="reown" size="xxxl" class="reown-logo"></wui-icon>
      </wui-flex>
    `}};sI.styles=[or,oa,sN],sI=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I}([F("wui-ux-by-reown")],sI);var sS=te`
  @keyframes fadein {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  wui-shimmer {
    width: 100%;
    aspect-ratio: 1 / 1;
    border-radius: clamp(0px, var(--wui-border-radius-l), 40px) !important;
  }

  wui-qr-code {
    opacity: 0;
    animation-duration: 200ms;
    animation-timing-function: ease;
    animation-name: fadein;
    animation-fill-mode: forwards;
  }
`;let s_=class extends ze{constructor(){super(),this.forceUpdate=()=>{this.requestUpdate()},window.addEventListener("resize",this.forceUpdate),tI.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet?.name??"WalletConnect",platform:"qrcode"}})}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.forEach(f=>f()),window.removeEventListener("resize",this.forceUpdate)}render(){return this.onRenderProxy(),a2`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        .padding=${["0","xl","xl","xl"]}
        gap="xl"
      >
        <wui-shimmer borderRadius="l" width="100%"> ${this.qrCodeTemplate()} </wui-shimmer>

        <wui-text variant="paragraph-500" color="fg-100">
          Scan this QR Code with your phone
        </wui-text>
        ${this.copyTemplate()}
      </wui-flex>
      <w3m-mobile-download-links .wallet=${this.wallet}></w3m-mobile-download-links>
    `}onRenderProxy(){!this.ready&&this.uri&&(this.timeout=setTimeout(()=>{this.ready=!0},200))}qrCodeTemplate(){if(!this.uri||!this.ready)return null;let f=this.getBoundingClientRect().width-40,w=this.wallet?this.wallet.name:void 0;return tG.setWcLinking(void 0),tG.setRecentWallet(this.wallet),a2` <wui-qr-code
      size=${f}
      theme=${tB.state.themeMode}
      uri=${this.uri}
      imageSrc=${re(tm.getWalletImage(this.wallet))}
      color=${re(tB.state.themeVariables["--w3m-qr-color"])}
      alt=${re(w)}
      data-testid="wui-qr-code"
    ></wui-qr-code>`}copyTemplate(){let f=!this.uri||!this.ready;return a2`<wui-link
      .disabled=${f}
      @click=${this.onCopyUri}
      color="fg-200"
      data-testid="copy-wc2-uri"
    >
      <wui-icon size="xs" color="fg-200" slot="iconLeft" name="copy"></wui-icon>
      Copy link
    </wui-link>`}};s_.styles=sS,s_=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I}([F("w3m-connecting-wc-qrcode")],s_);let sT=class extends V{constructor(){if(super(),this.wallet=t$.state.data?.wallet,!this.wallet)throw Error("w3m-connecting-wc-unsupported: No wallet provided");tI.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"browser"}})}render(){return a2`
      <wui-flex
        flexDirection="column"
        alignItems="center"
        .padding=${["3xl","xl","xl","xl"]}
        gap="xl"
      >
        <wui-wallet-image
          size="lg"
          imageSrc=${re(tm.getWalletImage(this.wallet))}
        ></wui-wallet-image>

        <wui-text variant="paragraph-500" color="fg-100">Not Detected</wui-text>
      </wui-flex>

      <w3m-mobile-download-links .wallet=${this.wallet}></w3m-mobile-download-links>
    `}};sT=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I}([F("w3m-connecting-wc-unsupported")],sT);var u0=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sO=class extends ze{constructor(){if(super(),this.isLoading=!0,!this.wallet)throw Error("w3m-connecting-wc-web: No wallet provided");this.onConnect=this.onConnectProxy.bind(this),this.secondaryBtnLabel="Open",this.secondaryLabel="Open and continue in a new browser tab",this.secondaryBtnIcon="externalLink",this.updateLoadingState(),this.unsubscribe.push(tG.subscribeKey("wcUri",()=>{this.updateLoadingState()})),tI.sendEvent({type:"track",event:"SELECT_WALLET",properties:{name:this.wallet.name,platform:"web"}})}updateLoadingState(){this.isLoading=!this.uri}onConnectProxy(){if(this.wallet?.webapp_link&&this.uri)try{this.error=!1;let{webapp_link:f,name:w}=this.wallet,{redirect:b,href:k}=ts.formatUniversalUrl(f,this.uri);tG.setWcLinking({name:w,href:k}),tG.setRecentWallet(this.wallet),ts.openHref(b,"_blank")}catch{this.error=!0}}};u0([H()],sO.prototype,"isLoading",void 0),sO=u0([F("w3m-connecting-wc-web")],sO);var Js=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sP=class extends V{constructor(){super(),this.wallet=t$.state.data?.wallet,this.platform=void 0,this.platforms=[],this.isSiwxEnabled=!!ty.state.siwx,this.determinePlatforms(),this.initializeConnection()}render(){return a2`
      ${this.headerTemplate()}
      <div>${this.platformTemplate()}</div>
      <wui-ux-by-reown></wui-ux-by-reown>
    `}async initializeConnection(f=!1){if(!("browser"===this.platform||ty.state.manualWCControl&&!f))try{let{wcPairingExpiry:w,status:b}=tG.state;(f||ty.state.enableEmbedded||ts.isPairingExpired(w)||"connecting"===b)&&(await tG.connectWalletConnect(),this.isSiwxEnabled||iV.close())}catch(f){tI.sendEvent({type:"track",event:"CONNECT_ERROR",properties:{message:f?.message??"Unknown"}}),tG.setWcError(!0),tH.showError(f.message??"Connection error"),tG.resetWcConnection(),t$.goBack()}}determinePlatforms(){if(!this.wallet){this.platforms.push("qrcode"),this.platform="qrcode";return}if(this.platform)return;let{mobile_link:f,desktop_link:w,webapp_link:b,injected:k,rdns:A}=this.wallet,N=k?.map(({injected_id:f})=>f).filter(Boolean),I=[...A?[A]:N??[]],S=!ty.state.isUniversalProvider&&I.length,T=tG.checkInstalled(I),O=S&&T,P=w&&!ts.isMobile();O&&!iM.state.noAdapters&&this.platforms.push("browser"),f&&this.platforms.push(ts.isMobile()?"mobile":"qrcode"),b&&this.platforms.push("web"),P&&this.platforms.push("desktop"),O||!S||iM.state.noAdapters||this.platforms.push("unsupported"),this.platform=this.platforms[0]}platformTemplate(){switch(this.platform){case"browser":return a2`<w3m-connecting-wc-browser></w3m-connecting-wc-browser>`;case"web":return a2`<w3m-connecting-wc-web></w3m-connecting-wc-web>`;case"desktop":return a2`
          <w3m-connecting-wc-desktop .onRetry=${()=>this.initializeConnection(!0)}>
          </w3m-connecting-wc-desktop>
        `;case"mobile":return a2`
          <w3m-connecting-wc-mobile isMobile .onRetry=${()=>this.initializeConnection(!0)}>
          </w3m-connecting-wc-mobile>
        `;case"qrcode":return a2`<w3m-connecting-wc-qrcode></w3m-connecting-wc-qrcode>`;default:return a2`<w3m-connecting-wc-unsupported></w3m-connecting-wc-unsupported>`}}headerTemplate(){return this.platforms.length>1?a2`
      <w3m-connecting-header
        .platforms=${this.platforms}
        .onSelectPlatfrom=${this.onSelectPlatform.bind(this)}
      >
      </w3m-connecting-header>
    `:null}async onSelectPlatform(f){let w=this.shadowRoot?.querySelector("div");w&&(await w.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards",easing:"ease"}).finished,this.platform=f,w.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards",easing:"ease"}))}};Js([H()],sP.prototype,"platform",void 0),Js([H()],sP.prototype,"platforms",void 0),Js([H()],sP.prototype,"isSiwxEnabled",void 0),sP=Js([F("w3m-connecting-wc-view")],sP);var h0=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sR=class extends V{constructor(){super(...arguments),this.isMobile=ts.isMobile()}render(){if(this.isMobile){let{featured:f,recommended:w}=tP.state,{customWallets:b}=ty.state,k=tn.getRecentWallets(),A=f.length||w.length||b?.length||k.length;return a2`<wui-flex
        flexDirection="column"
        gap="xs"
        .margin=${["3xs","s","s","s"]}
      >
        ${A?a2`<w3m-connector-list></w3m-connector-list>`:null}
        <w3m-all-wallets-widget></w3m-all-wallets-widget>
      </wui-flex>`}return a2`<wui-flex flexDirection="column" .padding=${["0","0","l","0"]}>
      <w3m-connecting-wc-view></w3m-connecting-wc-view>
      <wui-flex flexDirection="column" .padding=${["0","m","0","m"]}>
        <w3m-all-wallets-widget></w3m-all-wallets-widget> </wui-flex
    ></wui-flex>`}};h0([H()],sR.prototype,"isMobile",void 0),sR=h0([F("w3m-connecting-wc-basic-view")],sR);let Wc=()=>new nm;let nm=class nm{};let s$=new WeakMap,sL=pc(class extends $u{render(f){return a4}update(f,[w]){let b=w!==this.G;return b&&void 0!==this.G&&this.rt(void 0),(b||this.lt!==this.ct)&&(this.G=w,this.ht=f.options?.host,this.rt(this.ct=f.element)),a4}rt(f){if(this.isConnected||(f=void 0),"function"==typeof this.G){let w=this.ht??globalThis,b=s$.get(w);void 0===b&&(b=new WeakMap,s$.set(w,b)),void 0!==b.get(this.G)&&this.G.call(this.ht,void 0),b.set(this.G,f),void 0!==f&&this.G.call(this.ht,f)}else this.G.value=f}get lt(){return"function"==typeof this.G?s$.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var sB=te`
  :host {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  label {
    position: relative;
    display: inline-block;
    width: 32px;
    height: 22px;
  }

  input {
    width: 0;
    height: 0;
    opacity: 0;
  }

  span {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--wui-color-blue-100);
    border-width: 1px;
    border-style: solid;
    border-color: var(--wui-color-gray-glass-002);
    border-radius: 999px;
    transition:
      background-color var(--wui-ease-inout-power-1) var(--wui-duration-md),
      border-color var(--wui-ease-inout-power-1) var(--wui-duration-md);
    will-change: background-color, border-color;
  }

  span:before {
    position: absolute;
    content: '';
    height: 16px;
    width: 16px;
    left: 3px;
    top: 2px;
    background-color: var(--wui-color-inverse-100);
    transition: transform var(--wui-ease-inout-power-1) var(--wui-duration-lg);
    will-change: transform;
    border-radius: 50%;
  }

  input:checked + span {
    border-color: var(--wui-color-gray-glass-005);
    background-color: var(--wui-color-blue-100);
  }

  input:not(:checked) + span {
    background-color: var(--wui-color-gray-glass-010);
  }

  input:checked + span:before {
    transform: translateX(calc(100% - 7px));
  }
`,p0=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sM=class extends V{constructor(){super(...arguments),this.inputElementRef=Wc(),this.checked=void 0}render(){return a2`
      <label>
        <input
          ${sL(this.inputElementRef)}
          type="checkbox"
          ?checked=${re(this.checked)}
          @change=${this.dispatchChangeEvent.bind(this)}
        />
        <span></span>
      </label>
    `}dispatchChangeEvent(){this.dispatchEvent(new CustomEvent("switchChange",{detail:this.inputElementRef.value?.checked,bubbles:!0,composed:!0}))}};sM.styles=[or,oa,os,sB],p0([C({type:Boolean})],sM.prototype,"checked",void 0),sM=p0([F("wui-switch")],sM);var sU=te`
  :host {
    height: 100%;
  }

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: var(--wui-spacing-1xs);
    padding: var(--wui-spacing-xs) var(--wui-spacing-s);
    background-color: var(--wui-color-gray-glass-002);
    border-radius: var(--wui-border-radius-xs);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-002);
    transition: background-color var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: background-color;
    cursor: pointer;
  }

  wui-switch {
    pointer-events: none;
  }
`,f0=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sz=class extends V{constructor(){super(...arguments),this.checked=void 0}render(){return a2`
      <button>
        <wui-icon size="xl" name="walletConnectBrown"></wui-icon>
        <wui-switch ?checked=${re(this.checked)}></wui-switch>
      </button>
    `}};sz.styles=[or,oa,sU],f0([C({type:Boolean})],sz.prototype,"checked",void 0),sz=f0([F("wui-certified-switch")],sz);var sD=te`
  button {
    background-color: var(--wui-color-fg-300);
    border-radius: var(--wui-border-radius-4xs);
    width: 16px;
    height: 16px;
  }

  button:disabled {
    background-color: var(--wui-color-bg-300);
  }

  wui-icon {
    color: var(--wui-color-bg-200) !important;
  }

  button:focus-visible {
    background-color: var(--wui-color-fg-250);
    border: 1px solid var(--wui-color-accent-100);
  }

  @media (hover: hover) and (pointer: fine) {
    button:hover:enabled {
      background-color: var(--wui-color-fg-250);
    }

    button:active:enabled {
      background-color: var(--wui-color-fg-225);
    }
  }
`,g0=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sj=class extends V{constructor(){super(...arguments),this.icon="copy"}render(){return a2`
      <button>
        <wui-icon color="inherit" size="xxs" name=${this.icon}></wui-icon>
      </button>
    `}};sj.styles=[or,oa,sD],g0([C()],sj.prototype,"icon",void 0),sj=g0([F("wui-input-element")],sj);var sW=te`
  :host {
    position: relative;
    width: 100%;
    display: inline-block;
    color: var(--wui-color-fg-275);
  }

  input {
    width: 100%;
    border-radius: var(--wui-border-radius-xs);
    box-shadow: inset 0 0 0 1px var(--wui-color-gray-glass-002);
    background: var(--wui-color-gray-glass-002);
    font-size: var(--wui-font-size-paragraph);
    letter-spacing: var(--wui-letter-spacing-paragraph);
    color: var(--wui-color-fg-100);
    transition:
      background-color var(--wui-ease-inout-power-1) var(--wui-duration-md),
      border-color var(--wui-ease-inout-power-1) var(--wui-duration-md),
      box-shadow var(--wui-ease-inout-power-1) var(--wui-duration-md);
    will-change: background-color, border-color, box-shadow;
    caret-color: var(--wui-color-accent-100);
  }

  input:disabled {
    cursor: not-allowed;
    border: 1px solid var(--wui-color-gray-glass-010);
  }

  input:disabled::placeholder,
  input:disabled + wui-icon {
    color: var(--wui-color-fg-300);
  }

  input::placeholder {
    color: var(--wui-color-fg-275);
  }

  input:focus:enabled {
    background-color: var(--wui-color-gray-glass-005);
    -webkit-box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0px 0px 0px 4px var(--wui-box-shadow-blue);
    -moz-box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0px 0px 0px 4px var(--wui-box-shadow-blue);
    box-shadow:
      inset 0 0 0 1px var(--wui-color-accent-100),
      0px 0px 0px 4px var(--wui-box-shadow-blue);
  }

  input:hover:enabled {
    background-color: var(--wui-color-gray-glass-005);
  }

  wui-icon {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
  }

  .wui-size-sm {
    padding: 9px var(--wui-spacing-m) 10px var(--wui-spacing-s);
  }

  wui-icon + .wui-size-sm {
    padding: 9px var(--wui-spacing-m) 10px 36px;
  }

  wui-icon[data-input='sm'] {
    left: var(--wui-spacing-s);
  }

  .wui-size-md {
    padding: 15px var(--wui-spacing-m) var(--wui-spacing-l) var(--wui-spacing-m);
  }

  wui-icon + .wui-size-md,
  wui-loading-spinner + .wui-size-md {
    padding: 10.5px var(--wui-spacing-3xl) 10.5px var(--wui-spacing-3xl);
  }

  wui-icon[data-input='md'] {
    left: var(--wui-spacing-l);
  }

  .wui-size-lg {
    padding: var(--wui-spacing-s) var(--wui-spacing-s) var(--wui-spacing-s) var(--wui-spacing-l);
    letter-spacing: var(--wui-letter-spacing-medium-title);
    font-size: var(--wui-font-size-medium-title);
    font-weight: var(--wui-font-weight-light);
    line-height: 130%;
    color: var(--wui-color-fg-100);
    height: 64px;
  }

  .wui-padding-right-xs {
    padding-right: var(--wui-spacing-xs);
  }

  .wui-padding-right-s {
    padding-right: var(--wui-spacing-s);
  }

  .wui-padding-right-m {
    padding-right: var(--wui-spacing-m);
  }

  .wui-padding-right-l {
    padding-right: var(--wui-spacing-l);
  }

  .wui-padding-right-xl {
    padding-right: var(--wui-spacing-xl);
  }

  .wui-padding-right-2xl {
    padding-right: var(--wui-spacing-2xl);
  }

  .wui-padding-right-3xl {
    padding-right: var(--wui-spacing-3xl);
  }

  .wui-padding-right-4xl {
    padding-right: var(--wui-spacing-4xl);
  }

  .wui-padding-right-5xl {
    padding-right: var(--wui-spacing-5xl);
  }

  wui-icon + .wui-size-lg,
  wui-loading-spinner + .wui-size-lg {
    padding-left: 50px;
  }

  wui-icon[data-input='lg'] {
    left: var(--wui-spacing-l);
  }

  .wui-size-mdl {
    padding: 17.25px var(--wui-spacing-m) 17.25px var(--wui-spacing-m);
  }
  wui-icon + .wui-size-mdl,
  wui-loading-spinner + .wui-size-mdl {
    padding: 17.25px var(--wui-spacing-3xl) 17.25px 40px;
  }
  wui-icon[data-input='mdl'] {
    left: var(--wui-spacing-m);
  }

  input:placeholder-shown ~ ::slotted(wui-input-element),
  input:placeholder-shown ~ ::slotted(wui-icon) {
    opacity: 0;
    pointer-events: none;
  }

  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  input[type='number'] {
    -moz-appearance: textfield;
  }

  ::slotted(wui-input-element),
  ::slotted(wui-icon) {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }

  ::slotted(wui-input-element) {
    right: var(--wui-spacing-m);
  }

  ::slotted(wui-icon) {
    right: 0px;
  }
`,Rt=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sH=class extends V{constructor(){super(...arguments),this.inputElementRef=Wc(),this.size="md",this.disabled=!1,this.placeholder="",this.type="text",this.value=""}render(){let f=`wui-padding-right-${this.inputRightPadding}`,w={[`wui-size-${this.size}`]:!0,[f]:!!this.inputRightPadding};return a2`${this.templateIcon()}
      <input
        data-testid="wui-input-text"
        ${sL(this.inputElementRef)}
        class=${oz(w)}
        type=${this.type}
        enterkeyhint=${re(this.enterKeyHint)}
        ?disabled=${this.disabled}
        placeholder=${this.placeholder}
        @input=${this.dispatchInputChangeEvent.bind(this)}
        .value=${this.value||""}
        tabindex=${re(this.tabIdx)}
      />
      <slot></slot>`}templateIcon(){return this.icon?a2`<wui-icon
        data-input=${this.size}
        size=${this.size}
        color="inherit"
        name=${this.icon}
      ></wui-icon>`:null}dispatchInputChangeEvent(){this.dispatchEvent(new CustomEvent("inputChange",{detail:this.inputElementRef.value?.value,bubbles:!0,composed:!0}))}};sH.styles=[or,oa,sW],Rt([C()],sH.prototype,"size",void 0),Rt([C()],sH.prototype,"icon",void 0),Rt([C({type:Boolean})],sH.prototype,"disabled",void 0),Rt([C()],sH.prototype,"placeholder",void 0),Rt([C()],sH.prototype,"type",void 0),Rt([C()],sH.prototype,"keyHint",void 0),Rt([C()],sH.prototype,"value",void 0),Rt([C()],sH.prototype,"inputRightPadding",void 0),Rt([C()],sH.prototype,"tabIdx",void 0),sH=Rt([F("wui-input-text")],sH);var sF=te`
  :host {
    position: relative;
    display: inline-block;
    width: 100%;
  }
`;let sV=class extends V{constructor(){super(...arguments),this.inputComponentRef=Wc()}render(){return a2`
      <wui-input-text
        ${sL(this.inputComponentRef)}
        placeholder="Search wallet"
        icon="search"
        type="search"
        enterKeyHint="search"
        size="sm"
      >
        <wui-input-element @click=${this.clearValue} icon="close"></wui-input-element>
      </wui-input-text>
    `}clearValue(){let f=this.inputComponentRef.value?.inputElementRef.value;f&&(f.value="",f.focus(),f.dispatchEvent(new Event("input")))}};sV.styles=[or,sF],sV=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I}([F("wui-search-bar")],sV);let sZ=a3`<svg  viewBox="0 0 48 54" fill="none">
  <path
    d="M43.4605 10.7248L28.0485 1.61089C25.5438 0.129705 22.4562 0.129705 19.9515 1.61088L4.53951 10.7248C2.03626 12.2051 0.5 14.9365 0.5 17.886V36.1139C0.5 39.0635 2.03626 41.7949 4.53951 43.2752L19.9515 52.3891C22.4562 53.8703 25.5438 53.8703 28.0485 52.3891L43.4605 43.2752C45.9637 41.7949 47.5 39.0635 47.5 36.114V17.8861C47.5 14.9365 45.9637 12.2051 43.4605 10.7248Z"
  />
</svg>`;var sq=te`
  :host {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 104px;
    row-gap: var(--wui-spacing-xs);
    padding: var(--wui-spacing-xs) 10px;
    background-color: var(--wui-color-gray-glass-002);
    border-radius: clamp(0px, var(--wui-border-radius-xs), 20px);
    position: relative;
  }

  wui-shimmer[data-type='network'] {
    border: none;
    -webkit-clip-path: var(--wui-path-network);
    clip-path: var(--wui-path-network);
  }

  svg {
    position: absolute;
    width: 48px;
    height: 54px;
    z-index: 1;
  }

  svg > path {
    stroke: var(--wui-color-gray-glass-010);
    stroke-width: 1px;
  }

  @media (max-width: 350px) {
    :host {
      width: 100%;
    }
  }
`,w0=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sG=class extends V{constructor(){super(...arguments),this.type="wallet"}render(){return a2`
      ${this.shimmerTemplate()}
      <wui-shimmer width="56px" height="20px" borderRadius="xs"></wui-shimmer>
    `}shimmerTemplate(){return"network"===this.type?a2` <wui-shimmer
          data-type=${this.type}
          width="48px"
          height="54px"
          borderRadius="xs"
        ></wui-shimmer>
        ${sZ}`:a2`<wui-shimmer width="56px" height="56px" borderRadius="xs"></wui-shimmer>`}};sG.styles=[or,oa,sq],w0([C()],sG.prototype,"type",void 0),sG=w0([F("wui-card-select-loader")],sG);var sK=te`
  :host {
    display: grid;
    width: inherit;
    height: inherit;
  }
`,vt=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sY=class extends V{render(){return this.style.cssText=`
      grid-template-rows: ${this.gridTemplateRows};
      grid-template-columns: ${this.gridTemplateColumns};
      justify-items: ${this.justifyItems};
      align-items: ${this.alignItems};
      justify-content: ${this.justifyContent};
      align-content: ${this.alignContent};
      column-gap: ${this.columnGap&&`var(--wui-spacing-${this.columnGap})`};
      row-gap: ${this.rowGap&&`var(--wui-spacing-${this.rowGap})`};
      gap: ${this.gap&&`var(--wui-spacing-${this.gap})`};
      padding-top: ${this.padding&&ol.getSpacingStyles(this.padding,0)};
      padding-right: ${this.padding&&ol.getSpacingStyles(this.padding,1)};
      padding-bottom: ${this.padding&&ol.getSpacingStyles(this.padding,2)};
      padding-left: ${this.padding&&ol.getSpacingStyles(this.padding,3)};
      margin-top: ${this.margin&&ol.getSpacingStyles(this.margin,0)};
      margin-right: ${this.margin&&ol.getSpacingStyles(this.margin,1)};
      margin-bottom: ${this.margin&&ol.getSpacingStyles(this.margin,2)};
      margin-left: ${this.margin&&ol.getSpacingStyles(this.margin,3)};
    `,a2`<slot></slot>`}};sY.styles=[or,sK],vt([C()],sY.prototype,"gridTemplateRows",void 0),vt([C()],sY.prototype,"gridTemplateColumns",void 0),vt([C()],sY.prototype,"justifyItems",void 0),vt([C()],sY.prototype,"alignItems",void 0),vt([C()],sY.prototype,"justifyContent",void 0),vt([C()],sY.prototype,"alignContent",void 0),vt([C()],sY.prototype,"columnGap",void 0),vt([C()],sY.prototype,"rowGap",void 0),vt([C()],sY.prototype,"gap",void 0),vt([C()],sY.prototype,"padding",void 0),vt([C()],sY.prototype,"margin",void 0),sY=vt([F("wui-grid")],sY);var sJ=te`
  button {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    width: 104px;
    row-gap: var(--wui-spacing-xs);
    padding: var(--wui-spacing-s) var(--wui-spacing-0);
    background-color: var(--wui-color-gray-glass-002);
    border-radius: clamp(0px, var(--wui-border-radius-xs), 20px);
    transition:
      color var(--wui-duration-lg) var(--wui-ease-out-power-1),
      background-color var(--wui-duration-lg) var(--wui-ease-out-power-1),
      border-radius var(--wui-duration-lg) var(--wui-ease-out-power-1);
    will-change: background-color, color, border-radius;
    outline: none;
    border: none;
  }

  button > wui-flex > wui-text {
    color: var(--wui-color-fg-100);
    max-width: 86px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    justify-content: center;
  }

  button > wui-flex > wui-text.certified {
    max-width: 66px;
  }

  button:hover:enabled {
    background-color: var(--wui-color-gray-glass-005);
  }

  button:disabled > wui-flex > wui-text {
    color: var(--wui-color-gray-glass-015);
  }

  [data-selected='true'] {
    background-color: var(--wui-color-accent-glass-020);
  }

  @media (hover: hover) and (pointer: fine) {
    [data-selected='true']:hover:enabled {
      background-color: var(--wui-color-accent-glass-015);
    }
  }

  [data-selected='true']:active:enabled {
    background-color: var(--wui-color-accent-glass-010);
  }

  @media (max-width: 350px) {
    button {
      width: 100%;
    }
  }
`,zi=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let sX=class extends V{constructor(){super(),this.observer=new IntersectionObserver(()=>{}),this.visible=!1,this.imageSrc=void 0,this.imageLoading=!1,this.wallet=void 0,this.observer=new IntersectionObserver(f=>{f.forEach(f=>{f.isIntersecting?(this.visible=!0,this.fetchImageSrc()):this.visible=!1})},{threshold:.01})}firstUpdated(){this.observer.observe(this)}disconnectedCallback(){this.observer.disconnect()}render(){let f=this.wallet?.badge_type==="certified";return a2`
      <button>
        ${this.imageTemplate()}
        <wui-flex flexDirection="row" alignItems="center" justifyContent="center" gap="3xs">
          <wui-text
            variant="tiny-500"
            color="inherit"
            class=${re(f?"certified":void 0)}
            >${this.wallet?.name}</wui-text
          >
          ${f?a2`<wui-icon size="sm" name="walletConnectBrown"></wui-icon>`:null}
        </wui-flex>
      </button>
    `}imageTemplate(){return(this.visible||this.imageSrc)&&!this.imageLoading?a2`
      <wui-wallet-image
        size="md"
        imageSrc=${re(this.imageSrc)}
        name=${this.wallet?.name}
        .installed=${this.wallet?.installed}
        badgeSize="sm"
      >
      </wui-wallet-image>
    `:this.shimmerTemplate()}shimmerTemplate(){return a2`<wui-shimmer width="56px" height="56px" borderRadius="xs"></wui-shimmer>`}async fetchImageSrc(){this.wallet&&(this.imageSrc=tm.getWalletImage(this.wallet),this.imageSrc||(this.imageLoading=!0,this.imageSrc=await tm.fetchWalletImage(this.wallet.image_id),this.imageLoading=!1))}};sX.styles=sJ,zi([H()],sX.prototype,"visible",void 0),zi([H()],sX.prototype,"imageSrc",void 0),zi([H()],sX.prototype,"imageLoading",void 0),zi([C()],sX.prototype,"wallet",void 0),sX=zi([F("w3m-all-wallets-list-item")],sX);var sQ=te`
  wui-grid {
    max-height: clamp(360px, 400px, 80vh);
    overflow: scroll;
    scrollbar-width: none;
    grid-auto-rows: min-content;
    grid-template-columns: repeat(auto-fill, 104px);
  }

  @media (max-width: 350px) {
    wui-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  wui-grid[data-scroll='false'] {
    overflow: hidden;
  }

  wui-grid::-webkit-scrollbar {
    display: none;
  }

  wui-loading-spinner {
    padding-top: var(--wui-spacing-l);
    padding-bottom: var(--wui-spacing-l);
    justify-content: center;
    grid-column: 1 / span 4;
  }
`,Wi=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let s0="local-paginator",s1=class extends V{constructor(){super(),this.unsubscribe=[],this.paginationObserver=void 0,this.loading=!tP.state.wallets.length,this.wallets=tP.state.wallets,this.recommended=tP.state.recommended,this.featured=tP.state.featured,this.unsubscribe.push(tP.subscribeKey("wallets",f=>this.wallets=f),tP.subscribeKey("recommended",f=>this.recommended=f),tP.subscribeKey("featured",f=>this.featured=f))}firstUpdated(){this.initialFetch(),this.createPaginationObserver()}disconnectedCallback(){this.unsubscribe.forEach(f=>f()),this.paginationObserver?.disconnect()}render(){return a2`
      <wui-grid
        data-scroll=${!this.loading}
        .padding=${["0","s","s","s"]}
        columnGap="xxs"
        rowGap="l"
        justifyContent="space-between"
      >
        ${this.loading?this.shimmerTemplate(16):this.walletsTemplate()}
        ${this.paginationLoaderTemplate()}
      </wui-grid>
    `}async initialFetch(){this.loading=!0;let f=this.shadowRoot?.querySelector("wui-grid");f&&(await tP.fetchWalletsByPage({page:1}),await f.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards",easing:"ease"}).finished,this.loading=!1,f.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards",easing:"ease"}))}shimmerTemplate(f,w){return[...Array(f)].map(()=>a2`
        <wui-card-select-loader type="wallet" id=${re(w)}></wui-card-select-loader>
      `)}walletsTemplate(){let f=ts.uniqueBy([...this.featured,...this.recommended,...this.wallets],"id");return ab.markWalletsAsInstalled(f).map(f=>a2`
        <w3m-all-wallets-list-item
          @click=${()=>this.onConnectWallet(f)}
          .wallet=${f}
        ></w3m-all-wallets-list-item>
      `)}paginationLoaderTemplate(){let{wallets:f,recommended:w,featured:b,count:k}=tP.state,A=window.innerWidth<352?3:4,N=f.length+w.length,I=Math.ceil(N/A)*A-N+A;return I-=f.length?b.length%A:0,0===k&&b.length>0?null:0===k||[...b,...f,...w].length<k?this.shimmerTemplate(I,s0):null}createPaginationObserver(){let f=this.shadowRoot?.querySelector(`#${s0}`);f&&(this.paginationObserver=new IntersectionObserver(([f])=>{if(f?.isIntersecting&&!this.loading){let{page:f,count:w,wallets:b}=tP.state;b.length<w&&tP.fetchWalletsByPage({page:f+1})}}),this.paginationObserver.observe(f))}onConnectWallet(f){tz.selectWalletConnector(f)}};s1.styles=sQ,Wi([H()],s1.prototype,"loading",void 0),Wi([H()],s1.prototype,"wallets",void 0),Wi([H()],s1.prototype,"recommended",void 0),Wi([H()],s1.prototype,"featured",void 0),s1=Wi([F("w3m-all-wallets-list")],s1);var s3=te`
  wui-grid,
  wui-loading-spinner,
  wui-flex {
    height: 360px;
  }

  wui-grid {
    overflow: scroll;
    scrollbar-width: none;
    grid-auto-rows: min-content;
    grid-template-columns: repeat(auto-fill, 104px);
  }

  wui-grid[data-scroll='false'] {
    overflow: hidden;
  }

  wui-grid::-webkit-scrollbar {
    display: none;
  }

  wui-loading-spinner {
    justify-content: center;
    align-items: center;
  }

  @media (max-width: 350px) {
    wui-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
`,ia=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let s5=class extends V{constructor(){super(...arguments),this.prevQuery="",this.prevBadge=void 0,this.loading=!0,this.query=""}render(){return this.onSearch(),this.loading?a2`<wui-loading-spinner color="accent-100"></wui-loading-spinner>`:this.walletsTemplate()}async onSearch(){(this.query.trim()!==this.prevQuery.trim()||this.badge!==this.prevBadge)&&(this.prevQuery=this.query,this.prevBadge=this.badge,this.loading=!0,await tP.searchWallet({search:this.query,badge:this.badge}),this.loading=!1)}walletsTemplate(){let{search:f}=tP.state,w=ab.markWalletsAsInstalled(f);return f.length?a2`
      <wui-grid
        data-testid="wallet-list"
        .padding=${["0","s","s","s"]}
        rowGap="l"
        columnGap="xs"
        justifyContent="space-between"
      >
        ${w.map(f=>a2`
            <w3m-all-wallets-list-item
              @click=${()=>this.onConnectWallet(f)}
              .wallet=${f}
              data-testid="wallet-search-item-${f.id}"
            ></w3m-all-wallets-list-item>
          `)}
      </wui-grid>
    `:a2`
        <wui-flex
          data-testid="no-wallet-found"
          justifyContent="center"
          alignItems="center"
          gap="s"
          flexDirection="column"
        >
          <wui-icon-box
            size="lg"
            iconColor="fg-200"
            backgroundColor="fg-300"
            icon="wallet"
            background="transparent"
          ></wui-icon-box>
          <wui-text data-testid="no-wallet-found-text" color="fg-200" variant="paragraph-500">
            No Wallet found
          </wui-text>
        </wui-flex>
      `}onConnectWallet(f){tz.selectWalletConnector(f)}};s5.styles=s3,ia([H()],s5.prototype,"loading",void 0),ia([C()],s5.prototype,"query",void 0),ia([C()],s5.prototype,"badge",void 0),s5=ia([F("w3m-all-wallets-search")],s5);var Vc=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let s4=class extends V{constructor(){super(...arguments),this.search="",this.onDebouncedSearch=ts.debounce(f=>{this.search=f})}render(){let f=this.search.length>=2;return a2`
      <wui-flex .padding=${["0","s","s","s"]} gap="xs">
        <wui-search-bar @inputChange=${this.onInputChange.bind(this)}></wui-search-bar>
        <wui-certified-switch
          ?checked=${this.badge}
          @click=${this.onClick.bind(this)}
          data-testid="wui-certified-switch"
        ></wui-certified-switch>
        ${this.qrButtonTemplate()}
      </wui-flex>
      ${f||this.badge?a2`<w3m-all-wallets-search
            query=${this.search}
            badge=${re(this.badge)}
          ></w3m-all-wallets-search>`:a2`<w3m-all-wallets-list badge=${re(this.badge)}></w3m-all-wallets-list>`}
    `}onInputChange(f){this.onDebouncedSearch(f.detail)}onClick(){if("certified"===this.badge){this.badge=void 0;return}this.badge="certified",tH.showSvg("Only WalletConnect certified",{icon:"walletConnectBrown",iconColor:"accent-100"})}qrButtonTemplate(){return ts.isMobile()?a2`
        <wui-icon-box
          size="lg"
          iconSize="xl"
          iconColor="accent-100"
          backgroundColor="accent-100"
          icon="qrCode"
          background="transparent"
          border
          borderColor="wui-accent-glass-010"
          @click=${this.onWalletConnectQr.bind(this)}
        ></wui-icon-box>
      `:null}onWalletConnectQr(){t$.push("ConnectingWalletConnect")}};Vc([H()],s4.prototype,"search",void 0),Vc([H()],s4.prototype,"badge",void 0),s4=Vc([F("w3m-all-wallets-view")],s4);var s6=te`
  button {
    column-gap: var(--wui-spacing-s);
    padding: 11px 18px 11px var(--wui-spacing-s);
    width: 100%;
    background-color: var(--wui-color-gray-glass-002);
    border-radius: var(--wui-border-radius-xs);
    color: var(--wui-color-fg-250);
    transition:
      color var(--wui-ease-out-power-1) var(--wui-duration-md),
      background-color var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: color, background-color;
  }

  button[data-iconvariant='square'],
  button[data-iconvariant='square-blue'] {
    padding: 6px 18px 6px 9px;
  }

  button > wui-flex {
    flex: 1;
  }

  button > wui-image {
    width: 32px;
    height: 32px;
    box-shadow: 0 0 0 2px var(--wui-color-gray-glass-005);
    border-radius: var(--wui-border-radius-3xl);
  }

  button > wui-icon {
    width: 36px;
    height: 36px;
    transition: opacity var(--wui-ease-out-power-1) var(--wui-duration-md);
    will-change: opacity;
  }

  button > wui-icon-box[data-variant='blue'] {
    box-shadow: 0 0 0 2px var(--wui-color-accent-glass-005);
  }

  button > wui-icon-box[data-variant='overlay'] {
    box-shadow: 0 0 0 2px var(--wui-color-gray-glass-005);
  }

  button > wui-icon-box[data-variant='square-blue'] {
    border-radius: var(--wui-border-radius-3xs);
    position: relative;
    border: none;
    width: 36px;
    height: 36px;
  }

  button > wui-icon-box[data-variant='square-blue']::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: inherit;
    border: 1px solid var(--wui-color-accent-glass-010);
    pointer-events: none;
  }

  button > wui-icon:last-child {
    width: 14px;
    height: 14px;
  }

  button:disabled {
    color: var(--wui-color-gray-glass-020);
  }

  button[data-loading='true'] > wui-icon {
    opacity: 0;
  }

  wui-loading-spinner {
    position: absolute;
    right: 18px;
    top: 50%;
    transform: translateY(-50%);
  }
`,It=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let s8=class extends V{constructor(){super(...arguments),this.tabIdx=void 0,this.variant="icon",this.disabled=!1,this.imageSrc=void 0,this.alt=void 0,this.chevron=!1,this.loading=!1}render(){return a2`
      <button
        ?disabled=${!!this.loading||!!this.disabled}
        data-loading=${this.loading}
        data-iconvariant=${re(this.iconVariant)}
        tabindex=${re(this.tabIdx)}
      >
        ${this.loadingTemplate()} ${this.visualTemplate()}
        <wui-flex gap="3xs">
          <slot></slot>
        </wui-flex>
        ${this.chevronTemplate()}
      </button>
    `}visualTemplate(){if("image"===this.variant&&this.imageSrc)return a2`<wui-image src=${this.imageSrc} alt=${this.alt??"list item"}></wui-image>`;if("square"===this.iconVariant&&this.icon&&"icon"===this.variant)return a2`<wui-icon name=${this.icon}></wui-icon>`;if("icon"===this.variant&&this.icon&&this.iconVariant){let f=["blue","square-blue"].includes(this.iconVariant)?"accent-100":"fg-200",w="square-blue"===this.iconVariant?"mdl":"md",b=this.iconSize?this.iconSize:w;return a2`
        <wui-icon-box
          data-variant=${this.iconVariant}
          icon=${this.icon}
          iconSize=${b}
          background="transparent"
          iconColor=${f}
          backgroundColor=${f}
          size=${w}
        ></wui-icon-box>
      `}return null}loadingTemplate(){return this.loading?a2`<wui-loading-spinner
        data-testid="wui-list-item-loading-spinner"
        color="fg-300"
      ></wui-loading-spinner>`:a2``}chevronTemplate(){return this.chevron?a2`<wui-icon size="inherit" color="fg-200" name="chevronRight"></wui-icon>`:null}};s8.styles=[or,oa,s6],It([C()],s8.prototype,"icon",void 0),It([C()],s8.prototype,"iconSize",void 0),It([C()],s8.prototype,"tabIdx",void 0),It([C()],s8.prototype,"variant",void 0),It([C()],s8.prototype,"iconVariant",void 0),It([C({type:Boolean})],s8.prototype,"disabled",void 0),It([C()],s8.prototype,"imageSrc",void 0),It([C()],s8.prototype,"alt",void 0),It([C({type:Boolean})],s8.prototype,"chevron",void 0),It([C({type:Boolean})],s8.prototype,"loading",void 0),s8=It([F("wui-list-item")],s8);let s7=class extends V{constructor(){super(...arguments),this.wallet=t$.state.data?.wallet}render(){if(!this.wallet)throw Error("w3m-downloads-view");return a2`
      <wui-flex gap="xs" flexDirection="column" .padding=${["s","s","l","s"]}>
        ${this.chromeTemplate()} ${this.iosTemplate()} ${this.androidTemplate()}
        ${this.homepageTemplate()}
      </wui-flex>
    `}chromeTemplate(){return this.wallet?.chrome_store?a2`<wui-list-item
      variant="icon"
      icon="chromeStore"
      iconVariant="square"
      @click=${this.onChromeStore.bind(this)}
      chevron
    >
      <wui-text variant="paragraph-500" color="fg-100">Chrome Extension</wui-text>
    </wui-list-item>`:null}iosTemplate(){return this.wallet?.app_store?a2`<wui-list-item
      variant="icon"
      icon="appStore"
      iconVariant="square"
      @click=${this.onAppStore.bind(this)}
      chevron
    >
      <wui-text variant="paragraph-500" color="fg-100">iOS App</wui-text>
    </wui-list-item>`:null}androidTemplate(){return this.wallet?.play_store?a2`<wui-list-item
      variant="icon"
      icon="playStore"
      iconVariant="square"
      @click=${this.onPlayStore.bind(this)}
      chevron
    >
      <wui-text variant="paragraph-500" color="fg-100">Android App</wui-text>
    </wui-list-item>`:null}homepageTemplate(){return this.wallet?.homepage?a2`
      <wui-list-item
        variant="icon"
        icon="browser"
        iconVariant="square-blue"
        @click=${this.onHomePage.bind(this)}
        chevron
      >
        <wui-text variant="paragraph-500" color="fg-100">Website</wui-text>
      </wui-list-item>
    `:null}onChromeStore(){this.wallet?.chrome_store&&ts.openHref(this.wallet.chrome_store,"_blank")}onAppStore(){this.wallet?.app_store&&ts.openHref(this.wallet.app_store,"_blank")}onPlayStore(){this.wallet?.play_store&&ts.openHref(this.wallet.play_store,"_blank")}onHomePage(){this.wallet?.homepage&&ts.openHref(this.wallet.homepage,"_blank")}};s7=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I}([F("w3m-downloads-view")],s7);var s9=Object.freeze({__proto__:null,get W3mConnectingWcBasicView(){return sR},get W3mAllWalletsView(){return s4},get W3mDownloadsView(){return s7}}),le=te`
  :host {
    display: block;
    border-radius: clamp(0px, var(--wui-border-radius-l), 44px);
    box-shadow: 0 0 0 1px var(--wui-color-gray-glass-005);
    background-color: var(--wui-color-modal-bg);
    overflow: hidden;
  }

  :host([data-embedded='true']) {
    box-shadow:
      0 0 0 1px var(--wui-color-gray-glass-005),
      0px 4px 12px 4px var(--w3m-card-embedded-shadow-color);
  }
`;let lr=class extends V{render(){return a2`<slot></slot>`}};lr.styles=[or,le],lr=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I}([F("wui-card")],lr);var li=te`
  :host {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--wui-spacing-s);
    border-radius: var(--wui-border-radius-s);
    border: 1px solid var(--wui-color-dark-glass-100);
    box-sizing: border-box;
    background-color: var(--wui-color-bg-325);
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.25);
  }

  wui-flex {
    width: 100%;
  }

  wui-text {
    word-break: break-word;
    flex: 1;
  }

  .close {
    cursor: pointer;
  }

  .icon-box {
    height: 40px;
    width: 40px;
    border-radius: var(--wui-border-radius-3xs);
    background-color: var(--local-icon-bg-value);
  }
`,Fi=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let la=class extends V{constructor(){super(...arguments),this.message="",this.backgroundColor="accent-100",this.iconColor="accent-100",this.icon="info"}render(){return this.style.cssText=`
      --local-icon-bg-value: var(--wui-color-${this.backgroundColor});
   `,a2`
      <wui-flex flexDirection="row" justifyContent="space-between" alignItems="center">
        <wui-flex columnGap="xs" flexDirection="row" alignItems="center">
          <wui-flex
            flexDirection="row"
            alignItems="center"
            justifyContent="center"
            class="icon-box"
          >
            <wui-icon color=${this.iconColor} size="md" name=${this.icon}></wui-icon>
          </wui-flex>
          <wui-text variant="small-500" color="bg-350" data-testid="wui-alertbar-text"
            >${this.message}</wui-text
          >
        </wui-flex>
        <wui-icon
          class="close"
          color="bg-350"
          size="sm"
          name="close"
          @click=${this.onClose}
        ></wui-icon>
      </wui-flex>
    `}onClose(){tx.close()}};la.styles=[or,li],Fi([C()],la.prototype,"message",void 0),Fi([C()],la.prototype,"backgroundColor",void 0),Fi([C()],la.prototype,"iconColor",void 0),Fi([C()],la.prototype,"icon",void 0),la=Fi([F("wui-alertbar")],la);var ln=te`
  :host {
    display: block;
    position: absolute;
    top: var(--wui-spacing-s);
    left: var(--wui-spacing-l);
    right: var(--wui-spacing-l);
    opacity: 0;
    pointer-events: none;
  }
`,b0=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let ls={info:{backgroundColor:"fg-350",iconColor:"fg-325",icon:"info"},success:{backgroundColor:"success-glass-reown-020",iconColor:"success-125",icon:"checkmark"},warning:{backgroundColor:"warning-glass-reown-020",iconColor:"warning-100",icon:"warningCircle"},error:{backgroundColor:"error-glass-reown-020",iconColor:"error-125",icon:"exclamationTriangle"}},ll=class extends V{constructor(){super(),this.unsubscribe=[],this.open=tx.state.open,this.onOpen(!0),this.unsubscribe.push(tx.subscribeKey("open",f=>{this.open=f,this.onOpen(!1)}))}disconnectedCallback(){this.unsubscribe.forEach(f=>f())}render(){let{message:f,variant:w}=tx.state,b=ls[w];return a2`
      <wui-alertbar
        message=${f}
        backgroundColor=${b?.backgroundColor}
        iconColor=${b?.iconColor}
        icon=${b?.icon}
      ></wui-alertbar>
    `}onOpen(f){this.open?(this.animate([{opacity:0,transform:"scale(0.85)"},{opacity:1,transform:"scale(1)"}],{duration:150,fill:"forwards",easing:"ease"}),this.style.cssText="pointer-events: auto"):f||(this.animate([{opacity:1,transform:"scale(1)"},{opacity:0,transform:"scale(0.85)"}],{duration:150,fill:"forwards",easing:"ease"}),this.style.cssText="pointer-events: none")}};ll.styles=ln,b0([H()],ll.prototype,"open",void 0),ll=b0([F("w3m-alertbar")],ll);var lc=te`
  button {
    border-radius: var(--local-border-radius);
    color: var(--wui-color-fg-100);
    padding: var(--local-padding);
  }

  @media (max-width: 700px) {
    button {
      padding: var(--wui-spacing-s);
    }
  }

  button > wui-icon {
    pointer-events: none;
  }

  button:disabled > wui-icon {
    color: var(--wui-color-bg-300) !important;
  }

  button:disabled {
    background-color: transparent;
  }
`,Hi=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let lu=class extends V{constructor(){super(...arguments),this.size="md",this.disabled=!1,this.icon="copy",this.iconColor="inherit"}render(){let f="lg"===this.size?"--wui-border-radius-xs":"--wui-border-radius-xxs",w="lg"===this.size?"--wui-spacing-1xs":"--wui-spacing-2xs";return this.style.cssText=`
    --local-border-radius: var(${f});
    --local-padding: var(${w});
`,a2`
      <button ?disabled=${this.disabled}>
        <wui-icon color=${this.iconColor} size=${this.size} name=${this.icon}></wui-icon>
      </button>
    `}};lu.styles=[or,oa,os,lc],Hi([C()],lu.prototype,"size",void 0),Hi([C({type:Boolean})],lu.prototype,"disabled",void 0),Hi([C()],lu.prototype,"icon",void 0),Hi([C()],lu.prototype,"iconColor",void 0),lu=Hi([F("wui-icon-link")],lu);var lg=te`
  button {
    display: block;
    display: flex;
    align-items: center;
    padding: var(--wui-spacing-xxs);
    gap: var(--wui-spacing-xxs);
    transition: all var(--wui-ease-out-power-1) var(--wui-duration-md);
    border-radius: var(--wui-border-radius-xxs);
  }

  wui-image {
    border-radius: 100%;
    width: var(--wui-spacing-xl);
    height: var(--wui-spacing-xl);
  }

  wui-icon-box {
    width: var(--wui-spacing-xl);
    height: var(--wui-spacing-xl);
  }

  button:hover {
    background-color: var(--wui-color-gray-glass-002);
  }

  button:active {
    background-color: var(--wui-color-gray-glass-005);
  }
`,v0=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let lf=class extends V{constructor(){super(...arguments),this.imageSrc=""}render(){return a2`<button>
      ${this.imageTemplate()}
      <wui-icon size="xs" color="fg-200" name="chevronBottom"></wui-icon>
    </button>`}imageTemplate(){return this.imageSrc?a2`<wui-image src=${this.imageSrc} alt="select visual"></wui-image>`:a2`<wui-icon-box
      size="xxs"
      iconColor="fg-200"
      backgroundColor="fg-100"
      background="opaque"
      icon="networkPlaceholder"
    ></wui-icon-box>`}};lf.styles=[or,oa,os,lg],v0([C()],lf.prototype,"imageSrc",void 0),lf=v0([F("wui-select")],lf);var lw=te`
  :host {
    height: 64px;
  }

  wui-text {
    text-transform: capitalize;
  }

  wui-flex.w3m-header-title {
    transform: translateY(0);
    opacity: 1;
  }

  wui-flex.w3m-header-title[view-direction='prev'] {
    animation:
      slide-down-out 120ms forwards var(--wui-ease-out-power-2),
      slide-down-in 120ms forwards var(--wui-ease-out-power-2);
    animation-delay: 0ms, 200ms;
  }

  wui-flex.w3m-header-title[view-direction='next'] {
    animation:
      slide-up-out 120ms forwards var(--wui-ease-out-power-2),
      slide-up-in 120ms forwards var(--wui-ease-out-power-2);
    animation-delay: 0ms, 200ms;
  }

  wui-icon-link[data-hidden='true'] {
    opacity: 0 !important;
    pointer-events: none;
  }

  @keyframes slide-up-out {
    from {
      transform: translateY(0px);
      opacity: 1;
    }
    to {
      transform: translateY(3px);
      opacity: 0;
    }
  }

  @keyframes slide-up-in {
    from {
      transform: translateY(-3px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes slide-down-out {
    from {
      transform: translateY(0px);
      opacity: 1;
    }
    to {
      transform: translateY(-3px);
      opacity: 0;
    }
  }

  @keyframes slide-down-in {
    from {
      transform: translateY(3px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`,Lt=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let lm=["SmartSessionList"];function qc(){let f=t$.state.data?.connector?.name,w=t$.state.data?.wallet?.name,b=t$.state.data?.network?.name,k=w??f,A=tz.getConnectors();return{Connect:`Connect ${1===A.length&&A[0]?.id==="w3m-email"?"Email":""} Wallet`,Create:"Create Wallet",ChooseAccountName:void 0,Account:void 0,AccountSettings:void 0,AllWallets:"All Wallets",ApproveTransaction:"Approve Transaction",BuyInProgress:"Buy",ConnectingExternal:k??"Connect Wallet",ConnectingWalletConnect:k??"WalletConnect",ConnectingWalletConnectBasic:"WalletConnect",ConnectingSiwe:"Sign In",Convert:"Convert",ConvertSelectToken:"Select token",ConvertPreview:"Preview convert",Downloads:k?`Get ${k}`:"Downloads",EmailLogin:"Email Login",EmailVerifyOtp:"Confirm Email",EmailVerifyDevice:"Register Device",GetWallet:"Get a wallet",Networks:"Choose Network",OnRampProviders:"Choose Provider",OnRampActivity:"Activity",OnRampTokenSelect:"Select Token",OnRampFiatSelect:"Select Currency",Profile:void 0,SwitchNetwork:b??"Switch Network",SwitchAddress:"Switch Address",Transactions:"Activity",UnsupportedChain:"Switch Network",UpgradeEmailWallet:"Upgrade your Wallet",UpdateEmailWallet:"Edit Email",UpdateEmailPrimaryOtp:"Confirm Current Email",UpdateEmailSecondaryOtp:"Confirm New Email",WhatIsABuy:"What is Buy?",RegisterAccountName:"Choose name",RegisterAccountNameSuccess:"",WalletReceive:"Receive",WalletCompatibleNetworks:"Compatible Networks",Swap:"Swap",SwapSelectToken:"Select token",SwapPreview:"Preview swap",WalletSend:"Send",WalletSendPreview:"Review send",WalletSendSelectToken:"Select Token",WhatIsANetwork:"What is a network?",WhatIsAWallet:"What is a wallet?",ConnectWallets:"Connect wallet",ConnectSocials:"All socials",ConnectingSocial:iH.state.socialProvider?iH.state.socialProvider:"Connect Social",ConnectingMultiChain:"Select chain",ConnectingFarcaster:"Farcaster",SwitchActiveChain:"Switch chain",SmartSessionCreated:void 0,SmartSessionList:"Smart Sessions",SIWXSignMessage:"Sign In"}}let lv=class extends V{constructor(){super(),this.unsubscribe=[],this.heading=qc()[t$.state.view],this.network=iM.state.activeCaipNetwork,this.networkImage=tm.getNetworkImage(this.network),this.buffering=!1,this.showBack=!1,this.prevHistoryLength=1,this.view=t$.state.view,this.viewDirection="",this.headerText=qc()[t$.state.view],this.unsubscribe.push(tu.subscribeNetworkImages(()=>{this.networkImage=tm.getNetworkImage(this.network)}),t$.subscribeKey("view",f=>{setTimeout(()=>{this.view=f,this.headerText=qc()[f]},av.ANIMATION_DURATIONS.HeaderText),this.onViewChange(),this.onHistoryChange()}),tG.subscribeKey("buffering",f=>this.buffering=f),iM.subscribeKey("activeCaipNetwork",f=>{this.network=f,this.networkImage=tm.getNetworkImage(this.network)}))}disconnectCallback(){this.unsubscribe.forEach(f=>f())}render(){return a2`
      <wui-flex .padding=${this.getPadding()} justifyContent="space-between" alignItems="center">
        ${this.leftHeaderTemplate()} ${this.titleTemplate()} ${this.rightHeaderTemplate()}
      </wui-flex>
    `}onWalletHelp(){tI.sendEvent({type:"track",event:"CLICK_WALLET_HELP"}),t$.push("WhatIsAWallet")}async onClose(){"UnsupportedChain"===t$.state.view||await tF.isSIWXCloseDisabled()?iV.shake():iV.close()}rightHeaderTemplate(){let f=ty?.state?.features?.smartSessions;return"Account"===t$.state.view&&f?a2`<wui-flex>
      <wui-icon-link
        icon="clock"
        @click=${()=>t$.push("SmartSessionList")}
        data-testid="w3m-header-smart-sessions"
      ></wui-icon-link>
      ${this.closeButtonTemplate()}
    </wui-flex> `:this.closeButtonTemplate()}closeButtonTemplate(){return a2`
      <wui-icon-link
        ?disabled=${this.buffering}
        icon="close"
        @click=${this.onClose.bind(this)}
        data-testid="w3m-header-close"
      ></wui-icon-link>
    `}titleTemplate(){let f=lm.includes(this.view);return a2`
      <wui-flex
        view-direction="${this.viewDirection}"
        class="w3m-header-title"
        alignItems="center"
        gap="xs"
      >
        <wui-text variant="paragraph-700" color="fg-100" data-testid="w3m-header-text"
          >${this.headerText}</wui-text
        >
        ${f?a2`<wui-tag variant="main">Beta</wui-tag>`:null}
      </wui-flex>
    `}leftHeaderTemplate(){let{view:f}=t$.state,w="Connect"===f,b=ty.state.enableEmbedded,k=ty.state.enableNetworkSwitch;return"Account"===f&&k?a2`<wui-select
        id="dynamic"
        data-testid="w3m-account-select-network"
        active-network=${re(this.network?.name)}
        @click=${this.onNetworks.bind(this)}
        imageSrc=${re(this.networkImage)}
      ></wui-select>`:this.showBack&&!("ApproveTransaction"===f||"ConnectingSiwe"===f||w&&b)?a2`<wui-icon-link
        data-testid="header-back"
        id="dynamic"
        icon="chevronLeft"
        ?disabled=${this.buffering}
        @click=${this.onGoBack.bind(this)}
      ></wui-icon-link>`:a2`<wui-icon-link
      data-hidden=${!w}
      id="dynamic"
      icon="helpCircle"
      @click=${this.onWalletHelp.bind(this)}
    ></wui-icon-link>`}onNetworks(){this.isAllowedNetworkSwitch()&&(tI.sendEvent({type:"track",event:"CLICK_NETWORKS"}),t$.push("Networks"))}isAllowedNetworkSwitch(){let f=iM.getAllRequestedCaipNetworks(),w=!!f&&f.length>1,b=f?.find(({id:f})=>f===this.network?.id);return w||!b}getPadding(){return this.heading?["l","2l","l","2l"]:["0","2l","0","2l"]}onViewChange(){let{history:f}=t$.state,w=av.VIEW_DIRECTION.Next;f.length<this.prevHistoryLength&&(w=av.VIEW_DIRECTION.Prev),this.prevHistoryLength=f.length,this.viewDirection=w}async onHistoryChange(){let{history:f}=t$.state,w=this.shadowRoot?.querySelector("#dynamic");f.length>1&&!this.showBack&&w?(await w.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards",easing:"ease"}).finished,this.showBack=!0,w.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards",easing:"ease"})):f.length<=1&&this.showBack&&w&&(await w.animate([{opacity:1},{opacity:0}],{duration:200,fill:"forwards",easing:"ease"}).finished,this.showBack=!1,w.animate([{opacity:0},{opacity:1}],{duration:200,fill:"forwards",easing:"ease"}))}onGoBack(){t$.goBack()}};lv.styles=lw,Lt([H()],lv.prototype,"heading",void 0),Lt([H()],lv.prototype,"network",void 0),Lt([H()],lv.prototype,"networkImage",void 0),Lt([H()],lv.prototype,"buffering",void 0),Lt([H()],lv.prototype,"showBack",void 0),Lt([H()],lv.prototype,"prevHistoryLength",void 0),Lt([H()],lv.prototype,"view",void 0),Lt([H()],lv.prototype,"viewDirection",void 0),Lt([H()],lv.prototype,"headerText",void 0),lv=Lt([F("w3m-header")],lv);var lb=te`
  :host {
    display: flex;
    column-gap: var(--wui-spacing-s);
    align-items: center;
    padding: var(--wui-spacing-xs) var(--wui-spacing-m) var(--wui-spacing-xs) var(--wui-spacing-xs);
    border-radius: var(--wui-border-radius-s);
    border: 1px solid var(--wui-color-gray-glass-005);
    box-sizing: border-box;
    background-color: var(--wui-color-bg-175);
    box-shadow:
      0px 14px 64px -4px rgba(0, 0, 0, 0.15),
      0px 8px 22px -6px rgba(0, 0, 0, 0.15);

    max-width: 300px;
  }

  :host wui-loading-spinner {
    margin-left: var(--wui-spacing-3xs);
  }
`,Yr=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let ly=class extends V{constructor(){super(...arguments),this.backgroundColor="accent-100",this.iconColor="accent-100",this.icon="checkmark",this.message="",this.loading=!1,this.iconType="default"}render(){return a2`
      ${this.templateIcon()}
      <wui-text variant="paragraph-500" color="fg-100" data-testid="wui-snackbar-message"
        >${this.message}</wui-text
      >
    `}templateIcon(){return this.loading?a2`<wui-loading-spinner size="md" color="accent-100"></wui-loading-spinner>`:"default"===this.iconType?a2`<wui-icon size="xl" color=${this.iconColor} name=${this.icon}></wui-icon>`:a2`<wui-icon-box
      size="sm"
      iconSize="xs"
      iconColor=${this.iconColor}
      backgroundColor=${this.backgroundColor}
      icon=${this.icon}
      background="opaque"
    ></wui-icon-box>`}};ly.styles=[or,lb],Yr([C()],ly.prototype,"backgroundColor",void 0),Yr([C()],ly.prototype,"iconColor",void 0),Yr([C()],ly.prototype,"icon",void 0),Yr([C()],ly.prototype,"message",void 0),Yr([C()],ly.prototype,"loading",void 0),Yr([C()],ly.prototype,"iconType",void 0),ly=Yr([F("wui-snackbar")],ly);var lC=te`
  :host {
    display: block;
    position: absolute;
    opacity: 0;
    pointer-events: none;
    top: 11px;
    left: 50%;
    width: max-content;
  }
`,C0=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let lx={loading:void 0,success:{backgroundColor:"success-100",iconColor:"success-100",icon:"checkmark"},error:{backgroundColor:"error-100",iconColor:"error-100",icon:"close"}},lE=class extends V{constructor(){super(),this.unsubscribe=[],this.timeout=void 0,this.open=tH.state.open,this.unsubscribe.push(tH.subscribeKey("open",f=>{this.open=f,this.onOpen()}))}disconnectedCallback(){clearTimeout(this.timeout),this.unsubscribe.forEach(f=>f())}render(){let{message:f,variant:w,svg:b}=tH.state,k=lx[w],{icon:A,iconColor:N}=b??k??{};return a2`
      <wui-snackbar
        message=${f}
        backgroundColor=${k?.backgroundColor}
        iconColor=${N}
        icon=${A}
        .loading=${"loading"===w}
      ></wui-snackbar>
    `}onOpen(){clearTimeout(this.timeout),this.open?(this.animate([{opacity:0,transform:"translateX(-50%) scale(0.85)"},{opacity:1,transform:"translateX(-50%) scale(1)"}],{duration:150,fill:"forwards",easing:"ease"}),this.timeout&&clearTimeout(this.timeout),tH.state.autoClose&&(this.timeout=setTimeout(()=>tH.hide(),2500))):this.animate([{opacity:1,transform:"translateX(-50%) scale(1)"},{opacity:0,transform:"translateX(-50%) scale(0.85)"}],{duration:150,fill:"forwards",easing:"ease"})}};lE.styles=lC,C0([H()],lE.prototype,"open",void 0),lE=C0([F("w3m-snackbar")],lE);var lk=te`
  :host {
    pointer-events: none;
  }

  :host > wui-flex {
    display: var(--w3m-tooltip-display);
    opacity: var(--w3m-tooltip-opacity);
    padding: 9px var(--wui-spacing-s) 10px var(--wui-spacing-s);
    border-radius: var(--wui-border-radius-xxs);
    color: var(--wui-color-bg-100);
    position: fixed;
    top: var(--w3m-tooltip-top);
    left: var(--w3m-tooltip-left);
    transform: translate(calc(-50% + var(--w3m-tooltip-parent-width)), calc(-100% - 8px));
    max-width: calc(var(--w3m-modal-width) - var(--wui-spacing-xl));
    transition: opacity 0.2s var(--wui-ease-out-power-2);
    will-change: opacity;
  }

  :host([data-variant='shade']) > wui-flex {
    background-color: var(--wui-color-bg-150);
    border: 1px solid var(--wui-color-gray-glass-005);
  }

  :host([data-variant='shade']) > wui-flex > wui-text {
    color: var(--wui-color-fg-150);
  }

  :host([data-variant='fill']) > wui-flex {
    background-color: var(--wui-color-fg-100);
    border: none;
  }

  wui-icon {
    position: absolute;
    width: 12px !important;
    height: 4px !important;
    color: var(--wui-color-bg-150);
  }

  wui-icon[data-placement='top'] {
    bottom: 0px;
    left: 50%;
    transform: translate(-50%, 95%);
  }

  wui-icon[data-placement='bottom'] {
    top: 0;
    left: 50%;
    transform: translate(-50%, -95%) rotate(180deg);
  }

  wui-icon[data-placement='right'] {
    top: 50%;
    left: 0;
    transform: translate(-65%, -50%) rotate(90deg);
  }

  wui-icon[data-placement='left'] {
    top: 50%;
    right: 0%;
    transform: translate(65%, -50%) rotate(270deg);
  }
`,Vi=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let lA=class extends V{constructor(){super(),this.unsubscribe=[],this.open=iK.state.open,this.message=iK.state.message,this.triggerRect=iK.state.triggerRect,this.variant=iK.state.variant,this.unsubscribe.push(iK.subscribe(f=>{this.open=f.open,this.message=f.message,this.triggerRect=f.triggerRect,this.variant=f.variant}))}disconnectedCallback(){this.unsubscribe.forEach(f=>f())}render(){this.dataset.variant=this.variant;let f=this.triggerRect.top,w=this.triggerRect.left;return this.style.cssText=`
    --w3m-tooltip-top: ${f}px;
    --w3m-tooltip-left: ${w}px;
    --w3m-tooltip-parent-width: ${this.triggerRect.width/2}px;
    --w3m-tooltip-display: ${this.open?"flex":"none"};
    --w3m-tooltip-opacity: ${this.open?1:0};
    `,a2`<wui-flex>
      <wui-icon data-placement="top" color="fg-100" size="inherit" name="cursor"></wui-icon>
      <wui-text color="inherit" variant="small-500">${this.message}</wui-text>
    </wui-flex>`}};lA.styles=[lk],Vi([H()],lA.prototype,"open",void 0),Vi([H()],lA.prototype,"message",void 0),Vi([H()],lA.prototype,"triggerRect",void 0),Vi([H()],lA.prototype,"variant",void 0),lA=Vi([F("w3m-tooltip"),F("w3m-tooltip")],lA);var lN=te`
  :host {
    --prev-height: 0px;
    --new-height: 0px;
    display: block;
  }

  div.w3m-router-container {
    transform: translateY(0);
    opacity: 1;
  }

  div.w3m-router-container[view-direction='prev'] {
    animation:
      slide-left-out 150ms forwards ease,
      slide-left-in 150ms forwards ease;
    animation-delay: 0ms, 200ms;
  }

  div.w3m-router-container[view-direction='next'] {
    animation:
      slide-right-out 150ms forwards ease,
      slide-right-in 150ms forwards ease;
    animation-delay: 0ms, 200ms;
  }

  @keyframes slide-left-out {
    from {
      transform: translateX(0px);
      opacity: 1;
    }
    to {
      transform: translateX(10px);
      opacity: 0;
    }
  }

  @keyframes slide-left-in {
    from {
      transform: translateX(-10px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slide-right-out {
    from {
      transform: translateX(0px);
      opacity: 1;
    }
    to {
      transform: translateX(-10px);
      opacity: 0;
    }
  }

  @keyframes slide-right-in {
    from {
      transform: translateX(10px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`,Kc=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let lI=class extends V{constructor(){super(),this.resizeObserver=void 0,this.prevHeight="0px",this.prevHistoryLength=1,this.unsubscribe=[],this.view=t$.state.view,this.viewDirection="",this.unsubscribe.push(t$.subscribeKey("view",f=>this.onViewChange(f)))}firstUpdated(){this.resizeObserver=new ResizeObserver(([f])=>{let w=`${f?.contentRect.height}px`;"0px"!==this.prevHeight&&(this.style.setProperty("--prev-height",this.prevHeight),this.style.setProperty("--new-height",w),this.style.animation="w3m-view-height 150ms forwards ease",this.style.height="auto"),setTimeout(()=>{this.prevHeight=w,this.style.animation="unset"},av.ANIMATION_DURATIONS.ModalHeight)}),this.resizeObserver?.observe(this.getWrapper())}disconnectedCallback(){this.resizeObserver?.unobserve(this.getWrapper()),this.unsubscribe.forEach(f=>f())}render(){return a2`<div class="w3m-router-container" view-direction="${this.viewDirection}">
      ${this.viewTemplate()}
    </div>`}viewTemplate(){switch(this.view){case"AccountSettings":return a2`<w3m-account-settings-view></w3m-account-settings-view>`;case"Account":return a2`<w3m-account-view></w3m-account-view>`;case"AllWallets":return a2`<w3m-all-wallets-view></w3m-all-wallets-view>`;case"ApproveTransaction":return a2`<w3m-approve-transaction-view></w3m-approve-transaction-view>`;case"BuyInProgress":return a2`<w3m-buy-in-progress-view></w3m-buy-in-progress-view>`;case"ChooseAccountName":return a2`<w3m-choose-account-name-view></w3m-choose-account-name-view>`;case"Connect":default:return a2`<w3m-connect-view></w3m-connect-view>`;case"Create":return a2`<w3m-connect-view walletGuide="explore"></w3m-connect-view>`;case"ConnectingWalletConnect":return a2`<w3m-connecting-wc-view></w3m-connecting-wc-view>`;case"ConnectingWalletConnectBasic":return a2`<w3m-connecting-wc-basic-view></w3m-connecting-wc-basic-view>`;case"ConnectingExternal":return a2`<w3m-connecting-external-view></w3m-connecting-external-view>`;case"ConnectingSiwe":return a2`<w3m-connecting-siwe-view></w3m-connecting-siwe-view>`;case"ConnectWallets":return a2`<w3m-connect-wallets-view></w3m-connect-wallets-view>`;case"ConnectSocials":return a2`<w3m-connect-socials-view></w3m-connect-socials-view>`;case"ConnectingSocial":return a2`<w3m-connecting-social-view></w3m-connecting-social-view>`;case"Downloads":return a2`<w3m-downloads-view></w3m-downloads-view>`;case"EmailLogin":return a2`<w3m-email-login-view></w3m-email-login-view>`;case"EmailVerifyOtp":return a2`<w3m-email-verify-otp-view></w3m-email-verify-otp-view>`;case"EmailVerifyDevice":return a2`<w3m-email-verify-device-view></w3m-email-verify-device-view>`;case"GetWallet":return a2`<w3m-get-wallet-view></w3m-get-wallet-view>`;case"Networks":return a2`<w3m-networks-view></w3m-networks-view>`;case"SwitchNetwork":return a2`<w3m-network-switch-view></w3m-network-switch-view>`;case"Profile":return a2`<w3m-profile-view></w3m-profile-view>`;case"SwitchAddress":return a2`<w3m-switch-address-view></w3m-switch-address-view>`;case"Transactions":return a2`<w3m-transactions-view></w3m-transactions-view>`;case"OnRampProviders":return a2`<w3m-onramp-providers-view></w3m-onramp-providers-view>`;case"OnRampActivity":return a2`<w3m-onramp-activity-view></w3m-onramp-activity-view>`;case"OnRampTokenSelect":return a2`<w3m-onramp-token-select-view></w3m-onramp-token-select-view>`;case"OnRampFiatSelect":return a2`<w3m-onramp-fiat-select-view></w3m-onramp-fiat-select-view>`;case"UpgradeEmailWallet":return a2`<w3m-upgrade-wallet-view></w3m-upgrade-wallet-view>`;case"UpdateEmailWallet":return a2`<w3m-update-email-wallet-view></w3m-update-email-wallet-view>`;case"UpdateEmailPrimaryOtp":return a2`<w3m-update-email-primary-otp-view></w3m-update-email-primary-otp-view>`;case"UpdateEmailSecondaryOtp":return a2`<w3m-update-email-secondary-otp-view></w3m-update-email-secondary-otp-view>`;case"UnsupportedChain":return a2`<w3m-unsupported-chain-view></w3m-unsupported-chain-view>`;case"Swap":return a2`<w3m-swap-view></w3m-swap-view>`;case"SwapSelectToken":return a2`<w3m-swap-select-token-view></w3m-swap-select-token-view>`;case"SwapPreview":return a2`<w3m-swap-preview-view></w3m-swap-preview-view>`;case"WalletSend":return a2`<w3m-wallet-send-view></w3m-wallet-send-view>`;case"WalletSendSelectToken":return a2`<w3m-wallet-send-select-token-view></w3m-wallet-send-select-token-view>`;case"WalletSendPreview":return a2`<w3m-wallet-send-preview-view></w3m-wallet-send-preview-view>`;case"WhatIsABuy":return a2`<w3m-what-is-a-buy-view></w3m-what-is-a-buy-view>`;case"WalletReceive":return a2`<w3m-wallet-receive-view></w3m-wallet-receive-view>`;case"WalletCompatibleNetworks":return a2`<w3m-wallet-compatible-networks-view></w3m-wallet-compatible-networks-view>`;case"WhatIsAWallet":return a2`<w3m-what-is-a-wallet-view></w3m-what-is-a-wallet-view>`;case"ConnectingMultiChain":return a2`<w3m-connecting-multi-chain-view></w3m-connecting-multi-chain-view>`;case"WhatIsANetwork":return a2`<w3m-what-is-a-network-view></w3m-what-is-a-network-view>`;case"ConnectingFarcaster":return a2`<w3m-connecting-farcaster-view></w3m-connecting-farcaster-view>`;case"SwitchActiveChain":return a2`<w3m-switch-active-chain-view></w3m-switch-active-chain-view>`;case"RegisterAccountName":return a2`<w3m-register-account-name-view></w3m-register-account-name-view>`;case"RegisterAccountNameSuccess":return a2`<w3m-register-account-name-success-view></w3m-register-account-name-success-view>`;case"SmartSessionCreated":return a2`<w3m-smart-session-created-view></w3m-smart-session-created-view>`;case"SmartSessionList":return a2`<w3m-smart-session-list-view></w3m-smart-session-list-view>`;case"SIWXSignMessage":return a2`<w3m-siwx-sign-message-view></w3m-siwx-sign-message-view>`}}onViewChange(f){iK.hide();let w=av.VIEW_DIRECTION.Next,{history:b}=t$.state;b.length<this.prevHistoryLength&&(w=av.VIEW_DIRECTION.Prev),this.prevHistoryLength=b.length,this.viewDirection=w,setTimeout(()=>{this.view=f},av.ANIMATION_DURATIONS.ViewTransition)}getWrapper(){return this.shadowRoot?.querySelector("div")}};lI.styles=lN,Kc([H()],lI.prototype,"view",void 0),Kc([H()],lI.prototype,"viewDirection",void 0),lI=Kc([F("w3m-router")],lI);var lS=te`
  :host {
    z-index: var(--w3m-z-index);
    display: block;
    backface-visibility: hidden;
    will-change: opacity;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;
    opacity: 0;
    background-color: var(--wui-cover);
    transition: opacity 0.2s var(--wui-ease-out-power-2);
    will-change: opacity;
  }

  :host(.open) {
    opacity: 1;
  }

  :host(.embedded) {
    position: relative;
    pointer-events: unset;
    background: none;
    width: 100%;
    opacity: 1;
  }

  wui-card {
    max-width: var(--w3m-modal-width);
    width: 100%;
    position: relative;
    animation: zoom-in 0.2s var(--wui-ease-out-power-2);
    animation-fill-mode: backwards;
    outline: none;
    transition:
      border-radius var(--wui-duration-lg) var(--wui-ease-out-power-1),
      background-color var(--wui-duration-lg) var(--wui-ease-out-power-1);
    will-change: border-radius, background-color;
  }

  :host(.embedded) wui-card {
    max-width: 400px;
  }

  wui-card[shake='true'] {
    animation:
      zoom-in 0.2s var(--wui-ease-out-power-2),
      w3m-shake 0.5s var(--wui-ease-out-power-2);
  }

  wui-flex {
    overflow-x: hidden;
    overflow-y: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }

  @media (max-height: 700px) and (min-width: 431px) {
    wui-flex {
      align-items: flex-start;
    }

    wui-card {
      margin: var(--wui-spacing-xxl) 0px;
    }
  }

  @media (max-width: 430px) {
    wui-flex {
      align-items: flex-end;
    }

    wui-card {
      max-width: 100%;
      border-bottom-left-radius: var(--local-border-bottom-mobile-radius);
      border-bottom-right-radius: var(--local-border-bottom-mobile-radius);
      border-bottom: none;
      animation: slide-in 0.2s var(--wui-ease-out-power-2);
    }

    wui-card[shake='true'] {
      animation:
        slide-in 0.2s var(--wui-ease-out-power-2),
        w3m-shake 0.5s var(--wui-ease-out-power-2);
    }
  }

  @keyframes zoom-in {
    0% {
      transform: scale(0.95) translateY(0);
    }
    100% {
      transform: scale(1) translateY(0);
    }
  }

  @keyframes slide-in {
    0% {
      transform: scale(1) translateY(50px);
    }
    100% {
      transform: scale(1) translateY(0);
    }
  }

  @keyframes w3m-shake {
    0% {
      transform: scale(1) rotate(0deg);
    }
    20% {
      transform: scale(1) rotate(-1deg);
    }
    40% {
      transform: scale(1) rotate(1.5deg);
    }
    60% {
      transform: scale(1) rotate(-1.5deg);
    }
    80% {
      transform: scale(1) rotate(1deg);
    }
    100% {
      transform: scale(1) rotate(0deg);
    }
  }

  @keyframes w3m-view-height {
    from {
      height: var(--prev-height);
    }
    to {
      height: var(--new-height);
    }
  }
`,Jr=function(f,w,b,k){var A,N=arguments.length,I=N<3?w:null===k?k=Object.getOwnPropertyDescriptor(w,b):k;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)I=Reflect.decorate(f,w,b,k);else for(var S=f.length-1;S>=0;S--)(A=f[S])&&(I=(N<3?A(I):N>3?A(w,b,I):A(w,b))||I);return N>3&&I&&Object.defineProperty(w,b,I),I};let l_="scroll-lock",lT=class extends V{constructor(){super(),this.unsubscribe=[],this.abortController=void 0,this.hasPrefetched=!1,this.enableEmbedded=ty.state.enableEmbedded,this.open=iV.state.open,this.caipAddress=iM.state.activeCaipAddress,this.caipNetwork=iM.state.activeCaipNetwork,this.shake=iV.state.shake,this.filterByNamespace=tz.state.filterByNamespace,this.initializeTheming(),tP.prefetchAnalyticsConfig(),this.unsubscribe.push(iV.subscribeKey("open",f=>f?this.onOpen():this.onClose()),iV.subscribeKey("shake",f=>this.shake=f),iM.subscribeKey("activeCaipNetwork",f=>this.onNewNetwork(f)),iM.subscribeKey("activeCaipAddress",f=>this.onNewAddress(f)),ty.subscribeKey("enableEmbedded",f=>this.enableEmbedded=f),tz.subscribeKey("filterByNamespace",f=>{this.filterByNamespace===f||iM.getAccountData(f)?.caipAddress||(tP.fetchRecommendedWallets(),this.filterByNamespace=f)}))}firstUpdated(){if(this.caipAddress){if(this.enableEmbedded){iV.close(),this.prefetch();return}this.onNewAddress(this.caipAddress)}this.open&&this.onOpen(),this.enableEmbedded&&this.prefetch()}disconnectedCallback(){this.unsubscribe.forEach(f=>f()),this.onRemoveKeyboardListener()}render(){return this.style.cssText=`
      --local-border-bottom-mobile-radius: ${this.enableEmbedded?"clamp(0px, var(--wui-border-radius-l), 44px)":"0px"};
    `,this.enableEmbedded?a2`${this.contentTemplate()}
        <w3m-tooltip></w3m-tooltip> `:this.open?a2`
          <wui-flex @click=${this.onOverlayClick.bind(this)} data-testid="w3m-modal-overlay">
            ${this.contentTemplate()}
          </wui-flex>
          <w3m-tooltip></w3m-tooltip>
        `:null}contentTemplate(){return a2` <wui-card
      shake="${this.shake}"
      data-embedded="${re(this.enableEmbedded)}"
      role="alertdialog"
      aria-modal="true"
      tabindex="0"
      data-testid="w3m-modal-card"
    >
      <w3m-header></w3m-header>
      <w3m-router></w3m-router>
      <w3m-snackbar></w3m-snackbar>
      <w3m-alertbar></w3m-alertbar>
    </wui-card>`}async onOverlayClick(f){f.target===f.currentTarget&&await this.handleClose()}async handleClose(){"UnsupportedChain"===t$.state.view||await tF.isSIWXCloseDisabled()?iV.shake():iV.close()}initializeTheming(){let{themeVariables:f,themeMode:w}=tB.state,b=ol.getColorTheme(w);Tg(f,b)}onClose(){this.open=!1,this.classList.remove("open"),this.onScrollUnlock(),tH.hide(),this.onRemoveKeyboardListener()}onOpen(){this.open=!0,this.classList.add("open"),this.onScrollLock(),this.onAddKeyboardListener()}onScrollLock(){let f=document.createElement("style");f.dataset.w3m=l_,f.textContent=`
      body {
        touch-action: none;
        overflow: hidden;
        overscroll-behavior: contain;
      }
      w3m-modal {
        pointer-events: auto;
      }
    `,document.head.appendChild(f)}onScrollUnlock(){let f=document.head.querySelector(`style[data-w3m="${l_}"]`);f&&f.remove()}onAddKeyboardListener(){this.abortController=new AbortController;let f=this.shadowRoot?.querySelector("wui-card");f?.focus(),window.addEventListener("keydown",w=>{if("Escape"===w.key)this.handleClose();else if("Tab"===w.key){let{tagName:b}=w.target;!b||b.includes("W3M-")||b.includes("WUI-")||f?.focus()}},this.abortController)}onRemoveKeyboardListener(){this.abortController?.abort(),this.abortController=void 0}async onNewAddress(f){let w=iM.state.isSwitchingNamespace,b=ts.getPlainAddress(f);b||w?w&&b&&t$.goBack():iV.close(),await tF.initializeIfEnabled(),this.caipAddress=f,iM.setIsSwitchingNamespace(!1)}onNewNetwork(f){let w=this.caipNetwork,b=w?.caipNetworkId?.toString(),k=w?.chainNamespace,A=f?.caipNetworkId?.toString(),N=f?.chainNamespace,I=b!==A,S=w?.name===eX.UNSUPPORTED_NETWORK_NAME,T="ConnectingExternal"===t$.state.view,O=!this.caipAddress,P="UnsupportedChain"===t$.state.view,R=iV.state.open,$=!1;R&&!T&&(O?I&&($=!0):(P||I&&!(k!==N)&&!S)&&($=!0)),$&&"SIWXSignMessage"!==t$.state.view&&t$.goBack(),this.caipNetwork=f}prefetch(){this.hasPrefetched||(tP.prefetch(),tP.fetchWalletsByPage({page:1}),this.hasPrefetched=!0)}};lT.styles=lS,Jr([C({type:Boolean})],lT.prototype,"enableEmbedded",void 0),Jr([H()],lT.prototype,"open",void 0),Jr([H()],lT.prototype,"caipAddress",void 0),Jr([H()],lT.prototype,"caipNetwork",void 0),Jr([H()],lT.prototype,"shake",void 0),Jr([H()],lT.prototype,"filterByNamespace",void 0),lT=Jr([F("w3m-modal")],lT);var lO=Object.freeze({__proto__:null,get W3mModal(){return lT}});let lP=a3`<svg
  width="14"
  height="14"
  viewBox="0 0 14 14"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    fill="currentColor"
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M7.0023 0.875C7.48571 0.875 7.8776 1.26675 7.8776 1.75V6.125H12.2541C12.7375 6.125 13.1294 6.51675 13.1294 7C13.1294 7.48325 12.7375 7.875 12.2541 7.875H7.8776V12.25C7.8776 12.7332 7.48571 13.125 7.0023 13.125C6.51889 13.125 6.12701 12.7332 6.12701 12.25V7.875H1.75054C1.26713 7.875 0.875244 7.48325 0.875244 7C0.875244 6.51675 1.26713 6.125 1.75054 6.125H6.12701V1.75C6.12701 1.26675 6.51889 0.875 7.0023 0.875Z"
    fill="#667dff"
  /></svg
>`;var lR=Object.freeze({__proto__:null,addSvg:lP});let l$=a3`<svg fill="none" viewBox="0 0 24 24">
  <path
    style="fill: var(--wui-color-accent-100);"
    d="M10.2 6.6a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0ZM21 6.6a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0ZM10.2 17.4a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0ZM21 17.4a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0Z"
  />
</svg>`;var lL=Object.freeze({__proto__:null,allWalletsSvg:l$});let lB=a3`<svg
  fill="none"
  viewBox="0 0 21 20"
>
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M10.5 2.42908C6.31875 2.42908 2.92859 5.81989 2.92859 10.0034C2.92859 14.1869 6.31875 17.5777 10.5 17.5777C14.6813 17.5777 18.0714 14.1869 18.0714 10.0034C18.0714 5.81989 14.6813 2.42908 10.5 2.42908ZM0.928589 10.0034C0.928589 4.71596 5.21355 0.429077 10.5 0.429077C15.7865 0.429077 20.0714 4.71596 20.0714 10.0034C20.0714 15.2908 15.7865 19.5777 10.5 19.5777C5.21355 19.5777 0.928589 15.2908 0.928589 10.0034ZM10.5 5.75003C11.0523 5.75003 11.5 6.19774 11.5 6.75003L11.5 10.8343L12.7929 9.54137C13.1834 9.15085 13.8166 9.15085 14.2071 9.54137C14.5976 9.9319 14.5976 10.5651 14.2071 10.9556L11.2071 13.9556C10.8166 14.3461 10.1834 14.3461 9.79291 13.9556L6.79291 10.9556C6.40239 10.5651 6.40239 9.9319 6.79291 9.54137C7.18343 9.15085 7.8166 9.15085 8.20712 9.54137L9.50002 10.8343L9.50002 6.75003C9.50002 6.19774 9.94773 5.75003 10.5 5.75003Z"
    clip-rule="evenodd"
  /></svg
>`;var lM=Object.freeze({__proto__:null,arrowBottomCircleSvg:lB});let lU=a3`
<svg width="36" height="36">
  <path
    d="M28.724 0H7.271A7.269 7.269 0 0 0 0 7.272v21.46A7.268 7.268 0 0 0 7.271 36H28.73A7.272 7.272 0 0 0 36 28.728V7.272A7.275 7.275 0 0 0 28.724 0Z"
    fill="url(#a)"
  />
  <path
    d="m17.845 8.271.729-1.26a1.64 1.64 0 1 1 2.843 1.638l-7.023 12.159h5.08c1.646 0 2.569 1.935 1.853 3.276H6.434a1.632 1.632 0 0 1-1.638-1.638c0-.909.73-1.638 1.638-1.638h4.176l5.345-9.265-1.67-2.898a1.642 1.642 0 0 1 2.844-1.638l.716 1.264Zm-6.317 17.5-1.575 2.732a1.64 1.64 0 1 1-2.844-1.638l1.17-2.025c1.323-.41 2.398-.095 3.249.931Zm13.56-4.954h4.262c.909 0 1.638.729 1.638 1.638 0 .909-.73 1.638-1.638 1.638h-2.367l1.597 2.772c.45.788.185 1.782-.602 2.241a1.642 1.642 0 0 1-2.241-.603c-2.69-4.666-4.711-8.159-6.052-10.485-1.372-2.367-.391-4.743.576-5.549 1.075 1.846 2.682 4.631 4.828 8.348Z"
    fill="#fff"
  />
  <defs>
    <linearGradient id="a" x1="18" y1="0" x2="18" y2="36" gradientUnits="userSpaceOnUse">
      <stop stop-color="#18BFFB" />
      <stop offset="1" stop-color="#2072F3" />
    </linearGradient>
  </defs>
</svg>`;var lz=Object.freeze({__proto__:null,appStoreSvg:lU});let lD=a3`<svg fill="none" viewBox="0 0 40 40">
  <g clip-path="url(#a)">
    <g clip-path="url(#b)">
      <circle cx="20" cy="19.89" r="20" fill="#000" />
      <g clip-path="url(#c)">
        <path
          fill="#fff"
          d="M28.77 23.3c-.69 1.99-2.75 5.52-4.87 5.56-1.4.03-1.86-.84-3.46-.84-1.61 0-2.12.81-3.45.86-2.25.1-5.72-5.1-5.72-9.62 0-4.15 2.9-6.2 5.42-6.25 1.36-.02 2.64.92 3.47.92.83 0 2.38-1.13 4.02-.97.68.03 2.6.28 3.84 2.08-3.27 2.14-2.76 6.61.75 8.25ZM24.2 7.88c-2.47.1-4.49 2.69-4.2 4.84 2.28.17 4.47-2.39 4.2-4.84Z"
        />
      </g>
    </g>
  </g>
  <defs>
    <clipPath id="a"><rect width="40" height="40" fill="#fff" rx="20" /></clipPath>
    <clipPath id="b"><path fill="#fff" d="M0 0h40v40H0z" /></clipPath>
    <clipPath id="c"><path fill="#fff" d="M8 7.89h24v24H8z" /></clipPath>
  </defs>
</svg>`;var lj=Object.freeze({__proto__:null,appleSvg:lD});let lW=a3`<svg fill="none" viewBox="0 0 14 15">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M7 1.99a1 1 0 0 1 1 1v7.58l2.46-2.46a1 1 0 0 1 1.41 1.42L7.7 13.69a1 1 0 0 1-1.41 0L2.12 9.53A1 1 0 0 1 3.54 8.1L6 10.57V3a1 1 0 0 1 1-1Z"
    clip-rule="evenodd"
  />
</svg>`;var lH=Object.freeze({__proto__:null,arrowBottomSvg:lW});let lF=a3`<svg fill="none" viewBox="0 0 14 15">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M13 7.99a1 1 0 0 1-1 1H4.4l2.46 2.46a1 1 0 1 1-1.41 1.41L1.29 8.7a1 1 0 0 1 0-1.41L5.46 3.1a1 1 0 0 1 1.41 1.42L4.41 6.99H12a1 1 0 0 1 1 1Z"
    clip-rule="evenodd"
  />
</svg>`;var lV=Object.freeze({__proto__:null,arrowLeftSvg:lF});let lZ=a3`<svg fill="none" viewBox="0 0 14 15">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M1 7.99a1 1 0 0 1 1-1h7.58L7.12 4.53A1 1 0 1 1 8.54 3.1l4.16 4.17a1 1 0 0 1 0 1.41l-4.16 4.17a1 1 0 1 1-1.42-1.41l2.46-2.46H2a1 1 0 0 1-1-1Z"
    clip-rule="evenodd"
  />
</svg>`;var lq=Object.freeze({__proto__:null,arrowRightSvg:lZ});let lG=a3`<svg fill="none" viewBox="0 0 14 15">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M7 13.99a1 1 0 0 1-1-1V5.4L3.54 7.86a1 1 0 0 1-1.42-1.41L6.3 2.28a1 1 0 0 1 1.41 0l4.17 4.17a1 1 0 1 1-1.41 1.41L8 5.4v7.59a1 1 0 0 1-1 1Z"
    clip-rule="evenodd"
  />
</svg>`;var lK=Object.freeze({__proto__:null,arrowTopSvg:lG});let lY=a3`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="12"
  height="13"
  viewBox="0 0 12 13"
  fill="none"
>
  <path
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M5.61391 1.57124C5.85142 1.42873 6.14813 1.42873 6.38564 1.57124L11.0793 4.38749C11.9179 4.89067 11.5612 6.17864 10.5832 6.17864H9.96398V10.0358H10.2854C10.6996 10.0358 11.0354 10.3716 11.0354 10.7858C11.0354 11.2 10.6996 11.5358 10.2854 11.5358H1.71416C1.29995 11.5358 0.964172 11.2 0.964172 10.7858C0.964172 10.3716 1.29995 10.0358 1.71416 10.0358H2.03558L2.03558 6.17864H1.41637C0.438389 6.17864 0.0816547 4.89066 0.920263 4.38749L5.61391 1.57124ZM3.53554 6.17864V10.0358H5.24979V6.17864H3.53554ZM6.74976 6.17864V10.0358H8.46401V6.17864H6.74976ZM8.64913 4.67864H3.35043L5.99978 3.089L8.64913 4.67864Z"
    fill="currentColor"
  /></svg
>`;var lJ=Object.freeze({__proto__:null,bankSvg:lY});let lX=a3`<svg fill="none" viewBox="0 0 20 20">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M4 6.4a1 1 0 0 1-.46.89 6.98 6.98 0 0 0 .38 6.18A7 7 0 0 0 16.46 7.3a1 1 0 0 1-.47-.92 7 7 0 0 0-12 .03Zm-2.02-.5a9 9 0 1 1 16.03 8.2A9 9 0 0 1 1.98 5.9Z"
    clip-rule="evenodd"
  />
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M6.03 8.63c-1.46-.3-2.72-.75-3.6-1.35l-.02-.01-.14-.11a1 1 0 0 1 1.2-1.6l.1.08c.6.4 1.52.74 2.69 1 .16-.99.39-1.88.67-2.65.3-.79.68-1.5 1.15-2.02A2.58 2.58 0 0 1 9.99 1c.8 0 1.45.44 1.92.97.47.52.84 1.23 1.14 2.02.29.77.52 1.66.68 2.64a8 8 0 0 0 2.7-1l.26-.18h.48a1 1 0 0 1 .12 2c-.86.51-2.01.91-3.34 1.18a22.24 22.24 0 0 1-.03 3.19c1.45.29 2.7.73 3.58 1.31a1 1 0 0 1-1.1 1.68c-.6-.4-1.56-.76-2.75-1-.15.8-.36 1.55-.6 2.2-.3.79-.67 1.5-1.14 2.02-.47.53-1.12.97-1.92.97-.8 0-1.45-.44-1.91-.97a6.51 6.51 0 0 1-1.15-2.02c-.24-.65-.44-1.4-.6-2.2-1.18.24-2.13.6-2.73.99a1 1 0 1 1-1.1-1.67c.88-.58 2.12-1.03 3.57-1.31a22.03 22.03 0 0 1-.04-3.2Zm2.2-1.7c.15-.86.34-1.61.58-2.24.24-.65.51-1.12.76-1.4.25-.28.4-.29.42-.29.03 0 .17.01.42.3.25.27.52.74.77 1.4.23.62.43 1.37.57 2.22a19.96 19.96 0 0 1-3.52 0Zm-.18 4.6a20.1 20.1 0 0 1-.03-2.62 21.95 21.95 0 0 0 3.94 0 20.4 20.4 0 0 1-.03 2.63 21.97 21.97 0 0 0-3.88 0Zm.27 2c.13.66.3 1.26.49 1.78.24.65.51 1.12.76 1.4.25.28.4.29.42.29.03 0 .17-.01.42-.3.25-.27.52-.74.77-1.4.19-.5.36-1.1.49-1.78a20.03 20.03 0 0 0-3.35 0Z"
    clip-rule="evenodd"
  />
</svg>`;var lQ=Object.freeze({__proto__:null,browserSvg:lX});let l0=a3`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="12"
  height="13"
  viewBox="0 0 12 13"
  fill="none"
>
  <path
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M4.16072 2C4.17367 2 4.18665 2 4.19968 2L7.83857 2C8.36772 1.99998 8.82398 1.99996 9.19518 2.04018C9.5895 2.0829 9.97577 2.17811 10.3221 2.42971C10.5131 2.56849 10.6811 2.73647 10.8198 2.92749C11.0714 3.27379 11.1666 3.66007 11.2094 4.0544C11.2496 4.42561 11.2496 4.88188 11.2495 5.41105V7.58896C11.2496 8.11812 11.2496 8.57439 11.2094 8.94561C11.1666 9.33994 11.0714 9.72621 10.8198 10.0725C10.6811 10.2635 10.5131 10.4315 10.3221 10.5703C9.97577 10.8219 9.5895 10.9171 9.19518 10.9598C8.82398 11 8.36772 11 7.83856 11H4.16073C3.63157 11 3.17531 11 2.80411 10.9598C2.40979 10.9171 2.02352 10.8219 1.67722 10.5703C1.48621 10.4315 1.31824 10.2635 1.17946 10.0725C0.927858 9.72621 0.832652 9.33994 0.78993 8.94561C0.749713 8.5744 0.749733 8.11813 0.749757 7.58896L0.749758 5.45C0.749758 5.43697 0.749758 5.42399 0.749757 5.41104C0.749733 4.88188 0.749713 4.42561 0.78993 4.0544C0.832652 3.66007 0.927858 3.27379 1.17946 2.92749C1.31824 2.73647 1.48621 2.56849 1.67722 2.42971C2.02352 2.17811 2.40979 2.0829 2.80411 2.04018C3.17531 1.99996 3.63157 1.99998 4.16072 2ZM2.96567 3.53145C2.69897 3.56034 2.60687 3.60837 2.55888 3.64324C2.49521 3.6895 2.43922 3.74549 2.39296 3.80916C2.35809 3.85715 2.31007 3.94926 2.28117 4.21597C2.26629 4.35335 2.25844 4.51311 2.25431 4.70832H9.74498C9.74085 4.51311 9.733 4.35335 9.71812 4.21597C9.68922 3.94926 9.6412 3.85715 9.60633 3.80916C9.56007 3.74549 9.50408 3.6895 9.44041 3.64324C9.39242 3.60837 9.30031 3.56034 9.03362 3.53145C8.75288 3.50103 8.37876 3.5 7.79961 3.5H4.19968C3.62053 3.5 3.24641 3.50103 2.96567 3.53145ZM9.74956 6.20832H2.24973V7.55C2.24973 8.12917 2.25076 8.5033 2.28117 8.78404C2.31007 9.05074 2.35809 9.14285 2.39296 9.19084C2.43922 9.25451 2.49521 9.31051 2.55888 9.35677C2.60687 9.39163 2.69897 9.43966 2.96567 9.46856C3.24641 9.49897 3.62053 9.5 4.19968 9.5H7.79961C8.37876 9.5 8.75288 9.49897 9.03362 9.46856C9.30032 9.43966 9.39242 9.39163 9.44041 9.35677C9.50408 9.31051 9.56007 9.25451 9.60633 9.19084C9.6412 9.14285 9.68922 9.05075 9.71812 8.78404C9.74854 8.5033 9.74956 8.12917 9.74956 7.55V6.20832ZM6.74963 8C6.74963 7.58579 7.08541 7.25 7.49961 7.25H8.2496C8.6638 7.25 8.99958 7.58579 8.99958 8C8.99958 8.41422 8.6638 8.75 8.2496 8.75H7.49961C7.08541 8.75 6.74963 8.41422 6.74963 8Z"
    fill="currentColor"
  /></svg
>`;var l1=Object.freeze({__proto__:null,cardSvg:l0});let l2=a3`<svg
  width="28"
  height="28"
  viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M25.5297 4.92733C26.1221 5.4242 26.1996 6.30724 25.7027 6.89966L12.2836 22.8997C12.0316 23.2001 11.6652 23.3811 11.2735 23.3986C10.8817 23.4161 10.5006 23.2686 10.2228 22.9919L2.38218 15.1815C1.83439 14.6358 1.83268 13.7494 2.37835 13.2016C2.92403 12.6538 3.81046 12.6521 4.35825 13.1978L11.1183 19.9317L23.5573 5.10036C24.0542 4.50794 24.9372 4.43047 25.5297 4.92733Z"
    fill="currentColor"/>
</svg>
`;var l3=Object.freeze({__proto__:null,checkmarkSvg:l2});let l5=a3`<svg fill="none" viewBox="0 0 14 14">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M12.9576 2.23383C13.3807 2.58873 13.4361 3.21947 13.0812 3.64263L6.37159 11.6426C6.19161 11.8572 5.92989 11.9865 5.65009 11.999C5.3703 12.0115 5.09808 11.9062 4.89965 11.7085L0.979321 7.80331C0.588042 7.41354 0.586817 6.78038 0.976585 6.3891C1.36635 5.99782 1.99952 5.99659 2.3908 6.38636L5.53928 9.52268L11.5488 2.35742C11.9037 1.93426 12.5344 1.87893 12.9576 2.23383Z"
    clip-rule="evenodd"
  />
</svg>`;var l4=Object.freeze({__proto__:null,checkmarkBoldSvg:l5});let l6=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M1.46 4.96a1 1 0 0 1 1.41 0L8 10.09l5.13-5.13a1 1 0 1 1 1.41 1.41l-5.83 5.84a1 1 0 0 1-1.42 0L1.46 6.37a1 1 0 0 1 0-1.41Z"
    clip-rule="evenodd"
  />
</svg>`;var l8=Object.freeze({__proto__:null,chevronBottomSvg:l6});let l7=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M11.04 1.46a1 1 0 0 1 0 1.41L5.91 8l5.13 5.13a1 1 0 1 1-1.41 1.41L3.79 8.71a1 1 0 0 1 0-1.42l5.84-5.83a1 1 0 0 1 1.41 0Z"
    clip-rule="evenodd"
  />
</svg>`;var l9=Object.freeze({__proto__:null,chevronLeftSvg:l7});let ce=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M4.96 14.54a1 1 0 0 1 0-1.41L10.09 8 4.96 2.87a1 1 0 0 1 1.41-1.41l5.84 5.83a1 1 0 0 1 0 1.42l-5.84 5.83a1 1 0 0 1-1.41 0Z"
    clip-rule="evenodd"
  />
</svg>`;var ct=Object.freeze({__proto__:null,chevronRightSvg:ce});let cr=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M14.54 11.04a1 1 0 0 1-1.41 0L8 5.92l-5.13 5.12a1 1 0 1 1-1.41-1.41l5.83-5.84a1 1 0 0 1 1.42 0l5.83 5.84a1 1 0 0 1 0 1.41Z"
    clip-rule="evenodd"
  />
</svg>`;var ci=Object.freeze({__proto__:null,chevronTopSvg:cr});let cs=a3`<svg width="36" height="36" fill="none">
  <path
    fill="#fff"
    fill-opacity=".05"
    d="M0 14.94c0-5.55 0-8.326 1.182-10.4a9 9 0 0 1 3.359-3.358C6.614 0 9.389 0 14.94 0h6.12c5.55 0 8.326 0 10.4 1.182a9 9 0 0 1 3.358 3.359C36 6.614 36 9.389 36 14.94v6.12c0 5.55 0 8.326-1.182 10.4a9 9 0 0 1-3.359 3.358C29.386 36 26.611 36 21.06 36h-6.12c-5.55 0-8.326 0-10.4-1.182a9 9 0 0 1-3.358-3.359C0 29.386 0 26.611 0 21.06v-6.12Z"
  />
  <path
    stroke="#fff"
    stroke-opacity=".05"
    d="M14.94.5h6.12c2.785 0 4.84 0 6.46.146 1.612.144 2.743.43 3.691.97a8.5 8.5 0 0 1 3.172 3.173c.541.948.826 2.08.971 3.692.145 1.62.146 3.675.146 6.459v6.12c0 2.785 0 4.84-.146 6.46-.145 1.612-.43 2.743-.97 3.691a8.5 8.5 0 0 1-3.173 3.172c-.948.541-2.08.826-3.692.971-1.62.145-3.674.146-6.459.146h-6.12c-2.784 0-4.84 0-6.46-.146-1.612-.145-2.743-.43-3.691-.97a8.5 8.5 0 0 1-3.172-3.173c-.541-.948-.827-2.08-.971-3.692C.5 25.9.5 23.845.5 21.06v-6.12c0-2.784 0-4.84.146-6.46.144-1.612.43-2.743.97-3.691A8.5 8.5 0 0 1 4.79 1.617C5.737 1.076 6.869.79 8.48.646 10.1.5 12.156.5 14.94.5Z"
  />
  <path
    fill="url(#a)"
    d="M17.998 10.8h12.469a14.397 14.397 0 0 0-24.938.001l6.234 10.798.006-.001a7.19 7.19 0 0 1 6.23-10.799Z"
  />
  <path
    fill="url(#b)"
    d="m24.237 21.598-6.234 10.798A14.397 14.397 0 0 0 30.47 10.798H18.002l-.002.006a7.191 7.191 0 0 1 6.237 10.794Z"
  />
  <path
    fill="url(#c)"
    d="M11.765 21.601 5.531 10.803A14.396 14.396 0 0 0 18.001 32.4l6.235-10.798-.004-.004a7.19 7.19 0 0 1-12.466.004Z"
  />
  <path fill="#fff" d="M18 25.2a7.2 7.2 0 1 0 0-14.4 7.2 7.2 0 0 0 0 14.4Z" />
  <path fill="#1A73E8" d="M18 23.7a5.7 5.7 0 1 0 0-11.4 5.7 5.7 0 0 0 0 11.4Z" />
  <defs>
    <linearGradient
      id="a"
      x1="6.294"
      x2="41.1"
      y1="5.995"
      y2="5.995"
      gradientUnits="userSpaceOnUse"
    >
      <stop stop-color="#D93025" />
      <stop offset="1" stop-color="#EA4335" />
    </linearGradient>
    <linearGradient
      id="b"
      x1="20.953"
      x2="37.194"
      y1="32.143"
      y2="2.701"
      gradientUnits="userSpaceOnUse"
    >
      <stop stop-color="#FCC934" />
      <stop offset="1" stop-color="#FBBC04" />
    </linearGradient>
    <linearGradient
      id="c"
      x1="25.873"
      x2="9.632"
      y1="31.2"
      y2="1.759"
      gradientUnits="userSpaceOnUse"
    >
      <stop stop-color="#1E8E3E" />
      <stop offset="1" stop-color="#34A853" />
    </linearGradient>
  </defs>
</svg>`;var cl=Object.freeze({__proto__:null,chromeStoreSvg:cs});let cc=a3`<svg width="14" height="14" viewBox="0 0 14 14" fill="none">
  <path 
    fill-rule="evenodd" 
    clip-rule="evenodd" 
    d="M7.00235 2C4.24 2 2.00067 4.23858 2.00067 7C2.00067 9.76142 4.24 12 7.00235 12C9.7647 12 12.004 9.76142 12.004 7C12.004 4.23858 9.7647 2 7.00235 2ZM0 7C0 3.13401 3.13506 0 7.00235 0C10.8696 0 14.0047 3.13401 14.0047 7C14.0047 10.866 10.8696 14 7.00235 14C3.13506 14 0 10.866 0 7ZM7.00235 3C7.55482 3 8.00269 3.44771 8.00269 4V6.58579L9.85327 8.43575C10.2439 8.82627 10.2439 9.45944 9.85327 9.84996C9.46262 10.2405 8.82924 10.2405 8.43858 9.84996L6.29501 7.70711C6.10741 7.51957 6.00201 7.26522 6.00201 7V4C6.00201 3.44771 6.44988 3 7.00235 3Z" 
    fill="currentColor"
  />
</svg>`;var cu=Object.freeze({__proto__:null,clockSvg:cc});let cp=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M2.54 2.54a1 1 0 0 1 1.42 0L8 6.6l4.04-4.05a1 1 0 1 1 1.42 1.42L9.4 8l4.05 4.04a1 1 0 0 1-1.42 1.42L8 9.4l-4.04 4.05a1 1 0 0 1-1.42-1.42L6.6 8 2.54 3.96a1 1 0 0 1 0-1.42Z"
    clip-rule="evenodd"
  />
</svg>`;var cg=Object.freeze({__proto__:null,closeSvg:cp});let cw=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2ZM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm10.66-2.65a1 1 0 0 1 .23 1.06L9.83 9.24a1 1 0 0 1-.59.58l-2.83 1.06A1 1 0 0 1 5.13 9.6l1.06-2.82a1 1 0 0 1 .58-.59L9.6 5.12a1 1 0 0 1 1.06.23ZM7.9 7.89l-.13.35.35-.13.12-.35-.34.13Z"
    clip-rule="evenodd"
  />
</svg>`;var cm=Object.freeze({__proto__:null,compassSvg:cw});let cv=a3`<svg fill="none" viewBox="0 0 20 20">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M10 3a7 7 0 0 0-6.85 8.44l8.29-8.3C10.97 3.06 10.49 3 10 3Zm3.49.93-9.56 9.56c.32.55.71 1.06 1.16 1.5L15 5.1a7.03 7.03 0 0 0-1.5-1.16Zm2.7 2.8-9.46 9.46a7 7 0 0 0 9.46-9.46ZM1.99 5.9A9 9 0 1 1 18 14.09 9 9 0 0 1 1.98 5.91Z"
    clip-rule="evenodd"
  />
</svg>`;var cb=Object.freeze({__proto__:null,coinPlaceholderSvg:cv});let cy=a3`<svg
  xmlns="http://www.w3.org/2000/svg"
  width="16"
  height="16"
  viewBox="0 0 16 16"
  fill="none"
>
  <path
    fill="currentColor"
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M9.21498 1.28565H10.5944C11.1458 1.28562 11.6246 1.2856 12.0182 1.32093C12.4353 1.35836 12.853 1.44155 13.2486 1.66724C13.7005 1.92498 14.0749 2.29935 14.3326 2.75122C14.5583 3.14689 14.6415 3.56456 14.6789 3.9817C14.7143 4.37531 14.7142 4.85403 14.7142 5.40545V6.78489C14.7142 7.33631 14.7143 7.81503 14.6789 8.20865C14.6415 8.62578 14.5583 9.04345 14.3326 9.43912C14.0749 9.89099 13.7005 10.2654 13.2486 10.5231C12.853 10.7488 12.4353 10.832 12.0182 10.8694C11.7003 10.8979 11.3269 10.9034 10.9045 10.9045C10.9034 11.3269 10.8979 11.7003 10.8694 12.0182C10.832 12.4353 10.7488 12.853 10.5231 13.2486C10.2654 13.7005 9.89099 14.0749 9.43912 14.3326C9.04345 14.5583 8.62578 14.6415 8.20865 14.6789C7.81503 14.7143 7.33631 14.7142 6.78489 14.7142H5.40545C4.85403 14.7142 4.37531 14.7143 3.9817 14.6789C3.56456 14.6415 3.14689 14.5583 2.75122 14.3326C2.29935 14.0749 1.92498 13.7005 1.66724 13.2486C1.44155 12.853 1.35836 12.4353 1.32093 12.0182C1.2856 11.6246 1.28562 11.1458 1.28565 10.5944V9.21498C1.28562 8.66356 1.2856 8.18484 1.32093 7.79122C1.35836 7.37409 1.44155 6.95642 1.66724 6.56074C1.92498 6.10887 2.29935 5.73451 2.75122 5.47677C3.14689 5.25108 3.56456 5.16789 3.9817 5.13045C4.2996 5.10192 4.67301 5.09645 5.09541 5.09541C5.09645 4.67302 5.10192 4.2996 5.13045 3.9817C5.16789 3.56456 5.25108 3.14689 5.47676 2.75122C5.73451 2.29935 6.10887 1.92498 6.56074 1.66724C6.95642 1.44155 7.37409 1.35836 7.79122 1.32093C8.18484 1.2856 8.66356 1.28562 9.21498 1.28565ZM5.09541 7.09552C4.68397 7.09667 4.39263 7.10161 4.16046 7.12245C3.88053 7.14757 3.78516 7.18949 3.74214 7.21403C3.60139 7.29431 3.48478 7.41091 3.4045 7.55166C3.37997 7.59468 3.33804 7.69005 3.31292 7.96999C3.28659 8.26345 3.28565 8.65147 3.28565 9.25708V10.5523C3.28565 11.1579 3.28659 11.5459 3.31292 11.8394C3.33804 12.1193 3.37997 12.2147 3.4045 12.2577C3.48478 12.3985 3.60139 12.5151 3.74214 12.5954C3.78516 12.6199 3.88053 12.6618 4.16046 12.6869C4.45393 12.7133 4.84195 12.7142 5.44755 12.7142H6.74279C7.3484 12.7142 7.73641 12.7133 8.02988 12.6869C8.30981 12.6618 8.40518 12.6199 8.44821 12.5954C8.58895 12.5151 8.70556 12.3985 8.78584 12.2577C8.81038 12.2147 8.8523 12.1193 8.87742 11.8394C8.89825 11.6072 8.90319 11.3159 8.90435 10.9045C8.48219 10.9034 8.10898 10.8979 7.79122 10.8694C7.37409 10.832 6.95641 10.7488 6.56074 10.5231C6.10887 10.2654 5.73451 9.89099 5.47676 9.43912C5.25108 9.04345 5.16789 8.62578 5.13045 8.20865C5.10194 7.89089 5.09645 7.51767 5.09541 7.09552ZM7.96999 3.31292C7.69005 3.33804 7.59468 3.37997 7.55166 3.4045C7.41091 3.48478 7.29431 3.60139 7.21403 3.74214C7.18949 3.78516 7.14757 3.88053 7.12245 4.16046C7.09611 4.45393 7.09517 4.84195 7.09517 5.44755V6.74279C7.09517 7.3484 7.09611 7.73641 7.12245 8.02988C7.14757 8.30981 7.18949 8.40518 7.21403 8.4482C7.29431 8.58895 7.41091 8.70556 7.55166 8.78584C7.59468 8.81038 7.69005 8.8523 7.96999 8.87742C8.26345 8.90376 8.65147 8.9047 9.25708 8.9047H10.5523C11.1579 8.9047 11.5459 8.90376 11.8394 8.87742C12.1193 8.8523 12.2147 8.81038 12.2577 8.78584C12.3985 8.70556 12.5151 8.58895 12.5954 8.4482C12.6199 8.40518 12.6618 8.30981 12.6869 8.02988C12.7133 7.73641 12.7142 7.3484 12.7142 6.74279V5.44755C12.7142 4.84195 12.7133 4.45393 12.6869 4.16046C12.6618 3.88053 12.6199 3.78516 12.5954 3.74214C12.5151 3.60139 12.3985 3.48478 12.2577 3.4045C12.2147 3.37997 12.1193 3.33804 11.8394 3.31292C11.5459 3.28659 11.1579 3.28565 10.5523 3.28565H9.25708C8.65147 3.28565 8.26345 3.28659 7.96999 3.31292Z"
    fill="#788181"
  /></svg
>`;var cC=Object.freeze({__proto__:null,copySvg:cy});let cx=a3` <svg fill="none" viewBox="0 0 13 4">
  <path fill="currentColor" d="M.5 0h12L8.9 3.13a3.76 3.76 0 0 1-4.8 0L.5 0Z" />
</svg>`;var cE=Object.freeze({__proto__:null,cursorSvg:cx});let ck=a3`<svg fill="none" viewBox="0 0 14 6">
  <path style="fill: var(--wui-color-bg-150);" d="M0 1h14L9.21 5.12a3.31 3.31 0 0 1-4.49 0L0 1Z" />
  <path
    style="stroke: var(--wui-color-inverse-100);"
    stroke-opacity=".05"
    d="M1.33 1.5h11.32L8.88 4.75l-.01.01a2.81 2.81 0 0 1-3.8 0l-.02-.01L1.33 1.5Z"
  />
  <path
    style="fill: var(--wui-color-bg-150);"
    d="M1.25.71h11.5L9.21 3.88a3.31 3.31 0 0 1-4.49 0L1.25.71Z"
  />
</svg> `;var cA=Object.freeze({__proto__:null,cursorTransparentSvg:ck});let cN=a3`<svg fill="none" viewBox="0 0 20 20">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M13.66 2H6.34c-1.07 0-1.96 0-2.68.08-.74.08-1.42.25-2.01.68a4 4 0 0 0-.89.89c-.43.6-.6 1.27-.68 2.01C0 6.38 0 7.26 0 8.34v.89c0 1.07 0 1.96.08 2.68.08.74.25 1.42.68 2.01a4 4 0 0 0 .89.89c.6.43 1.27.6 2.01.68a27 27 0 0 0 2.68.08h7.32a27 27 0 0 0 2.68-.08 4.03 4.03 0 0 0 2.01-.68 4 4 0 0 0 .89-.89c.43-.6.6-1.27.68-2.01.08-.72.08-1.6.08-2.68v-.89c0-1.07 0-1.96-.08-2.68a4.04 4.04 0 0 0-.68-2.01 4 4 0 0 0-.89-.89c-.6-.43-1.27-.6-2.01-.68C15.62 2 14.74 2 13.66 2ZM2.82 4.38c.2-.14.48-.25 1.06-.31C4.48 4 5.25 4 6.4 4h7.2c1.15 0 1.93 0 2.52.07.58.06.86.17 1.06.31a2 2 0 0 1 .44.44c.14.2.25.48.31 1.06.07.6.07 1.37.07 2.52v.77c0 1.15 0 1.93-.07 2.52-.06.58-.17.86-.31 1.06a2 2 0 0 1-.44.44c-.2.14-.48.25-1.06.32-.6.06-1.37.06-2.52.06H6.4c-1.15 0-1.93 0-2.52-.06-.58-.07-.86-.18-1.06-.32a2 2 0 0 1-.44-.44c-.14-.2-.25-.48-.31-1.06C2 11.1 2 10.32 2 9.17V8.4c0-1.15 0-1.93.07-2.52.06-.58.17-.86.31-1.06a2 2 0 0 1 .44-.44Z"
    clip-rule="evenodd"
  />
  <path fill="currentColor" d="M6.14 17.57a1 1 0 1 0 0 2h7.72a1 1 0 1 0 0-2H6.14Z" />
</svg>`;var cI=Object.freeze({__proto__:null,desktopSvg:cN});let cS=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M6.07 1h.57a1 1 0 0 1 0 2h-.52c-.98 0-1.64 0-2.14.06-.48.05-.7.14-.84.24-.13.1-.25.22-.34.35-.1.14-.2.35-.25.83-.05.5-.05 1.16-.05 2.15v2.74c0 .99 0 1.65.05 2.15.05.48.14.7.25.83.1.14.2.25.34.35.14.1.36.2.84.25.5.05 1.16.05 2.14.05h.52a1 1 0 0 1 0 2h-.57c-.92 0-1.69 0-2.3-.07a3.6 3.6 0 0 1-1.8-.61c-.3-.22-.57-.49-.8-.8a3.6 3.6 0 0 1-.6-1.79C.5 11.11.5 10.35.5 9.43V6.58c0-.92 0-1.7.06-2.31a3.6 3.6 0 0 1 .62-1.8c.22-.3.48-.57.79-.79a3.6 3.6 0 0 1 1.8-.61C4.37 1 5.14 1 6.06 1ZM9.5 3a1 1 0 0 1 1.42 0l4.28 4.3a1 1 0 0 1 0 1.4L10.93 13a1 1 0 0 1-1.42-1.42L12.1 9H6.8a1 1 0 1 1 0-2h5.3L9.51 4.42a1 1 0 0 1 0-1.41Z"
    clip-rule="evenodd"
  />
</svg>`;var c_=Object.freeze({__proto__:null,disconnectSvg:cS});let cT=a3`<svg fill="none" viewBox="0 0 40 40">
  <g clip-path="url(#a)">
    <g clip-path="url(#b)">
      <circle cx="20" cy="19.89" r="20" fill="#5865F2" />
      <path
        fill="#fff"
        fill-rule="evenodd"
        d="M25.71 28.15C30.25 28 32 25.02 32 25.02c0-6.61-2.96-11.98-2.96-11.98-2.96-2.22-5.77-2.15-5.77-2.15l-.29.32c3.5 1.07 5.12 2.61 5.12 2.61a16.75 16.75 0 0 0-10.34-1.93l-.35.04a15.43 15.43 0 0 0-5.88 1.9s1.71-1.63 5.4-2.7l-.2-.24s-2.81-.07-5.77 2.15c0 0-2.96 5.37-2.96 11.98 0 0 1.73 2.98 6.27 3.13l1.37-1.7c-2.6-.79-3.6-2.43-3.6-2.43l.58.35.09.06.08.04.02.01.08.05a17.25 17.25 0 0 0 4.52 1.58 14.4 14.4 0 0 0 8.3-.86c.72-.27 1.52-.66 2.37-1.21 0 0-1.03 1.68-3.72 2.44.61.78 1.35 1.67 1.35 1.67Zm-9.55-9.6c-1.17 0-2.1 1.03-2.1 2.28 0 1.25.95 2.28 2.1 2.28 1.17 0 2.1-1.03 2.1-2.28.01-1.25-.93-2.28-2.1-2.28Zm7.5 0c-1.17 0-2.1 1.03-2.1 2.28 0 1.25.95 2.28 2.1 2.28 1.17 0 2.1-1.03 2.1-2.28 0-1.25-.93-2.28-2.1-2.28Z"
        clip-rule="evenodd"
      />
    </g>
  </g>
  <defs>
    <clipPath id="a"><rect width="40" height="40" fill="#fff" rx="20" /></clipPath>
    <clipPath id="b"><path fill="#fff" d="M0 0h40v40H0z" /></clipPath>
  </defs>
</svg>`;var cO=Object.freeze({__proto__:null,discordSvg:cT});let cP=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    d="M4.25 7a.63.63 0 0 0-.63.63v3.97c0 .28-.2.51-.47.54l-.75.07a.93.93 0 0 1-.9-.47A7.51 7.51 0 0 1 5.54.92a7.5 7.5 0 0 1 9.54 4.62c.12.35.06.72-.16 1-.74.97-1.68 1.78-2.6 2.44V4.44a.64.64 0 0 0-.63-.64h-1.06c-.35 0-.63.3-.63.64v5.5c0 .23-.12.42-.32.5l-.52.23V6.05c0-.36-.3-.64-.64-.64H7.45c-.35 0-.64.3-.64.64v4.97c0 .25-.17.46-.4.52a5.8 5.8 0 0 0-.45.11v-4c0-.36-.3-.65-.64-.65H4.25ZM14.07 12.4A7.49 7.49 0 0 1 3.6 14.08c4.09-.58 9.14-2.5 11.87-6.6v.03a7.56 7.56 0 0 1-1.41 4.91Z"
  />
</svg>`;var cR=Object.freeze({__proto__:null,etherscanSvg:cP});let c$=a3`<svg fill="none" viewBox="0 0 14 15">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M6.71 2.99a.57.57 0 0 0-.57.57 1 1 0 0 1-1 1c-.58 0-.96 0-1.24.03-.27.03-.37.07-.42.1a.97.97 0 0 0-.36.35c-.04.08-.09.21-.11.67a2.57 2.57 0 0 1 0 5.13c.02.45.07.6.11.66.09.15.21.28.36.36.07.04.21.1.67.12a2.57 2.57 0 0 1 5.12 0c.46-.03.6-.08.67-.12a.97.97 0 0 0 .36-.36c.03-.04.07-.14.1-.41.02-.29.03-.66.03-1.24a1 1 0 0 1 1-1 .57.57 0 0 0 0-1.15 1 1 0 0 1-1-1c0-.58 0-.95-.03-1.24a1.04 1.04 0 0 0-.1-.42.97.97 0 0 0-.36-.36 1.04 1.04 0 0 0-.42-.1c-.28-.02-.65-.02-1.24-.02a1 1 0 0 1-1-1 .57.57 0 0 0-.57-.57ZM5.15 13.98a1 1 0 0 0 .99-1v-.78a.57.57 0 0 1 1.14 0v.78a1 1 0 0 0 .99 1H8.36a66.26 66.26 0 0 0 .73 0 3.78 3.78 0 0 0 1.84-.38c.46-.26.85-.64 1.1-1.1.23-.4.32-.8.36-1.22.02-.2.03-.4.03-.63a2.57 2.57 0 0 0 0-4.75c0-.23-.01-.44-.03-.63a2.96 2.96 0 0 0-.35-1.22 2.97 2.97 0 0 0-1.1-1.1c-.4-.22-.8-.31-1.22-.35a8.7 8.7 0 0 0-.64-.04 2.57 2.57 0 0 0-4.74 0c-.23 0-.44.02-.63.04-.42.04-.83.13-1.22.35-.46.26-.84.64-1.1 1.1-.33.57-.37 1.2-.39 1.84a21.39 21.39 0 0 0 0 .72v.1a1 1 0 0 0 1 .99h.78a.57.57 0 0 1 0 1.15h-.77a1 1 0 0 0-1 .98v.1a63.87 63.87 0 0 0 0 .73c0 .64.05 1.27.38 1.83.26.47.64.85 1.1 1.11.56.32 1.2.37 1.84.38a20.93 20.93 0 0 0 .72 0h.1Z"
    clip-rule="evenodd"
  />
</svg>`;var cL=Object.freeze({__proto__:null,extensionSvg:c$});let cB=a3`<svg fill="none" viewBox="0 0 14 15">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M3.74 3.99a1 1 0 0 1 1-1H11a1 1 0 0 1 1 1v6.26a1 1 0 0 1-2 0V6.4l-6.3 6.3a1 1 0 0 1-1.4-1.42l6.29-6.3H4.74a1 1 0 0 1-1-1Z"
    clip-rule="evenodd"
  />
</svg>`;var cM=Object.freeze({__proto__:null,externalLinkSvg:cB});let cU=a3`<svg fill="none" viewBox="0 0 40 40">
  <g clip-path="url(#a)">
    <g clip-path="url(#b)">
      <circle cx="20" cy="19.89" r="20" fill="#1877F2" />
      <g clip-path="url(#c)">
        <path
          fill="#fff"
          d="M26 12.38h-2.89c-.92 0-1.61.38-1.61 1.34v1.66H26l-.36 4.5H21.5v12H17v-12h-3v-4.5h3V12.5c0-3.03 1.6-4.62 5.2-4.62H26v4.5Z"
        />
      </g>
    </g>
    <path
      fill="#1877F2"
      d="M40 20a20 20 0 1 0-23.13 19.76V25.78H11.8V20h5.07v-4.4c0-5.02 3-7.79 7.56-7.79 2.19 0 4.48.4 4.48.4v4.91h-2.53c-2.48 0-3.25 1.55-3.25 3.13V20h5.54l-.88 5.78h-4.66v13.98A20 20 0 0 0 40 20Z"
    />
    <path
      fill="#fff"
      d="m27.79 25.78.88-5.78h-5.55v-3.75c0-1.58.78-3.13 3.26-3.13h2.53V8.2s-2.3-.39-4.48-.39c-4.57 0-7.55 2.77-7.55 7.78V20H11.8v5.78h5.07v13.98a20.15 20.15 0 0 0 6.25 0V25.78h4.67Z"
    />
  </g>
  <defs>
    <clipPath id="a"><rect width="40" height="40" fill="#fff" rx="20" /></clipPath>
    <clipPath id="b"><path fill="#fff" d="M0 0h40v40H0z" /></clipPath>
    <clipPath id="c"><path fill="#fff" d="M8 7.89h24v24H8z" /></clipPath>
  </defs>
</svg>`;var cz=Object.freeze({__proto__:null,facebookSvg:cU});let cD=a3`<svg style="border-radius: 9999px; overflow: hidden;"  fill="none" viewBox="0 0 1000 1000">
  <rect width="1000" height="1000" rx="9999" ry="9999" fill="#855DCD"/>
  <path fill="#855DCD" d="M0 0h1000v1000H0V0Z" />
  <path
    fill="#fff"
    d="M320 248h354v504h-51.96V521.13h-.5c-5.76-63.8-59.31-113.81-124.54-113.81s-118.78 50-124.53 113.81h-.5V752H320V248Z"
  />
  <path
    fill="#fff"
    d="m225 320 21.16 71.46h17.9v289.09a16.29 16.29 0 0 0-16.28 16.24v19.49h-3.25a16.3 16.3 0 0 0-16.28 16.24V752h182.26v-19.48a16.22 16.22 0 0 0-16.28-16.24h-3.25v-19.5a16.22 16.22 0 0 0-16.28-16.23h-19.52V320H225Zm400.3 360.55a16.3 16.3 0 0 0-15.04 10.02 16.2 16.2 0 0 0-1.24 6.22v19.49h-3.25a16.29 16.29 0 0 0-16.27 16.24V752h182.24v-19.48a16.23 16.23 0 0 0-16.27-16.24h-3.25v-19.5a16.2 16.2 0 0 0-10.04-15 16.3 16.3 0 0 0-6.23-1.23v-289.1h17.9L775 320H644.82v360.55H625.3Z"
  />
</svg>`;var cj=Object.freeze({__proto__:null,farcasterSvg:cD});let cW=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M0 3a1 1 0 0 1 1-1h14a1 1 0 1 1 0 2H1a1 1 0 0 1-1-1Zm2.63 5.25a1 1 0 0 1 1-1h8.75a1 1 0 1 1 0 2H3.63a1 1 0 0 1-1-1Zm2.62 5.25a1 1 0 0 1 1-1h3.5a1 1 0 0 1 0 2h-3.5a1 1 0 0 1-1-1Z"
    clip-rule="evenodd"
  />
</svg>`;var cH=Object.freeze({__proto__:null,filtersSvg:cW});let cF=a3`<svg fill="none" viewBox="0 0 40 40">
  <g clip-path="url(#a)">
    <g clip-path="url(#b)">
      <circle cx="20" cy="19.89" r="20" fill="#1B1F23" />
      <g clip-path="url(#c)">
        <path
          fill="#fff"
          d="M8 19.89a12 12 0 1 1 15.8 11.38c-.6.12-.8-.26-.8-.57v-3.3c0-1.12-.4-1.85-.82-2.22 2.67-.3 5.48-1.31 5.48-5.92 0-1.31-.47-2.38-1.24-3.22.13-.3.54-1.52-.12-3.18 0 0-1-.32-3.3 1.23a11.54 11.54 0 0 0-6 0c-2.3-1.55-3.3-1.23-3.3-1.23a4.32 4.32 0 0 0-.12 3.18 4.64 4.64 0 0 0-1.24 3.22c0 4.6 2.8 5.63 5.47 5.93-.34.3-.65.83-.76 1.6-.69.31-2.42.84-3.5-1 0 0-.63-1.15-1.83-1.23 0 0-1.18-.02-.09.73 0 0 .8.37 1.34 1.76 0 0 .7 2.14 4.03 1.41v2.24c0 .31-.2.68-.8.57A12 12 0 0 1 8 19.9Z"
        />
      </g>
    </g>
  </g>
  <defs>
    <clipPath id="a"><rect width="40" height="40" fill="#fff" rx="20" /></clipPath>
    <clipPath id="b"><path fill="#fff" d="M0 0h40v40H0z" /></clipPath>
    <clipPath id="c"><path fill="#fff" d="M8 7.89h24v24H8z" /></clipPath>
  </defs>
</svg>`;var cV=Object.freeze({__proto__:null,githubSvg:cF});let cZ=a3`<svg fill="none" viewBox="0 0 40 40">
  <path
    fill="#4285F4"
    d="M32.74 20.3c0-.93-.08-1.81-.24-2.66H20.26v5.03h7a6 6 0 0 1-2.62 3.91v3.28h4.22c2.46-2.27 3.88-5.6 3.88-9.56Z"
  />
  <path
    fill="#34A853"
    d="M20.26 33a12.4 12.4 0 0 0 8.6-3.14l-4.22-3.28a7.74 7.74 0 0 1-4.38 1.26 7.76 7.76 0 0 1-7.28-5.36H8.65v3.36A12.99 12.99 0 0 0 20.26 33Z"
  />
  <path
    fill="#FBBC05"
    d="M12.98 22.47a7.79 7.79 0 0 1 0-4.94v-3.36H8.65a12.84 12.84 0 0 0 0 11.66l3.37-2.63.96-.73Z"
  />
  <path
    fill="#EA4335"
    d="M20.26 12.18a7.1 7.1 0 0 1 4.98 1.93l3.72-3.72A12.47 12.47 0 0 0 20.26 7c-5.08 0-9.47 2.92-11.6 7.17l4.32 3.36a7.76 7.76 0 0 1 7.28-5.35Z"
  />
</svg>`;var cq=Object.freeze({__proto__:null,googleSvg:cZ});let cG=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    d="M8.51 5.66a.83.83 0 0 0-.57-.2.83.83 0 0 0-.52.28.8.8 0 0 0-.25.52 1 1 0 0 1-2 0c0-.75.34-1.43.81-1.91a2.75 2.75 0 0 1 4.78 1.92c0 1.24-.8 1.86-1.25 2.2l-.04.03c-.47.36-.5.43-.5.65a1 1 0 1 1-2 0c0-1.25.8-1.86 1.24-2.2l.04-.04c.47-.36.5-.43.5-.65 0-.3-.1-.49-.24-.6ZM9.12 11.87a1.13 1.13 0 1 1-2.25 0 1.13 1.13 0 0 1 2.25 0Z"
  />
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6a6 6 0 1 0 0 12A6 6 0 0 0 8 2Z"
    clip-rule="evenodd"
  />
</svg>`;var cK=Object.freeze({__proto__:null,helpCircleSvg:cG});let cY=a3`<svg width="14" height="14" viewBox="0 0 14 14" fill="none">
  <path d="M4.98926 3.73932C4.2989 3.73932 3.73926 4.29896 3.73926 4.98932C3.73926 5.67968 4.2989 6.23932 4.98926 6.23932C5.67962 6.23932 6.23926 5.67968 6.23926 4.98932C6.23926 4.29896 5.67962 3.73932 4.98926 3.73932Z" fill="currentColor"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M7.60497 0.500001H6.39504C5.41068 0.499977 4.59185 0.499958 3.93178 0.571471C3.24075 0.64634 2.60613 0.809093 2.04581 1.21619C1.72745 1.44749 1.44749 1.72745 1.21619 2.04581C0.809093 2.60613 0.64634 3.24075 0.571471 3.93178C0.499958 4.59185 0.499977 5.41065 0.500001 6.39501V7.57815C0.499998 8.37476 0.499995 9.05726 0.534869 9.62725C0.570123 10.2034 0.644114 10.7419 0.828442 11.2302C0.925651 11.4877 1.05235 11.7287 1.21619 11.9542C1.44749 12.2726 1.72745 12.5525 2.04581 12.7838C2.60613 13.1909 3.24075 13.3537 3.93178 13.4285C4.59185 13.5001 5.41066 13.5 6.39503 13.5H7.60496C8.58933 13.5 9.40815 13.5001 10.0682 13.4285C10.7593 13.3537 11.3939 13.1909 11.9542 12.7838C12.2726 12.5525 12.5525 12.2726 12.7838 11.9542C13.1909 11.3939 13.3537 10.7593 13.4285 10.0682C13.5 9.40816 13.5 8.58935 13.5 7.60497V6.39505C13.5 5.41068 13.5 4.59185 13.4285 3.93178C13.3537 3.24075 13.1909 2.60613 12.7838 2.04581C12.5525 1.72745 12.2726 1.44749 11.9542 1.21619C11.3939 0.809093 10.7593 0.64634 10.0682 0.571471C9.40816 0.499958 8.58933 0.499977 7.60497 0.500001ZM3.22138 2.83422C3.38394 2.71612 3.62634 2.61627 4.14721 2.55984C4.68679 2.50138 5.39655 2.5 6.45 2.5H7.55C8.60345 2.5 9.31322 2.50138 9.8528 2.55984C10.3737 2.61627 10.6161 2.71612 10.7786 2.83422C10.9272 2.94216 11.0578 3.07281 11.1658 3.22138C11.2839 3.38394 11.3837 3.62634 11.4402 4.14721C11.4986 4.68679 11.5 5.39655 11.5 6.45V6.49703C10.9674 6.11617 10.386 5.84936 9.74213 5.81948C8.40536 5.75745 7.3556 6.73051 6.40509 7.84229C6.33236 7.92737 6.27406 7.98735 6.22971 8.02911L6.1919 8.00514L6.17483 7.99427C6.09523 7.94353 5.98115 7.87083 5.85596 7.80302C5.56887 7.64752 5.18012 7.4921 4.68105 7.4921C4.66697 7.4921 4.6529 7.49239 4.63884 7.49299C3.79163 7.52878 3.09922 8.1106 2.62901 8.55472C2.58751 8.59392 2.54594 8.6339 2.50435 8.6745C2.50011 8.34653 2.5 7.97569 2.5 7.55V6.45C2.5 5.39655 2.50138 4.68679 2.55984 4.14721C2.61627 3.62634 2.71612 3.38394 2.83422 3.22138C2.94216 3.07281 3.07281 2.94216 3.22138 2.83422ZM10.3703 8.14825C10.6798 8.37526 11.043 8.71839 11.4832 9.20889C11.4744 9.44992 11.4608 9.662 11.4402 9.8528C11.3837 10.3737 11.2839 10.6161 11.1658 10.7786C11.0578 10.9272 10.9272 11.0578 10.7786 11.1658C10.6161 11.2839 10.3737 11.3837 9.8528 11.4402C9.31322 11.4986 8.60345 11.5 7.55 11.5H6.45C5.39655 11.5 4.68679 11.4986 4.14721 11.4402C3.62634 11.3837 3.38394 11.2839 3.22138 11.1658C3.15484 11.1174 3.0919 11.0645 3.03298 11.0075C3.10126 10.9356 3.16806 10.8649 3.23317 10.7959L3.29772 10.7276C3.55763 10.4525 3.78639 10.2126 4.00232 10.0087C4.22016 9.80294 4.39412 9.66364 4.53524 9.57742C4.63352 9.51738 4.69022 9.49897 4.71275 9.49345C4.76387 9.49804 4.81803 9.51537 4.90343 9.56162C4.96409 9.59447 5.02355 9.63225 5.11802 9.69238L5.12363 9.69595C5.20522 9.74789 5.32771 9.82587 5.46078 9.89278C5.76529 10.0459 6.21427 10.186 6.74977 10.0158C7.21485 9.86796 7.59367 9.52979 7.92525 9.14195C8.91377 7.98571 9.38267 7.80495 9.64941 7.81733C9.7858 7.82366 10.0101 7.884 10.3703 8.14825Z" fill="currentColor"/>
</svg>`;var cJ=Object.freeze({__proto__:null,imageSvg:cY});let cX=a3`<svg
 xmlns="http://www.w3.org/2000/svg"
 width="28"
 height="28"
 viewBox="0 0 28 28"
 fill="none">
  <path
    fill="#949E9E"
    fill-rule="evenodd"
    d="M7.974 2.975h12.052c1.248 0 2.296 0 3.143.092.89.096 1.723.307 2.461.844a4.9 4.9 0 0 1 1.084 1.084c.537.738.748 1.57.844 2.461.092.847.092 1.895.092 3.143v6.802c0 1.248 0 2.296-.092 3.143-.096.89-.307 1.723-.844 2.461a4.9 4.9 0 0 1-1.084 1.084c-.738.537-1.57.748-2.461.844-.847.092-1.895.092-3.143.092H7.974c-1.247 0-2.296 0-3.143-.092-.89-.096-1.723-.307-2.461-.844a4.901 4.901 0 0 1-1.084-1.084c-.537-.738-.748-1.571-.844-2.461C.35 19.697.35 18.649.35 17.4v-6.802c0-1.248 0-2.296.092-3.143.096-.89.307-1.723.844-2.461A4.9 4.9 0 0 1 2.37 3.91c.738-.537 1.571-.748 2.461-.844.847-.092 1.895-.092 3.143-.092ZM5.133 5.85c-.652.071-.936.194-1.117.326a2.1 2.1 0 0 0-.465.465c-.132.181-.255.465-.325 1.117-.074.678-.076 1.573-.076 2.917v6.65c0 1.344.002 2.239.076 2.917.07.652.193.936.325 1.117a2.1 2.1 0 0 0 .465.465c.181.132.465.255 1.117.326.678.073 1.574.075 2.917.075h11.9c1.344 0 2.239-.002 2.917-.075.652-.071.936-.194 1.117-.326.179-.13.335-.286.465-.465.132-.181.255-.465.326-1.117.073-.678.075-1.573.075-2.917v-6.65c0-1.344-.002-2.239-.075-2.917-.071-.652-.194-.936-.326-1.117a2.1 2.1 0 0 0-.465-.465c-.181-.132-.465-.255-1.117-.326-.678-.073-1.573-.075-2.917-.075H8.05c-1.343 0-2.239.002-2.917.075Zm.467 7.275a3.15 3.15 0 1 1 6.3 0 3.15 3.15 0 0 1-6.3 0Zm8.75-1.75a1.4 1.4 0 0 1 1.4-1.4h3.5a1.4 1.4 0 0 1 0 2.8h-3.5a1.4 1.4 0 0 1-1.4-1.4Zm0 5.25a1.4 1.4 0 0 1 1.4-1.4H21a1.4 1.4 0 1 1 0 2.8h-5.25a1.4 1.4 0 0 1-1.4-1.4Z"
    clip-rule="evenodd"/>
</svg>`;var cQ=Object.freeze({__proto__:null,idSvg:cX});let c0=a3`<svg fill="none" viewBox="0 0 14 15">
  <path
    fill="currentColor"
    d="M6 10.49a1 1 0 1 0 2 0v-2a1 1 0 0 0-2 0v2ZM7 4.49a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"
  />
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M7 14.99a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-7a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z"
    clip-rule="evenodd"
  />
</svg>`;var c1=Object.freeze({__proto__:null,infoCircleSvg:c0});let c2=a3`<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M5.00177 1.78569C3.8179 1.78569 2.85819 2.74508 2.85819 3.92855C2.85819 4.52287 3.09928 5.05956 3.49077 5.4485L3.5005 5.45817C3.64381 5.60054 3.76515 5.72108 3.85631 5.81845C3.93747 5.90512 4.05255 6.03218 4.12889 6.1805C4.16999 6.26034 4.19 6.30843 4.21768 6.39385C4.22145 6.40546 4.22499 6.41703 4.22833 6.42855H5.77521C5.77854 6.41703 5.78208 6.40547 5.78585 6.39385C5.81353 6.30843 5.83354 6.26034 5.87464 6.1805C5.95098 6.03218 6.06606 5.90512 6.14722 5.81845C6.23839 5.72108 6.35973 5.60053 6.50304 5.45816L6.51276 5.4485C6.90425 5.05956 7.14534 4.52287 7.14534 3.92855C7.14534 2.74508 6.18563 1.78569 5.00177 1.78569ZM5.71629 7.85712H4.28724C4.28724 8.21403 4.28876 8.40985 4.30703 8.54571C4.30727 8.54748 4.30751 8.54921 4.30774 8.55091C4.30944 8.55115 4.31118 8.55138 4.31295 8.55162C4.44884 8.56989 4.64474 8.5714 5.00177 8.5714C5.3588 8.5714 5.55469 8.56989 5.69059 8.55162C5.69236 8.55138 5.69409 8.55115 5.69579 8.55091C5.69603 8.54921 5.69627 8.54748 5.6965 8.54571C5.71477 8.40985 5.71629 8.21403 5.71629 7.85712ZM2.85819 7.14283C2.85819 6.9948 2.85796 6.91114 2.8548 6.85032C2.85461 6.84656 2.85441 6.84309 2.85421 6.83988C2.84393 6.8282 2.83047 6.81334 2.81301 6.79469C2.74172 6.71856 2.63908 6.61643 2.48342 6.46178C1.83307 5.81566 1.42914 4.91859 1.42914 3.92855C1.42914 1.9561 3.02866 0.357117 5.00177 0.357117C6.97487 0.357117 8.57439 1.9561 8.57439 3.92855C8.57439 4.91859 8.17047 5.81566 7.52012 6.46178C7.36445 6.61643 7.26182 6.71856 7.19053 6.79469C7.17306 6.81334 7.1596 6.8282 7.14932 6.83988C7.14912 6.84309 7.14892 6.84656 7.14873 6.85032C7.14557 6.91114 7.14534 6.9948 7.14534 7.14283V7.85712C7.14534 7.87009 7.14535 7.88304 7.14535 7.89598C7.14541 8.19889 7.14547 8.49326 7.11281 8.73606C7.076 9.00978 6.98631 9.32212 6.72678 9.58156C6.46726 9.841 6.15481 9.93065 5.881 9.96745C5.63813 10.0001 5.34365 10 5.04064 9.99998C5.0277 9.99998 5.01474 9.99998 5.00177 9.99998C4.98879 9.99998 4.97583 9.99998 4.96289 9.99998C4.65988 10 4.36541 10.0001 4.12253 9.96745C3.84872 9.93065 3.53628 9.841 3.27675 9.58156C3.01722 9.32212 2.92753 9.00978 2.89072 8.73606C2.85807 8.49326 2.85812 8.19889 2.85818 7.89598C2.85819 7.88304 2.85819 7.87008 2.85819 7.85712V7.14283ZM7.1243 6.86977C7.12366 6.87069 7.1233 6.87116 7.12327 6.87119C7.12323 6.87123 7.12356 6.87076 7.1243 6.86977ZM2.88027 6.8712C2.88025 6.87119 2.87988 6.8707 2.87921 6.86975C2.87995 6.87072 2.88028 6.8712 2.88027 6.8712Z" fill="#949E9E"/>
</svg>`;var c3=Object.freeze({__proto__:null,lightbulbSvg:c2});let c5=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M4.83 1.34h6.34c.68 0 1.26 0 1.73.04.5.05.97.15 1.42.4.52.3.95.72 1.24 1.24.26.45.35.92.4 1.42.04.47.04 1.05.04 1.73v3.71c0 .69 0 1.26-.04 1.74-.05.5-.14.97-.4 1.41-.3.52-.72.95-1.24 1.25-.45.25-.92.35-1.42.4-.47.03-1.05.03-1.73.03H4.83c-.68 0-1.26 0-1.73-.04-.5-.04-.97-.14-1.42-.4-.52-.29-.95-.72-1.24-1.24a3.39 3.39 0 0 1-.4-1.41A20.9 20.9 0 0 1 0 9.88v-3.7c0-.7 0-1.27.04-1.74.05-.5.14-.97.4-1.42.3-.52.72-.95 1.24-1.24.45-.25.92-.35 1.42-.4.47-.04 1.05-.04 1.73-.04ZM3.28 3.38c-.36.03-.51.08-.6.14-.21.11-.39.29-.5.5a.8.8 0 0 0-.08.19l5.16 3.44c.45.3 1.03.3 1.48 0L13.9 4.2a.79.79 0 0 0-.08-.2c-.11-.2-.29-.38-.5-.5-.09-.05-.24-.1-.6-.13-.37-.04-.86-.04-1.6-.04H4.88c-.73 0-1.22 0-1.6.04ZM14 6.54 9.85 9.31a3.33 3.33 0 0 1-3.7 0L2 6.54v3.3c0 .74 0 1.22.03 1.6.04.36.1.5.15.6.11.2.29.38.5.5.09.05.24.1.6.14.37.03.86.03 1.6.03h6.25c.73 0 1.22 0 1.6-.03.35-.03.5-.09.6-.14.2-.12.38-.3.5-.5.05-.1.1-.24.14-.6.03-.38.03-.86.03-1.6v-3.3Z"
    clip-rule="evenodd"
  />
</svg>`;var c4=Object.freeze({__proto__:null,mailSvg:c5});let c6=a3`<svg fill="none" viewBox="0 0 20 20">
  <path fill="currentColor" d="M10.81 5.81a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M3 4.75A4.75 4.75 0 0 1 7.75 0h4.5A4.75 4.75 0 0 1 17 4.75v10.5A4.75 4.75 0 0 1 12.25 20h-4.5A4.75 4.75 0 0 1 3 15.25V4.75ZM7.75 2A2.75 2.75 0 0 0 5 4.75v10.5A2.75 2.75 0 0 0 7.75 18h4.5A2.75 2.75 0 0 0 15 15.25V4.75A2.75 2.75 0 0 0 12.25 2h-4.5Z"
    clip-rule="evenodd"
  />
</svg>`;var c8=Object.freeze({__proto__:null,mobileSvg:c6});let c7=a3`<svg fill="none" viewBox="0 0 41 40">
  <path
    style="fill: var(--wui-color-fg-100);"
    fill-opacity=".05"
    d="M.6 20a20 20 0 1 1 40 0 20 20 0 0 1-40 0Z"
  />
  <path
    fill="#949E9E"
    d="M15.6 20.31a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM23.1 20.31a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM28.1 22.81a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
  />
</svg>`;var c9=Object.freeze({__proto__:null,moreSvg:c7});let dt=a3`<svg fill="none" viewBox="0 0 22 20">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M16.32 13.62a3.14 3.14 0 1 1-.99 1.72l-1.6-.93a3.83 3.83 0 0 1-3.71 1 3.66 3.66 0 0 1-1.74-1l-1.6.94a3.14 3.14 0 1 1-1-1.73l1.6-.94a3.7 3.7 0 0 1 0-2 3.81 3.81 0 0 1 1.8-2.33c.29-.17.6-.3.92-.38V6.1a3.14 3.14 0 1 1 2 0l-.01.02v1.85H12a3.82 3.82 0 0 1 2.33 1.8 3.7 3.7 0 0 1 .39 2.91l1.6.93ZM2.6 16.54a1.14 1.14 0 0 0 1.98-1.14 1.14 1.14 0 0 0-1.98 1.14ZM11 2.01a1.14 1.14 0 1 0 0 2.28 1.14 1.14 0 0 0 0-2.28Zm1.68 10.45c.08-.19.14-.38.16-.58v-.05l.02-.13v-.13a1.92 1.92 0 0 0-.24-.8l-.11-.15a1.89 1.89 0 0 0-.74-.6 1.86 1.86 0 0 0-.77-.17h-.19a1.97 1.97 0 0 0-.89.34 1.98 1.98 0 0 0-.61.74 1.99 1.99 0 0 0-.16.9v.05a1.87 1.87 0 0 0 .24.74l.1.15c.12.16.26.3.42.42l.16.1.13.07.04.02a1.84 1.84 0 0 0 .76.17h.17a2 2 0 0 0 .91-.35 1.78 1.78 0 0 0 .52-.58l.03-.05a.84.84 0 0 0 .05-.11Zm5.15 4.5a1.14 1.14 0 0 0 1.14-1.97 1.13 1.13 0 0 0-1.55.41c-.32.55-.13 1.25.41 1.56Z"
    clip-rule="evenodd"
  />
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M4.63 9.43a1.5 1.5 0 1 0 1.5-2.6 1.5 1.5 0 0 0-1.5 2.6Zm.32-1.55a.5.5 0 0 1 .68-.19.5.5 0 0 1 .18.68.5.5 0 0 1-.68.19.5.5 0 0 1-.18-.68ZM17.94 8.88a1.5 1.5 0 1 1-2.6-1.5 1.5 1.5 0 1 1 2.6 1.5ZM16.9 7.69a.5.5 0 0 0-.68.19.5.5 0 0 0 .18.68.5.5 0 0 0 .68-.19.5.5 0 0 0-.18-.68ZM9.75 17.75a1.5 1.5 0 1 1 2.6 1.5 1.5 1.5 0 1 1-2.6-1.5Zm1.05 1.18a.5.5 0 0 0 .68-.18.5.5 0 0 0-.18-.68.5.5 0 0 0-.68.18.5.5 0 0 0 .18.68Z"
    clip-rule="evenodd"
  />
</svg>`;var di=Object.freeze({__proto__:null,networkPlaceholderSvg:dt});let ds=a3`<svg fill="none" viewBox="0 0 20 20">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M9.13 1h1.71c1.46 0 2.63 0 3.56.1.97.1 1.8.33 2.53.85a5 5 0 0 1 1.1 1.11c.53.73.75 1.56.86 2.53.1.93.1 2.1.1 3.55v1.72c0 1.45 0 2.62-.1 3.55-.1.97-.33 1.8-.86 2.53a5 5 0 0 1-1.1 1.1c-.73.53-1.56.75-2.53.86-.93.1-2.1.1-3.55.1H9.13c-1.45 0-2.62 0-3.56-.1-.96-.1-1.8-.33-2.52-.85a5 5 0 0 1-1.1-1.11 5.05 5.05 0 0 1-.86-2.53c-.1-.93-.1-2.1-.1-3.55V9.14c0-1.45 0-2.62.1-3.55.1-.97.33-1.8.85-2.53a5 5 0 0 1 1.1-1.1 5.05 5.05 0 0 1 2.53-.86C6.51 1 7.67 1 9.13 1ZM5.79 3.09a3.1 3.1 0 0 0-1.57.48 3 3 0 0 0-.66.67c-.24.32-.4.77-.48 1.56-.1.82-.1 1.88-.1 3.4v1.6c0 1.15 0 2.04.05 2.76l.41-.42c.5-.5.93-.92 1.32-1.24.41-.33.86-.6 1.43-.7a3 3 0 0 1 .94 0c.35.06.66.2.95.37a17.11 17.11 0 0 0 .8.45c.1-.08.2-.2.41-.4l.04-.03a27 27 0 0 1 1.95-1.84 4.03 4.03 0 0 1 1.91-.94 4 4 0 0 1 1.25 0c.73.11 1.33.46 1.91.94l.64.55V9.2c0-1.52 0-2.58-.1-3.4a3.1 3.1 0 0 0-.48-1.56 3 3 0 0 0-.66-.67 3.1 3.1 0 0 0-1.56-.48C13.37 3 12.3 3 10.79 3h-1.6c-1.52 0-2.59 0-3.4.09Zm11.18 10-.04-.05a26.24 26.24 0 0 0-1.83-1.74c-.45-.36-.73-.48-.97-.52a2 2 0 0 0-.63 0c-.24.04-.51.16-.97.52-.46.38-1.01.93-1.83 1.74l-.02.02c-.17.18-.34.34-.49.47a2.04 2.04 0 0 1-1.08.5 1.97 1.97 0 0 1-1.25-.27l-.79-.46-.02-.02a.65.65 0 0 0-.24-.1 1 1 0 0 0-.31 0c-.08.02-.21.06-.49.28-.3.24-.65.59-1.2 1.14l-.56.56-.65.66a3 3 0 0 0 .62.6c.33.24.77.4 1.57.49.81.09 1.88.09 3.4.09h1.6c1.52 0 2.58 0 3.4-.09a3.1 3.1 0 0 0 1.56-.48 3 3 0 0 0 .66-.67c.24-.32.4-.77.49-1.56l.07-1.12Zm-8.02-1.03ZM4.99 7a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z"
    clip-rule="evenodd"
  />
</svg>`;var dc=Object.freeze({__proto__:null,nftPlaceholderSvg:ds});let dp=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M8 0a1 1 0 0 1 1 1v5.38a1 1 0 0 1-2 0V1a1 1 0 0 1 1-1ZM5.26 2.6a1 1 0 0 1-.28 1.39 5.46 5.46 0 1 0 6.04 0 1 1 0 1 1 1.1-1.67 7.46 7.46 0 1 1-8.25 0 1 1 0 0 1 1.4.28Z"
    clip-rule="evenodd"
  />
</svg>`;var dw=Object.freeze({__proto__:null,offSvg:dp});let dm=a3` <svg
  width="36"
  height="36"
  fill="none"
>
  <path
    d="M0 8a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V8Z"
    fill="#fff"
    fill-opacity=".05"
  />
  <path
    d="m18.262 17.513-8.944 9.49v.01a2.417 2.417 0 0 0 3.56 1.452l.026-.017 10.061-5.803-4.703-5.132Z"
    fill="#EA4335"
  />
  <path
    d="m27.307 15.9-.008-.008-4.342-2.52-4.896 4.36 4.913 4.912 4.325-2.494a2.42 2.42 0 0 0 .008-4.25Z"
    fill="#FBBC04"
  />
  <path
    d="M9.318 8.997c-.05.202-.084.403-.084.622V26.39c0 .218.025.42.084.621l9.246-9.247-9.246-8.768Z"
    fill="#4285F4"
  />
  <path
    d="m18.33 18 4.627-4.628-10.053-5.828a2.427 2.427 0 0 0-3.586 1.444L18.329 18Z"
    fill="#34A853"
  />
  <path
    d="M8 .5h20A7.5 7.5 0 0 1 35.5 8v20a7.5 7.5 0 0 1-7.5 7.5H8A7.5 7.5 0 0 1 .5 28V8A7.5 7.5 0 0 1 8 .5Z"
    stroke="#fff"
    stroke-opacity=".05"
  />
</svg>`;var dv=Object.freeze({__proto__:null,playStoreSvg:dm});let db=a3`<svg
  width="13"
  height="12"
  viewBox="0 0 13 12"
  fill="none"
>
  <path
    fill="currentColor"
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M0.794373 5.99982C0.794373 5.52643 1.17812 5.14268 1.6515 5.14268H5.643V1.15109C5.643 0.677701 6.02675 0.293946 6.50012 0.293945C6.9735 0.293946 7.35725 0.677701 7.35725 1.15109V5.14268H11.3488C11.8221 5.14268 12.2059 5.52643 12.2059 5.99982C12.2059 6.47321 11.8221 6.85696 11.3488 6.85696H7.35725V10.8486C7.35725 11.3219 6.9735 11.7057 6.50012 11.7057C6.02675 11.7057 5.643 11.3219 5.643 10.8486V6.85696H1.6515C1.17812 6.85696 0.794373 6.47321 0.794373 5.99982Z"
  /></svg
>`;var dy=Object.freeze({__proto__:null,plusSvg:db});let dC=a3`<svg fill="none" viewBox="0 0 20 20">
  <path
    fill="currentColor"
    d="M3 6a3 3 0 0 1 3-3h1a1 1 0 1 0 0-2H6a5 5 0 0 0-5 5v1a1 1 0 0 0 2 0V6ZM13 1a1 1 0 1 0 0 2h1a3 3 0 0 1 3 3v1a1 1 0 1 0 2 0V6a5 5 0 0 0-5-5h-1ZM3 13a1 1 0 1 0-2 0v1a5 5 0 0 0 5 5h1a1 1 0 1 0 0-2H6a3 3 0 0 1-3-3v-1ZM19 13a1 1 0 1 0-2 0v1a3 3 0 0 1-3 3h-1a1 1 0 1 0 0 2h1.01a5 5 0 0 0 5-5v-1ZM5.3 6.36c-.04.2-.04.43-.04.89s0 .7.05.89c.14.52.54.92 1.06 1.06.19.05.42.05.89.05.46 0 .7 0 .88-.05A1.5 1.5 0 0 0 9.2 8.14c.06-.2.06-.43.06-.89s0-.7-.06-.89A1.5 1.5 0 0 0 8.14 5.3c-.19-.05-.42-.05-.88-.05-.47 0-.7 0-.9.05a1.5 1.5 0 0 0-1.05 1.06ZM10.8 6.36c-.04.2-.04.43-.04.89s0 .7.05.89c.14.52.54.92 1.06 1.06.19.05.42.05.89.05.46 0 .7 0 .88-.05a1.5 1.5 0 0 0 1.06-1.06c.06-.2.06-.43.06-.89s0-.7-.06-.89a1.5 1.5 0 0 0-1.06-1.06c-.19-.05-.42-.05-.88-.05-.47 0-.7 0-.9.05a1.5 1.5 0 0 0-1.05 1.06ZM5.26 12.75c0-.46 0-.7.05-.89a1.5 1.5 0 0 1 1.06-1.06c.19-.05.42-.05.89-.05.46 0 .7 0 .88.05.52.14.93.54 1.06 1.06.06.2.06.43.06.89s0 .7-.06.89a1.5 1.5 0 0 1-1.06 1.06c-.19.05-.42.05-.88.05-.47 0-.7 0-.9-.05a1.5 1.5 0 0 1-1.05-1.06c-.05-.2-.05-.43-.05-.89ZM10.8 11.86c-.04.2-.04.43-.04.89s0 .7.05.89c.14.52.54.92 1.06 1.06.19.05.42.05.89.05.46 0 .7 0 .88-.05a1.5 1.5 0 0 0 1.06-1.06c.06-.2.06-.43.06-.89s0-.7-.06-.89a1.5 1.5 0 0 0-1.06-1.06c-.19-.05-.42-.05-.88-.05-.47 0-.7 0-.9.05a1.5 1.5 0 0 0-1.05 1.06Z"
  />
</svg>`;var dx=Object.freeze({__proto__:null,qrCodeIcon:dC});let dE=a3`<svg
  fill="none"
  viewBox="0 0 21 20"
>
  <path
    fill="currentColor"
    d="M8.8071 0.292893C9.19763 0.683417 9.19763 1.31658 8.8071 1.70711L6.91421 3.6H11.8404C14.3368 3.6 16.5533 5.1975 17.3427 7.56588L17.4487 7.88377C17.6233 8.40772 17.3402 8.97404 16.8162 9.14868C16.2923 9.32333 15.726 9.04017 15.5513 8.51623L15.4453 8.19834C14.9281 6.64664 13.476 5.6 11.8404 5.6H6.91421L8.8071 7.49289C9.19763 7.88342 9.19763 8.51658 8.8071 8.90711C8.41658 9.29763 7.78341 9.29763 7.39289 8.90711L3.79289 5.30711C3.40236 4.91658 3.40236 4.28342 3.79289 3.89289L7.39289 0.292893C7.78341 -0.0976311 8.41658 -0.0976311 8.8071 0.292893ZM4.18377 10.8513C4.70771 10.6767 5.27403 10.9598 5.44868 11.4838L5.55464 11.8017C6.07188 13.3534 7.52401 14.4 9.15964 14.4L14.0858 14.4L12.1929 12.5071C11.8024 12.1166 11.8024 11.4834 12.1929 11.0929C12.5834 10.7024 13.2166 10.7024 13.6071 11.0929L17.2071 14.6929C17.5976 15.0834 17.5976 15.7166 17.2071 16.1071L13.6071 19.7071C13.2166 20.0976 12.5834 20.0976 12.1929 19.7071C11.8024 19.3166 11.8024 18.6834 12.1929 18.2929L14.0858 16.4L9.15964 16.4C6.66314 16.4 4.44674 14.8025 3.65728 12.4341L3.55131 12.1162C3.37667 11.5923 3.65983 11.026 4.18377 10.8513Z"
  /></svg
>`;var dk=Object.freeze({__proto__:null,recycleHorizontalSvg:dE});let dA=a3`<svg fill="none" viewBox="0 0 14 16">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M3.94 1.04a1 1 0 0 1 .7 1.23l-.48 1.68a5.85 5.85 0 0 1 8.53 4.32 5.86 5.86 0 0 1-11.4 2.56 1 1 0 0 1 1.9-.57 3.86 3.86 0 1 0 1.83-4.5l1.87.53a1 1 0 0 1-.55 1.92l-4.1-1.15a1 1 0 0 1-.69-1.23l1.16-4.1a1 1 0 0 1 1.23-.7Z"
    clip-rule="evenodd"
  />
</svg>`;var dN=Object.freeze({__proto__:null,refreshSvg:dA});let dI=a3`<svg fill="none" viewBox="0 0 20 20">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M9.36 4.21a5.14 5.14 0 1 0 0 10.29 5.14 5.14 0 0 0 0-10.29ZM1.64 9.36a7.71 7.71 0 1 1 14 4.47l2.52 2.5a1.29 1.29 0 1 1-1.82 1.83l-2.51-2.51A7.71 7.71 0 0 1 1.65 9.36Z"
    clip-rule="evenodd"
  />
</svg>`;var dS=Object.freeze({__proto__:null,searchSvg:dI});let d_=a3`<svg fill="none" viewBox="0 0 21 20">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M14.3808 4.34812C13.72 4.47798 12.8501 4.7587 11.5748 5.17296L9.00869 6.00646C6.90631 6.68935 5.40679 7.17779 4.38121 7.63178C3.87166 7.85734 3.5351 8.05091 3.32022 8.22035C3.11183 8.38466 3.07011 8.48486 3.05969 8.51817C2.98058 8.77103 2.98009 9.04195 3.05831 9.29509C3.06861 9.32844 3.10998 9.42878 3.31777 9.59384C3.53205 9.76404 3.86792 9.95881 4.37667 10.1862C5.29287 10.5957 6.58844 11.0341 8.35529 11.6164L10.8876 8.59854C11.2426 8.17547 11.8733 8.12028 12.2964 8.47528C12.7195 8.83029 12.7746 9.46104 12.4196 9.88412L9.88738 12.9019C10.7676 14.5408 11.4244 15.7406 11.9867 16.5718C12.299 17.0333 12.5491 17.3303 12.7539 17.5117C12.9526 17.6877 13.0586 17.711 13.0932 17.7154C13.3561 17.7484 13.6228 17.7009 13.8581 17.5791C13.8891 17.563 13.9805 17.5046 14.1061 17.2708C14.2357 17.0298 14.3679 16.6647 14.5015 16.1237C14.7705 15.0349 14.9912 13.4733 15.2986 11.2843L15.6738 8.61249C15.8603 7.28456 15.9857 6.37917 15.9989 5.7059C16.012 5.03702 15.9047 4.8056 15.8145 4.69183C15.7044 4.55297 15.5673 4.43792 15.4114 4.35365C15.2837 4.28459 15.0372 4.2191 14.3808 4.34812ZM7.99373 13.603C6.11919 12.9864 4.6304 12.4902 3.5606 12.0121C2.98683 11.7557 2.4778 11.4808 2.07383 11.1599C1.66337 10.8339 1.31312 10.4217 1.14744 9.88551C0.949667 9.24541 0.950886 8.56035 1.15094 7.92096C1.31852 7.38534 1.67024 6.97442 2.08185 6.64985C2.48697 6.33041 2.99697 6.05734 3.57166 5.80295C4.70309 5.3021 6.30179 4.78283 8.32903 4.12437L11.0196 3.25042C12.2166 2.86159 13.2017 2.54158 13.9951 2.38566C14.8065 2.22618 15.6202 2.19289 16.3627 2.59437C16.7568 2.80747 17.1035 3.09839 17.3818 3.4495C17.9062 4.111 18.0147 4.91815 17.9985 5.74496C17.9827 6.55332 17.8386 7.57903 17.6636 8.82534L17.2701 11.6268C16.9737 13.7376 16.7399 15.4022 16.4432 16.6034C16.2924 17.2135 16.1121 17.7632 15.8678 18.2176C15.6197 18.6794 15.2761 19.0971 14.7777 19.3551C14.1827 19.6632 13.5083 19.7833 12.8436 19.6997C12.2867 19.6297 11.82 19.3563 11.4277 19.0087C11.0415 18.6666 10.6824 18.213 10.3302 17.6925C9.67361 16.722 8.92648 15.342 7.99373 13.603Z"
    clip-rule="evenodd"
  />
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="21"
    height="20"
    viewBox="0 0 21 20"
    fill="none"
  ></svg></svg
>`;var dT=Object.freeze({__proto__:null,sendSvg:d_});let dO=a3`<svg fill="none" viewBox="0 0 20 20">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M6.76.3a1 1 0 0 1 0 1.4L4.07 4.4h9a1 1 0 1 1 0 2h-9l2.69 2.68a1 1 0 1 1-1.42 1.42L.95 6.09a1 1 0 0 1 0-1.4l4.4-4.4a1 1 0 0 1 1.4 0Zm6.49 9.21a1 1 0 0 1 1.41 0l4.39 4.4a1 1 0 0 1 0 1.4l-4.39 4.4a1 1 0 0 1-1.41-1.42l2.68-2.68h-9a1 1 0 0 1 0-2h9l-2.68-2.68a1 1 0 0 1 0-1.42Z"
    clip-rule="evenodd"
  />
</svg>`;var dP=Object.freeze({__proto__:null,swapHorizontalSvg:dO});let dR=a3`<svg
  width="14"
  height="14"
  viewBox="0 0 14 14"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    fill-rule="evenodd"
    clip-rule="evenodd"
    d="M13.7306 3.24213C14.0725 3.58384 14.0725 4.13786 13.7306 4.47957L10.7418 7.46737C10.4 7.80908 9.84581 7.80908 9.50399 7.46737C9.16216 7.12567 9.16216 6.57165 9.50399 6.22994L10.9986 4.73585H5.34082C4.85741 4.73585 4.46553 4.3441 4.46553 3.86085C4.46553 3.3776 4.85741 2.98585 5.34082 2.98585L10.9986 2.98585L9.50399 1.49177C9.16216 1.15006 9.16216 0.596037 9.50399 0.254328C9.84581 -0.0873803 10.4 -0.0873803 10.7418 0.254328L13.7306 3.24213ZM9.52515 10.1352C9.52515 10.6185 9.13327 11.0102 8.64986 11.0102L2.9921 11.0102L4.48669 12.5043C4.82852 12.846 4.82852 13.4001 4.48669 13.7418C4.14487 14.0835 3.59066 14.0835 3.24884 13.7418L0.26003 10.754C0.0958806 10.5899 0.0036621 10.3673 0.00366211 10.1352C0.00366212 9.90318 0.0958806 9.68062 0.26003 9.51652L3.24884 6.52872C3.59066 6.18701 4.14487 6.18701 4.48669 6.52872C4.82851 6.87043 4.82851 7.42445 4.48669 7.76616L2.9921 9.26024L8.64986 9.26024C9.13327 9.26024 9.52515 9.65199 9.52515 10.1352Z"
    fill="currentColor"
  />
</svg>

`;var d$=Object.freeze({__proto__:null,swapHorizontalMediumSvg:dR});let dL=a3`<svg width="10" height="10" viewBox="0 0 10 10">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M3.77986 0.566631C4.0589 0.845577 4.0589 1.29784 3.77986 1.57678L3.08261 2.2738H6.34184C6.73647 2.2738 7.05637 2.5936 7.05637 2.98808C7.05637 3.38257 6.73647 3.70237 6.34184 3.70237H3.08261L3.77986 4.39938C4.0589 4.67833 4.0589 5.13059 3.77986 5.40954C3.50082 5.68848 3.04841 5.68848 2.76937 5.40954L0.852346 3.49316C0.573306 3.21421 0.573306 2.76195 0.852346 2.48301L2.76937 0.566631C3.04841 0.287685 3.50082 0.287685 3.77986 0.566631ZM6.22 4.59102C6.49904 4.31208 6.95145 4.31208 7.23049 4.59102L9.14751 6.5074C9.42655 6.78634 9.42655 7.23861 9.14751 7.51755L7.23049 9.43393C6.95145 9.71287 6.49904 9.71287 6.22 9.43393C5.94096 9.15498 5.94096 8.70272 6.22 8.42377L6.91725 7.72676L3.65802 7.72676C3.26339 7.72676 2.94349 7.40696 2.94349 7.01247C2.94349 6.61798 3.26339 6.29819 3.65802 6.29819L6.91725 6.29819L6.22 5.60117C5.94096 5.32223 5.94096 4.86997 6.22 4.59102Z"
    clip-rule="evenodd"
  />
</svg>`;var dB=Object.freeze({__proto__:null,swapHorizontalBoldSvg:dL});let dM=a3`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path 
    fill="currentColor"
    fill-rule="evenodd" 
    clip-rule="evenodd" 
    d="M8.3071 0.292893C8.69763 0.683417 8.69763 1.31658 8.3071 1.70711L6.41421 3.6H11.3404C13.8368 3.6 16.0533 5.1975 16.8427 7.56588L16.9487 7.88377C17.1233 8.40772 16.8402 8.97404 16.3162 9.14868C15.7923 9.32333 15.226 9.04017 15.0513 8.51623L14.9453 8.19834C14.4281 6.64664 12.976 5.6 11.3404 5.6H6.41421L8.3071 7.49289C8.69763 7.88342 8.69763 8.51658 8.3071 8.90711C7.91658 9.29763 7.28341 9.29763 6.89289 8.90711L3.29289 5.30711C2.90236 4.91658 2.90236 4.28342 3.29289 3.89289L6.89289 0.292893C7.28341 -0.0976311 7.91658 -0.0976311 8.3071 0.292893ZM3.68377 10.8513C4.20771 10.6767 4.77403 10.9598 4.94868 11.4838L5.05464 11.8017C5.57188 13.3534 7.024 14.4 8.65964 14.4L13.5858 14.4L11.6929 12.5071C11.3024 12.1166 11.3024 11.4834 11.6929 11.0929C12.0834 10.7024 12.7166 10.7024 13.1071 11.0929L16.7071 14.6929C17.0976 15.0834 17.0976 15.7166 16.7071 16.1071L13.1071 19.7071C12.7166 20.0976 12.0834 20.0976 11.6929 19.7071C11.3024 19.3166 11.3024 18.6834 11.6929 18.2929L13.5858 16.4L8.65964 16.4C6.16314 16.4 3.94674 14.8025 3.15728 12.4341L3.05131 12.1162C2.87667 11.5923 3.15983 11.026 3.68377 10.8513Z" 
  />
</svg>`;var dU=Object.freeze({__proto__:null,swapHorizontalRoundedBoldSvg:dM});let dz=a3`<svg fill="none" viewBox="0 0 14 14">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M3.48 2.18a1 1 0 0 1 1.41 0l2.68 2.68a1 1 0 1 1-1.41 1.42l-.98-.98v4.56a1 1 0 0 1-2 0V5.3l-.97.98A1 1 0 0 1 .79 4.86l2.69-2.68Zm6.34 2.93a1 1 0 0 1 1 1v4.56l.97-.98a1 1 0 1 1 1.42 1.42l-2.69 2.68a1 1 0 0 1-1.41 0l-2.68-2.68a1 1 0 0 1 1.41-1.42l.98.98V6.1a1 1 0 0 1 1-1Z"
    clip-rule="evenodd"
  />
</svg>`;var dD=Object.freeze({__proto__:null,swapVerticalSvg:dz});let dj=a3`<svg width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <g clip-path="url(#a)">
    <path fill="url(#b)" d="M0 0h32v32H0z"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M7.034 15.252c4.975-2.167 8.293-3.596 9.953-4.287 4.74-1.971 5.725-2.314 6.366-2.325.142-.002.457.033.662.198.172.14.22.33.243.463.022.132.05.435.028.671-.257 2.7-1.368 9.248-1.933 12.27-.24 1.28-.71 1.708-1.167 1.75-.99.091-1.743-.655-2.703-1.284-1.502-.985-2.351-1.598-3.81-2.558-1.684-1.11-.592-1.721.368-2.718.252-.261 4.619-4.233 4.703-4.594.01-.045.02-.213-.08-.301-.1-.09-.246-.059-.353-.035-.15.034-2.55 1.62-7.198 4.758-.682.468-1.298.696-1.851.684-.61-.013-1.782-.344-2.653-.628-1.069-.347-1.918-.53-1.845-1.12.039-.308.462-.623 1.27-.944Z" fill="#fff"/>
  </g>
  <path d="M.5 16C.5 7.44 7.44.5 16 .5 24.56.5 31.5 7.44 31.5 16c0 8.56-6.94 15.5-15.5 15.5C7.44 31.5.5 24.56.5 16Z" stroke="#141414" stroke-opacity=".05"/>
  <defs>
    <linearGradient id="b" x1="1600" y1="0" x2="1600" y2="3176.27" gradientUnits="userSpaceOnUse">
      <stop stop-color="#2AABEE"/>
      <stop offset="1" stop-color="#229ED9"/>
    </linearGradient>
    <clipPath id="a">
      <path d="M0 16C0 7.163 7.163 0 16 0s16 7.163 16 16-7.163 16-16 16S0 24.837 0 16Z" fill="#fff"/>
    </clipPath>
  </defs>
</svg>`;var dW=Object.freeze({__proto__:null,telegramSvg:dj});let dH=a3`<svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M7 3.71875C6.0335 3.71875 5.25 2.93525 5.25 1.96875C5.25 1.00225 6.0335 0.21875 7 0.21875C7.9665 0.21875 8.75 1.00225 8.75 1.96875C8.75 2.93525 7.9665 3.71875 7 3.71875Z" fill="#949E9E"/>
  <path d="M7 8.96875C6.0335 8.96875 5.25 8.18525 5.25 7.21875C5.25 6.25225 6.0335 5.46875 7 5.46875C7.9665 5.46875 8.75 6.25225 8.75 7.21875C8.75 8.18525 7.9665 8.96875 7 8.96875Z" fill="#949E9E"/>
  <path d="M5.25 12.4688C5.25 13.4352 6.0335 14.2187 7 14.2187C7.9665 14.2187 8.75 13.4352 8.75 12.4688C8.75 11.5023 7.9665 10.7188 7 10.7188C6.0335 10.7188 5.25 11.5023 5.25 12.4688Z" fill="#949E9E"/>
</svg>`;var dF=Object.freeze({__proto__:null,threeDotsSvg:dH});let dV=a3`<svg fill="none" viewBox="0 0 40 40">
  <g clip-path="url(#a)">
    <g clip-path="url(#b)">
      <circle cx="20" cy="19.89" r="20" fill="#5A3E85" />
      <g clip-path="url(#c)">
        <path
          fill="#fff"
          d="M18.22 25.7 20 23.91h3.34l2.1-2.1v-6.68H15.4v8.78h2.82v1.77Zm3.87-8.16h1.25v3.66H22.1v-3.66Zm-3.34 0H20v3.66h-1.25v-3.66ZM20 7.9a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm6.69 14.56-3.66 3.66h-2.72l-1.77 1.78h-1.88V26.1H13.3v-9.82l.94-2.4H26.7v8.56Z"
        />
      </g>
    </g>
  </g>
  <defs>
    <clipPath id="a"><rect width="40" height="40" fill="#fff" rx="20" /></clipPath>
    <clipPath id="b"><path fill="#fff" d="M0 0h40v40H0z" /></clipPath>
    <clipPath id="c"><path fill="#fff" d="M8 7.89h24v24H8z" /></clipPath>
  </defs>
</svg>`;var dZ=Object.freeze({__proto__:null,twitchSvg:dV});let dq=a3`<svg fill="none" viewBox="0 0 41 40">
  <g clip-path="url(#a)">
    <path fill="#000" d="M.8 0h40v40H.8z" />
    <path
      fill="#fff"
      d="m22.63 18.46 7.14-8.3h-1.69l-6.2 7.2-4.96-7.2H11.2l7.5 10.9-7.5 8.71h1.7l6.55-7.61 5.23 7.61h5.72l-7.77-11.31Zm-9.13-7.03h2.6l11.98 17.13h-2.6L13.5 11.43Z"
    />
  </g>
  <defs>
    <clipPath id="a"><path fill="#fff" d="M.8 20a20 20 0 1 1 40 0 20 20 0 0 1-40 0Z" /></clipPath>
  </defs>
</svg>`;var dG=Object.freeze({__proto__:null,xSvg:dq});let dK=a3`<svg fill="none" viewBox="0 0 16 16">
  <path
    fill="currentColor"
    d="m14.36 4.74.01.42c0 4.34-3.3 9.34-9.34 9.34A9.3 9.3 0 0 1 0 13.03a6.6 6.6 0 0 0 4.86-1.36 3.29 3.29 0 0 1-3.07-2.28c.5.1 1 .07 1.48-.06A3.28 3.28 0 0 1 .64 6.11v-.04c.46.26.97.4 1.49.41A3.29 3.29 0 0 1 1.11 2.1a9.32 9.32 0 0 0 6.77 3.43 3.28 3.28 0 0 1 5.6-3 6.59 6.59 0 0 0 2.08-.8 3.3 3.3 0 0 1-1.45 1.82A6.53 6.53 0 0 0 16 3.04c-.44.66-1 1.23-1.64 1.7Z"
  />
</svg>`;var dY=Object.freeze({__proto__:null,twitterIconSvg:dK});let dJ=a3`<svg fill="none" viewBox="0 0 28 28">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M18.1 4.76c-.42-.73-1.33-1.01-2.09-.66l-1.42.66c-.37.18-.8.18-1.18 0l-1.4-.65a1.63 1.63 0 0 0-2.1.66l-.84 1.45c-.2.34-.53.59-.92.67l-1.7.35c-.83.17-1.39.94-1.3 1.78l.19 1.56c.04.39-.08.78-.33 1.07l-1.12 1.3c-.52.6-.52 1.5 0 2.11L5 16.38c.25.3.37.68.33 1.06l-.18 1.57c-.1.83.46 1.6 1.28 1.78l1.7.35c.4.08.73.32.93.66l.84 1.43a1.63 1.63 0 0 0 2.09.66l1.41-.66c.37-.17.8-.17 1.18 0l1.43.67c.76.35 1.66.07 2.08-.65l.86-1.45c.2-.34.54-.58.92-.66l1.68-.35A1.63 1.63 0 0 0 22.84 19l-.18-1.57a1.4 1.4 0 0 1 .33-1.06l1.12-1.32c.52-.6.52-1.5 0-2.11l-1.12-1.3a1.4 1.4 0 0 1-.33-1.07l.18-1.57c.1-.83-.46-1.6-1.28-1.77l-1.68-.35a1.4 1.4 0 0 1-.92-.66l-.86-1.47Zm-3.27-3.2a4.43 4.43 0 0 1 5.69 1.78l.54.93 1.07.22a4.43 4.43 0 0 1 3.5 4.84l-.11.96.7.83a4.43 4.43 0 0 1 .02 5.76l-.72.85.1.96a4.43 4.43 0 0 1-3.5 4.84l-1.06.22-.54.92a4.43 4.43 0 0 1-5.68 1.77l-.84-.4-.82.39a4.43 4.43 0 0 1-5.7-1.79l-.51-.89-1.09-.22a4.43 4.43 0 0 1-3.5-4.84l.1-.96-.72-.85a4.43 4.43 0 0 1 .01-5.76l.71-.83-.1-.95a4.43 4.43 0 0 1 3.5-4.84l1.08-.23.53-.9a4.43 4.43 0 0 1 5.7-1.8l.81.38.83-.39ZM18.2 9.4c.65.42.84 1.28.42 1.93l-4.4 6.87a1.4 1.4 0 0 1-2.26.14L9.5 15.39a1.4 1.4 0 0 1 2.15-1.8l1.23 1.48 3.38-5.26a1.4 1.4 0 0 1 1.93-.42Z"
    clip-rule="evenodd"
  />
</svg>`;var dX=Object.freeze({__proto__:null,verifySvg:dJ});let dQ=a3`<svg fill="none" viewBox="0 0 14 14">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="m4.1 12.43-.45-.78-.93-.2a1.65 1.65 0 0 1-1.31-1.8l.1-.86-.61-.71a1.65 1.65 0 0 1 0-2.16l.6-.7-.09-.85c-.1-.86.47-1.64 1.3-1.81l.94-.2.45-.78A1.65 1.65 0 0 1 6.23.9l.77.36.78-.36c.77-.36 1.69-.07 2.12.66l.47.8.91.2c.84.17 1.4.95 1.31 1.8l-.1.86.6.7c.54.62.54 1.54.01 2.16l-.6.71.09.86c.1.85-.47 1.63-1.3 1.8l-.92.2-.47.79a1.65 1.65 0 0 1-2.12.66L7 12.74l-.77.36c-.78.35-1.7.07-2.13-.67Zm5.74-6.9a1 1 0 1 0-1.68-1.07L6.32 7.3l-.55-.66a1 1 0 0 0-1.54 1.28l1.43 1.71a1 1 0 0 0 1.61-.1l2.57-4Z"
    clip-rule="evenodd"
  />
</svg>`;var d0=Object.freeze({__proto__:null,verifyFilledSvg:dQ});let d1=a3`<svg fill="none" viewBox="0 0 20 20">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M0 5.5c0-1.8 1.46-3.25 3.25-3.25H14.5c1.8 0 3.25 1.46 3.25 3.25v.28A3.25 3.25 0 0 1 20 8.88v2.24c0 1.45-.94 2.68-2.25 3.1v.28c0 1.8-1.46 3.25-3.25 3.25H3.25A3.25 3.25 0 0 1 0 14.5v-9Zm15.75 8.88h-2.38a4.38 4.38 0 0 1 0-8.76h2.38V5.5c0-.69-.56-1.25-1.25-1.25H3.25C2.56 4.25 2 4.81 2 5.5v9c0 .69.56 1.25 1.25 1.25H14.5c.69 0 1.25-.56 1.25-1.25v-.13Zm-2.38-6.76a2.37 2.37 0 1 0 0 4.75h3.38c.69 0 1.25-.55 1.25-1.24V8.87c0-.69-.56-1.24-1.25-1.24h-3.38Z"
    clip-rule="evenodd"
  />
</svg>`;var d2=Object.freeze({__proto__:null,walletSvg:d1});let d3=a3`<svg fill="none" viewBox="0 0 96 67">
  <path
    fill="currentColor"
    d="M25.32 18.8a32.56 32.56 0 0 1 45.36 0l1.5 1.47c.63.62.63 1.61 0 2.22l-5.15 5.05c-.31.3-.82.3-1.14 0l-2.07-2.03a22.71 22.71 0 0 0-31.64 0l-2.22 2.18c-.31.3-.82.3-1.14 0l-5.15-5.05a1.55 1.55 0 0 1 0-2.22l1.65-1.62Zm56.02 10.44 4.59 4.5c.63.6.63 1.6 0 2.21l-20.7 20.26c-.62.61-1.63.61-2.26 0L48.28 41.83a.4.4 0 0 0-.56 0L33.03 56.21c-.63.61-1.64.61-2.27 0L10.07 35.95a1.55 1.55 0 0 1 0-2.22l4.59-4.5a1.63 1.63 0 0 1 2.27 0L31.6 43.63a.4.4 0 0 0 .57 0l14.69-14.38a1.63 1.63 0 0 1 2.26 0l14.69 14.38a.4.4 0 0 0 .57 0l14.68-14.38a1.63 1.63 0 0 1 2.27 0Z"
  />
  <path
    stroke="#000"
    stroke-opacity=".1"
    d="M25.67 19.15a32.06 32.06 0 0 1 44.66 0l1.5 1.48c.43.42.43 1.09 0 1.5l-5.15 5.05a.31.31 0 0 1-.44 0l-2.07-2.03a23.21 23.21 0 0 0-32.34 0l-2.22 2.18a.31.31 0 0 1-.44 0l-5.15-5.05a1.05 1.05 0 0 1 0-1.5l1.65-1.63ZM81 29.6l4.6 4.5c.42.41.42 1.09 0 1.5l-20.7 20.26c-.43.43-1.14.43-1.57 0L48.63 41.47a.9.9 0 0 0-1.26 0L32.68 55.85c-.43.43-1.14.43-1.57 0L10.42 35.6a1.05 1.05 0 0 1 0-1.5l4.59-4.5a1.13 1.13 0 0 1 1.57 0l14.68 14.38a.9.9 0 0 0 1.27 0l-.35-.35.35.35L47.22 29.6a1.13 1.13 0 0 1 1.56 0l14.7 14.38a.9.9 0 0 0 1.26 0L79.42 29.6a1.13 1.13 0 0 1 1.57 0Z"
  />
</svg>`,d5=a3`
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_22274_4692)">
<path d="M0 6.64C0 4.17295 0 2.93942 0.525474 2.01817C0.880399 1.39592 1.39592 0.880399 2.01817 0.525474C2.93942 0 4.17295 0 6.64 0H9.36C11.8271 0 13.0606 0 13.9818 0.525474C14.6041 0.880399 15.1196 1.39592 15.4745 2.01817C16 2.93942 16 4.17295 16 6.64V9.36C16 11.8271 16 13.0606 15.4745 13.9818C15.1196 14.6041 14.6041 15.1196 13.9818 15.4745C13.0606 16 11.8271 16 9.36 16H6.64C4.17295 16 2.93942 16 2.01817 15.4745C1.39592 15.1196 0.880399 14.6041 0.525474 13.9818C0 13.0606 0 11.8271 0 9.36V6.64Z" fill="#C7B994"/>
<path d="M4.49038 5.76609C6.42869 3.86833 9.5713 3.86833 11.5096 5.76609L11.7429 5.99449C11.8398 6.08938 11.8398 6.24323 11.7429 6.33811L10.9449 7.11942C10.8964 7.16686 10.8179 7.16686 10.7694 7.11942L10.4484 6.80512C9.09617 5.48119 6.90381 5.48119 5.5516 6.80512L5.20782 7.14171C5.15936 7.18915 5.08079 7.18915 5.03234 7.14171L4.23434 6.3604C4.13742 6.26552 4.13742 6.11167 4.23434 6.01678L4.49038 5.76609ZM13.1599 7.38192L13.8702 8.07729C13.9671 8.17217 13.9671 8.32602 13.8702 8.4209L10.6677 11.5564C10.5708 11.6513 10.4137 11.6513 10.3168 11.5564L8.04388 9.33105C8.01965 9.30733 7.98037 9.30733 7.95614 9.33105L5.6833 11.5564C5.58638 11.6513 5.42925 11.6513 5.33234 11.5564L2.12982 8.42087C2.0329 8.32598 2.0329 8.17213 2.12982 8.07724L2.84004 7.38188C2.93695 7.28699 3.09408 7.28699 3.191 7.38188L5.46392 9.60726C5.48815 9.63098 5.52743 9.63098 5.55166 9.60726L7.82447 7.38188C7.92138 7.28699 8.07851 7.28699 8.17543 7.38187L10.4484 9.60726C10.4726 9.63098 10.5119 9.63098 10.5361 9.60726L12.809 7.38192C12.9059 7.28703 13.063 7.28703 13.1599 7.38192Z" fill="#202020"/>
</g>
<defs>
<clipPath id="clip0_22274_4692">
<path d="M0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8Z" fill="white"/>
</clipPath>
</defs>
</svg>
`,d4=a3`
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="11" cy="11" r="11" transform="matrix(-1 0 0 1 23 1)" fill="#202020"/>
<circle cx="11" cy="11" r="11.5" transform="matrix(-1 0 0 1 23 1)" stroke="#C7B994" stroke-opacity="0.7"/>
<path d="M15.4523 11.0686L16.7472 9.78167C13.8205 6.87297 10.1838 6.87297 7.25708 9.78167L8.55201 11.0686C10.7779 8.85645 13.2279 8.85645 15.4538 11.0686H15.4523Z" fill="#C7B994"/>
<path d="M15.0199 14.067L12 11.0656L8.98 14.067L5.96004 11.0656L4.66663 12.3511L8.98 16.6393L12 13.638L15.0199 16.6393L19.3333 12.3511L18.0399 11.0656L15.0199 14.067Z" fill="#C7B994"/>
</svg>
`;var d6=Object.freeze({__proto__:null,walletConnectSvg:d3,walletConnectLightBrownSvg:d5,walletConnectBrownSvg:d4});let d8=a3`
  <svg fill="none" viewBox="0 0 48 44">
    <path
      style="fill: var(--wui-color-bg-300);"
      d="M4.56 8.64c-1.23 1.68-1.23 4.08-1.23 8.88v8.96c0 4.8 0 7.2 1.23 8.88.39.55.87 1.02 1.41 1.42C7.65 38 10.05 38 14.85 38h14.3c4.8 0 7.2 0 8.88-1.22a6.4 6.4 0 0 0 1.41-1.42c.83-1.14 1.1-2.6 1.19-4.92a6.4 6.4 0 0 0 5.16-4.65c.21-.81.21-1.8.21-3.79 0-1.98 0-2.98-.22-3.79a6.4 6.4 0 0 0-5.15-4.65c-.1-2.32-.36-3.78-1.19-4.92a6.4 6.4 0 0 0-1.41-1.42C36.35 6 33.95 6 29.15 6h-14.3c-4.8 0-7.2 0-8.88 1.22a6.4 6.4 0 0 0-1.41 1.42Z"
    />
    <path
      style="fill: var(--wui-color-fg-200);"
      fill-rule="evenodd"
      d="M2.27 11.33a6.4 6.4 0 0 1 6.4-6.4h26.66a6.4 6.4 0 0 1 6.4 6.4v1.7a6.4 6.4 0 0 1 5.34 6.3v5.34a6.4 6.4 0 0 1-5.34 6.3v1.7a6.4 6.4 0 0 1-6.4 6.4H8.67a6.4 6.4 0 0 1-6.4-6.4V11.33ZM39.6 31.07h-6.93a9.07 9.07 0 1 1 0-18.14h6.93v-1.6a4.27 4.27 0 0 0-4.27-4.26H8.67a4.27 4.27 0 0 0-4.27 4.26v21.34a4.27 4.27 0 0 0 4.27 4.26h26.66a4.27 4.27 0 0 0 4.27-4.26v-1.6Zm-6.93-16a6.93 6.93 0 0 0 0 13.86h8a4.27 4.27 0 0 0 4.26-4.26v-5.34a4.27 4.27 0 0 0-4.26-4.26h-8Z"
      clip-rule="evenodd"
    />
  </svg>
`;var d7=Object.freeze({__proto__:null,walletPlaceholderSvg:d8});let d9=a3`<svg fill="none" viewBox="0 0 20 20">
  <path
    fill="currentColor"
    d="M11 6.67a1 1 0 1 0-2 0v2.66a1 1 0 0 0 2 0V6.67ZM10 14.5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Z"
  />
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M10 1a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-7 9a7 7 0 1 1 14 0 7 7 0 0 1-14 0Z"
    clip-rule="evenodd"
  />
</svg>`;var ue=Object.freeze({__proto__:null,warningCircleSvg:d9});let ut=a3`<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.125 6.875C9.125 6.57833 9.21298 6.28832 9.3778 6.04165C9.54262 5.79497 9.77689 5.60271 10.051 5.48918C10.3251 5.37565 10.6267 5.34594 10.9176 5.40382C11.2086 5.4617 11.4759 5.60456 11.6857 5.81434C11.8954 6.02412 12.0383 6.29139 12.0962 6.58236C12.1541 6.87334 12.1244 7.17494 12.0108 7.44903C11.8973 7.72311 11.705 7.95738 11.4584 8.1222C11.2117 8.28703 10.9217 8.375 10.625 8.375C10.2272 8.375 9.84565 8.21696 9.56434 7.93566C9.28304 7.65436 9.125 7.27282 9.125 6.875ZM21.125 11C21.125 13.0025 20.5312 14.9601 19.4186 16.6251C18.3061 18.2902 16.7248 19.5879 14.8747 20.3543C13.0246 21.1206 10.9888 21.3211 9.02471 20.9305C7.06066 20.5398 5.25656 19.5755 3.84055 18.1595C2.42454 16.7435 1.46023 14.9393 1.06955 12.9753C0.678878 11.0112 0.879387 8.97543 1.64572 7.12533C2.41206 5.27523 3.70981 3.69392 5.37486 2.58137C7.0399 1.46882 8.99747 0.875 11 0.875C13.6844 0.877978 16.258 1.94567 18.1562 3.84383C20.0543 5.74199 21.122 8.3156 21.125 11ZM18.875 11C18.875 9.44247 18.4131 7.91992 17.5478 6.62488C16.6825 5.32985 15.4526 4.32049 14.0136 3.72445C12.5747 3.12841 10.9913 2.97246 9.46367 3.27632C7.93607 3.58017 6.53288 4.3302 5.43154 5.43153C4.3302 6.53287 3.58018 7.93606 3.27632 9.46366C2.97246 10.9913 3.12841 12.5747 3.72445 14.0136C4.32049 15.4526 5.32985 16.6825 6.62489 17.5478C7.91993 18.4131 9.44248 18.875 11 18.875C13.0879 18.8728 15.0896 18.0424 16.566 16.566C18.0424 15.0896 18.8728 13.0879 18.875 11ZM12.125 14.4387V11.375C12.125 10.8777 11.9275 10.4008 11.5758 10.0492C11.2242 9.69754 10.7473 9.5 10.25 9.5C9.98433 9.4996 9.72708 9.59325 9.52383 9.76435C9.32058 9.93544 9.18444 10.173 9.13952 10.4348C9.09461 10.6967 9.14381 10.966 9.27843 11.195C9.41304 11.4241 9.62438 11.5981 9.875 11.6863V14.75C9.875 15.2473 10.0725 15.7242 10.4242 16.0758C10.7758 16.4275 11.2527 16.625 11.75 16.625C12.0157 16.6254 12.2729 16.5318 12.4762 16.3607C12.6794 16.1896 12.8156 15.952 12.8605 15.6902C12.9054 15.4283 12.8562 15.159 12.7216 14.93C12.587 14.7009 12.3756 14.5269 12.125 14.4387Z" fill="currentColor"/>
</svg>`;var ui=Object.freeze({__proto__:null,infoSvg:ut});let ua=a3`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15.0162 11.6312L9.55059 2.13937C9.39228 1.86862 9.16584 1.64405 8.8938 1.48798C8.62176 1.33192 8.3136 1.2498 7.99997 1.2498C7.68634 1.2498 7.37817 1.33192 7.10613 1.48798C6.83409 1.64405 6.60765 1.86862 6.44934 2.13937L0.983716 11.6312C0.830104 11.894 0.749146 12.1928 0.749146 12.4972C0.749146 12.8015 0.830104 13.1004 0.983716 13.3631C1.14027 13.6352 1.3664 13.8608 1.63889 14.0166C1.91139 14.1725 2.22044 14.253 2.53434 14.25H13.4656C13.7793 14.2528 14.0881 14.1721 14.3603 14.0163C14.6326 13.8604 14.8585 13.635 15.015 13.3631C15.1688 13.1005 15.2499 12.8017 15.2502 12.4973C15.2504 12.193 15.1696 11.8941 15.0162 11.6312ZM13.7162 12.6125C13.6908 12.6558 13.6541 12.6914 13.6101 12.7157C13.5661 12.7399 13.5164 12.7517 13.4662 12.75H2.53434C2.48415 12.7517 2.43442 12.7399 2.39042 12.7157C2.34641 12.6914 2.30976 12.6558 2.28434 12.6125C2.26278 12.5774 2.25137 12.5371 2.25137 12.4959C2.25137 12.4548 2.26278 12.4144 2.28434 12.3794L7.74997 2.88749C7.77703 2.84583 7.81408 2.8116 7.85774 2.7879C7.9014 2.7642 7.95029 2.75178 7.99997 2.75178C8.04964 2.75178 8.09854 2.7642 8.1422 2.7879C8.18586 2.8116 8.2229 2.84583 8.24997 2.88749L13.715 12.3794C13.7367 12.4143 13.7483 12.4546 13.7486 12.4958C13.7488 12.5369 13.7376 12.5773 13.7162 12.6125ZM7.24997 8.49999V6.49999C7.24997 6.30108 7.32898 6.11031 7.46964 5.96966C7.61029 5.82901 7.80105 5.74999 7.99997 5.74999C8.19888 5.74999 8.38964 5.82901 8.5303 5.96966C8.67095 6.11031 8.74997 6.30108 8.74997 6.49999V8.49999C8.74997 8.6989 8.67095 8.88967 8.5303 9.03032C8.38964 9.17097 8.19888 9.24999 7.99997 9.24999C7.80105 9.24999 7.61029 9.17097 7.46964 9.03032C7.32898 8.88967 7.24997 8.6989 7.24997 8.49999ZM8.99997 11C8.99997 11.1978 8.94132 11.3911 8.83144 11.5556C8.72155 11.72 8.56538 11.8482 8.38265 11.9239C8.19992 11.9996 7.99886 12.0194 7.80488 11.9808C7.6109 11.9422 7.43271 11.847 7.29286 11.7071C7.15301 11.5672 7.05777 11.3891 7.01918 11.1951C6.9806 11.0011 7.0004 10.8 7.07609 10.6173C7.15177 10.4346 7.27995 10.2784 7.4444 10.1685C7.60885 10.0586 7.80219 9.99999 7.99997 9.99999C8.26518 9.99999 8.51954 10.1053 8.70707 10.2929C8.89461 10.4804 8.99997 10.7348 8.99997 11Z" fill="currentColor"/>
</svg>
`;var us=Object.freeze({__proto__:null,exclamationTriangleSvg:ua});let ul=a3`<svg width="60" height="16" viewBox="0 0 60 16" fill="none"">
  <path d="M9.3335 4.66667C9.3335 2.08934 11.4229 0 14.0002 0H20.6669C23.2442 0 25.3335 2.08934 25.3335 4.66667V11.3333C25.3335 13.9106 23.2442 16 20.6669 16H14.0002C11.4229 16 9.3335 13.9106 9.3335 11.3333V4.66667Z" fill="#363636"/>
  <path d="M15.6055 11.0003L17.9448 4.66699H18.6316L16.2923 11.0003H15.6055Z" fill="#F6F6F6"/>
  <path d="M0 4.33333C0 1.9401 1.9401 0 4.33333 0C6.72657 0 8.66669 1.9401 8.66669 4.33333V11.6667C8.66669 14.0599 6.72657 16 4.33333 16C1.9401 16 0 14.0599 0 11.6667V4.33333Z" fill="#363636"/>
  <path d="M3.9165 9.99934V9.16602H4.74983V9.99934H3.9165Z" fill="#F6F6F6"/>
  <path d="M26 8C26 3.58172 29.3517 0 33.4863 0H52.5137C56.6483 0 60 3.58172 60 8C60 12.4183 56.6483 16 52.5137 16H33.4863C29.3517 16 26 12.4183 26 8Z" fill="#363636"/>
  <path d="M49.3687 9.95834V6.26232H50.0213V6.81966C50.256 6.40899 50.7326 6.16699 51.2606 6.16699C52.0599 6.16699 52.6173 6.67299 52.6173 7.65566V9.95834H51.972V7.69234C51.972 7.04696 51.6053 6.70966 51.07 6.70966C50.4906 6.70966 50.0213 7.17168 50.0213 7.82433V9.95834H49.3687Z" fill="#F6F6F6"/>
  <path d="M45.2538 9.95773L44.5718 6.26172H45.1877L45.6717 9.31242L46.3098 7.30306H46.9184L47.5491 9.29041L48.0404 6.26172H48.6564L47.9744 9.95773H47.2411L46.6178 8.03641L45.9871 9.95773H45.2538Z" fill="#F6F6F6"/>
  <path d="M42.3709 10.0536C41.2489 10.0536 40.5889 9.21765 40.5889 8.1103C40.5889 7.01035 41.2489 6.16699 42.3709 6.16699C43.4929 6.16699 44.1529 7.01035 44.1529 8.1103C44.1529 9.21765 43.4929 10.0536 42.3709 10.0536ZM42.3709 9.51096C43.1775 9.51096 43.4856 8.82164 43.4856 8.10296C43.4856 7.39163 43.1775 6.70966 42.3709 6.70966C41.5642 6.70966 41.2562 7.39163 41.2562 8.10296C41.2562 8.82164 41.5642 9.51096 42.3709 9.51096Z" fill="#F6F6F6"/>
  <path d="M38.2805 10.0536C37.1952 10.0536 36.5132 9.22499 36.5132 8.1103C36.5132 7.00302 37.1952 6.16699 38.2805 6.16699C39.1972 6.16699 40.0038 6.68766 39.9159 8.27896H37.1805C37.2319 8.96103 37.5472 9.5183 38.2805 9.5183C38.7718 9.5183 39.0945 9.21765 39.2045 8.87299H39.8499C39.7472 9.48903 39.1679 10.0536 38.2805 10.0536ZM37.1952 7.78765H39.2852C39.2338 7.04696 38.8892 6.70232 38.2805 6.70232C37.6132 6.70232 37.2832 7.18635 37.1952 7.78765Z" fill="#F6F6F6"/>
  <path d="M33.3828 9.95773V6.26172H34.0501V6.88506C34.2848 6.47439 34.6882 6.26172 35.1061 6.26172H35.9935V6.88506H35.0548C34.4682 6.88506 34.0501 7.26638 34.0501 8.00706V9.95773H33.3828Z" fill="#F6F6F6"/>
</svg>`;var uc=Object.freeze({__proto__:null,reownSvg:ul})}}]);