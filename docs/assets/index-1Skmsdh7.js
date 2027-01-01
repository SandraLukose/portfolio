(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();function st(o){if(o===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return o}function wa(o,e){o.prototype=Object.create(e.prototype),o.prototype.constructor=o,o.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fe={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},xi={duration:.5,overwrite:!1,delay:0},Ar,ve,ae,Ue=1e8,Z=1/Ue,hr=Math.PI*2,xs=hr/4,ws=0,ka=Math.sqrt,ks=Math.cos,bs=Math.sin,_e=function(e){return typeof e=="string"},ue=function(e){return typeof e=="function"},dt=function(e){return typeof e=="number"},Lr=function(e){return typeof e>"u"},rt=function(e){return typeof e=="object"},Me=function(e){return e!==!1},Mr=function(){return typeof window<"u"},Ei=function(e){return ue(e)||_e(e)},ba=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Se=Array.isArray,Ss=/random\([^)]+\)/g,Ts=/,\s*/g,Gr=/(?:-?\.?\d|\.)+/gi,Sa=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Xt=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ki=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ta=/[+-]=-?[.\d]+/,Cs=/[^,'"\[\]\s]+/gi,As=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,oe,Je,fr,Pr,je={},Ni={},Ca,Aa=function(e){return(Ni=ii(e,je))&&ze},Er=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},wi=function(e,t){return!t&&console.warn(e)},La=function(e,t){return e&&(je[e]=t)&&Ni&&(Ni[e]=t)||je},ki=function(){return 0},Ls={suppressEvents:!0,isStart:!0,kill:!1},zi={suppressEvents:!0,kill:!1},Ms={suppressEvents:!0},Ir={},xt=[],gr={},Ma,De={},Ji={},Qr=30,Ri=[],Or="",zr=function(e){var t=e[0],i,r;if(rt(t)||ue(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=Ri.length;r--&&!Ri[r].targetTest(t););i=Ri[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Za(e[r],i)))||e.splice(r,1);return e},zt=function(e){return e._gsap||zr(Xe(e))[0]._gsap},Pa=function(e,t,i){return(i=e[t])&&ue(i)?e[t]():Lr(i)&&e.getAttribute&&e.getAttribute(t)||i},Pe=function(e,t){return(e=e.split(",")).forEach(t)||e},pe=function(e){return Math.round(e*1e5)/1e5||0},ne=function(e){return Math.round(e*1e7)/1e7||0},Qt=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},Ps=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},qi=function(){var e=xt.length,t=xt.slice(0),i,r;for(gr={},xt.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Rr=function(e){return!!(e._initted||e._startAt||e.add)},Ea=function(e,t,i,r){xt.length&&!ve&&qi(),e.render(t,i,!!(ve&&t<0&&Rr(e))),xt.length&&!ve&&qi()},Ia=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Cs).length<2?t:_e(e)?e.trim():e},Oa=function(e){return e},We=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},Es=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},ii=function(e,t){for(var i in t)e[i]=t[i];return e},Zr=function o(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=rt(t[i])?o(e[i]||(e[i]={}),t[i]):t[i]);return e},Fi=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},hi=function(e){var t=e.parent||oe,i=e.keyframes?Es(Se(e.keyframes)):We;if(Me(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},Is=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},za=function(e,t,i,r,a){var s=e[r],n;if(a)for(n=t[a];s&&s[a]>n;)s=s._prev;return s?(t._next=s._next,s._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=s,t.parent=t._dp=e,t},Vi=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var a=t._prev,s=t._next;a?a._next=s:e[i]===t&&(e[i]=s),s?s._prev=a:e[r]===t&&(e[r]=a),t._next=t._prev=t.parent=null},bt=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Rt=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},Os=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},mr=function(e,t,i,r){return e._startAt&&(ve?e._startAt.revert(zi):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},zs=function o(e){return!e||e._ts&&o(e.parent)},Kr=function(e){return e._repeat?ri(e._tTime,e=e.duration()+e._rDelay)*e:0},ri=function(e,t){var i=Math.floor(e=ne(e/t));return e&&i===e?i-1:i},ji=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Gi=function(e){return e._end=ne(e._start+(e._tDur/Math.abs(e._ts||e._rts||Z)||0))},Qi=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=ne(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Gi(e),i._dirty||Rt(i,e)),e},Ra=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=ji(e.rawTime(),t),(!t._dur||Pi(0,t.totalDuration(),i)-t._tTime>Z)&&t.render(i,!0)),Rt(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Z}},et=function(e,t,i,r){return t.parent&&bt(t),t._start=ne((dt(i)?i:!i&&Wi(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==oe?He(e,i,t):e._time)+t._delay),t._end=ne(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),za(e,t,"_first","_last",e._sort?"_start":0),Wi(t)||(e._recent=t),r||Ra(e,t),e._ts<0&&Qi(e,e._tTime),e},Da=function(e,t){return(je.ScrollTrigger||Er("scrollTrigger",t))&&je.ScrollTrigger.create(t,e)},Ba=function(e,t,i,r,a){if(Br(e,t,a),!e._initted)return 1;if(!i&&e._pt&&!ve&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Ma!==Be.frame)return xt.push(e),e._lazy=[a,r],1},Rs=function o(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||o(t))},Wi=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Ds=function(e,t,i,r){var a=e.ratio,s=t<0||!t&&(!e._start&&Rs(e)&&!(!e._initted&&Wi(e))||(e._ts<0||e._dp._ts<0)&&!Wi(e))?0:1,n=e._rDelay,l=0,c,d,p;if(n&&e._repeat&&(l=Pi(0,e._tDur,t),d=ri(l,n),e._yoyo&&d&1&&(s=1-s),d!==ri(e._tTime,n)&&(a=1-s,e.vars.repeatRefresh&&e._initted&&e.invalidate())),s!==a||ve||r||e._zTime===Z||!t&&e._zTime){if(!e._initted&&Ba(e,t,r,i,l))return;for(p=e._zTime,e._zTime=t||(i?Z:0),i||(i=t&&!p),e.ratio=s,e._from&&(s=1-s),e._time=0,e._tTime=l,c=e._pt;c;)c.r(s,c.d),c=c._next;t<0&&mr(e,t,i,!0),e._onUpdate&&!i&&Ne(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&Ne(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===s&&(s&&bt(e,1),!i&&!ve&&(Ne(e,s?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Bs=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},ai=function(e,t,i,r){var a=e._repeat,s=ne(t)||0,n=e._tTime/e._tDur;return n&&!r&&(e._time*=s/e._dur),e._dur=s,e._tDur=a?a<0?1e10:ne(s*(a+1)+e._rDelay*a):s,n>0&&!r&&Qi(e,e._tTime=e._tDur*n),e.parent&&Gi(e),i||Rt(e.parent,e),e},Jr=function(e){return e instanceof Ae?Rt(e):ai(e,e._dur)},Ns={_start:0,endTime:ki,totalDuration:ki},He=function o(e,t,i){var r=e.labels,a=e._recent||Ns,s=e.duration()>=Ue?a.endTime(!1):e._dur,n,l,c;return _e(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",n=t.indexOf("="),l==="<"||l===">"?(n>=0&&(t=t.replace(/=/,"")),(l==="<"?a._start:a.endTime(a._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(n<0?a:i).totalDuration()/100:1)):n<0?(t in r||(r[t]=s),r[t]):(l=parseFloat(t.charAt(n-1)+t.substr(n+1)),c&&i&&(l=l/100*(Se(i)?i[0]:i).totalDuration()),n>1?o(e,t.substr(0,n-1),i)+l:s+l)):t==null?s:+t},fi=function(e,t,i){var r=dt(t[1]),a=(r?2:1)+(e<2?0:1),s=t[a],n,l;if(r&&(s.duration=t[1]),s.parent=i,e){for(n=s,l=i;l&&!("immediateRender"in n);)n=l.vars.defaults||{},l=Me(l.vars.inherit)&&l.parent;s.immediateRender=Me(n.immediateRender),e<2?s.runBackwards=1:s.startAt=t[a-1]}return new he(t[0],s,t[a+1])},Lt=function(e,t){return e||e===0?t(e):t},Pi=function(e,t,i){return i<e?e:i>t?t:i},be=function(e,t){return!_e(e)||!(t=As.exec(e))?"":t[1]},qs=function(e,t,i){return Lt(i,function(r){return Pi(e,t,r)})},_r=[].slice,Na=function(e,t){return e&&rt(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&rt(e[0]))&&!e.nodeType&&e!==Je},Fs=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var a;return _e(r)&&!t||Na(r,1)?(a=i).push.apply(a,Xe(r)):i.push(r)})||i},Xe=function(e,t,i){return ae&&!t&&ae.selector?ae.selector(e):_e(e)&&!i&&(fr||!si())?_r.call((t||Pr).querySelectorAll(e),0):Se(e)?Fs(e,i):Na(e)?_r.call(e,0):e?[e]:[]},yr=function(e){return e=Xe(e)[0]||wi("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Xe(t,i.querySelectorAll?i:i===e?wi("Invalid scope")||Pr.createElement("div"):e)}},qa=function(e){return e.sort(function(){return .5-Math.random()})},Fa=function(e){if(ue(e))return e;var t=rt(e)?e:{each:e},i=Dt(t.ease),r=t.from||0,a=parseFloat(t.base)||0,s={},n=r>0&&r<1,l=isNaN(r)||n,c=t.axis,d=r,p=r;return _e(r)?d=p={center:.5,edges:.5,end:1}[r]||0:!n&&l&&(d=r[0],p=r[1]),function(h,f,m){var u=(m||t).length,v=s[u],g,x,S,k,y,P,T,C,_;if(!v){if(_=t.grid==="auto"?0:(t.grid||[1,Ue])[1],!_){for(T=-Ue;T<(T=m[_++].getBoundingClientRect().left)&&_<u;);_<u&&_--}for(v=s[u]=[],g=l?Math.min(_,u)*d-.5:r%_,x=_===Ue?0:l?u*p/_-.5:r/_|0,T=0,C=Ue,P=0;P<u;P++)S=P%_-g,k=x-(P/_|0),v[P]=y=c?Math.abs(c==="y"?k:S):ka(S*S+k*k),y>T&&(T=y),y<C&&(C=y);r==="random"&&qa(v),v.max=T-C,v.min=C,v.v=u=(parseFloat(t.amount)||parseFloat(t.each)*(_>u?u-1:c?c==="y"?u/_:_:Math.max(_,u/_))||0)*(r==="edges"?-1:1),v.b=u<0?a-u:a,v.u=be(t.amount||t.each)||0,i=i&&u<0?Js(i):i}return u=(v[h]-v.min)/v.max||0,ne(v.b+(i?i(u):u)*v.v)+v.u}},vr=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=ne(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(dt(i)?0:be(i))}},ja=function(e,t){var i=Se(e),r,a;return!i&&rt(e)&&(r=i=e.radius||Ue,e.values?(e=Xe(e.values),(a=!dt(e[0]))&&(r*=r)):e=vr(e.increment)),Lt(t,i?ue(e)?function(s){return a=e(s),Math.abs(a-s)<=r?a:s}:function(s){for(var n=parseFloat(a?s.x:s),l=parseFloat(a?s.y:0),c=Ue,d=0,p=e.length,h,f;p--;)a?(h=e[p].x-n,f=e[p].y-l,h=h*h+f*f):h=Math.abs(e[p]-n),h<c&&(c=h,d=p);return d=!r||c<=r?e[d]:s,a||d===s||dt(s)?d:d+be(s)}:vr(e))},Wa=function(e,t,i,r){return Lt(Se(e)?!t:i===!0?!!(i=0):!r,function(){return Se(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},js=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(a,s){return s(a)},r)}},Ws=function(e,t){return function(i){return e(parseFloat(i))+(t||be(i))}},Ys=function(e,t,i){return Ha(e,t,0,1,i)},Ya=function(e,t,i){return Lt(i,function(r){return e[~~t(r)]})},Hs=function o(e,t,i){var r=t-e;return Se(e)?Ya(e,o(0,e.length),t):Lt(i,function(a){return(r+(a-e)%r)%r+e})},Us=function o(e,t,i){var r=t-e,a=r*2;return Se(e)?Ya(e,o(0,e.length-1),t):Lt(i,function(s){return s=(a+(s-e)%a)%a||0,e+(s>r?a-s:s)})},bi=function(e){return e.replace(Ss,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(Ts);return Wa(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},Ha=function(e,t,i,r,a){var s=t-e,n=r-i;return Lt(a,function(l){return i+((l-e)/s*n||0)})},Xs=function o(e,t,i,r){var a=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!a){var s=_e(e),n={},l,c,d,p,h;if(i===!0&&(r=1)&&(i=null),s)e={p:e},t={p:t};else if(Se(e)&&!Se(t)){for(d=[],p=e.length,h=p-2,c=1;c<p;c++)d.push(o(e[c-1],e[c]));p--,a=function(m){m*=p;var u=Math.min(h,~~m);return d[u](m-u)},i=t}else r||(e=ii(Se(e)?[]:{},e));if(!d){for(l in t)Dr.call(n,e,l,"get",t[l]);a=function(m){return Fr(m,n)||(s?e.p:e)}}}return Lt(i,a)},ea=function(e,t,i){var r=e.labels,a=Ue,s,n,l;for(s in r)n=r[s]-t,n<0==!!i&&n&&a>(n=Math.abs(n))&&(l=s,a=n);return l},Ne=function(e,t,i){var r=e.vars,a=r[t],s=ae,n=e._ctx,l,c,d;if(a)return l=r[t+"Params"],c=r.callbackScope||e,i&&xt.length&&qi(),n&&(ae=n),d=l?a.apply(c,l):a.call(c),ae=s,d},ui=function(e){return bt(e),e.scrollTrigger&&e.scrollTrigger.kill(!!ve),e.progress()<1&&Ne(e,"onInterrupt"),e},$t,Ua=[],Xa=function(e){if(e)if(e=!e.name&&e.default||e,Mr()||e.headless){var t=e.name,i=ue(e),r=t&&!i&&e.init?function(){this._props=[]}:e,a={init:ki,render:Fr,add:Dr,kill:dn,modifier:cn,rawVars:0},s={targetTest:0,get:0,getSetter:qr,aliases:{},register:0};if(si(),e!==r){if(De[t])return;We(r,We(Fi(e,a),s)),ii(r.prototype,ii(a,Fi(e,s))),De[r.prop=t]=r,e.targetTest&&(Ri.push(r),Ir[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}La(t,r),e.register&&e.register(ze,r,Ee)}else Ua.push(e)},J=255,pi={aqua:[0,J,J],lime:[0,J,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,J],navy:[0,0,128],white:[J,J,J],olive:[128,128,0],yellow:[J,J,0],orange:[J,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[J,0,0],pink:[J,192,203],cyan:[0,J,J],transparent:[J,J,J,0]},er=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*J+.5|0},$a=function(e,t,i){var r=e?dt(e)?[e>>16,e>>8&J,e&J]:0:pi.black,a,s,n,l,c,d,p,h,f,m;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),pi[e])r=pi[e];else if(e.charAt(0)==="#"){if(e.length<6&&(a=e.charAt(1),s=e.charAt(2),n=e.charAt(3),e="#"+a+a+s+s+n+n+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&J,r&J,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&J,e&J]}else if(e.substr(0,3)==="hsl"){if(r=m=e.match(Gr),!t)l=+r[0]%360/360,c=+r[1]/100,d=+r[2]/100,s=d<=.5?d*(c+1):d+c-d*c,a=d*2-s,r.length>3&&(r[3]*=1),r[0]=er(l+1/3,a,s),r[1]=er(l,a,s),r[2]=er(l-1/3,a,s);else if(~e.indexOf("="))return r=e.match(Sa),i&&r.length<4&&(r[3]=1),r}else r=e.match(Gr)||pi.transparent;r=r.map(Number)}return t&&!m&&(a=r[0]/J,s=r[1]/J,n=r[2]/J,p=Math.max(a,s,n),h=Math.min(a,s,n),d=(p+h)/2,p===h?l=c=0:(f=p-h,c=d>.5?f/(2-p-h):f/(p+h),l=p===a?(s-n)/f+(s<n?6:0):p===s?(n-a)/f+2:(a-s)/f+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(d*100+.5)),i&&r.length<4&&(r[3]=1),r},Va=function(e){var t=[],i=[],r=-1;return e.split(wt).forEach(function(a){var s=a.match(Xt)||[];t.push.apply(t,s),i.push(r+=s.length+1)}),t.c=i,t},ta=function(e,t,i){var r="",a=(e+r).match(wt),s=t?"hsla(":"rgba(",n=0,l,c,d,p;if(!a)return e;if(a=a.map(function(h){return(h=$a(h,t,1))&&s+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),i&&(d=Va(e),l=i.c,l.join(r)!==d.c.join(r)))for(c=e.replace(wt,"1").split(Xt),p=c.length-1;n<p;n++)r+=c[n]+(~l.indexOf(n)?a.shift()||s+"0,0,0,0)":(d.length?d:a.length?a:i).shift());if(!c)for(c=e.split(wt),p=c.length-1;n<p;n++)r+=c[n]+a[n];return r+c[p]},wt=(function(){var o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in pi)o+="|"+e+"\\b";return new RegExp(o+")","gi")})(),$s=/hsl[a]?\(/,Ga=function(e){var t=e.join(" "),i;if(wt.lastIndex=0,wt.test(t))return i=$s.test(t),e[1]=ta(e[1],i),e[0]=ta(e[0],i,Va(e[1])),!0},Si,Be=(function(){var o=Date.now,e=500,t=33,i=o(),r=i,a=1e3/240,s=a,n=[],l,c,d,p,h,f,m=function u(v){var g=o()-r,x=v===!0,S,k,y,P;if((g>e||g<0)&&(i+=g-t),r+=g,y=r-i,S=y-s,(S>0||x)&&(P=++p.frame,h=y-p.time*1e3,p.time=y=y/1e3,s+=S+(S>=a?0:a-S),k=1),x||(l=c(u)),k)for(f=0;f<n.length;f++)n[f](y,h,P,v)};return p={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(v){return h/(1e3/(v||60))},wake:function(){Ca&&(!fr&&Mr()&&(Je=fr=window,Pr=Je.document||{},je.gsap=ze,(Je.gsapVersions||(Je.gsapVersions=[])).push(ze.version),Aa(Ni||Je.GreenSockGlobals||!Je.gsap&&Je||{}),Ua.forEach(Xa)),d=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&p.sleep(),c=d||function(v){return setTimeout(v,s-p.time*1e3+1|0)},Si=1,m(2))},sleep:function(){(d?cancelAnimationFrame:clearTimeout)(l),Si=0,c=ki},lagSmoothing:function(v,g){e=v||1/0,t=Math.min(g||33,e)},fps:function(v){a=1e3/(v||240),s=p.time*1e3+a},add:function(v,g,x){var S=g?function(k,y,P,T){v(k,y,P,T),p.remove(S)}:v;return p.remove(v),n[x?"unshift":"push"](S),si(),S},remove:function(v,g){~(g=n.indexOf(v))&&n.splice(g,1)&&f>=g&&f--},_listeners:n},p})(),si=function(){return!Si&&Be.wake()},Y={},Vs=/^[\d.\-M][\d.\-,\s]/,Gs=/["']/g,Qs=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],a=1,s=i.length,n,l,c;a<s;a++)l=i[a],n=a!==s-1?l.lastIndexOf(","):l.length,c=l.substr(0,n),t[r]=isNaN(c)?c.replace(Gs,"").trim():+c,r=l.substr(n+1).trim();return t},Zs=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},Ks=function(e){var t=(e+"").split("("),i=Y[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[Qs(t[1])]:Zs(e).split(",").map(Ia)):Y._CE&&Vs.test(e)?Y._CE("",e):i},Js=function(e){return function(t){return 1-e(1-t)}},Dt=function(e,t){return e&&(ue(e)?e:Y[e]||Ks(e))||t},Wt=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var a={easeIn:t,easeOut:i,easeInOut:r},s;return Pe(e,function(n){Y[n]=je[n]=a,Y[s=n.toLowerCase()]=i;for(var l in a)Y[s+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Y[n+"."+l]=a[l]}),a},Qa=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},tr=function o(e,t,i){var r=t>=1?t:1,a=(i||(e?.3:.45))/(t<1?t:1),s=a/hr*(Math.asin(1/r)||0),n=function(d){return d===1?1:r*Math.pow(2,-10*d)*bs((d-s)*a)+1},l=e==="out"?n:e==="in"?function(c){return 1-n(1-c)}:Qa(n);return a=hr/a,l.config=function(c,d){return o(e,c,d)},l},ir=function o(e,t){t===void 0&&(t=1.70158);var i=function(s){return s?--s*s*((t+1)*s+t)+1:0},r=e==="out"?i:e==="in"?function(a){return 1-i(1-a)}:Qa(i);return r.config=function(a){return o(e,a)},r};Pe("Linear,Quad,Cubic,Quart,Quint,Strong",function(o,e){var t=e<5?e+1:e;Wt(o+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});Y.Linear.easeNone=Y.none=Y.Linear.easeIn;Wt("Elastic",tr("in"),tr("out"),tr());(function(o,e){var t=1/e,i=2*t,r=2.5*t,a=function(n){return n<t?o*n*n:n<i?o*Math.pow(n-1.5/e,2)+.75:n<r?o*(n-=2.25/e)*n+.9375:o*Math.pow(n-2.625/e,2)+.984375};Wt("Bounce",function(s){return 1-a(1-s)},a)})(7.5625,2.75);Wt("Expo",function(o){return Math.pow(2,10*(o-1))*o+o*o*o*o*o*o*(1-o)});Wt("Circ",function(o){return-(ka(1-o*o)-1)});Wt("Sine",function(o){return o===1?1:-ks(o*xs)+1});Wt("Back",ir("in"),ir("out"),ir());Y.SteppedEase=Y.steps=je.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),a=t?1:0,s=1-Z;return function(n){return((r*Pi(0,s,n)|0)+a)*i}}};xi.ease=Y["quad.out"];Pe("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(o){return Or+=o+","+o+"Params,"});var Za=function(e,t){this.id=ws++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Pa,this.set=t?t.getSetter:qr},Ti=(function(){function o(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ai(this,+t.duration,1,1),this.data=t.data,ae&&(this._ctx=ae,ae.data.push(this)),Si||Be.wake()}var e=o.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,ai(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(si(),!arguments.length)return this._tTime;var a=this._dp;if(a&&a.smoothChildTiming&&this._ts){for(Qi(this,i),!a._dp||a.parent||Ra(a,this);a&&a.parent;)a.parent._time!==a._start+(a._ts>=0?a._tTime/a._ts:(a.totalDuration()-a._tTime)/-a._ts)&&a.totalTime(a._tTime,!0),a=a.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&et(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Z||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Ea(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Kr(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Kr(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var a=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*a,r):this._repeat?ri(this._tTime,a)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-Z?0:this._rts;if(this._rts===i)return this;var a=this.parent&&this._ts?ji(this.parent._time,this):this._tTime,s=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Z?0:this._rts;var n=this.totalDuration();return(s!==this._rts<0||a>0&&a<n)&&this.totalTime(Pi(-Math.abs(this._delay),n,a),r!==!1),Gi(this),Os(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{si(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,a=this.progress()===1&&Math.abs(this._zTime)!==Z,s;if(a)for(this._tTime-=Z,s=this._first;s;){if(!s._dur&&s._zTime<0&&s._ts&&s._start<=r+Z){a=!1;break}s=s._next}this.totalTime(r,a)}return this},e.startTime=function(i){if(arguments.length){this._start=ne(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&et(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Me(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ji(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=Ms);var r=ve;return ve=i,Rr(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),ve=r,this},e.globalTime=function(i){for(var r=this,a=arguments.length?i:r.rawTime();r;)a=r._start+a/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):a},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Jr(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,Jr(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(He(this,i),Me(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,Me(r)),this._dur||(this._zTime=-Z),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Z:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Z,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,a;return!!(!i||this._ts&&this._initted&&i.isActive()&&(a=i.rawTime(!0))>=r&&a<this.endTime(!0)-Z)},e.eventCallback=function(i,r,a){var s=this.vars;return arguments.length>1?(r?(s[i]=r,a&&(s[i+"Params"]=a),i==="onUpdate"&&(this._onUpdate=r)):delete s[i],this):s[i]},e.then=function(i){var r=this,a=r._prom;return new Promise(function(s){var n=ue(i)?i:Oa,l=function(){var d=r.then;r.then=null,a&&a(),ue(n)&&(n=n(r))&&(n.then||n===r)&&(r.then=d),s(n),r.then=d};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){ui(this)},o})();We(Ti.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Z,_prom:0,_ps:!1,_rts:1});var Ae=(function(o){wa(e,o);function e(i,r){var a;return i===void 0&&(i={}),a=o.call(this,i)||this,a.labels={},a.smoothChildTiming=!!i.smoothChildTiming,a.autoRemoveChildren=!!i.autoRemoveChildren,a._sort=Me(i.sortChildren),oe&&et(i.parent||oe,st(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),i.scrollTrigger&&Da(st(a),i.scrollTrigger),a}var t=e.prototype;return t.to=function(r,a,s){return fi(0,arguments,this),this},t.from=function(r,a,s){return fi(1,arguments,this),this},t.fromTo=function(r,a,s,n){return fi(2,arguments,this),this},t.set=function(r,a,s){return a.duration=0,a.parent=this,hi(a).repeatDelay||(a.repeat=0),a.immediateRender=!!a.immediateRender,new he(r,a,He(this,s),1),this},t.call=function(r,a,s){return et(this,he.delayedCall(0,r,a),s)},t.staggerTo=function(r,a,s,n,l,c,d){return s.duration=a,s.stagger=s.stagger||n,s.onComplete=c,s.onCompleteParams=d,s.parent=this,new he(r,s,He(this,l)),this},t.staggerFrom=function(r,a,s,n,l,c,d){return s.runBackwards=1,hi(s).immediateRender=Me(s.immediateRender),this.staggerTo(r,a,s,n,l,c,d)},t.staggerFromTo=function(r,a,s,n,l,c,d,p){return n.startAt=s,hi(n).immediateRender=Me(n.immediateRender),this.staggerTo(r,a,n,l,c,d,p)},t.render=function(r,a,s){var n=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,d=r<=0?0:ne(r),p=this._zTime<0!=r<0&&(this._initted||!c),h,f,m,u,v,g,x,S,k,y,P,T;if(this!==oe&&d>l&&r>=0&&(d=l),d!==this._tTime||s||p){if(n!==this._time&&c&&(d+=this._time-n,r+=this._time-n),h=d,k=this._start,S=this._ts,g=!S,p&&(c||(n=this._zTime),(r||!a)&&(this._zTime=r)),this._repeat){if(P=this._yoyo,v=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(v*100+r,a,s);if(h=ne(d%v),d===l?(u=this._repeat,h=c):(y=ne(d/v),u=~~y,u&&u===y&&(h=c,u--),h>c&&(h=c)),y=ri(this._tTime,v),!n&&this._tTime&&y!==u&&this._tTime-y*v-this._dur<=0&&(y=u),P&&u&1&&(h=c-h,T=1),u!==y&&!this._lock){var C=P&&y&1,_=C===(P&&u&1);if(u<y&&(C=!C),n=C?0:d%c?c:d,this._lock=1,this.render(n||(T?0:ne(u*v)),a,!c)._lock=0,this._tTime=d,!a&&this.parent&&Ne(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,y=u),n&&n!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,_&&(this._lock=2,n=C?c:-1e-4,this.render(n,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=Bs(this,ne(n),ne(h)),x&&(d-=h-(h=x._start))),this._tTime=d,this._time=h,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,n=0),!n&&d&&c&&!a&&!y&&(Ne(this,"onStart"),this._tTime!==d))return this;if(h>=n&&r>=0)for(f=this._first;f;){if(m=f._next,(f._act||h>=f._start)&&f._ts&&x!==f){if(f.parent!==this)return this.render(r,a,s);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,a,s),h!==this._time||!this._ts&&!g){x=0,m&&(d+=this._zTime=-Z);break}}f=m}else{f=this._last;for(var E=r<0?r:h;f;){if(m=f._prev,(f._act||E<=f._end)&&f._ts&&x!==f){if(f.parent!==this)return this.render(r,a,s);if(f.render(f._ts>0?(E-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(E-f._start)*f._ts,a,s||ve&&Rr(f)),h!==this._time||!this._ts&&!g){x=0,m&&(d+=this._zTime=E?-Z:Z);break}}f=m}}if(x&&!a&&(this.pause(),x.render(h>=n?0:-Z)._zTime=h>=n?1:-1,this._ts))return this._start=k,Gi(this),this.render(r,a,s);this._onUpdate&&!a&&Ne(this,"onUpdate",!0),(d===l&&this._tTime>=this.totalDuration()||!d&&n)&&(k===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(d===l&&this._ts>0||!d&&this._ts<0)&&bt(this,1),!a&&!(r<0&&!n)&&(d||n||!l)&&(Ne(this,d===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,a){var s=this;if(dt(a)||(a=He(this,a,r)),!(r instanceof Ti)){if(Se(r))return r.forEach(function(n){return s.add(n,a)}),this;if(_e(r))return this.addLabel(r,a);if(ue(r))r=he.delayedCall(0,r);else return this}return this!==r?et(this,r,a):this},t.getChildren=function(r,a,s,n){r===void 0&&(r=!0),a===void 0&&(a=!0),s===void 0&&(s=!0),n===void 0&&(n=-Ue);for(var l=[],c=this._first;c;)c._start>=n&&(c instanceof he?a&&l.push(c):(s&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,a,s)))),c=c._next;return l},t.getById=function(r){for(var a=this.getChildren(1,1,1),s=a.length;s--;)if(a[s].vars.id===r)return a[s]},t.remove=function(r){return _e(r)?this.removeLabel(r):ue(r)?this.killTweensOf(r):(r.parent===this&&Vi(this,r),r===this._recent&&(this._recent=this._last),Rt(this))},t.totalTime=function(r,a){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ne(Be.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),o.prototype.totalTime.call(this,r,a),this._forcing=0,this):this._tTime},t.addLabel=function(r,a){return this.labels[r]=He(this,a),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,a,s){var n=he.delayedCall(0,a||ki,s);return n.data="isPause",this._hasPause=1,et(this,n,He(this,r))},t.removePause=function(r){var a=this._first;for(r=He(this,r);a;)a._start===r&&a.data==="isPause"&&bt(a),a=a._next},t.killTweensOf=function(r,a,s){for(var n=this.getTweensOf(r,s),l=n.length;l--;)mt!==n[l]&&n[l].kill(r,a);return this},t.getTweensOf=function(r,a){for(var s=[],n=Xe(r),l=this._first,c=dt(a),d;l;)l instanceof he?Ps(l._targets,n)&&(c?(!mt||l._initted&&l._ts)&&l.globalTime(0)<=a&&l.globalTime(l.totalDuration())>a:!a||l.isActive())&&s.push(l):(d=l.getTweensOf(n,a)).length&&s.push.apply(s,d),l=l._next;return s},t.tweenTo=function(r,a){a=a||{};var s=this,n=He(s,r),l=a,c=l.startAt,d=l.onStart,p=l.onStartParams,h=l.immediateRender,f,m=he.to(s,We({ease:a.ease||"none",lazy:!1,immediateRender:!1,time:n,overwrite:"auto",duration:a.duration||Math.abs((n-(c&&"time"in c?c.time:s._time))/s.timeScale())||Z,onStart:function(){if(s.pause(),!f){var v=a.duration||Math.abs((n-(c&&"time"in c?c.time:s._time))/s.timeScale());m._dur!==v&&ai(m,v,0,1).render(m._time,!0,!0),f=1}d&&d.apply(m,p||[])}},a));return h?m.render(0):m},t.tweenFromTo=function(r,a,s){return this.tweenTo(a,We({startAt:{time:He(this,r)}},s))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),ea(this,He(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),ea(this,He(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Z)},t.shiftChildren=function(r,a,s){s===void 0&&(s=0);var n=this._first,l=this.labels,c;for(r=ne(r);n;)n._start>=s&&(n._start+=r,n._end+=r),n=n._next;if(a)for(c in l)l[c]>=s&&(l[c]+=r);return Rt(this)},t.invalidate=function(r){var a=this._first;for(this._lock=0;a;)a.invalidate(r),a=a._next;return o.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var a=this._first,s;a;)s=a._next,this.remove(a),a=s;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Rt(this)},t.totalDuration=function(r){var a=0,s=this,n=s._last,l=Ue,c,d,p;if(arguments.length)return s.timeScale((s._repeat<0?s.duration():s.totalDuration())/(s.reversed()?-r:r));if(s._dirty){for(p=s.parent;n;)c=n._prev,n._dirty&&n.totalDuration(),d=n._start,d>l&&s._sort&&n._ts&&!s._lock?(s._lock=1,et(s,n,d-n._delay,1)._lock=0):l=d,d<0&&n._ts&&(a-=d,(!p&&!s._dp||p&&p.smoothChildTiming)&&(s._start+=ne(d/s._ts),s._time-=d,s._tTime-=d),s.shiftChildren(-d,!1,-1/0),l=0),n._end>a&&n._ts&&(a=n._end),n=c;ai(s,s===oe&&s._time>a?s._time:a,1,1),s._dirty=0}return s._tDur},e.updateRoot=function(r){if(oe._ts&&(Ea(oe,ji(r,oe)),Ma=Be.frame),Be.frame>=Qr){Qr+=Fe.autoSleep||120;var a=oe._first;if((!a||!a._ts)&&Fe.autoSleep&&Be._listeners.length<2){for(;a&&!a._ts;)a=a._next;a||Be.sleep()}}},e})(Ti);We(Ae.prototype,{_lock:0,_hasPause:0,_forcing:0});var en=function(e,t,i,r,a,s,n){var l=new Ee(this._pt,e,t,0,1,is,null,a),c=0,d=0,p,h,f,m,u,v,g,x;for(l.b=i,l.e=r,i+="",r+="",(g=~r.indexOf("random("))&&(r=bi(r)),s&&(x=[i,r],s(x,e,t),i=x[0],r=x[1]),h=i.match(Ki)||[];p=Ki.exec(r);)m=p[0],u=r.substring(c,p.index),f?f=(f+1)%5:u.substr(-5)==="rgba("&&(f=1),m!==h[d++]&&(v=parseFloat(h[d-1])||0,l._pt={_next:l._pt,p:u||d===1?u:",",s:v,c:m.charAt(1)==="="?Qt(v,m)-v:parseFloat(m)-v,m:f&&f<4?Math.round:0},c=Ki.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=n,(Ta.test(r)||g)&&(l.e=0),this._pt=l,l},Dr=function(e,t,i,r,a,s,n,l,c,d){ue(r)&&(r=r(a||0,e,s));var p=e[t],h=i!=="get"?i:ue(p)?c?e[t.indexOf("set")||!ue(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():p,f=ue(p)?c?nn:es:Nr,m;if(_e(r)&&(~r.indexOf("random(")&&(r=bi(r)),r.charAt(1)==="="&&(m=Qt(h,r)+(be(h)||0),(m||m===0)&&(r=m))),!d||h!==r||xr)return!isNaN(h*r)&&r!==""?(m=new Ee(this._pt,e,t,+h||0,r-(h||0),typeof p=="boolean"?ln:ts,0,f),c&&(m.fp=c),n&&m.modifier(n,this,e),this._pt=m):(!p&&!(t in e)&&Er(t,r),en.call(this,e,t,h,r,f,l||Fe.stringFilter,c))},tn=function(e,t,i,r,a){if(ue(e)&&(e=gi(e,a,t,i,r)),!rt(e)||e.style&&e.nodeType||Se(e)||ba(e))return _e(e)?gi(e,a,t,i,r):e;var s={},n;for(n in e)s[n]=gi(e[n],a,t,i,r);return s},Ka=function(e,t,i,r,a,s){var n,l,c,d;if(De[e]&&(n=new De[e]).init(a,n.rawVars?t[e]:tn(t[e],r,a,s,i),i,r,s)!==!1&&(i._pt=l=new Ee(i._pt,a,e,0,1,n.render,n,0,n.priority),i!==$t))for(c=i._ptLookup[i._targets.indexOf(a)],d=n._props.length;d--;)c[n._props[d]]=l;return n},mt,xr,Br=function o(e,t,i){var r=e.vars,a=r.ease,s=r.startAt,n=r.immediateRender,l=r.lazy,c=r.onUpdate,d=r.runBackwards,p=r.yoyoEase,h=r.keyframes,f=r.autoRevert,m=e._dur,u=e._startAt,v=e._targets,g=e.parent,x=g&&g.data==="nested"?g.vars.targets:v,S=e._overwrite==="auto"&&!Ar,k=e.timeline,y=r.easeReverse||p,P,T,C,_,E,B,$,V,j,G,W,Q,te;if(k&&(!h||!a)&&(a="none"),e._ease=Dt(a,xi.ease),e._rEase=y&&(Dt(y)||e._ease),e._from=!k&&!!r.runBackwards,e._from&&(e.ratio=1),!k||h&&!r.stagger){if(V=v[0]?zt(v[0]).harness:0,Q=V&&r[V.prop],P=Fi(r,Ir),u&&(u._zTime<0&&u.progress(1),t<0&&d&&n&&!f?u.render(-1,!0):u.revert(d&&m?zi:Ls),u._lazy=0),s){if(bt(e._startAt=he.set(v,We({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!u&&Me(l),startAt:null,delay:0,onUpdate:c&&function(){return Ne(e,"onUpdate")},stagger:0},s))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(ve||!n&&!f)&&e._startAt.revert(zi),n&&m&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(d&&m&&!u){if(t&&(n=!1),C=We({overwrite:!1,data:"isFromStart",lazy:n&&!u&&Me(l),immediateRender:n,stagger:0,parent:g},P),Q&&(C[V.prop]=Q),bt(e._startAt=he.set(v,C)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(ve?e._startAt.revert(zi):e._startAt.render(-1,!0)),e._zTime=t,!n)o(e._startAt,Z,Z);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Me(l)||l&&!m,T=0;T<v.length;T++){if(E=v[T],$=E._gsap||zr(v)[T]._gsap,e._ptLookup[T]=G={},gr[$.id]&&xt.length&&qi(),W=x===v?T:x.indexOf(E),V&&(j=new V).init(E,Q||P,e,W,x)!==!1&&(e._pt=_=new Ee(e._pt,E,j.name,0,1,j.render,j,0,j.priority),j._props.forEach(function(ye){G[ye]=_}),j.priority&&(B=1)),!V||Q)for(C in P)De[C]&&(j=Ka(C,P,e,W,E,x))?j.priority&&(B=1):G[C]=_=Dr.call(e,E,C,"get",P[C],W,x,0,r.stringFilter);e._op&&e._op[T]&&e.kill(E,e._op[T]),S&&e._pt&&(mt=e,oe.killTweensOf(E,G,e.globalTime(t)),te=!e.parent,mt=0),e._pt&&l&&(gr[$.id]=1)}B&&rs(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!te,h&&t<=0&&k.render(Ue,!0,!0)},rn=function(e,t,i,r,a,s,n,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],d,p,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(d=h[f][t],d&&d.d&&d.d._pt)for(d=d.d._pt;d&&d.p!==t&&d.fp!==t;)d=d._next;if(!d)return xr=1,e.vars[t]="+=0",Br(e,n),xr=0,l?wi(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(d)}for(f=c.length;f--;)p=c[f],d=p._pt||p,d.s=(r||r===0)&&!a?r:d.s+(r||0)+s*d.c,d.c=i-d.s,p.e&&(p.e=pe(i)+be(p.e)),p.b&&(p.b=d.s+be(p.b))},an=function(e,t){var i=e[0]?zt(e[0]).harness:0,r=i&&i.aliases,a,s,n,l;if(!r)return t;a=ii({},t);for(s in r)if(s in a)for(l=r[s].split(","),n=l.length;n--;)a[l[n]]=a[s];return a},sn=function(e,t,i,r){var a=t.ease||r||"power1.inOut",s,n;if(Se(t))n=i[e]||(i[e]=[]),t.forEach(function(l,c){return n.push({t:c/(t.length-1)*100,v:l,e:a})});else for(s in t)n=i[s]||(i[s]=[]),s==="ease"||n.push({t:parseFloat(e),v:t[s],e:a})},gi=function(e,t,i,r,a){return ue(e)?e.call(t,i,r,a):_e(e)&&~e.indexOf("random(")?bi(e):e},Yi=Or+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Ja={};Pe(Yi+",id,stagger,delay,duration,paused,scrollTrigger",function(o){return Ja[o]=1});Yi=Yi.split(",");var he=(function(o){wa(e,o);function e(i,r,a,s){var n;typeof r=="number"&&(a.duration=r,r=a,a=null),n=o.call(this,s?r:hi(r))||this;var l=n.vars,c=l.duration,d=l.delay,p=l.immediateRender,h=l.stagger,f=l.overwrite,m=l.keyframes,u=l.defaults,v=l.scrollTrigger,g=r.parent||oe,x=(Se(i)||ba(i)?dt(i[0]):"length"in r)?[i]:Xe(i),S,k,y,P,T,C,_,E;if(n._targets=x.length?zr(x):wi("GSAP target "+i+" not found. https://gsap.com",!Fe.nullTargetWarn)||[],n._ptLookup=[],n._overwrite=f,m||h||Ei(c)||Ei(d)){r=n.vars;var B=r.easeReverse||r.yoyoEase;if(S=n.timeline=new Ae({data:"nested",defaults:u||{},targets:g&&g.data==="nested"?g.vars.targets:x}),S.kill(),S.parent=S._dp=st(n),S._start=0,h||Ei(c)||Ei(d)){if(P=x.length,_=h&&Fa(h),rt(h))for(T in h)~Yi.indexOf(T)&&(E||(E={}),E[T]=h[T]);for(k=0;k<P;k++)y=Fi(r,Ja),y.stagger=0,B&&(y.easeReverse=B),E&&ii(y,E),C=x[k],y.duration=+gi(c,st(n),k,C,x),y.delay=(+gi(d,st(n),k,C,x)||0)-n._delay,!h&&P===1&&y.delay&&(n._delay=d=y.delay,n._start+=d,y.delay=0),S.to(C,y,_?_(k,C,x):0),S._ease=Y.none;S.duration()?c=d=0:n.timeline=0}else if(m){hi(We(S.vars.defaults,{ease:"none"})),S._ease=Dt(m.ease||r.ease||"none");var $=0,V,j,G;if(Se(m))m.forEach(function(W){return S.to(x,W,">")}),S.duration();else{y={};for(T in m)T==="ease"||T==="easeEach"||sn(T,m[T],y,m.easeEach);for(T in y)for(V=y[T].sort(function(W,Q){return W.t-Q.t}),$=0,k=0;k<V.length;k++)j=V[k],G={ease:j.e,duration:(j.t-(k?V[k-1].t:0))/100*c},G[T]=j.v,S.to(x,G,$),$+=G.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||n.duration(c=S.duration())}else n.timeline=0;return f===!0&&!Ar&&(mt=st(n),oe.killTweensOf(x),mt=0),et(g,st(n),a),r.reversed&&n.reverse(),r.paused&&n.paused(!0),(p||!c&&!m&&n._start===ne(g._time)&&Me(p)&&zs(st(n))&&g.data!=="nested")&&(n._tTime=-Z,n.render(Math.max(0,-d)||0)),v&&Da(st(n),v),n}var t=e.prototype;return t.render=function(r,a,s){var n=this._time,l=this._tDur,c=this._dur,d=r<0,p=r>l-Z&&!d?l:r<Z?0:r,h,f,m,u,v,g,x,S;if(!c)Ds(this,r,a,s);else if(p!==this._tTime||!r||s||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==d||this._lazy){if(h=p,S=this.timeline,this._repeat){if(u=c+this._rDelay,this._repeat<-1&&d)return this.totalTime(u*100+r,a,s);if(h=ne(p%u),p===l?(m=this._repeat,h=c):(v=ne(p/u),m=~~v,m&&m===v?(h=c,m--):h>c&&(h=c)),g=this._yoyo&&m&1,g&&(h=c-h),v=ri(this._tTime,u),h===n&&!s&&this._initted&&m===v)return this._tTime=p,this;m!==v&&this.vars.repeatRefresh&&!g&&!this._lock&&h!==u&&this._initted&&(this._lock=s=1,this.render(ne(u*m),!0).invalidate()._lock=0)}if(!this._initted){if(Ba(this,d?r:h,s,a,p))return this._tTime=0,this;if(n!==this._time&&!(s&&this.vars.repeatRefresh&&m!==v))return this;if(c!==this._dur)return this.render(r,a,s)}if(this._rEase){var k=h<n;if(k!==this._inv){var y=k?n:c-n;this._inv=k,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=n,this._invRecip=y?(k?-1:1)/y:0,this._invScale=k?-this.ratio:1-this.ratio,this._invEase=k?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(h/c);if(this._from&&(this.ratio=x=1-x),this._tTime=p,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!n&&p&&!a&&!v&&(Ne(this,"onStart"),this._tTime!==p))return this;for(f=this._pt;f;)f.r(x,f.d),f=f._next;S&&S.render(r<0?r:S._dur*S._ease(h/this._dur),a,s)||this._startAt&&(this._zTime=r),this._onUpdate&&!a&&(d&&mr(this,r,a,s),Ne(this,"onUpdate")),this._repeat&&m!==v&&this.vars.onRepeat&&!a&&this.parent&&Ne(this,"onRepeat"),(p===this._tDur||!p)&&this._tTime===p&&(d&&!this._onUpdate&&mr(this,r,!0,!0),(r||!c)&&(p===this._tDur&&this._ts>0||!p&&this._ts<0)&&bt(this,1),!a&&!(d&&!n)&&(p||n||g)&&(Ne(this,p===l?"onComplete":"onReverseComplete",!0),this._prom&&!(p<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),o.prototype.invalidate.call(this,r)},t.resetTo=function(r,a,s,n,l){Si||Be.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),d;return this._initted||Br(this,c),d=this._ease(c/this._dur),rn(this,r,a,s,n,d,c,l)?this.resetTo(r,a,s,n,1):(Qi(this,0),this.parent||za(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,a){if(a===void 0&&(a="all"),!r&&(!a||a==="all"))return this._lazy=this._pt=0,this.parent?ui(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ve),this;if(this.timeline){var s=this.timeline.totalDuration();return this.timeline.killTweensOf(r,a,mt&&mt.vars.overwrite!==!0)._first||ui(this),this.parent&&s!==this.timeline.totalDuration()&&ai(this,this._dur*this.timeline._tDur/s,0,1),this}var n=this._targets,l=r?Xe(r):n,c=this._ptLookup,d=this._pt,p,h,f,m,u,v,g;if((!a||a==="all")&&Is(n,l))return a==="all"&&(this._pt=0),ui(this);for(p=this._op=this._op||[],a!=="all"&&(_e(a)&&(u={},Pe(a,function(x){return u[x]=1}),a=u),a=an(n,a)),g=n.length;g--;)if(~l.indexOf(n[g])){h=c[g],a==="all"?(p[g]=a,m=h,f={}):(f=p[g]=p[g]||{},m=a);for(u in m)v=h&&h[u],v&&((!("kill"in v.d)||v.d.kill(u)===!0)&&Vi(this,v,"_pt"),delete h[u]),f!=="all"&&(f[u]=1)}return this._initted&&!this._pt&&d&&ui(this),this},e.to=function(r,a){return new e(r,a,arguments[2])},e.from=function(r,a){return fi(1,arguments)},e.delayedCall=function(r,a,s,n){return new e(a,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:a,onReverseComplete:a,onCompleteParams:s,onReverseCompleteParams:s,callbackScope:n})},e.fromTo=function(r,a,s){return fi(2,arguments)},e.set=function(r,a){return a.duration=0,a.repeatDelay||(a.repeat=0),new e(r,a)},e.killTweensOf=function(r,a,s){return oe.killTweensOf(r,a,s)},e})(Ti);We(he.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Pe("staggerTo,staggerFrom,staggerFromTo",function(o){he[o]=function(){var e=new Ae,t=_r.call(arguments,0);return t.splice(o==="staggerFromTo"?5:4,0,0),e[o].apply(e,t)}});var Nr=function(e,t,i){return e[t]=i},es=function(e,t,i){return e[t](i)},nn=function(e,t,i,r){return e[t](r.fp,i)},on=function(e,t,i){return e.setAttribute(t,i)},qr=function(e,t){return ue(e[t])?es:Lr(e[t])&&e.setAttribute?on:Nr},ts=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},ln=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},is=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},Fr=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},cn=function(e,t,i,r){for(var a=this._pt,s;a;)s=a._next,a.p===r&&a.modifier(e,t,i),a=s},dn=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Vi(this,t,"_pt"):t.dep||(i=1),t=r;return!i},un=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},rs=function(e){for(var t=e._pt,i,r,a,s;t;){for(i=t._next,r=a;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:s)?t._prev._next=t:a=t,(t._next=r)?r._prev=t:s=t,t=i}e._pt=a},Ee=(function(){function o(t,i,r,a,s,n,l,c,d){this.t=i,this.s=a,this.c=s,this.p=r,this.r=n||ts,this.d=l||this,this.set=c||Nr,this.pr=d||0,this._next=t,t&&(t._prev=this)}var e=o.prototype;return e.modifier=function(i,r,a){this.mSet=this.mSet||this.set,this.set=un,this.m=i,this.mt=a,this.tween=r},o})();Pe(Or+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(o){return Ir[o]=1});je.TweenMax=je.TweenLite=he;je.TimelineLite=je.TimelineMax=Ae;oe=new Ae({sortChildren:!1,defaults:xi,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Fe.stringFilter=Ga;var Bt=[],Di={},pn=[],ia=0,hn=0,rr=function(e){return(Di[e]||pn).map(function(t){return t()})},Ci=function(){var e=Date.now(),t=[];e-ia>2&&(rr("matchMediaInit"),Bt.forEach(function(i){var r=i.queries,a=i.conditions,s,n,l,c;for(n in r)s=Je.matchMedia(r[n]).matches,s&&(l=1),s!==a[n]&&(a[n]=s,c=1);c&&(i.revert(),l&&t.push(i))}),rr("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),ia=e,rr("matchMedia"))},as=(function(){function o(t,i){this.selector=i&&yr(i),this.data=[],this._r=[],this.isReverted=!1,this.id=hn++,t&&this.add(t)}var e=o.prototype;return e.add=function(i,r,a){ue(i)&&(a=r,r=i,i=ue);var s=this,n=function(){var c=ae,d=s.selector,p;return c&&c!==s&&c.data.push(s),a&&(s.selector=yr(a)),ae=s,p=r.apply(s,arguments),ue(p)&&s._r.push(p),ae=c,s.selector=d,s.isReverted=!1,p};return s.last=n,i===ue?n(s,function(l){return s.add(null,l)}):i?s[i]=n:n},e.ignore=function(i){var r=ae;ae=null,i(this),ae=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof o?i.push.apply(i,r.getTweens()):r instanceof he&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var a=this;if(i?(function(){for(var n=a.getTweens(),l=a.data.length,c;l--;)c=a.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(d){return n.splice(n.indexOf(d),1)}));for(n.map(function(d){return{g:d._dur||d._delay||d._sat&&!d._sat.vars.immediateRender?d.globalTime(0):-1/0,t:d}}).sort(function(d,p){return p.g-d.g||-1/0}).forEach(function(d){return d.t.revert(i)}),l=a.data.length;l--;)c=a.data[l],c instanceof Ae?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof he)&&c.revert&&c.revert(i);a._r.forEach(function(d){return d(i,a)}),a.isReverted=!0})():this.data.forEach(function(n){return n.kill&&n.kill()}),this.clear(),r){for(var s=Bt.length;s--;)Bt[s].id===this.id&&Bt.splice(s,1);this._mqs&&this._mqs.forEach(function(n){return n.removeListener?n.removeListener(Ci):n.removeEventListener("change",Ci)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},o})(),fn=(function(){function o(t){this.contexts=[],this.scope=t,ae&&ae.data.push(this)}var e=o.prototype;return e.add=function(i,r,a){rt(i)||(i={matches:i});var s=new as(0,a||this.scope),n=s.conditions={},l,c,d;ae&&!s.selector&&(s.selector=ae.selector),this.contexts.push(s),r=s.add("onMatch",r),s.queries=i;for(c in i)c==="all"?d=1:(l=Je.matchMedia(i[c]),l&&(Bt.indexOf(s)<0&&Bt.push(s),(n[c]=l.matches)&&(d=1),l.addListener?l.addListener(Ci):l.addEventListener("change",Ci),(s._mqs||(s._mqs=[])).push(l)));return d&&r(s,function(p){return s.add(null,p)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},o})(),Hi={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return Xa(r)})},timeline:function(e){return new Ae(e)},getTweensOf:function(e,t){return oe.getTweensOf(e,t)},getProperty:function(e,t,i,r){_e(e)&&(e=Xe(e)[0]);var a=zt(e||{}).get,s=i?Oa:Ia;return i==="native"&&(i=""),e&&(t?s((De[t]&&De[t].get||a)(e,t,i,r)):function(n,l,c){return s((De[n]&&De[n].get||a)(e,n,l,c))})},quickSetter:function(e,t,i){if(e=Xe(e),e.length>1){var r=e.map(function(d){return ze.quickSetter(d,t,i)}),a=r.length;return function(d){for(var p=a;p--;)r[p](d)}}e=e[0]||{};var s=De[t],n=zt(e),l=n.harness&&(n.harness.aliases||{})[t]||t,c=s?function(d){var p=new s;$t._pt=0,p.init(e,i?d+i:d,$t,0,[e]),p.render(1,p),$t._pt&&Fr(1,$t)}:n.set(e,l);return s?c:function(d){return c(e,l,i?d+i:d,n,1)}},quickTo:function(e,t,i){var r,a=ze.to(e,We((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),s=function(l,c,d){return a.resetTo(t,l,c,d)};return s.tween=a,s},isTweening:function(e){return oe.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Dt(e.ease,xi.ease)),Zr(xi,e||{})},config:function(e){return Zr(Fe,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,a=e.defaults,s=e.extendTimeline;(r||"").split(",").forEach(function(n){return n&&!De[n]&&!je[n]&&wi(t+" effect requires "+n+" plugin.")}),Ji[t]=function(n,l,c){return i(Xe(n),We(l||{},a),c)},s&&(Ae.prototype[t]=function(n,l,c){return this.add(Ji[t](n,rt(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Y[e]=Dt(t)},parseEase:function(e,t){return arguments.length?Dt(e,t):Y},getById:function(e){return oe.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Ae(e),r,a;for(i.smoothChildTiming=Me(e.smoothChildTiming),oe.remove(i),i._dp=0,i._time=i._tTime=oe._time,r=oe._first;r;)a=r._next,(t||!(!r._dur&&r instanceof he&&r.vars.onComplete===r._targets[0]))&&et(i,r,r._start-r._delay),r=a;return et(oe,i,0),i},context:function(e,t){return e?new as(e,t):ae},matchMedia:function(e){return new fn(e)},matchMediaRefresh:function(){return Bt.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Ci()},addEventListener:function(e,t){var i=Di[e]||(Di[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Di[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:Hs,wrapYoyo:Us,distribute:Fa,random:Wa,snap:ja,normalize:Ys,getUnit:be,clamp:qs,splitColor:$a,toArray:Xe,selector:yr,mapRange:Ha,pipe:js,unitize:Ws,interpolate:Xs,shuffle:qa},install:Aa,effects:Ji,ticker:Be,updateRoot:Ae.updateRoot,plugins:De,globalTimeline:oe,core:{PropTween:Ee,globals:La,Tween:he,Timeline:Ae,Animation:Ti,getCache:zt,_removeLinkedListItem:Vi,reverting:function(){return ve},context:function(e){return e&&ae&&(ae.data.push(e),e._ctx=ae),ae},suppressOverwrites:function(e){return Ar=e}}};Pe("to,from,fromTo,delayedCall,set,killTweensOf",function(o){return Hi[o]=he[o]});Be.add(Ae.updateRoot);$t=Hi.to({},{duration:0});var gn=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},mn=function(e,t){var i=e._targets,r,a,s;for(r in t)for(a=i.length;a--;)s=e._ptLookup[a][r],s&&(s=s.d)&&(s._pt&&(s=gn(s,r)),s&&s.modifier&&s.modifier(t[r],e,i[a],r))},ar=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,a,s){s._onInit=function(n){var l,c;if(_e(a)&&(l={},Pe(a,function(d){return l[d]=1}),a=l),t){l={};for(c in a)l[c]=t(a[c]);a=l}mn(n,a)}}}},ze=Hi.registerPlugin({name:"attr",init:function(e,t,i,r,a){var s,n,l;this.tween=i;for(s in t)l=e.getAttribute(s)||"",n=this.add(e,"setAttribute",(l||0)+"",t[s],r,a,0,0,s),n.op=s,n.b=l,this._props.push(s)},render:function(e,t){for(var i=t._pt;i;)ve?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},ar("roundProps",vr),ar("modifiers"),ar("snap",ja))||Hi;he.version=Ae.version=ze.version="3.15.1";Ca=1;Mr()&&si();Y.Power0;Y.Power1;Y.Power2;Y.Power3;Y.Power4;Y.Linear;Y.Quad;Y.Cubic;Y.Quart;Y.Quint;Y.Strong;Y.Elastic;Y.Back;Y.SteppedEase;Y.Bounce;Y.Sine;Y.Expo;Y.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ra,_t,Zt,jr,It,aa,Wr,_n=function(){return typeof window<"u"},ut={},Et=180/Math.PI,Kt=Math.PI/180,Ut=Math.atan2,sa=1e8,Yr=/([A-Z])/g,yn=/(left|right|width|margin|padding|x)/i,vn=/[\s,\(]\S/,tt={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},wr=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},xn=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},wn=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},kn=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},bn=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},ss=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},ns=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Sn=function(e,t,i){return e.style[t]=i},Tn=function(e,t,i){return e.style.setProperty(t,i)},Cn=function(e,t,i){return e._gsap[t]=i},An=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},Ln=function(e,t,i,r,a){var s=e._gsap;s.scaleX=s.scaleY=i,s.renderTransform(a,s)},Mn=function(e,t,i,r,a){var s=e._gsap;s[t]=i,s.renderTransform(a,s)},le="transform",Ie=le+"Origin",Pn=function o(e,t){var i=this,r=this.target,a=r.style,s=r._gsap;if(e in ut&&a){if(this.tfm=this.tfm||{},e!=="transform")e=tt[e]||e,~e.indexOf(",")?e.split(",").forEach(function(n){return i.tfm[n]=nt(r,n)}):this.tfm[e]=s.x?s[e]:nt(r,e),e===Ie&&(this.tfm.zOrigin=s.zOrigin);else return tt.transform.split(",").forEach(function(n){return o.call(i,n,t)});if(this.props.indexOf(le)>=0)return;s.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Ie,t,"")),e=le}(a||t)&&this.props.push(e,t,a[e])},os=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},En=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,a,s;for(a=0;a<e.length;a+=3)e[a+1]?e[a+1]===2?t[e[a]](e[a+2]):t[e[a]]=e[a+2]:e[a+2]?i[e[a]]=e[a+2]:i.removeProperty(e[a].substr(0,2)==="--"?e[a]:e[a].replace(Yr,"-$1").toLowerCase());if(this.tfm){for(s in this.tfm)r[s]=this.tfm[s];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),a=Wr(),(!a||!a.isStart)&&!i[le]&&(os(i),r.zOrigin&&i[Ie]&&(i[Ie]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},ls=function(e,t){var i={target:e,props:[],revert:En,save:Pn};return e._gsap||ze.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},cs,kr=function(e,t){var i=_t.createElementNS?_t.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):_t.createElement(e);return i&&i.style?i:_t.createElement(e)},qe=function o(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Yr,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&o(e,ni(t)||t,1)||""},na="O,Moz,ms,Ms,Webkit".split(","),ni=function(e,t,i){var r=t||It,a=r.style,s=5;if(e in a&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);s--&&!(na[s]+e in a););return s<0?null:(s===3?"ms":s>=0?na[s]:"")+e},br=function(){_n()&&window.document&&(ra=window,_t=ra.document,Zt=_t.documentElement,It=kr("div")||{style:{}},kr("div"),le=ni(le),Ie=le+"Origin",It.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",cs=!!ni("perspective"),Wr=ze.core.reverting,jr=1)},oa=function(e){var t=e.ownerSVGElement,i=kr("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),a;r.style.display="block",i.appendChild(r),Zt.appendChild(i);try{a=r.getBBox()}catch{}return i.removeChild(r),Zt.removeChild(i),a},la=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},ds=function(e){var t,i;try{t=e.getBBox()}catch{t=oa(e),i=1}return t&&(t.width||t.height)||i||(t=oa(e)),t&&!t.width&&!t.x&&!t.y?{x:+la(e,["x","cx","x1"])||0,y:+la(e,["y","cy","y1"])||0,width:0,height:0}:t},us=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&ds(e))},St=function(e,t){if(t){var i=e.style,r;t in ut&&t!==Ie&&(t=le),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(Yr,"-$1").toLowerCase())):i.removeAttribute(t)}},yt=function(e,t,i,r,a,s){var n=new Ee(e._pt,t,i,0,1,s?ns:ss);return e._pt=n,n.b=r,n.e=a,e._props.push(i),n},ca={deg:1,rad:1,turn:1},In={grid:1,flex:1},Tt=function o(e,t,i,r){var a=parseFloat(i)||0,s=(i+"").trim().substr((a+"").length)||"px",n=It.style,l=yn.test(t),c=e.tagName.toLowerCase()==="svg",d=(c?"client":"offset")+(l?"Width":"Height"),p=100,h=r==="px",f=r==="%",m,u,v,g;if(r===s||!a||ca[r]||ca[s])return a;if(s!=="px"&&!h&&(a=o(e,t,i,"px")),g=e.getCTM&&us(e),(f||s==="%")&&(ut[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[d],pe(f?a/m*p:a/100*m);if(n[l?"width":"height"]=p+(h?s:r),u=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(u=(e.ownerSVGElement||{}).parentNode),(!u||u===_t||!u.appendChild)&&(u=_t.body),v=u._gsap,v&&f&&v.width&&l&&v.time===Be.time&&!v.uncache)return pe(a/v.width*p);if(f&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=p+r,m=e[d],x?e.style[t]=x:St(e,t)}else(f||s==="%")&&!In[qe(u,"display")]&&(n.position=qe(e,"position")),u===e&&(n.position="static"),u.appendChild(It),m=It[d],u.removeChild(It),n.position="absolute";return l&&f&&(v=zt(u),v.time=Be.time,v.width=u[d]),pe(h?m*a/p:m&&a?p/m*a:0)},nt=function(e,t,i,r){var a;return jr||br(),t in tt&&t!=="transform"&&(t=tt[t],~t.indexOf(",")&&(t=t.split(",")[0])),ut[t]&&t!=="transform"?(a=Li(e,r),a=t!=="transformOrigin"?a[t]:a.svg?a.origin:Xi(qe(e,Ie))+" "+a.zOrigin+"px"):(a=e.style[t],(!a||a==="auto"||r||~(a+"").indexOf("calc("))&&(a=Ui[t]&&Ui[t](e,t,i)||qe(e,t)||Pa(e,t)||(t==="opacity"?1:0))),i&&!~(a+"").trim().indexOf(" ")?Tt(e,t,a,i)+i:a},On=function(e,t,i,r){if(!i||i==="none"){var a=ni(t,e,1),s=a&&qe(e,a,1);s&&s!==i?(t=a,i=s):t==="borderColor"&&(i=qe(e,"borderTopColor"))}var n=new Ee(this._pt,e.style,t,0,1,is),l=0,c=0,d,p,h,f,m,u,v,g,x,S,k,y;if(n.b=i,n.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=qe(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(u=e.style[t],e.style[t]=r,r=qe(e,t)||r,u?e.style[t]=u:St(e,t)),d=[i,r],Ga(d),i=d[0],r=d[1],h=i.match(Xt)||[],y=r.match(Xt)||[],y.length){for(;p=Xt.exec(r);)v=p[0],x=r.substring(l,p.index),m?m=(m+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(m=1),v!==(u=h[c++]||"")&&(f=parseFloat(u)||0,k=u.substr((f+"").length),v.charAt(1)==="="&&(v=Qt(f,v)+k),g=parseFloat(v),S=v.substr((g+"").length),l=Xt.lastIndex-S.length,S||(S=S||Fe.units[t]||k,l===r.length&&(r+=S,n.e+=S)),k!==S&&(f=Tt(e,t,u,S)||0),n._pt={_next:n._pt,p:x||c===1?x:",",s:f,c:g-f,m:m&&m<4||t==="zIndex"?Math.round:0});n.c=l<r.length?r.substring(l,r.length):""}else n.r=t==="display"&&r==="none"?ns:ss;return Ta.test(r)&&(n.e=0),this._pt=n,n},da={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},zn=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=da[i]||i,t[1]=da[r]||r,t.join(" ")},Rn=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,a=t.u,s=i._gsap,n,l,c;if(a==="all"||a===!0)r.cssText="",l=1;else for(a=a.split(","),c=a.length;--c>-1;)n=a[c],ut[n]&&(l=1,n=n==="transformOrigin"?Ie:le),St(i,n);l&&(St(i,le),s&&(s.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Li(i,1),s.uncache=1,os(r)))}},Ui={clearProps:function(e,t,i,r,a){if(a.data!=="isFromStart"){var s=e._pt=new Ee(e._pt,t,i,0,0,Rn);return s.u=r,s.pr=-10,s.tween=a,e._props.push(i),1}}},Ai=[1,0,0,1,0,0],ps={},hs=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},ua=function(e){var t=qe(e,le);return hs(t)?Ai:t.substr(7).match(Sa).map(pe)},Hr=function(e,t){var i=e._gsap||zt(e),r=e.style,a=ua(e),s,n,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,a=[l.a,l.b,l.c,l.d,l.e,l.f],a.join(",")==="1,0,0,1,0,0"?Ai:a):(a===Ai&&!e.offsetParent&&e!==Zt&&!i.svg&&(l=r.display,r.display="block",s=e.parentNode,(!s||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,n=e.nextElementSibling,Zt.appendChild(e)),a=ua(e),l?r.display=l:St(e,"display"),c&&(n?s.insertBefore(e,n):s?s.appendChild(e):Zt.removeChild(e))),t&&a.length>6?[a[0],a[1],a[4],a[5],a[12],a[13]]:a)},Sr=function(e,t,i,r,a,s){var n=e._gsap,l=a||Hr(e,!0),c=n.xOrigin||0,d=n.yOrigin||0,p=n.xOffset||0,h=n.yOffset||0,f=l[0],m=l[1],u=l[2],v=l[3],g=l[4],x=l[5],S=t.split(" "),k=parseFloat(S[0])||0,y=parseFloat(S[1])||0,P,T,C,_;i?l!==Ai&&(T=f*v-m*u)&&(C=k*(v/T)+y*(-u/T)+(u*x-v*g)/T,_=k*(-m/T)+y*(f/T)-(f*x-m*g)/T,k=C,y=_):(P=ds(e),k=P.x+(~S[0].indexOf("%")?k/100*P.width:k),y=P.y+(~(S[1]||S[0]).indexOf("%")?y/100*P.height:y)),r||r!==!1&&n.smooth?(g=k-c,x=y-d,n.xOffset=p+(g*f+x*u)-g,n.yOffset=h+(g*m+x*v)-x):n.xOffset=n.yOffset=0,n.xOrigin=k,n.yOrigin=y,n.smooth=!!r,n.origin=t,n.originIsAbsolute=!!i,e.style[Ie]="0px 0px",s&&(yt(s,n,"xOrigin",c,k),yt(s,n,"yOrigin",d,y),yt(s,n,"xOffset",p,n.xOffset),yt(s,n,"yOffset",h,n.yOffset)),e.setAttribute("data-svg-origin",k+" "+y)},Li=function(e,t){var i=e._gsap||new Za(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,a=i.scaleX<0,s="px",n="deg",l=getComputedStyle(e),c=qe(e,Ie)||"0",d,p,h,f,m,u,v,g,x,S,k,y,P,T,C,_,E,B,$,V,j,G,W,Q,te,ye,L,O,F,ge,se,b;return d=p=h=u=v=g=x=S=k=0,f=m=1,i.svg=!!(e.getCTM&&us(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[le]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[le]!=="none"?l[le]:"")),r.scale=r.rotate=r.translate="none"),T=Hr(e,i.svg),i.svg&&(i.uncache?(te=e.getBBox(),c=i.xOrigin-te.x+"px "+(i.yOrigin-te.y)+"px",Q=""):Q=!t&&e.getAttribute("data-svg-origin"),Sr(e,Q||c,!!Q||i.originIsAbsolute,i.smooth!==!1,T)),y=i.xOrigin||0,P=i.yOrigin||0,T!==Ai&&(B=T[0],$=T[1],V=T[2],j=T[3],d=G=T[4],p=W=T[5],T.length===6?(f=Math.sqrt(B*B+$*$),m=Math.sqrt(j*j+V*V),u=B||$?Ut($,B)*Et:0,x=V||j?Ut(V,j)*Et+u:0,x&&(m*=Math.abs(Math.cos(x*Kt))),i.svg&&(d-=y-(y*B+P*V),p-=P-(y*$+P*j))):(b=T[6],ge=T[7],L=T[8],O=T[9],F=T[10],se=T[11],d=T[12],p=T[13],h=T[14],C=Ut(b,F),v=C*Et,C&&(_=Math.cos(-C),E=Math.sin(-C),Q=G*_+L*E,te=W*_+O*E,ye=b*_+F*E,L=G*-E+L*_,O=W*-E+O*_,F=b*-E+F*_,se=ge*-E+se*_,G=Q,W=te,b=ye),C=Ut(-V,F),g=C*Et,C&&(_=Math.cos(-C),E=Math.sin(-C),Q=B*_-L*E,te=$*_-O*E,ye=V*_-F*E,se=j*E+se*_,B=Q,$=te,V=ye),C=Ut($,B),u=C*Et,C&&(_=Math.cos(C),E=Math.sin(C),Q=B*_+$*E,te=G*_+W*E,$=$*_-B*E,W=W*_-G*E,B=Q,G=te),v&&Math.abs(v)+Math.abs(u)>359.9&&(v=u=0,g=180-g),f=pe(Math.sqrt(B*B+$*$+V*V)),m=pe(Math.sqrt(W*W+b*b)),C=Ut(G,W),x=Math.abs(C)>2e-4?C*Et:0,k=se?1/(se<0?-se:se):0),i.svg&&(Q=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!hs(qe(e,le)),Q&&e.setAttribute("transform",Q))),Math.abs(x)>90&&Math.abs(x)<270&&(a?(f*=-1,x+=u<=0?180:-180,u+=u<=0?180:-180):(m*=-1,x+=x<=0?180:-180)),t=t||i.uncache,i.x=d-((i.xPercent=d&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-d)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+s,i.y=p-((i.yPercent=p&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-p)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+s,i.z=h+s,i.scaleX=pe(f),i.scaleY=pe(m),i.rotation=pe(u)+n,i.rotationX=pe(v)+n,i.rotationY=pe(g)+n,i.skewX=x+n,i.skewY=S+n,i.transformPerspective=k+s,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[Ie]=Xi(c)),i.xOffset=i.yOffset=0,i.force3D=Fe.force3D,i.renderTransform=i.svg?Bn:cs?fs:Dn,i.uncache=0,i},Xi=function(e){return(e=e.split(" "))[0]+" "+e[1]},sr=function(e,t,i){var r=be(t);return pe(parseFloat(t)+parseFloat(Tt(e,"x",i+"px",r)))+r},Dn=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,fs(e,t)},Mt="0deg",li="0px",Pt=") ",fs=function(e,t){var i=t||this,r=i.xPercent,a=i.yPercent,s=i.x,n=i.y,l=i.z,c=i.rotation,d=i.rotationY,p=i.rotationX,h=i.skewX,f=i.skewY,m=i.scaleX,u=i.scaleY,v=i.transformPerspective,g=i.force3D,x=i.target,S=i.zOrigin,k="",y=g==="auto"&&e&&e!==1||g===!0;if(S&&(p!==Mt||d!==Mt)){var P=parseFloat(d)*Kt,T=Math.sin(P),C=Math.cos(P),_;P=parseFloat(p)*Kt,_=Math.cos(P),s=sr(x,s,T*_*-S),n=sr(x,n,-Math.sin(P)*-S),l=sr(x,l,C*_*-S+S)}v!==li&&(k+="perspective("+v+Pt),(r||a)&&(k+="translate("+r+"%, "+a+"%) "),(y||s!==li||n!==li||l!==li)&&(k+=l!==li||y?"translate3d("+s+", "+n+", "+l+") ":"translate("+s+", "+n+Pt),c!==Mt&&(k+="rotate("+c+Pt),d!==Mt&&(k+="rotateY("+d+Pt),p!==Mt&&(k+="rotateX("+p+Pt),(h!==Mt||f!==Mt)&&(k+="skew("+h+", "+f+Pt),(m!==1||u!==1)&&(k+="scale("+m+", "+u+Pt),x.style[le]=k||"translate(0, 0)"},Bn=function(e,t){var i=t||this,r=i.xPercent,a=i.yPercent,s=i.x,n=i.y,l=i.rotation,c=i.skewX,d=i.skewY,p=i.scaleX,h=i.scaleY,f=i.target,m=i.xOrigin,u=i.yOrigin,v=i.xOffset,g=i.yOffset,x=i.forceCSS,S=parseFloat(s),k=parseFloat(n),y,P,T,C,_;l=parseFloat(l),c=parseFloat(c),d=parseFloat(d),d&&(d=parseFloat(d),c+=d,l+=d),l||c?(l*=Kt,c*=Kt,y=Math.cos(l)*p,P=Math.sin(l)*p,T=Math.sin(l-c)*-h,C=Math.cos(l-c)*h,c&&(d*=Kt,_=Math.tan(c-d),_=Math.sqrt(1+_*_),T*=_,C*=_,d&&(_=Math.tan(d),_=Math.sqrt(1+_*_),y*=_,P*=_)),y=pe(y),P=pe(P),T=pe(T),C=pe(C)):(y=p,C=h,P=T=0),(S&&!~(s+"").indexOf("px")||k&&!~(n+"").indexOf("px"))&&(S=Tt(f,"x",s,"px"),k=Tt(f,"y",n,"px")),(m||u||v||g)&&(S=pe(S+m-(m*y+u*T)+v),k=pe(k+u-(m*P+u*C)+g)),(r||a)&&(_=f.getBBox(),S=pe(S+r/100*_.width),k=pe(k+a/100*_.height)),_="matrix("+y+","+P+","+T+","+C+","+S+","+k+")",f.setAttribute("transform",_),x&&(f.style[le]=_)},Nn=function(e,t,i,r,a){var s=360,n=_e(a),l=parseFloat(a)*(n&&~a.indexOf("rad")?Et:1),c=l-r,d=r+c+"deg",p,h;return n&&(p=a.split("_")[1],p==="short"&&(c%=s,c!==c%(s/2)&&(c+=c<0?s:-s)),p==="cw"&&c<0?c=(c+s*sa)%s-~~(c/s)*s:p==="ccw"&&c>0&&(c=(c-s*sa)%s-~~(c/s)*s)),e._pt=h=new Ee(e._pt,t,i,r,c,xn),h.e=d,h.u="deg",e._props.push(i),h},pa=function(e,t){for(var i in t)e[i]=t[i];return e},qn=function(e,t,i){var r=pa({},i._gsap),a="perspective,force3D,transformOrigin,svgOrigin",s=i.style,n,l,c,d,p,h,f,m;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),s[le]=t,n=Li(i,1),St(i,le),i.setAttribute("transform",c)):(c=getComputedStyle(i)[le],s[le]=t,n=Li(i,1),s[le]=c);for(l in ut)c=r[l],d=n[l],c!==d&&a.indexOf(l)<0&&(f=be(c),m=be(d),p=f!==m?Tt(i,l,c,m):parseFloat(c),h=parseFloat(d),e._pt=new Ee(e._pt,n,l,p,h-p,wr),e._pt.u=m||0,e._props.push(l));pa(n,r)};Pe("padding,margin,Width,Radius",function(o,e){var t="Top",i="Right",r="Bottom",a="Left",s=(e<3?[t,i,r,a]:[t+a,t+i,r+i,r+a]).map(function(n){return e<2?o+n:"border"+n+o});Ui[e>1?"border"+o:o]=function(n,l,c,d,p){var h,f;if(arguments.length<4)return h=s.map(function(m){return nt(n,m,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(d+"").split(" "),f={},s.forEach(function(m,u){return f[m]=h[u]=h[u]||h[(u-1)/2|0]}),n.init(l,f,p)}});var gs={name:"css",register:br,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,a){var s=this._props,n=e.style,l=i.vars.startAt,c,d,p,h,f,m,u,v,g,x,S,k,y,P,T,C,_;jr||br(),this.styles=this.styles||ls(e),C=this.styles.props,this.tween=i;for(u in t)if(u!=="autoRound"&&(d=t[u],!(De[u]&&Ka(u,t,i,r,e,a)))){if(f=typeof d,m=Ui[u],f==="function"&&(d=d.call(i,r,e,a),f=typeof d),f==="string"&&~d.indexOf("random(")&&(d=bi(d)),m)m(this,e,u,d,i)&&(T=1);else if(u.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(u)+"").trim(),d+="",wt.lastIndex=0,wt.test(c)||(v=be(c),g=be(d),g?v!==g&&(c=Tt(e,u,c,g)+g):v&&(d+=v)),this.add(n,"setProperty",c,d,r,a,0,0,u),s.push(u),C.push(u,0,n[u]);else if(f!=="undefined"){if(l&&u in l?(c=typeof l[u]=="function"?l[u].call(i,r,e,a):l[u],_e(c)&&~c.indexOf("random(")&&(c=bi(c)),be(c+"")||c==="auto"||(c+=Fe.units[u]||be(nt(e,u))||""),(c+"").charAt(1)==="="&&(c=nt(e,u))):c=nt(e,u),h=parseFloat(c),x=f==="string"&&d.charAt(1)==="="&&d.substr(0,2),x&&(d=d.substr(2)),p=parseFloat(d),u in tt&&(u==="autoAlpha"&&(h===1&&nt(e,"visibility")==="hidden"&&p&&(h=0),C.push("visibility",0,n.visibility),yt(this,n,"visibility",h?"inherit":"hidden",p?"inherit":"hidden",!p)),u!=="scale"&&u!=="transform"&&(u=tt[u],~u.indexOf(",")&&(u=u.split(",")[0]))),S=u in ut,S){if(this.styles.save(u),_=d,f==="string"&&d.substring(0,6)==="var(--"){if(d=qe(e,d.substring(4,d.indexOf(")"))),d.substring(0,5)==="calc("){var E=e.style.perspective;e.style.perspective=d,d=qe(e,"perspective"),E?e.style.perspective=E:St(e,"perspective")}p=parseFloat(d)}if(k||(y=e._gsap,y.renderTransform&&!t.parseTransform||Li(e,t.parseTransform),P=t.smoothOrigin!==!1&&y.smooth,k=this._pt=new Ee(this._pt,n,le,0,1,y.renderTransform,y,0,-1),k.dep=1),u==="scale")this._pt=new Ee(this._pt,y,"scaleY",y.scaleY,(x?Qt(y.scaleY,x+p):p)-y.scaleY||0,wr),this._pt.u=0,s.push("scaleY",u),u+="X";else if(u==="transformOrigin"){C.push(Ie,0,n[Ie]),d=zn(d),y.svg?Sr(e,d,0,P,0,this):(g=parseFloat(d.split(" ")[2])||0,g!==y.zOrigin&&yt(this,y,"zOrigin",y.zOrigin,g),yt(this,n,u,Xi(c),Xi(d)));continue}else if(u==="svgOrigin"){Sr(e,d,1,P,0,this);continue}else if(u in ps){Nn(this,y,u,h,x?Qt(h,x+d):d);continue}else if(u==="smoothOrigin"){yt(this,y,"smooth",y.smooth,d);continue}else if(u==="force3D"){y[u]=d;continue}else if(u==="transform"){qn(this,d,e);continue}}else u in n||(u=ni(u)||u);if(S||(p||p===0)&&(h||h===0)&&!vn.test(d)&&u in n)v=(c+"").substr((h+"").length),p||(p=0),g=be(d)||(u in Fe.units?Fe.units[u]:v),v!==g&&(h=Tt(e,u,c,g)),this._pt=new Ee(this._pt,S?y:n,u,h,(x?Qt(h,x+p):p)-h,!S&&(g==="px"||u==="zIndex")&&t.autoRound!==!1?bn:wr),this._pt.u=g||0,S&&_!==d?(this._pt.b=c,this._pt.e=_,this._pt.r=kn):v!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=wn);else if(u in n)On.call(this,e,u,c,x?x+d:d);else if(u in e)this.add(e,u,c||e[u],x?x+d:d,r,a);else if(u!=="parseTransform"){Er(u,d);continue}S||(u in n?C.push(u,0,n[u]):typeof e[u]=="function"?C.push(u,2,e[u]()):C.push(u,1,c||e[u])),s.push(u)}}T&&rs(this)},render:function(e,t){if(t.tween._time||!Wr())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:nt,aliases:tt,getSetter:function(e,t,i){var r=tt[t];return r&&r.indexOf(",")<0&&(t=r),t in ut&&t!==Ie&&(e._gsap.x||nt(e,"x"))?i&&aa===i?t==="scale"?An:Cn:(aa=i||{})&&(t==="scale"?Ln:Mn):e.style&&!Lr(e.style[t])?Sn:~t.indexOf("-")?Tn:qr(e,t)},core:{_removeProperty:St,_getMatrix:Hr}};ze.utils.checkPrefix=ni;ze.core.getStyleSaver=ls;(function(o,e,t,i){var r=Pe(o+","+e+","+t,function(a){ut[a]=1});Pe(e,function(a){Fe.units[a]="deg",ps[a]=1}),tt[r[13]]=o+","+e,Pe(i,function(a){var s=a.split(":");tt[s[1]]=r[s[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Pe("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(o){Fe.units[o]="px"});ze.registerPlugin(gs);var w=ze.registerPlugin(gs)||ze;w.core.Tween;const Fn={notesharing:{type:"FULL-STACK WEB APPLICATION",year:"2026",title:"Online Note Sharing System",description:"A centralised platform that allows students to upload, share, discover and manage academic notes.",sketchSvg:`
      <svg viewBox="0 0 420 220" class="wireframe-svg wireframe-svg--sketch" role="img" aria-label="Online Note Sharing System rough pencil sketch">
        <defs>
          <pattern id="gridSketchNS" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0v16" fill="none" stroke="#4a3133" stroke-opacity="0.1" stroke-width="0.7" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="420" height="220" fill="url(#gridSketchNS)" />

        <!-- Loose browser outline -->
        <path d="M34 26 Q34 19 43 20 L379 19 Q387 20 386 29 L385 193 Q386 201 377 200 L42 201 Q33 200 34 191 Z"
              fill="#f8f2e8" stroke="#3c2628" stroke-width="1.6" stroke-linecap="round" />
        <path d="M32 44 Q210 42 388 45" stroke="#3c2628" stroke-width="1.1" fill="none" />
        <circle cx="50" cy="32" r="3.2" fill="none" stroke="#3c2628" stroke-width="1" stroke-dasharray="5 2" />
        <circle cx="62" cy="32" r="3.2" fill="none" stroke="#3c2628" stroke-width="1" stroke-dasharray="5 2" />
        <circle cx="74" cy="32" r="3.2" fill="none" stroke="#3c2628" stroke-width="1" stroke-dasharray="5 2" />
        <path d="M92 27 Q188 25 284 27 L283 37 Q188 39 92 38 Z" fill="none" stroke="#3c2628" stroke-width="0.9" stroke-dasharray="7 3" />
        <text x="104" y="34.8" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6.4" font-style="italic" opacity="0.7">/notes? search</text>
        <!-- Rough upload btn -->
        <path d="M316 25 Q345 23 374 26 L373 39 Q345 41 316 38 Z" fill="none" stroke="#3c2628" stroke-width="1.1" />
        <text x="345" y="34.6" text-anchor="middle" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6.2" font-style="italic">+ upload?</text>

        <!-- Rough sidebar -->
        <path d="M119 44 Q117 122 118 201" stroke="#3c2628" stroke-width="1.1" stroke-dasharray="9 3" fill="none" />
        <text x="48" y="64" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="8.4" font-style="italic" font-weight="600" opacity="0.72">subjects</text>
        <g stroke="#3c2628" stroke-width="1" fill="none" stroke-opacity="0.55" stroke-dasharray="6 3">
          <rect x="46" y="75" width="58" height="13" rx="2" />
          <path d="M48 101 Q72 99 96 102" />
          <path d="M48 115 Q68 117 88 114" />
          <path d="M48 129 Q74 127 98 130" />
          <path d="M48 143 Q66 144 82 142" />
        </g>
        <text x="48" y="176" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6.2" font-style="italic" opacity="0.6">quota bar</text>
        <path d="M48 182 L104 182 L104 187 L48 187 Z" fill="none" stroke="#3c2628" stroke-width="0.9" stroke-dasharray="4 2" />

        <!-- Rough search + filter -->
        <path d="M132 56 Q223 54 314 57 L313 74 Q223 76 132 73 Z" fill="none" stroke="#3c2628" stroke-width="1.1" />
        <text x="148" y="67.5" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6.6" font-style="italic" opacity="0.68">search notes...</text>
        <path d="M322 56 Q347 54 372 57 L371 74 Q347 75 322 73 Z" fill="none" stroke="#3c2628" stroke-width="1" stroke-dasharray="6 2" />
        <text x="347" y="67.5" text-anchor="middle" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6.2" font-style="italic" opacity="0.7">filter?</text>

        <!-- Hand-drawn 3x2 wireframe cards with X crosses -->
        <g stroke="#3c2628" stroke-width="1" fill="none" stroke-opacity="0.75">
          <path d="M132 86 L206 87 L205 134 L132 133 Z" />
          <path d="M132 86 L205 134 M206 87 L132 133" stroke-opacity="0.16" stroke-dasharray="4 3" />

          <path d="M215 87 L289 86 L288 134 L216 134 Z" />
          <path d="M215 87 L288 134 M289 86 L216 134" stroke-opacity="0.16" stroke-dasharray="4 3" />

          <path d="M298 86 L372 87 L371 133 L298 134 Z" />
          <path d="M298 86 L371 133 M372 87 L298 134" stroke-opacity="0.16" stroke-dasharray="4 3" />

          <path d="M132 142 L206 143 L205 188 L132 187 Z" />
          <path d="M141 155 Q162 153 182 156 M141 165 Q168 166 190 164" stroke-opacity="0.45" />

          <path d="M215 143 L289 142 L288 188 L216 187 Z" />
          <path d="M224 155 Q245 153 265 156 M224 165 Q250 166 272 164" stroke-opacity="0.45" />

          <path d="M298 142 L372 143 L371 188 L298 187 Z" stroke-dasharray="5 3" stroke-opacity="0.58" />
          <path d="M335 160 L335 172 M329 166 L341 166" stroke-width="1.2" />
        </g>
        <text x="335" y="182" text-anchor="middle" fill="#3c2628" font-family="Instrument Sans, sans-serif" font-size="6" font-style="italic" opacity="0.65">add PDF?</text>
      </svg>
    `,liveSvg:`
      <svg viewBox="0 0 420 220" class="wireframe-svg wireframe-svg--live" role="img" aria-label="Online Note Sharing System final product mock-up">
        <!-- Background drafting ticks -->
        <g stroke="currentColor" stroke-opacity="0.16" stroke-width="1" fill="none">
          <path d="M24 28h372M24 192h372" stroke-dasharray="3 5" />
        </g>

        <!-- Browser frame -->
        <rect x="34" y="20" width="352" height="180" rx="10" fill="#FFF0DC" stroke="currentColor" stroke-width="2" />
        <!-- Top window bar -->
        <line x1="34" y1="44" x2="386" y2="44" stroke="currentColor" stroke-width="1.3" />
        <circle cx="50" cy="32" r="3.2" fill="none" stroke="currentColor" stroke-width="1.2" />
        <circle cx="62" cy="32" r="3.2" fill="none" stroke="currentColor" stroke-width="1.2" />
        <circle cx="74" cy="32" r="3.2" fill="none" stroke="currentColor" stroke-width="1.2" />
        <!-- URL bar -->
        <rect x="92" y="26" width="192" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.6" />
        <text x="104" y="34.8" fill="currentColor" font-family="Instrument Sans, sans-serif" font-size="6.5" letter-spacing="0.9" opacity="0.68">notes.campus / discover</text>
        <!-- Upload pill button in top bar -->
        <rect x="316" y="25" width="58" height="14" rx="7" fill="currentColor" />
        <text x="345" y="34.6" text-anchor="middle" fill="#FFF0DC" font-family="Instrument Sans, sans-serif" font-size="6.2" font-weight="600" letter-spacing="1">+ UPLOAD</text>

        <!-- Left sidebar -->
        <line x1="118" y1="44" x2="118" y2="200" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.45" />
        <text x="48" y="64" fill="currentColor" font-family="Bebas Neue, sans-serif" font-size="11" letter-spacing="1">NOTEHUB</text>
        <g fill="none" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.65">
          <rect x="46" y="75" width="58" height="13" rx="3" fill="currentColor" fill-opacity="0.1" stroke-opacity="0.85" />
          <line x1="53" y1="81.5" x2="88" y2="81.5" />
          <line x1="48" y1="101" x2="96" y2="101" stroke-opacity="0.45" />
          <line x1="48" y1="115" x2="86" y2="115" stroke-opacity="0.45" />
          <line x1="48" y1="129" x2="99" y2="129" stroke-opacity="0.45" />
          <line x1="48" y1="143" x2="80" y2="143" stroke-opacity="0.45" />
        </g>
        <!-- Storage mini meter -->
        <text x="48" y="176" fill="currentColor" font-family="Instrument Sans, sans-serif" font-size="6.2" letter-spacing="1" opacity="0.6">LIBRARY</text>
        <rect x="48" y="182" width="56" height="4" rx="2" fill="none" stroke="currentColor" stroke-width="1" />
        <rect x="48" y="182" width="38" height="4" rx="2" fill="currentColor" />

        <!-- Search bar -->
        <rect x="132" y="56" width="182" height="18" rx="9" fill="none" stroke="currentColor" stroke-width="1.2" />
        <circle cx="144" cy="65" r="3.2" fill="none" stroke="currentColor" stroke-width="1.1" />
        <line x1="146.5" y1="67.5" x2="149" y2="70" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
        <line x1="156" y1="65" x2="234" y2="65" stroke="currentColor" stroke-width="1" stroke-opacity="0.35" stroke-linecap="round" />
        <!-- Filter chip -->
        <rect x="322" y="56" width="50" height="18" rx="9" fill="none" stroke="currentColor" stroke-width="1.1" />
        <text x="347" y="67.5" text-anchor="middle" fill="currentColor" font-family="Instrument Sans, sans-serif" font-size="6.2" letter-spacing="1">FILTER</text>

        <!-- 3x2 Note cards grid -->
        <g fill="none" stroke="currentColor" stroke-width="1.2">
          <!-- Card 1 -->
          <rect x="132" y="86" width="74" height="48" rx="5" />
          <path d="M192 86v12l4-3 4 3V86" fill="currentColor" fill-opacity="0.18" stroke-width="1" />
          <line x1="141" y1="99" x2="178" y2="99" stroke-width="1.8" stroke-linecap="round" />
          <line x1="141" y1="108" x2="193" y2="108" stroke-opacity="0.5" stroke-linecap="round" />
          <line x1="141" y1="115" x2="184" y2="115" stroke-opacity="0.5" stroke-linecap="round" />
          <rect x="141" y="122" width="24" height="6" rx="3" stroke-width="0.9" stroke-opacity="0.65" />

          <!-- Card 2 -->
          <rect x="215" y="86" width="74" height="48" rx="5" />
          <line x1="224" y1="99" x2="268" y2="99" stroke-width="1.8" stroke-linecap="round" />
          <line x1="224" y1="108" x2="276" y2="108" stroke-opacity="0.5" stroke-linecap="round" />
          <line x1="224" y1="115" x2="260" y2="115" stroke-opacity="0.5" stroke-linecap="round" />
          <rect x="224" y="122" width="28" height="6" rx="3" stroke-width="0.9" stroke-opacity="0.65" />

          <!-- Card 3 -->
          <rect x="298" y="86" width="74" height="48" rx="5" />
          <line x1="307" y1="99" x2="345" y2="99" stroke-width="1.8" stroke-linecap="round" />
          <line x1="307" y1="108" x2="360" y2="108" stroke-opacity="0.5" stroke-linecap="round" />
          <line x1="307" y1="115" x2="352" y2="115" stroke-opacity="0.5" stroke-linecap="round" />
          <rect x="307" y="122" width="22" height="6" rx="3" stroke-width="0.9" stroke-opacity="0.65" />

          <!-- Card 4 -->
          <rect x="132" y="142" width="74" height="46" rx="5" />
          <line x1="141" y1="155" x2="180" y2="155" stroke-width="1.8" stroke-linecap="round" />
          <line x1="141" y1="164" x2="191" y2="164" stroke-opacity="0.5" stroke-linecap="round" />
          <line x1="141" y1="171" x2="173" y2="171" stroke-opacity="0.5" stroke-linecap="round" />
          <path d="M194 176l3 3 3-3M197 171v8" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Card 5 -->
          <rect x="215" y="142" width="74" height="46" rx="5" />
          <line x1="224" y1="155" x2="262" y2="155" stroke-width="1.8" stroke-linecap="round" />
          <line x1="224" y1="164" x2="275" y2="164" stroke-opacity="0.5" stroke-linecap="round" />
          <line x1="224" y1="171" x2="255" y2="171" stroke-opacity="0.5" stroke-linecap="round" />
          <path d="M277 176l3 3 3-3M280 171v8" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Card 6 dashed upload slot -->
          <rect x="298" y="142" width="74" height="46" rx="5" stroke-dasharray="4 3" stroke-opacity="0.65" />
          <path d="M335 161v10M330 166h10" stroke-width="1.5" stroke-linecap="round" />
        </g>
      </svg>
    `}},nr=[{id:"photo-01",num:"01",title:"Golden Hour Drive",subtitle:"PORTRAIT 01 · SKY BLUE",note:"Sunlit candid portrait in embroidered pastel blue.",src:"./images/gallery-cartoon-1.jpg",imgPos:"center 35%",color:"#7EB8DA",glowRgba:"rgba(126, 184, 218, 0.42)",side:-1,defaultSize:"medium",defaultFrame:"brass"},{id:"photo-02",num:"02",title:"Courtyard Walk",subtitle:"PORTRAIT 02 · DAYLIGHT",note:"Full-length outdoor portrait framed against warm stone and greenery.",src:"./images/gallery-cartoon-2.jpg",imgPos:"54% 38%",color:"#E29578",glowRgba:"rgba(226, 149, 120, 0.40)",side:1,defaultSize:"medium",defaultFrame:"cream"},{id:"photo-03",num:"03",title:"Garden Light",subtitle:"PORTRAIT 03 · WARM AMBER",note:"Late-afternoon sunlight catching crimson blooms and warm tones.",src:"./images/gallery-cartoon-3.jpg",imgPos:"center 32%",color:"#FFB86C",glowRgba:"rgba(255, 184, 108, 0.44)",side:-1,defaultSize:"large",defaultFrame:"black"},{id:"photo-04",num:"04",title:"Under the Blossoms",subtitle:"PORTRAIT 04 · ROSE MAGENTA",note:"Bright pink canopy glow and warm indoor reflections.",src:"./images/gallery-cartoon-4.jpg",imgPos:"62% 24%",color:"#FF6B9D",glowRgba:"rgba(255, 107, 157, 0.42)",side:1,defaultSize:"medium",defaultFrame:"frameless"},{id:"photo-05",num:"05",title:"Oxblood & Waves",subtitle:"PORTRAIT 05 · DEEP BURGUNDY",note:"Deep burgundy attire echoing the signature accent of the studio.",src:"./images/gallery-cartoon-5.jpg",imgPos:"center 20%",color:"#A62639",glowRgba:"rgba(166, 38, 57, 0.46)",side:-1,defaultSize:"medium",defaultFrame:"brass"},{id:"photo-06",num:"06",title:"Off-Duty Mirror",subtitle:"PORTRAIT 06 · SOFT VIOLET",note:"Casual monochrome-and-denim mirror frame before entering the room.",src:"./images/gallery-cartoon-6.jpg",imgPos:"center 38%",color:"#C9A7EB",glowRgba:"rgba(201, 167, 235, 0.40)",side:1,defaultSize:"large",defaultFrame:"cream"}];function jn({onEnterRoom:o}){const e=document.getElementById("galleryView"),t=document.getElementById("galleryWorld"),i=document.getElementById("galleryProgressFill"),r=document.getElementById("artworkPlaque"),a=document.getElementById("plaqueNum"),s=document.getElementById("plaqueTitle"),n=document.getElementById("plaqueSub"),l=document.getElementById("plaqueNote"),c=document.querySelectorAll("[data-art-size]"),d=document.querySelectorAll("[data-art-frame]"),p=document.getElementById("stepBackBtn"),h=document.getElementById("prevArtBtn"),f=document.getElementById("nextArtBtn"),m=document.querySelectorAll("[data-enter-room]"),u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,v=450,g=(nr.length-1)*v+320,x=330;function S(L){return Math.sin(L*.0017)*135}function k(L){return Math.cos(L*.0017)*135*.0017}const y=nr.map(L=>({...L,size:L.defaultSize,frame:L.defaultFrame,el:null,wallGlowEl:null,floorGlowEl:null,x:0,z:0,yaw:0}));t.innerHTML="";for(let L=0;L<26;L++){const O=-L*120-40,F=S(O),ge=k(O),se=Math.atan(ge)*(180/Math.PI),b=document.createElement("div");b.className="corridor-wall corridor-wall--left",b.style.transform=`translate3d(${F-x-40}px, 0px, ${O}px) rotateY(${84+se}deg)`,t.appendChild(b);const M=document.createElement("div");M.className="corridor-wall corridor-wall--right",M.style.transform=`translate3d(${F+x+40}px, 0px, ${O}px) rotateY(${-84+se}deg)`,t.appendChild(M)}y.forEach((L,O)=>{const F=-O*v-320,ge=S(F),se=k(F),b=Math.atan(se)*(180/Math.PI),M=ge+L.side*(x-28),I=(L.side===-1?78:-78)+b;L.x=M,L.z=F,L.yaw=I;const z=document.createElement("div");z.className="wall-color-wash",z.style.background=`radial-gradient(circle, ${L.glowRgba} 0%, transparent 70%)`,z.style.transform=`translate3d(${ge+L.side*(x+8)}px, -10px, ${F}px) rotateY(${I}deg)`,t.appendChild(z),L.wallGlowEl=z;const D=document.createElement("div");D.className="floor-color-wash",D.style.background=`radial-gradient(ellipse, ${L.glowRgba} 0%, transparent 72%)`,D.style.transform=`translate3d(${M-L.side*120}px, 235px, ${F}px) rotateX(90deg)`,t.appendChild(D),L.floorGlowEl=D;const R=document.createElement("button");R.type="button",R.className=`gallery-art size-${L.size} frame-${L.frame}`,R.setAttribute("aria-label",`Stand in front of ${L.title}`),R.style.setProperty("--art-color",L.color),R.style.transform=`translate3d(${M}px, -16px, ${F}px) rotateY(${I}deg)`,R.innerHTML=`
      <div class="gallery-art__frame">
        <div class="gallery-art__mat">
          <img src="${L.src}" alt="${L.title}" class="gallery-art__img" style="object-position: ${L.imgPos||"center 25%"};" loading="eager" />
        </div>
      </div>
      <span class="gallery-art__caption">
        <span class="label-mono">${L.num}</span>
        <span>${L.title}</span>
      </span>
    `,R.addEventListener("click",()=>Q(O)),t.appendChild(R),L.el=R});const P=-(nr.length*v+160),T=S(P),C=document.createElement("div");C.className="corridor-portal",C.style.transform=`translate3d(${T}px, -10px, ${P}px)`,C.innerHTML=`
    <span class="label-mono">END OF GALLERY</span>
    <h3>READY TO<br/>STEP INSIDE?</h3>
    <button type="button" class="pill-btn-amber" data-enter-room>Let's go &rarr;</button>
  `,C.querySelector("[data-enter-room]").addEventListener("click",()=>o()),t.appendChild(C);const _={scroll:0,targetScroll:0,x:0,y:0,z:0,yaw:0,inspectingIdx:-1,active:!0};function E(){const L=Math.max(0,Math.min(100,_.scroll/g*100));i&&(i.style.width=`${L}%`);const O=document.getElementById("galleryHeroCopy");if(O){const F=Math.max(0,1-_.scroll/380);O.style.opacity=F.toFixed(2),O.style.transform=`translateY(${((1-F)*16).toFixed(1)}px)`}y.forEach((F,ge)=>{const se=Math.abs(F.z-_.z),b=Math.max(0,1-se/950),M=_.inspectingIdx===ge?1:b;F.wallGlowEl.style.opacity=(.12+M*.85).toFixed(3),F.floorGlowEl.style.opacity=(.1+M*.82).toFixed(3)}),t.style.transform=`rotateY(${(-_.yaw).toFixed(2)}deg) translate3d(${(-_.x).toFixed(1)}px, ${(-_.y).toFixed(1)}px, ${(-_.z).toFixed(1)}px)`}let B=null;function $(){if(_.active&&_.inspectingIdx===-1){_.scroll+=(_.targetScroll-_.scroll)*(u?1:.1);const L=-_.scroll;_.z=L,_.x=S(L),_.y=0,_.yaw=Math.atan(k(L))*(180/Math.PI)*.65,E()}B=requestAnimationFrame($)}B=requestAnimationFrame($);function V(L){if(!(!_.active||e.hidden)){if(_.inspectingIdx!==-1){Math.abs(L.deltaY)>25&&te();return}L.preventDefault(),_.targetScroll=Math.max(0,Math.min(g,_.targetScroll+L.deltaY*1.15))}}let j=0;function G(L){j=L.touches[0].clientY}function W(L){if(!_.active||e.hidden||_.inspectingIdx!==-1)return;const O=j-L.touches[0].clientY;j=L.touches[0].clientY,_.targetScroll=Math.max(0,Math.min(g,_.targetScroll+O*2.2))}e.addEventListener("wheel",V,{passive:!1}),e.addEventListener("touchstart",G,{passive:!0}),e.addEventListener("touchmove",W,{passive:!0});function Q(L){_.inspectingIdx=L;const O=y[L],F=O.yaw*Math.PI/180,ge=375,se=O.x+Math.sin(F)*ge,b=O.z+Math.cos(F)*ge;a.textContent=`${O.num} / 0${y.length}`,s.textContent=O.title,n.textContent=O.subtitle,l.textContent=O.note,r.style.setProperty("--plaque-accent",O.color),ye(O),r.hidden=!1,y.forEach((M,I)=>M.el.classList.toggle("is-focused",I===L)),w.to(_,{x:se,y:-16,z:b,yaw:O.yaw,duration:u?.01:.85,ease:"power3.out",onUpdate:E})}function te(){if(_.inspectingIdx===-1)return;const L=y[_.inspectingIdx];_.inspectingIdx=-1,r.hidden=!0,y.forEach(ge=>ge.el.classList.remove("is-focused"));const O=Math.max(0,Math.min(g,-L.z-320));_.targetScroll=O,_.scroll=O;const F=-O;w.to(_,{x:S(F),y:0,z:F,yaw:Math.atan(k(F))*(180/Math.PI)*.65,duration:u?.01:.7,ease:"power3.out",onUpdate:E})}function ye(L){c.forEach(O=>{O.classList.toggle("is-active",O.dataset.artSize===L.size)}),d.forEach(O=>{O.classList.toggle("is-active",O.dataset.artFrame===L.frame)})}return c.forEach(L=>{L.addEventListener("click",()=>{if(_.inspectingIdx===-1)return;const O=y[_.inspectingIdx];O.el.classList.remove(`size-${O.size}`),O.size=L.dataset.artSize,O.el.classList.add(`size-${O.size}`),ye(O)})}),d.forEach(L=>{L.addEventListener("click",()=>{if(_.inspectingIdx===-1)return;const O=y[_.inspectingIdx];O.el.classList.remove(`frame-${O.frame}`),O.frame=L.dataset.artFrame,O.el.classList.add(`frame-${O.frame}`),ye(O)})}),p.addEventListener("click",te),h.addEventListener("click",()=>{_.inspectingIdx!==-1&&Q((_.inspectingIdx-1+y.length)%y.length)}),f.addEventListener("click",()=>{_.inspectingIdx!==-1&&Q((_.inspectingIdx+1)%y.length)}),m.forEach(L=>{L.addEventListener("click",()=>o())}),window.addEventListener("keydown",L=>{!_.active||e.hidden||(L.key==="Escape"&&_.inspectingIdx!==-1?te():L.key==="ArrowDown"||L.key==="ArrowRight"?_.inspectingIdx===-1&&(_.targetScroll=Math.min(g,_.targetScroll+260)):(L.key==="ArrowUp"||L.key==="ArrowLeft")&&_.inspectingIdx===-1&&(_.targetScroll=Math.max(0,_.targetScroll-260)))}),{setActive(L){_.active=L,e.hidden=!L,L||(r.hidden=!0,_.inspectingIdx=-1)},destroy(){B&&cancelAnimationFrame(B)}}}const ha=[{num:"01",id:"who-i-am",title:"01_Who_I_Am.txt",sub:"A short introduction about yourself, your personality and how you see yourself.",render:()=>`
      <div class="folder-page-about">
        <div class="folder-page-about__media">
          <div class="about-compare" id="aboutCompare">
            <img src="./images/gallery-1.jpg" alt="Sandra Mariam Lukose original photo" class="about-compare__img" />
            <div class="about-compare__overlay" id="aboutCompareOverlay">
              <img src="./images/gallery-cartoon-1.jpg" alt="Sandra Mariam Lukose animated portrait" class="about-compare__img" />
            </div>
            <span class="about-compare__tag about-compare__tag--left" id="aboutTagLeft">Animated</span>
            <span class="about-compare__tag about-compare__tag--right" id="aboutTagRight">Original</span>
            <div
              class="about-compare__divider"
              id="aboutCompareDivider"
              role="slider"
              tabindex="0"
              aria-label="Slide left for original photo, right for animated portrait"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow="50"
            >
              <span class="about-compare__knob" aria-hidden="true">&#8596;</span>
            </div>
          </div>
        </div>
        <div class="folder-page-about__body">
          <span class="folder-page-eyebrow">01_WHO_I_AM.TXT</span>
          <h2 class="folder-page-title">WHO I AM</h2>
          <p class="folder-page-copy">Hi! I'm <strong>Sandra Mariam Lukose</strong>.</p>
          <p class="folder-page-copy">I'm someone who is curious about the world, passionate about learning and always looking for ways to grow. I enjoy exploring new ideas, discovering how things work and turning my imagination into something meaningful.</p>
          <p class="folder-page-copy">I may not have everything figured out yet, but I believe every experience teaches me something valuable. I'm learning to embrace challenges, trust my abilities and become more confident in the person I'm becoming.</p>
          <p class="folder-page-copy">I see myself as a work in progress — someone with dreams, curiosity and a willingness to keep moving forward.</p>
          <p class="folder-page-signoff">This little corner of the internet is a collection of my thoughts, interests, experiences and the things that make me who I am.</p>
        </div>
      </div>
    `},{num:"02",id:"personality",title:"02_My_Personality.txt",sub:"Your character, the qualities that make you unique and how you approach life.",render:()=>`
      <div class="about-doc about-doc--personality" id="personalityDoc">
        <span class="folder-page-eyebrow">02_MY_PERSONALITY.TXT</span>
        <h2 class="folder-page-title">MY PERSONALITY</h2>
        <p class="folder-page-copy">I'm a mixture of curiosity, creativity, ambition and a little bit of overthinking!</p>
        <p class="folder-page-copy">I love imagining possibilities, exploring new things and finding beauty in the little moments of everyday life.</p>
        <h3 class="about-doc-sub">A few things that describe me:</h3>
        <div class="about-doc-grid personality-grid">
          <div class="edu-card personality-card" tabindex="0" data-trait="curious">
            <svg class="trait-doodle" viewBox="0 0 36 36" aria-hidden="true">
              <circle pathLength="1" cx="15" cy="15" r="8" />
              <path pathLength="1" d="M21,21 L30,30" />
            </svg>
            <h3>Curious by Nature</h3>
            <p class="edu-card__desc">I love asking questions and learning things I haven't explored before.</p>
          </div>
          <div class="edu-card personality-card" tabindex="0" data-trait="creative">
            <svg class="trait-doodle trait-doodle--bulb" viewBox="0 0 36 36" aria-hidden="true">
              <path pathLength="1" d="M13,24 L23,24 M14.5,28 L21.5,28 M18,7 A8,8 0 0,0 13,21.5 C14,22.5 14,23.5 14,24 L22,24 C22,23.5 22,22.5 23,21.5 A8,8 0 0,0 18,7 Z" />
              <path pathLength="1" class="bulb-ray" d="M18,2 L18,4 M7,14 L4,14 M32,14 L29,14 M9,6 L7,4 M27,6 L29,4" />
            </svg>
            <h3>Creative Thinker</h3>
            <p class="edu-card__desc">I enjoy coming up with ideas and finding different ways to express them.</p>
          </div>
          <div class="edu-card personality-card" tabindex="0" data-trait="determined">
            <svg class="trait-doodle" viewBox="0 0 36 36" aria-hidden="true">
              <path pathLength="1" d="M4,29 L14,13 L21,23 L25,18 L32,29 Z" />
              <path pathLength="1" d="M14,13 L14,5 L22,8 L14,11" />
            </svg>
            <h3>Determined</h3>
            <p class="edu-card__desc">Even when something feels difficult, I try to keep going.</p>
          </div>
          <div class="edu-card personality-card" tabindex="0" data-trait="thoughtful">
            <svg class="trait-doodle" viewBox="0 0 36 36" aria-hidden="true">
              <path pathLength="1" d="M18,30 C18,30 6,22 6,13.5 A6.5,6.5 0 0,1 18,10.5 A6.5,6.5 0 0,1 30,13.5 C30,22 18,30 18,30 Z" />
            </svg>
            <h3>Thoughtful</h3>
            <p class="edu-card__desc">I value meaningful moments, relationships and experiences.</p>
          </div>
          <div class="edu-card personality-card" tabindex="0" data-trait="dreamer">
            <svg class="trait-doodle" viewBox="0 0 36 36" aria-hidden="true">
              <path pathLength="1" d="M9,26 L26,26 A5,5 0 0,0 26,16 A7,7 0 0,0 13,14 A5.5,5.5 0 0,0 9,26 Z" />
              <path pathLength="1" d="M27,7 L28,10 L31,11 L28,12 L27,15 L26,12 L23,11 L26,10 Z" />
            </svg>
            <h3>Dreamer</h3>
            <p class="edu-card__desc">I have big dreams, even if I'm still figuring out how to achieve them.</p>
          </div>
          <div class="edu-card personality-card" tabindex="0" data-trait="growing">
            <svg class="trait-doodle" viewBox="0 0 36 36" aria-hidden="true">
              <path pathLength="1" d="M18,30 L18,14" />
              <path pathLength="1" d="M18,21 C12,21 8,17 9,11 C15,11 18,15 18,21 Z" />
              <path pathLength="1" d="M18,17 C24,17 28,13 27,7 C21,7 18,11 18,17 Z" />
            </svg>
            <h3>Always Growing</h3>
            <p class="edu-card__desc">I believe there is always something new to learn about myself and the world.</p>
          </div>
        </div>
        <p class="folder-page-signoff personality-closing" id="personalityClosing">
          <span class="personality-handwriting" id="personalityHandwriting">
            I'm not perfect, and I don't try to be. I'm simply learning, evolving and becoming
            <span class="personality-underline-wrap">a better version of myself<svg class="personality-underline-svg" viewBox="0 0 220 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2,8 Q110,2 218,8" /></svg></span>.
          </span>
        </p>

        <!-- Bottom-right reactive mini character (hidden on small screens, space reserved) -->
        <div class="personality-reactor" id="personalityReactor" data-reaction="idle" aria-hidden="true">
          <div class="reactor-prop" id="reactorProp"></div>
          <img src="./images/sandra-hero-3d-cutout.png" alt="" class="reactor-img" />
        </div>
      </div>
    `},{num:"03",id:"interests",title:"03_My_Interests_And_Passions.txt",sub:"Things you genuinely enjoy outside academics and technology.",render:()=>`
      <div class="about-doc about-doc--interests">
        <span class="folder-page-eyebrow">03_MY_INTERESTS_AND_PASSIONS.TXT</span>
        <h2 class="folder-page-title">MY INTERESTS &amp; PASSIONS</h2>
        <p class="folder-page-copy">There are so many little things that make me happy and keep me inspired.</p>
        <div class="about-doc-grid">
          <div class="edu-card interest-card" tabindex="0" data-interest="tech">
            <div class="interest-fx interest-fx--code" aria-hidden="true">&lt;/&gt;</div>
            <h3>Technology &amp; Innovation</h3>
            <p class="edu-card__desc">I enjoy exploring technology, discovering new tools and understanding how digital ideas can become useful creations.</p>
          </div>
          <div class="edu-card interest-card" tabindex="0" data-interest="creativity">
            <svg class="interest-fx interest-fx--splash" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="18" cy="18" r="5" />
              <circle class="splash-dot" cx="9" cy="11" r="2.2" />
              <circle class="splash-dot" cx="27" cy="10" r="2" />
              <circle class="splash-dot" cx="28" cy="24" r="2.3" />
              <circle class="splash-dot" cx="10" cy="26" r="1.8" />
            </svg>
            <h3>Creativity &amp; Design</h3>
            <p class="edu-card__desc">I love experimenting with creative ideas, designing things and bringing imagination to life.</p>
          </div>
          <div class="edu-card interest-card" tabindex="0" data-interest="reading">
            <svg class="interest-fx interest-fx--book" viewBox="0 0 36 36" aria-hidden="true">
              <path d="M6,10 Q12,8 18,12 L18,27 Q12,24 6,26 Z" />
              <path d="M30,10 Q24,8 18,12 L18,27 Q24,24 30,26 Z" />
              <path class="book-page-flip" d="M18,12 Q24,8 29,11 L29,25 Q24,23 18,27 Z" />
            </svg>
            <h3>Reading &amp; Learning</h3>
            <p class="edu-card__desc">I enjoy discovering new perspectives through books, interesting conversations and learning experiences.</p>
          </div>
          <div class="edu-card interest-card" tabindex="0" data-interest="travel">
            <svg class="interest-fx interest-fx--travel" viewBox="0 0 42 36" aria-hidden="true">
              <path class="travel-trail" d="M4,27 Q16,26 24,16" stroke-dasharray="3 3" />
              <path class="travel-plane" d="M22,12 L36,7 L28,21 L25,16 Z" />
            </svg>
            <h3>Travel &amp; Exploration</h3>
            <p class="edu-card__desc">I would love to explore new places, experience different cultures and collect memories along the way.</p>
          </div>
          <div class="edu-card interest-card" tabindex="0" data-interest="photography">
            <svg class="interest-fx interest-fx--camera" viewBox="0 0 38 36" aria-hidden="true">
              <rect x="6" y="12" width="24" height="16" rx="3" />
              <circle cx="18" cy="20" r="4" />
              <circle class="cam-flash" cx="26" cy="15" r="2.2" />
              <rect class="cam-photo" x="11" y="5" width="14" height="9" rx="1.5" />
            </svg>
            <h3>Photography &amp; Memories</h3>
            <p class="edu-card__desc">I appreciate capturing moments, keeping photographs and preserving little pieces of life that I never want to forget.</p>
          </div>
          <div class="edu-card interest-card" tabindex="0" data-interest="growth">
            <svg class="interest-fx interest-fx--growth" viewBox="0 0 36 36" aria-hidden="true">
              <path class="growth-stem" d="M18,29 L18,14" />
              <path class="growth-leaf-l" d="M18,21 C12,21 9,17 10,12 C15,12 18,16 18,21 Z" />
              <path class="growth-leaf-r" d="M18,17 C24,17 27,13 26,8 C21,8 18,12 18,17 Z" />
            </svg>
            <h3>Personal Growth</h3>
            <p class="edu-card__desc">I enjoy discovering new interests, challenging myself and working towards becoming more confident and independent.</p>
          </div>
        </div>
        <div class="interests-quote-card">
          <p>These interests are little pieces of what makes my world interesting.</p>
        </div>
      </div>
    `},{num:"04",id:"strengths",title:"04_My_Strengths.txt",sub:"Your personal strengths, such as curiosity, adaptability, creativity and determination.",render:()=>`
      <div class="about-doc about-doc--strengths">
        <span class="folder-page-eyebrow">04_MY_STRENGTHS.TXT</span>
        <h2 class="folder-page-title" id="strengthsTitle">MY STRENGTHS</h2>
        <p class="folder-page-copy">Everyone has qualities that help them navigate life. These are some of the strengths I try to develop and carry with me.</p>
        <div class="about-doc-cards strengths-grid" id="strengthsGrid">
          <div class="edu-card strength-card" tabindex="0" data-strength="curiosity">
            <svg class="strength-fx strength-fx--scan" viewBox="0 0 36 36" aria-hidden="true">
              <circle cx="15" cy="15" r="7.5" />
              <path d="M20.5,20.5 L29,29" />
            </svg>
            <h3>1. Curiosity</h3>
            <p class="edu-card__desc">I enjoy exploring unfamiliar topics and learning how things work.</p>
          </div>
          <div class="edu-card strength-card" tabindex="0" data-strength="determination">
            <svg class="strength-fx strength-fx--mountain" viewBox="0 0 36 36" aria-hidden="true">
              <path d="M4,29 L14,13 L21,23 L25,18 L32,29 Z" />
              <path d="M14,13 L14,4" />
              <path class="strength-flag" d="M14,5 L23,8 L14,11 Z" />
            </svg>
            <h3>2. Determination</h3>
            <p class="edu-card__desc">I try to stay committed to my goals, even when the journey becomes challenging.</p>
          </div>
          <div class="edu-card strength-card" tabindex="0" data-strength="creativity">
            <svg class="strength-fx strength-fx--bulb" viewBox="0 0 36 36" aria-hidden="true">
              <path d="M13,24 L23,24 M14.5,28 L21.5,28 M18,7 A7.5,7.5 0 0,0 13,21 C14,22 14,23 14,24 L22,24 C22,23 22,22 23,21 A7.5,7.5 0 0,0 18,7 Z" />
              <path class="strength-sparks" d="M18,2 L18,4 M6,14 L3,14 M33,14 L30,14 M8,6 L6,4 M28,6 L30,4" />
            </svg>
            <h3>3. Creativity</h3>
            <p class="edu-card__desc">I enjoy thinking differently, imagining possibilities and coming up with new ideas.</p>
          </div>
          <div class="edu-card strength-card" tabindex="0" data-strength="adaptability">
            <svg class="strength-fx strength-fx--adapt" viewBox="0 0 36 36" aria-hidden="true">
              <circle class="adapt-circle" cx="18" cy="18" r="8" />
              <rect class="adapt-square" x="10" y="10" width="16" height="16" rx="2" />
              <path class="adapt-star" d="M18,7 L21,14 L29,14.5 L23,19.5 L25,27 L18,23 L11,27 L13,19.5 L7,14.5 L15,14 Z" />
            </svg>
            <h3>4. Adaptability</h3>
            <p class="edu-card__desc">I'm willing to learn, adjust and step outside my comfort zone.</p>
          </div>
          <div class="edu-card strength-card" tabindex="0" data-strength="problem-solving">
            <svg class="strength-fx strength-fx--puzzle" viewBox="0 0 40 36" aria-hidden="true">
              <path class="puzzle-l" d="M6,11 L15,11 L15,15 A2.5,2.5 0 1,1 15,20 L15,25 L6,25 Z" />
              <path class="puzzle-r" d="M19,11 L28,11 L28,25 L19,25 L19,20 A2.5,2.5 0 1,0 19,15 Z" />
            </svg>
            <h3>5. Problem-Solving</h3>
            <p class="edu-card__desc">I enjoy understanding challenges and finding ways to approach them.</p>
          </div>
          <div class="edu-card strength-card" tabindex="0" data-strength="learning">
            <svg class="strength-fx strength-fx--book" viewBox="0 0 36 36" aria-hidden="true">
              <path class="strength-book-l" d="M6,10 Q12,8 18,12 L18,27 Q12,24 6,26 Z" />
              <path class="strength-book-r" d="M30,10 Q24,8 18,12 L18,27 Q24,24 30,26 Z" />
            </svg>
            <h3>6. Willingness to Learn</h3>
            <p class="edu-card__desc">I don't expect to know everything. I'm always open to feedback, improvement and new experiences.</p>
          </div>
        </div>
        <div class="interests-quote-card strengths-quote-card" id="strengthsQuoteCard">
          <p>
            <span class="personality-underline-wrap">I'm still discovering my strengths, and I believe they will continue to grow with every experience.<svg class="personality-underline-svg" viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2,8 Q200,2 398,8" /></svg></span>
          </p>
        </div>
      </div>
    `},{num:"05",id:"dreams",title:"05_My_Dreams_And_Aspirations.txt",sub:"Your future ambitions, personal goals and the kind of person you want to become.",render:()=>`
      <div class="about-doc about-doc--dreams">
        <div class="dreams-sky" aria-hidden="true">
          <span class="dreams-star dreams-star--1"></span>
          <span class="dreams-star dreams-star--2"></span>
          <span class="dreams-star dreams-star--3"></span>
          <span class="dreams-star dreams-star--4"></span>
          <span class="dreams-star dreams-star--5"></span>
          <span class="dreams-star dreams-star--6"></span>
          <span class="dreams-lantern dreams-lantern--1"></span>
          <span class="dreams-lantern dreams-lantern--2"></span>
          <span class="dreams-lantern dreams-lantern--3"></span>
        </div>

        <span class="folder-page-eyebrow">05_MY_DREAMS_AND_ASPIRATIONS.TXT</span>
        <h2 class="folder-page-title">MY DREAMS &amp; ASPIRATIONS</h2>
        <p class="folder-page-copy">I have dreams that go beyond a checklist of achievements.</p>

        <div class="about-doc-cards dreams-top-row">
          <div class="edu-card dream-card dream-card--pro" tabindex="0">
            <svg class="dream-fx dream-fx--rocket" viewBox="0 0 36 36" aria-hidden="true">
              <path class="rocket-body" d="M18,5 C23,10 24,18 22,24 L14,24 C12,18 13,10 18,5 Z" />
              <path class="rocket-body" d="M14,20 L9,25 L14,24 M22,20 L27,25 L22,24" />
              <circle class="rocket-body" cx="18" cy="14" r="2.2" />
              <path class="rocket-flame" d="M16,25 L18,31 L20,25" />
            </svg>
            <h3>Professionally</h3>
            <p class="edu-card__desc">
              I aspire to become an
              <strong class="ai-underline-wrap" id="aiEngineerHighlight">AI Engineer<svg class="ai-underline-svg" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2,7 Q60,2 118,7" /></svg></strong>
              and work on meaningful technologies that can make a positive difference in the real world.
            </p>
            <p class="edu-card__desc" style="margin-top:8px;">I want to strengthen my technical knowledge, gain practical experience, build interesting projects and become confident in my abilities.</p>
          </div>

          <div class="edu-card dream-card dream-card--personal" tabindex="0">
            <svg class="dream-fx dream-fx--plane" viewBox="0 0 40 36" aria-hidden="true">
              <path class="dream-plane-trail" d="M5,26 C12,12 24,28 32,10" stroke-dasharray="3 3" />
              <path class="dream-plane-ship" d="M24,11 L35,7 L29,18 L26,14 Z" />
            </svg>
            <h3>Personally</h3>
            <p class="edu-card__desc">I want to become more independent, confident and courageous.</p>
            <p class="edu-card__desc" style="margin-top:8px;">I want to travel, explore unfamiliar places, read more books, try new experiences and create memories that I will cherish for years.</p>
          </div>
        </div>

        <div class="edu-card dream-card dream-card--life" tabindex="0" style="margin-top:14px;">
          <svg class="dream-fx dream-fx--heart" viewBox="0 0 36 36" aria-hidden="true">
            <path pathLength="1" d="M18,29 C18,29 7,21 7,13.5 A6,6 0 0,1 18,10.5 A6,6 0 0,1 29,13.5 C29,21 18,29 18,29 Z" />
          </svg>
          <h3>In Life</h3>
          <p class="edu-card__desc">I want to build a life that feels meaningful, not just successful on paper. I want to make my family proud, stay connected to the people who matter and never lose the curiosity that makes me excited about life.</p>
        </div>

        <div class="dreams-closing-wrap" id="dreamsClosingWrap">
          <span class="dreams-shooting-star" aria-hidden="true"></span>
          <div class="interests-quote-card dreams-quote-card">
            <p>I'm still figuring out the details, but I know I want to keep growing and never stop dreaming.</p>
          </div>
        </div>
      </div>
    `},{num:"06",id:"fun-facts",title:"06_Fun_Facts_About_Me.txt",sub:"Small, interesting and memorable details about you.",render:()=>`
      <div class="about-doc about-doc--funfacts">
        <span class="folder-page-eyebrow">06_FUN_FACTS_ABOUT_ME.TXT</span>
        <h2 class="folder-page-title">FUN FACTS ABOUT ME</h2>
        <p class="folder-page-copy">A few little things about me!</p>
        <div class="about-doc-grid funfacts-grid">
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#01</span>
            <p class="edu-card__desc">I can spend a lot of time imagining creative ideas and thinking about how to bring them to life.</p>
          </div>
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#02</span>
            <p class="edu-card__desc">I love collecting photographs and preserving memories.</p>
          </div>
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#03</span>
            <p class="edu-card__desc">I enjoy exploring new technologies and discovering interesting digital tools.</p>
          </div>
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#04</span>
            <p class="edu-card__desc">I sometimes overthink even the smallest decisions.</p>
          </div>
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#05</span>
            <p class="edu-card__desc">I love the idea of travelling and experiencing different places.</p>
          </div>
          <div class="edu-card funfact-card" tabindex="0">
            <span class="funfact-num">#06</span>
            <p class="edu-card__desc">I believe small moments can become the most beautiful memories.</p>
          </div>
          <div class="edu-card funfact-card funfact-card--wide" tabindex="0">
            <span class="funfact-num">#07</span>
            <p class="edu-card__desc">I have many ideas and sometimes find myself planning several things at once!</p>
          </div>
        </div>
        <div class="interests-quote-card">
          <p>There is always something new to discover about me.</p>
        </div>
      </div>
    `}],fa=[{num:"01",id:"academic-timeline",title:"01_Academic_Timeline.txt",sub:"Your educational journey from school to MCA.",render:()=>`
      <div class="folder-page-journey">
        <span class="folder-page-eyebrow">01_ACADEMIC_TIMELINE.TXT</span>
        <h2 class="folder-page-title">MY ACADEMIC JOURNEY</h2>
        <p class="folder-page-copy">Every chapter of my education has contributed something valuable to the person I am today.</p>
        <ol class="folder-timeline">
          <li class="journey-milestone">
            <span class="journey-node" aria-hidden="true">01</span>
            <div class="edu-card">
              <div class="edu-card__head"><h3>SCHOOL DAYS</h3></div>
              <p class="edu-card__place">Al Ameer English School</p>
              <p class="edu-card__desc">One of the early chapters of my educational journey.</p>
              <p class="edu-card__place" style="margin-top:10px;">Mary Rani Public School</p>
              <p class="edu-card__desc">A stage of learning, growing and building the foundation for my future.</p>
            </div>
          </li>
          <li class="journey-milestone">
            <span class="journey-node" aria-hidden="true">02</span>
            <div class="edu-card">
              <div class="edu-card__head"><h3>UNDERGRADUATE JOURNEY</h3></div>
              <p class="edu-card__place">Bachelor of Computer Applications (BCA) · 2023 – 2026</p>
              <p class="edu-card__desc">My undergraduate years introduced me to the world of computer applications, programming and technology. It was during this journey that I started developing my interest in software development and exploring different areas of computer science.</p>
            </div>
          </li>
          <li class="journey-milestone">
            <span class="journey-node" aria-hidden="true">03</span>
            <div class="edu-card">
              <div class="edu-card__head"><h3>POSTGRADUATE JOURNEY</h3></div>
              <p class="edu-card__place">Master of Computer Applications (MCA) · 2026 – 2028</p>
              <p class="edu-card__desc">Currently pursuing my MCA at Rajagiri College of Social Sciences under Mahatma Gandhi University. This is another important chapter in my journey, where I am working towards strengthening my technical foundation and exploring my interests in Artificial Intelligence and Machine Learning.</p>
            </div>
          </li>
          <li class="journey-milestone is-current">
            <span class="journey-node" aria-hidden="true">04</span>
            <div class="edu-card">
              <div class="edu-card__head">
                <h3>CURRENT CHAPTER</h3>
                <span class="journey-badge">MCA Student | Future AI Engineer</span>
              </div>
              <p class="edu-card__desc">Still learning, still exploring and still building the future I dream about.</p>
            </div>
          </li>
        </ol>
      </div>
    `},{num:"02",id:"achievements-recognition",title:"02_Achievements_And_Recognition.txt",sub:"Academic achievements, awards and recognitions.",render:()=>`
      <div class="about-doc">
        <span class="folder-page-eyebrow">02_ACHIEVEMENTS_AND_RECOGNITION.TXT</span>
        <h2 class="folder-page-title">ACHIEVEMENTS &amp; RECOGNITION</h2>
        <p class="folder-page-copy">Every achievement represents effort, learning and a moment that reminds me to keep moving forward.</p>
        <div class="about-doc-cards">
          <div class="edu-card">
            <h3>ACADEMIC ACHIEVEMENTS</h3>
            <ul class="about-doc-list" style="margin-top:8px;">
              <li>Academic Topper with a CGPA of <strong id="cgpaCountVal">9.03</strong> (2023–2024).</li>
              <li>Received recognition and a prize for project presentation and viva voce.</li>
              <li>Received a <strong>Certificate of Merit</strong> for the BCA Project and Viva Voce (2025–2026).</li>
            </ul>
          </div>
          <div class="edu-card">
            <h3>PROJECT RECOGNITION</h3>
            <ul class="about-doc-list" style="margin-top:8px;">
              <li>Secured <strong>3rd place</strong> in a project competition.</li>
            </ul>
          </div>
          <div class="edu-card">
            <h3>TEAM ACHIEVEMENT</h3>
            <ul class="about-doc-list" style="margin-top:8px;">
              <li>Became a <strong>Champion</strong> as part of the Best Team in MPOWER.</li>
            </ul>
          </div>
        </div>
        <p class="folder-page-signoff">These achievements are meaningful milestones in my journey. They remind me that consistency, teamwork and dedication can lead to rewarding experiences.</p>
      </div>
    `},{num:"03",id:"events-workshops",title:"03_Events_And_Workshops.txt",sub:"Workshops, seminars, programmes and special events.",render:()=>`
      <div class="about-doc">
        <span class="folder-page-eyebrow">03_EVENTS_AND_WORKSHOPS.TXT</span>
        <h2 class="folder-page-title">EVENTS &amp; WORKSHOPS</h2>
        <p class="folder-page-copy">Learning happens outside the classroom too.</p>
        <div class="about-doc-cards">
          <div class="edu-card">
            <h3>MPOWER PERSONA ENHANCEMENT WORKSHOP</h3>
            <p class="edu-card__desc">Participated in the MPOWER Persona Enhancement Workshop. The programme gave me opportunities to participate in group activities, explore personal development and work together with other participants.</p>
          </div>
          <div class="edu-card">
            <h3>RESPONSIBLE AI WORKSHOP – TINKERSPACE KOCHI</h3>
            <p class="edu-card__desc">Attended the Responsible AI Workshop at TinkerSpace Kochi, exploring ethical and responsible Artificial Intelligence practices.</p>
          </div>
          <div class="edu-card">
            <h3>TEAM SHVASA</h3>
            <p class="edu-card__desc">Was part of the SHVASA group during the programme. The activities and shared experiences made this a memorable part of my journey.</p>
          </div>
          <div class="edu-card">
            <h3>OTHER EVENTS</h3>
            <p class="edu-card__desc">This section will continue to grow with the seminars, workshops, college programmes and learning events I participate in.</p>
          </div>
        </div>
      </div>
    `},{num:"04",id:"leadership-participation",title:"04_Leadership_And_Participation.txt",sub:"Teamwork, competitions, responsibilities and participation.",render:()=>`
      <div class="about-doc">
        <span class="folder-page-eyebrow">04_LEADERSHIP_AND_PARTICIPATION.TXT</span>
        <h2 class="folder-page-title">LEADERSHIP &amp; PARTICIPATION</h2>
        <p class="folder-page-copy">Some of the most valuable lessons come from working with other people.</p>
        <div class="about-doc-cards">
          <div class="edu-card">
            <h3>TEAMWORK</h3>
            <p class="edu-card__desc">Participated in team-based activities and collaborative experiences during academic and extracurricular programmes.</p>
          </div>
          <div class="edu-card">
            <h3>MPOWER PARTICIPATION</h3>
            <p class="edu-card__desc">Was part of Team SHVASA during the MPOWER Persona Enhancement Workshop.</p>
          </div>
          <div class="edu-card">
            <h3>PROJECT COMPETITION</h3>
            <p class="edu-card__desc">Participated in a project competition and secured third place.</p>
          </div>
          <div class="edu-card">
            <h3>MY LEARNING</h3>
            <p class="edu-card__desc">These experiences helped me appreciate the importance of communication, cooperation, responsibility and working towards a shared goal. I look forward to taking up more responsibilities and exploring leadership opportunities in the future.</p>
          </div>
        </div>
      </div>
    `},{num:"05",id:"important-milestones",title:"05_Important_Milestones.txt",sub:"Significant turning points and personal accomplishments.",render:()=>`
      <div class="folder-page-journey">
        <span class="folder-page-eyebrow">05_IMPORTANT_MILESTONES.TXT</span>
        <h2 class="folder-page-title">IMPORTANT MILESTONES</h2>
        <p class="folder-page-copy">Some moments become turning points. They remind us how much we have grown and how far we have travelled.</p>
        <ol class="folder-timeline">
          <li class="journey-milestone"><span class="journey-node" aria-hidden="true">23</span><div class="edu-card"><p class="edu-card__place">2023</p><p class="edu-card__desc">Started my undergraduate journey in BCA.</p></div></li>
          <li class="journey-milestone"><span class="journey-node" aria-hidden="true">26</span><div class="edu-card"><p class="edu-card__place">2026</p><p class="edu-card__desc">Completed my BCA journey and achieved a CGPA of 9.03.</p></div></li>
          <li class="journey-milestone"><span class="journey-node" aria-hidden="true">26</span><div class="edu-card"><p class="edu-card__place">2026</p><p class="edu-card__desc">Started a new academic chapter by joining MCA at Rajagiri College of Social Sciences.</p></div></li>
          <li class="journey-milestone"><span class="journey-node" aria-hidden="true">26</span><div class="edu-card"><p class="edu-card__place">2026</p><p class="edu-card__desc">Participated in the MPOWER Persona Enhancement Workshop and became part of the Best Team Champion experience.</p></div></li>
          <li class="journey-milestone is-current"><span class="journey-node" aria-hidden="true">26</span><div class="edu-card"><p class="edu-card__place">2026</p><p class="edu-card__desc">Continued exploring technology, building my skills and working towards my future career aspirations.</p></div></li>
        </ol>
        <p class="folder-page-signoff"><strong>THE JOURNEY CONTINUES...</strong> Every milestone is not an ending. It is the beginning of another chapter.</p>
      </div>
    `},{num:"06",id:"memories-moments",title:"06_Memories_And_Moments.txt",sub:"College memories, celebrations, friendships and photographs.",render:()=>`
      <div class="about-doc">
        <span class="folder-page-eyebrow">06_MEMORIES_AND_MOMENTS.TXT</span>
        <h2 class="folder-page-title">MEMORIES &amp; MOMENTS</h2>
        <p class="folder-page-copy">Not every important moment comes with an award or certificate. Some of the best memories are found in the little things. This space is dedicated to the moments I want to remember long after the days have passed.</p>

        <!-- Polaroid Sketchbook -->
        <div class="memories-sketchbook" id="memoriesSketchbook">
          <div class="sketchbook-bar">
            <span class="sketchbook-bar__title">POLAROID SKETCHBOOK</span>
            <div class="sketchbook-bar__nav">
              <button type="button" class="folder-back-btn" id="sketchPrevBtn">&larr; Prev Page</button>
              <span class="sketchbook-bar__page" id="sketchPageLabel">Page 1 / 3</span>
              <button type="button" class="folder-back-btn" id="sketchNextBtn">Next Page &rarr;</button>
            </div>
          </div>

          <div class="sketchbook-spread" id="sketchbookSpread"></div>
        </div>

        <p class="folder-page-signoff">A collection of moments I never want to forget.</p>

        <div class="memory-lightbox" id="memoryLightbox" hidden role="dialog" aria-modal="true" aria-label="Memory photo preview">
          <button type="button" class="desk-win-close memory-lightbox__close" id="memoryLightboxClose" aria-label="Close photo">&times;</button>
          <img src="" alt="" class="memory-lightbox__img" id="memoryLightboxImg" />
          <p class="memory-lightbox__caption" id="memoryLightboxCap"></p>
        </div>
      </div>
    `}];function ga(o,e){return`
    <div class="about-dir">
      <div class="about-dir__head">
        <span class="about-dir__folder-icon" aria-hidden="true">&#128193;</span>
        <span class="about-dir__path">${o}</span>
      </div>
      <div class="about-dir__list" role="list">
        ${e.map(t=>`
          <button type="button" class="about-dir__row" data-about-id="${t.id}">
            <span class="about-dir__num">${t.num}</span>
            <span class="about-dir__meta">
              <strong>${t.title}</strong>
            </span>
            <span class="about-dir__ext">TXT</span>
            <span class="about-dir__arrow" aria-hidden="true">&rsaquo;</span>
          </button>
        `).join("")}
      </div>
    </div>
  `}const Wn=[{id:"about",title:"About Me",dirPath:"ABOUT_ME/",files:ha,render:()=>ga("ABOUT_ME/",ha)},{id:"journey",title:"Journey",dirPath:"MY_JOURNEY_SO_FAR/",files:fa,render:()=>ga("MY_JOURNEY_SO_FAR/",fa)},{id:"toolkit",title:"Toolkit",render:()=>`
      <div class="about-doc">
        <span class="folder-page-eyebrow">03 · MY TOOLKIT</span>
        <h2 class="folder-page-title">MY TOOLKIT</h2>
        <p class="folder-page-copy">Every developer has a set of tools that helps turn ideas into reality. This is mine.</p>
        <p class="folder-page-copy">Over time, I've explored different programming languages, technologies and development tools through my academic learning and personal projects. Not everything here is something I've mastered — some are technologies I've worked with, while others are areas I'm currently exploring.</p>

        <div class="about-doc-grid">
          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>1. Programming Languages</h3><span class="toolkit-tag">Practised</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">Python</span>
              <span class="toolkit-pill">C</span>
              <span class="toolkit-pill">C++</span>
              <span class="toolkit-pill">Java</span>
              <span class="toolkit-pill">SQL</span>
            </div>
          </div>

          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>2. Web Development</h3><span class="toolkit-tag">Practised</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">HTML5</span>
              <span class="toolkit-pill">CSS3</span>
              <span class="toolkit-pill">JavaScript</span>
              <span class="toolkit-pill">PHP</span>
              <span class="toolkit-pill">Responsive Web Design</span>
            </div>
          </div>

          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>3. Database Technologies</h3><span class="toolkit-tag">Practised</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">MySQL</span>
              <span class="toolkit-pill">SQL</span>
              <span class="toolkit-pill">Database Design</span>
              <span class="toolkit-pill">ER Diagrams</span>
              <span class="toolkit-pill">Normalization</span>
              <span class="toolkit-pill">CRUD Operations</span>
              <span class="toolkit-pill">Joins &amp; Subqueries</span>
            </div>
          </div>

          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>4. Developer Tools</h3><span class="toolkit-tag">Familiar With</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">Visual Studio Code</span>
              <span class="toolkit-pill">Git</span>
              <span class="toolkit-pill">GitHub</span>
              <span class="toolkit-pill">XAMPP</span>
              <span class="toolkit-pill">phpMyAdmin</span>
            </div>
          </div>

          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>5. Core Computer Science</h3><span class="toolkit-tag">Familiar With</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">Data Structures (Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, BST)</span>
              <span class="toolkit-pill">Algorithms (Searching, Sorting, BFS, DFS, DP, Prim's &amp; Kruskal's)</span>
              <span class="toolkit-pill">DBMS</span>
              <span class="toolkit-pill">Operating Systems</span>
              <span class="toolkit-pill">Computer Networks</span>
              <span class="toolkit-pill">Computer Graphics (DDA &amp; Bresenham)</span>
            </div>
          </div>

          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>6. Other Technologies</h3><span class="toolkit-tag">Familiar With</span></div>
            <div class="toolkit-pills">
              <span class="toolkit-pill">Power BI</span>
              <span class="toolkit-pill">Linux</span>
              <span class="toolkit-pill">Shell Scripting</span>
              <span class="toolkit-pill">AI Fundamentals</span>
              <span class="toolkit-pill">ML Fundamentals</span>
            </div>
          </div>
        </div>

        <div class="edu-card toolkit-card toolkit-card--learning" style="margin-top:14px;">
          <div class="edu-card__head"><h3>7. Currently Exploring</h3><span class="journey-badge">Currently Learning</span></div>
          <div class="toolkit-pills">
            <span class="toolkit-pill">Advanced Python</span>
            <span class="toolkit-pill">Data Structures &amp; Algorithms</span>
            <span class="toolkit-pill">Artificial Intelligence &amp; Machine Learning</span>
            <span class="toolkit-pill">Mathematics for AI</span>
            <span class="toolkit-pill">Cloud Computing</span>
            <span class="toolkit-pill">AWS</span>
          </div>
        </div>

        <p class="folder-page-signoff">I'm still expanding my toolkit, experimenting with new technologies and learning something new every day.</p>
      </div>
    `},{id:"projects",title:"Projects",render:()=>`
      <div class="folder-page-placeholder-view">
        <span class="folder-page-eyebrow">04 · PROJECTS</span>
        <h2 class="folder-page-title">Selected Work</h2>
        <p class="folder-page-placeholder">[Placeholder: Add your projects (such as SafeRoad and academic work), descriptions, and links here.]</p>
      </div>
    `},{id:"achievements",title:"Achievements",render:()=>`
      <div class="about-doc">
        <span class="folder-page-eyebrow">05 · ACHIEVEMENTS &amp; RECOGNITION</span>
        <h2 class="folder-page-title">ACHIEVEMENTS &amp; RECOGNITION</h2>
        <p class="folder-page-copy">Academic honours, team wins, and professional development milestones from my journey so far.</p>

        <h3 class="about-doc-sub">Academic Achievements &amp; Recognition</h3>
        <div class="about-doc-cards">
          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>Academic Topper</h3><span class="journey-badge">CGPA <span id="achCgpaVal">9.03</span></span></div>
            <p class="edu-card__place">2023 – 2024</p>
            <p class="edu-card__desc">Academic Topper with a CGPA of 9.03 during undergraduate studies.</p>
          </div>
          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>Certificate of Merit</h3><span class="toolkit-tag">2025–2026</span></div>
            <p class="edu-card__place">BCA Project &amp; Viva Voce</p>
            <p class="edu-card__desc">Received a Certificate of Merit for the BCA Project and Viva Voce.</p>
          </div>
          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>Best Team Champions</h3><span class="toolkit-tag">MPOWER</span></div>
            <p class="edu-card__desc">Part of the team that secured the Best Team Champions title at MPOWER.</p>
          </div>
          <div class="edu-card toolkit-card">
            <div class="edu-card__head"><h3>Project Presentation Prize</h3><span class="toolkit-tag">Recognition</span></div>
            <p class="edu-card__desc">Received recognition and a prize for project presentation and viva voce.</p>
          </div>
        </div>

        <h3 class="about-doc-sub">Certifications &amp; Professional Development</h3>
        <div class="edu-card toolkit-card" style="margin-top:8px;">
          <ul class="about-doc-list" style="margin-bottom:0;">
            <li><strong>National Conference Paper Presentation</strong> – NCAICS, DiST (2026).</li>
            <li><strong>R for Big Data Processing and Analytics</strong> – SCMS Value Added Course (2025–2026).</li>
            <li><strong>Data Science, AI and Machine Learning Internship</strong> – Zoople Technologies (2025).</li>
            <li><strong>AI and Digital Skills Peer Learning</strong> – ASAP Kerala (2025).</li>
            <li><strong>Full Stack Web Development</strong> – Verdant IT Solutions (2024).</li>
            <li><strong>Responsible AI Workshop</strong> – TinkerSpace Kochi.</li>
          </ul>
        </div>
      </div>
    `},{id:"contact",title:"Contact",render:()=>`
      <div class="folder-page-placeholder-view">
        <span class="folder-page-eyebrow">06 · CONTACT</span>
        <h2 class="folder-page-title">Get In Touch</h2>
        <p class="folder-page-placeholder">[Placeholder: Add your email, GitHub, LinkedIn, and resume download link here.]</p>
      </div>
    `}];function Yn(o){if(!o)return{open:()=>{},reset:()=>{}};const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=o.querySelector("#desktopStage"),i=o.querySelector("#desktopClock"),r=o.querySelector("#desktopFolderSandra"),a=o.querySelector("#folderPeeker"),s=o.querySelector("#folderPeekerPupils"),n=o.querySelector("#folderPeekerArm"),l=o.querySelector("#folderPeekBubble"),c=o.querySelector("#folderPeekSparkles"),d=o.querySelector("#sandraWindow"),p=o.querySelector("#windowPrevBtn"),h=o.querySelector("#windowPeeker"),f=o.querySelector("#sandraFoldersGrid"),m=Array.from(o.querySelectorAll(".folder-tile")),u=o.querySelector("#folderDetailView"),v=o.querySelector("#folderDetailSheet"),g=o.querySelector("#folderDetailBody"),x=o.querySelector("#folderBackBtn");let S=null,k=null,y=null,P=null,T=!1,C=!1;function _(){if(!(!a||!r)){if(y&&y.kill(),a.classList.remove("is-giggling"),e){w.set(a,{y:0}),w.set(l,{opacity:1,scale:1});return}w.set(a,{y:82}),w.set(s,{x:0}),w.set(n,{rotation:0,transformOrigin:"56px 57px"}),w.set(l,{opacity:0,scale:.85,y:6}),w.set(c,{opacity:0,y:6,scale:.7}),y=w.timeline({repeat:-1,repeatDelay:4}),y.to(r,{rotation:-4,duration:.08,ease:"power1.inOut"}).to(r,{rotation:4,duration:.09,ease:"power1.inOut"}).to(r,{rotation:-2,duration:.08,ease:"power1.inOut"}).to(r,{rotation:0,duration:.08,ease:"power1.out"}).to(a,{y:36,duration:.32,ease:"power2.out"}).to(s,{x:-2.4,duration:.22,ease:"power1.inOut"}).to(s,{x:2.4,duration:.28,ease:"power1.inOut"}).to(s,{x:0,duration:.16,ease:"power1.out"}).to(a,{y:0,duration:.36,ease:"back.out(1.9)"}).to(l,{opacity:1,scale:1,y:0,duration:.26,ease:"back.out(1.5)"},"<").to(n,{rotation:18,duration:.16,ease:"sine.inOut"}).to(n,{rotation:-12,duration:.16,ease:"sine.inOut"}).to(n,{rotation:18,duration:.16,ease:"sine.inOut"}).to(n,{rotation:0,duration:.16,ease:"sine.out"}).add(()=>a.classList.add("is-giggling")).to(a,{y:-4,duration:.1,repeat:3,yoyo:!0,ease:"sine.inOut"}).to(l,{opacity:0,scale:.85,duration:.18},"<").to(a,{y:82,duration:.22,ease:"power2.in"}).add(()=>a.classList.remove("is-giggling")).to(r,{rotation:-4,duration:.08,ease:"power1.inOut"}).to(r,{rotation:4,duration:.08,ease:"power1.inOut"}).to(r,{rotation:0,duration:.08,ease:"power1.out"})}}function E(){T||e||!a||(y&&y.pause(),a.classList.remove("is-giggling"),w.to(a,{y:0,duration:.28,ease:"back.out(1.6)"}),w.to(s,{x:0,duration:.15}),w.to(l,{opacity:1,scale:1,y:0,duration:.22}),P&&P.kill(),P=w.fromTo(n,{rotation:-10,transformOrigin:"56px 57px"},{rotation:18,duration:.24,repeat:-1,yoyo:!0,ease:"sine.inOut"}))}function B(){T||e||(P&&(P.kill(),P=null),w.set(n,{rotation:0}),_())}function $(){if(!i)return;const b=new Date;i.textContent=b.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}function V(){!u||!f||(u.hidden=!0,f.hidden=!1,h&&(h.hidden=!1),e||w.fromTo(m,{scale:.88,y:12,opacity:0},{scale:1,y:0,opacity:1,duration:.34,stagger:.05,ease:"back.out(1.4)"}))}function j(b){if(!(e||!g)){if(b==="who-i-am"){const M=g.querySelector(".folder-page-about__media"),I=g.querySelectorAll(".folder-page-about__body > *");M&&w.fromTo(M,{x:-28,opacity:0,scale:.94},{x:0,opacity:1,scale:1,duration:.5,ease:"power3.out"}),I.length&&w.fromTo(I,{y:14,opacity:0},{y:0,opacity:1,duration:.36,stagger:.06,delay:.1,ease:"power2.out"})}else if(b==="personality"){const M=g.querySelectorAll(".edu-card");M.length&&w.fromTo(M,{rotateX:-24,y:18,opacity:0},{rotateX:0,y:0,opacity:1,duration:.48,stagger:.09,ease:"back.out(1.4)"})}else if(b==="interests"){const M=g.querySelectorAll(".edu-card");M.length&&w.fromTo(M,{scale:.78,rotation:I=>I%2===0?-3:3,opacity:0},{scale:1,rotation:0,opacity:1,duration:.42,stagger:.07,ease:"back.out(1.6)"})}else if(b==="drives"){const M=g.querySelectorAll(".edu-card");M.length&&w.fromTo(M,{x:-26,opacity:0},{x:0,opacity:1,duration:.38,stagger:.09,ease:"power3.out"})}else if(b!=="strengths"){if(b==="dreams"){const M=g.querySelector(".dream-card--pro"),I=g.querySelector(".dream-card--personal"),z=g.querySelector(".dream-card--life"),D=g.querySelector("#aiEngineerHighlight"),R=g.querySelector("#dreamsClosingWrap"),N=w.timeline({onComplete:()=>{[M,I,z].filter(Boolean).forEach(H=>w.set(H,{clearProps:"all"})),D&&D.classList.add("is-drawn"),R&&R.classList.add("is-shown")}});M&&N.fromTo(M,{x:-36,opacity:0},{x:0,opacity:1,duration:.44,ease:"power3.out"},0),I&&N.fromTo(I,{x:36,opacity:0},{x:0,opacity:1,duration:.44,ease:"power3.out"},.08),z&&N.fromTo(z,{y:28,opacity:0},{y:0,opacity:1,duration:.44,ease:"power3.out"},.16)}else if(b==="fun-facts"){const M=g.querySelectorAll(".funfact-card");M.length&&w.fromTo(M,{y:18,scale:.94,opacity:0},{y:0,scale:1,opacity:1,duration:.4,stagger:.06,ease:"back.out(1.4)",onComplete:()=>w.set(M,{clearProps:"all"})})}else if(b==="academic-timeline"||b==="important-milestones"){const M=g.querySelectorAll(".journey-milestone");M.length&&w.fromTo(M,{x:-18,opacity:0},{x:0,opacity:1,duration:.38,stagger:.09,ease:"power2.out"})}else if(b==="achievements-recognition"){const M=g.querySelectorAll(".edu-card"),I=g.querySelector("#cgpaCountVal");if(M.length&&w.fromTo(M,{rotateX:-20,y:18,opacity:0},{rotateX:0,y:0,opacity:1,duration:.48,stagger:.12,ease:"back.out(1.4)"}),I){const z={v:0};w.to(z,{v:9.03,duration:1,delay:.22,ease:"power2.out",onUpdate:()=>{I.textContent=z.v.toFixed(2)}})}}else if(b==="events-workshops"||b==="memories-moments"){const M=g.querySelectorAll(".edu-card");M.length&&w.fromTo(M,{scale:.84,rotation:I=>I%2===0?-2.5:2.5,opacity:0},{scale:1,rotation:0,opacity:1,duration:.42,stagger:.08,ease:"back.out(1.5)"})}else if(b==="leadership-participation"){const M=g.querySelectorAll(".edu-card");M.length&&w.fromTo(M,{x:-24,opacity:0},{x:0,opacity:1,duration:.38,stagger:.08,ease:"power3.out"})}else if(b==="motto"){const M=g.querySelectorAll(".about-motto-card");M.length&&w.fromTo(M,{scale:.9,y:18,opacity:0},{scale:1,y:0,opacity:1,duration:.5,stagger:.14,ease:"back.out(1.4)"})}}}}function G(b,M){var N,H,U,K;const I=b.files.findIndex(xe=>xe.id===M),z=b.files[I];if(!z||!g)return;const D=I>0?b.files[I-1]:null,R=I<b.files.length-1?b.files[I+1]:null;if(g.innerHTML=`
      <div class="about-doc-nav">
        <button type="button" class="folder-back-btn about-back-dir" id="aboutBackDirBtn" data-back-folder="${b.id}">&larr; Back to ${b.dirPath}</button>
        <div class="about-doc-pager">
          ${D?`<button type="button" class="folder-back-btn" data-about-id="${D.id}">&larr; ${D.num}</button>`:""}
          ${R?`<button type="button" class="folder-back-btn" data-about-id="${R.id}">${R.num} &rarr;</button>`:""}
        </div>
      </div>
      ${z.render()}
    `,(N=g.querySelector("#aboutBackDirBtn"))==null||N.addEventListener("click",()=>L(b.id)),g.querySelectorAll("[data-about-id]").forEach(xe=>{xe.addEventListener("click",()=>G(b,xe.dataset.aboutId))}),u.scrollTop=0,M==="who-i-am"&&ye(),M==="personality"&&te(),M==="strengths"&&W(),M==="dreams"&&e&&((H=g.querySelector("#aiEngineerHighlight"))==null||H.classList.add("is-drawn"),(U=g.querySelector("#dreamsClosingWrap"))==null||U.classList.add("is-shown")),M==="memories-moments"&&Q(),M==="interests"){const xe=Array.from(g.querySelectorAll(".interest-card"));xe.forEach(A=>{A.addEventListener("click",()=>{xe.forEach(X=>X.classList.toggle("is-active",X===A))})})}j(M),(K=g.querySelector("#aboutBackDirBtn"))==null||K.focus({preventScroll:!0})}function W(){const b=g.querySelector("#strengthsTitle"),M=g.querySelector("#strengthsGrid"),I=Array.from(g.querySelectorAll(".strength-card")),z=g.querySelector("#strengthsQuoteCard");if(!M||!I.length)return;function D(U){M.classList.add("has-active"),I.forEach(K=>K.classList.toggle("is-active",K===U))}function R(){M.classList.remove("has-active"),I.forEach(U=>U.classList.remove("is-active"))}if(I.forEach(U=>{U.addEventListener("pointerenter",()=>D(U)),U.addEventListener("focus",()=>D(U)),U.addEventListener("click",()=>D(U))}),M.addEventListener("pointerleave",R),e||C){z&&z.classList.add("is-drawn");return}C=!0;const N="MY STRENGTHS";b&&(b.textContent=""),w.set(I,{rotateX:-28,y:20,opacity:0,transformOrigin:"50% 100%"});const H=w.timeline();if(b){const U={n:0};H.to(U,{n:N.length,duration:.45,ease:"none",onUpdate:()=>{b.textContent=N.slice(0,Math.round(U.n))}})}H.to(I,{rotateX:0,y:0,opacity:1,duration:.45,stagger:.08,ease:"back.out(1.4)",onStart:function(){I.forEach(U=>U.classList.add("is-flip-glow"))},onComplete:()=>{I.forEach(U=>U.classList.remove("is-flip-glow")),w.set(I,{clearProps:"all"})}}).add(()=>{z&&z.classList.add("is-drawn")})}function Q(){const b=g.querySelector("#sketchbookSpread"),M=g.querySelector("#sketchPrevBtn"),I=g.querySelector("#sketchNextBtn"),z=g.querySelector("#sketchPageLabel"),D=g.querySelector("#memoryLightbox"),R=g.querySelector("#memoryLightboxImg"),N=g.querySelector("#memoryLightboxCap"),H=g.querySelector("#memoryLightboxClose");if(!b)return;const U=[{src:"./images/memories/memory-01.jpg",cap:"Comfort zones ♡",tilt:-2.5},{src:"./images/memories/memory-02.jpg",cap:"Celebration smiles",tilt:2.2},{src:"./images/memories/memory-03.jpg",cap:"Chai & conversations",tilt:-1.8},{src:"./images/memories/memory-04.jpg",cap:"Campus days",tilt:2.6},{src:"./images/memories/memory-05.jpg",cap:"Sunny afternoons",tilt:-2.2},{src:"./images/memories/memory-06.jpg",cap:"Farewell & forever",tilt:1.9},{src:"./images/memories/memory-07.jpg",cap:"Best friends",tilt:-2.4},{src:"./images/memories/memory-08.jpg",cap:"All smiles",tilt:2.3},{src:"./images/memories/memory-09.jpg",cap:"MPOWER · Team SHVASA",tilt:-1.6},{src:"./images/memories/memory-10.jpg",cap:"Little moments",tilt:2.4},{src:"./images/memories/memory-11.jpg",cap:"Café laughs",tilt:-2.1},{src:"./images/memories/memory-12.jpg",cap:"Rajagiri memories",tilt:1.8}],K=4,xe=Math.ceil(U.length/K);let A=0;function X(){const ie=U.slice(A*K,A*K+K),ce=ie.slice(0,2),Ye=ie.slice(2,4),at=we=>`
        <button type="button" class="polaroid-card" data-photo-src="${we.src}" data-photo-cap="${we.cap}" style="--tilt:${we.tilt}deg;">
          <span class="polaroid-tape" aria-hidden="true"></span>
          <span class="polaroid-frame">
            <img src="${we.src}" alt="${we.cap}" loading="lazy" />
          </span>
          <span class="polaroid-cap">${we.cap}</span>
        </button>
      `;b.innerHTML=`
        <div class="sketchbook-leaf sketchbook-leaf--left">${ce.map(at).join("")}</div>
        <div class="sketchbook-gutter" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
        <div class="sketchbook-leaf sketchbook-leaf--right">${Ye.map(at).join("")}</div>
      `,z&&(z.textContent=`Page ${A+1} / ${xe}`),M&&(M.disabled=A===0),I&&(I.disabled=A===xe-1),b.querySelectorAll(".polaroid-card").forEach(we=>{we.addEventListener("click",()=>{!D||!R||!N||(R.src=we.dataset.photoSrc,R.alt=we.dataset.photoCap,N.textContent=we.dataset.photoCap,D.hidden=!1,H==null||H.focus({preventScroll:!0}))})}),e||w.fromTo(b.querySelectorAll(".polaroid-card"),{y:14,opacity:0,scale:.94},{y:0,opacity:1,scale:1,duration:.36,stagger:.06,ease:"back.out(1.4)"})}M==null||M.addEventListener("click",()=>{A>0&&(A-=1,X())}),I==null||I.addEventListener("click",()=>{A<xe-1&&(A+=1,X())}),H==null||H.addEventListener("click",()=>{D&&(D.hidden=!0)}),D==null||D.addEventListener("click",ie=>{ie.target===D&&(D.hidden=!0)}),X()}function te(){const b=Array.from(g.querySelectorAll(".personality-card")),M=g.querySelector("#personalityReactor"),I=g.querySelector("#reactorProp"),z=g.querySelector("#personalityClosing");if(!b.length||!M||!I)return;const D={curious:'<svg viewBox="0 0 28 28"><circle cx="12" cy="12" r="6.5"/><path d="M17,17 L24,24"/></svg>',creative:'<svg viewBox="0 0 28 28"><path d="M10,20 L18,20 M14,5 A6,6 0 0,0 10,17 L18,17 A6,6 0 0,0 14,5 Z"/></svg>',determined:'<svg viewBox="0 0 28 28"><path d="M5,23 L13,10 L19,18 L23,14 L26,23 Z"/></svg>',thoughtful:'<svg viewBox="0 0 28 28"><path d="M14,24 C14,24 5,18 5,11 A5,5 0 0,1 14,8.5 A5,5 0 0,1 23,11 C23,18 14,24 14,24 Z"/></svg>',dreamer:'<svg viewBox="0 0 28 28"><path d="M7,20 L21,20 A4,4 0 0,0 21,12 A5.5,5.5 0 0,0 11,10.5 A4.5,4.5 0 0,0 7,20 Z"/></svg>',growing:'<svg viewBox="0 0 28 28"><path d="M14,24 L14,11 M14,17 C9,17 6,14 7,9 C12,9 14,12 14,17 Z M14,14 C19,14 22,11 21,6 C16,6 14,9 14,14 Z"/></svg>'};function R(N){const H=N.dataset.trait||"idle";b.forEach(U=>U.classList.toggle("is-active",U===N)),M.dataset.reaction=H,I.innerHTML=D[H]||""}if(b.forEach(N=>{N.addEventListener("pointerenter",()=>R(N)),N.addEventListener("focus",()=>R(N)),N.addEventListener("click",()=>R(N))}),z)if(e||!("IntersectionObserver"in window))z.classList.add("is-drawn");else{const N=new IntersectionObserver(H=>{H.some(U=>U.isIntersecting)&&(z.classList.add("is-drawn"),N.disconnect())},{root:u,threshold:.2});N.observe(z)}}function ye(){const b=g.querySelector("#aboutCompare"),M=g.querySelector("#aboutCompareOverlay"),I=g.querySelector("#aboutCompareDivider"),z=g.querySelector("#aboutTagLeft"),D=g.querySelector("#aboutTagRight");if(!b||!M||!I)return;let R=50,N=!1;function H(K){R=Math.max(0,Math.min(100,K)),M.style.clipPath=`inset(0 ${100-R}% 0 0)`,I.style.left=`${R}%`,I.setAttribute("aria-valuenow",String(Math.round(R))),z&&(z.style.opacity=R<20?"0":"1"),D&&(D.style.opacity=R>80?"0":"1")}function U(K){const xe=b.getBoundingClientRect();xe.width&&H((K-xe.left)/xe.width*100)}H(50),b.addEventListener("pointerdown",K=>{N=!0,b.setPointerCapture(K.pointerId),U(K.clientX)}),b.addEventListener("pointermove",K=>{N&&U(K.clientX)}),b.addEventListener("pointerup",()=>{N=!1}),b.addEventListener("pointercancel",()=>{N=!1}),I.addEventListener("keydown",K=>{K.key==="ArrowLeft"?(K.preventDefault(),K.stopPropagation(),H(R-8)):K.key==="ArrowRight"&&(K.preventDefault(),K.stopPropagation(),H(R+8))})}function L(b){const M=Wn.find(I=>I.id===b);if(!(!M||!u||!g||!f)){if(g.innerHTML=M.render(),f.hidden=!0,h&&(h.hidden=!0),u.hidden=!1,u.scrollTop=0,M.files){const I=Array.from(g.querySelectorAll("[data-about-id]"));I.forEach(z=>{z.addEventListener("click",()=>G(M,z.dataset.aboutId))}),!e&&I.length&&w.fromTo(I,{x:-18,opacity:0},{x:0,opacity:1,duration:.34,stagger:.05,delay:.14,ease:"power2.out"}),setTimeout(()=>{var z;return(z=I[0])==null?void 0:z.focus({preventScroll:!0})},50)}if(!e&&v){w.fromTo(v,{y:26,scaleY:.25,scaleX:.82,opacity:0,transformOrigin:"50% 0%"},{y:0,scaleY:1,scaleX:1,opacity:1,duration:.44,ease:"power3.out"});const I=v.querySelectorAll(".toolkit-card");I.length&&w.fromTo(I,{y:18,opacity:0,scale:.94},{y:0,opacity:1,scale:1,duration:.4,stagger:.06,delay:.14,ease:"back.out(1.4)"});const z=v.querySelector("#achCgpaVal");if(z){const D={v:0};w.to(D,{v:9.03,duration:1,delay:.22,ease:"power2.out",onUpdate:()=>{z.textContent=D.v.toFixed(2)}})}}M.files||x==null||x.focus({preventScroll:!0})}}function O(){if(!(T||!r||!d||!t)){if(T=!0,e){t.hidden=!0,d.hidden=!1,f.hidden=!1,u.hidden=!0,T=!1;return}y&&(y.kill(),y=null),P&&(P.kill(),P=null),r.classList.add("is-opening"),w.set(d,{scale:.22,opacity:0,transformOrigin:"50% 50%"}),w.set(h,{x:80,opacity:0}),w.set(m,{scale:.55,y:24,opacity:0}),k=w.timeline({onComplete:()=>{k=null,T=!1}}),k.to(l,{opacity:0,duration:.12},0).to(a,{y:-18,duration:.22,ease:"back.out(2)"},0).to(c,{opacity:1,y:-10,scale:1.15,duration:.24,ease:"power2.out"},0).to(a,{y:4,duration:.18,ease:"power2.in"},.24).to(c,{opacity:0,duration:.18},.28).to(r,{rotation:-7,duration:.08,ease:"power1.inOut"}).to(r,{rotation:7,duration:.09,ease:"power1.inOut"}).to(r,{rotation:-5,duration:.08,ease:"power1.inOut"}).to(r,{rotation:0,scale:1.18,duration:.34,ease:"power2.out"}).add(()=>{t.hidden=!0,d.hidden=!1,f.hidden=!1,u.hidden=!0}).to(d,{scale:1,opacity:1,duration:.48,ease:"back.out(1.25)"}).to(h,{x:0,opacity:1,duration:.42,ease:"back.out(1.5)"},"-=0.12").to(m,{scale:1,y:0,opacity:1,duration:.38,stagger:.08,ease:"back.out(1.6)"},"-=0.1")}}function F(){k&&(k.kill(),k=null),T=!1,r&&(r.classList.remove("is-opening"),w.set(r,{clearProps:"transform,opacity"})),d&&(d.hidden=!0,w.set(d,{clearProps:"all"})),u&&(u.hidden=!0),f&&(f.hidden=!1),h&&(h.hidden=!1),t&&(t.hidden=!1),_()}r==null||r.addEventListener("click",O),r==null||r.addEventListener("pointerenter",E),r==null||r.addEventListener("pointerleave",B),r==null||r.addEventListener("focus",E),r==null||r.addEventListener("blur",B),p==null||p.addEventListener("click",F),m.forEach(b=>{b.addEventListener("click",()=>L(b.dataset.folderId))}),x==null||x.addEventListener("click",V),o.addEventListener("keydown",b=>{var M,I;if(!(!d||d.hidden)){if(u&&!u.hidden){const z=Array.from(g.querySelectorAll(".about-dir__row")),D=g.querySelector("#aboutBackDirBtn");if(b.key==="Escape"||b.key==="Backspace"){b.preventDefault(),b.stopPropagation(),D?L(D.dataset.backFolder||"about"):V();return}if(z.length){const R=z.indexOf(document.activeElement);if(b.key==="ArrowDown"||b.key==="ArrowUp"){b.preventDefault();const N=b.key==="ArrowDown"?1:-1,H=R===-1?0:(R+N+z.length)%z.length;z[H].focus({preventScroll:!0}),z[H].scrollIntoView({block:"nearest",behavior:e?"auto":"smooth"})}return}if(b.key==="ArrowDown"||b.key==="ArrowUp"){b.preventDefault();const R=b.key==="ArrowDown"?120:-120;u.scrollBy({top:R,behavior:e?"auto":"smooth"})}else if(b.key==="ArrowLeft"||b.key==="ArrowRight"){const R=Array.from(g.querySelectorAll(".about-doc-pager [data-about-id]"));if(R.length){const N=b.key==="ArrowLeft"?R.find(H=>H.textContent.includes("←")):R.find(H=>H.textContent.includes("→"));N&&(b.preventDefault(),N.click())}}return}if(b.key==="Escape"||b.key==="Backspace"){b.preventDefault(),b.stopPropagation(),F();return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(b.key)){b.preventDefault();const z=m.indexOf(document.activeElement);if(z===-1){(M=m[0])==null||M.focus({preventScroll:!0});return}const D=window.innerWidth<=820?2:3;let R=z;b.key==="ArrowRight"&&(R=(z+1)%m.length),b.key==="ArrowLeft"&&(R=(z-1+m.length)%m.length),b.key==="ArrowDown"&&(R=(z+D)%m.length),b.key==="ArrowUp"&&(R=(z-D+m.length)%m.length),(I=m[R])==null||I.focus({preventScroll:!0})}}});function ge(){if(se(),o.hidden=!1,t.hidden=!1,$(),S=setInterval($,1e3),e){_();return}w.fromTo(o,{opacity:0},{opacity:1,duration:.4,ease:"power2.out"}),w.fromTo(r,{scale:.78,y:18,opacity:0},{scale:1,y:0,opacity:1,duration:.45,delay:.12,ease:"back.out(1.5)",onComplete:_})}function se(){k&&(k.kill(),k=null),y&&(y.kill(),y=null),P&&(P.kill(),P=null),S&&(clearInterval(S),S=null),T=!1,r&&(r.classList.remove("is-opening"),w.set(r,{clearProps:"all"})),d&&(d.hidden=!0,w.set(d,{clearProps:"all"})),h&&(h.hidden=!1,w.set(h,{clearProps:"all"})),m.forEach(b=>w.set(b,{clearProps:"all"})),f&&(f.hidden=!1),u&&(u.hidden=!0),t&&(t.hidden=!1),w.set(o,{clearProps:"all"}),o.hidden=!0}return{open:ge,reset:se}}const Hn={about:{kicker:"PICTURE FRAME · ABOUT ME",title:"Hello, I’m Sandra!",html:`
      <div class="cozy-about-grid cozy-about-grid--photo">
        <div class="cozy-compare-wrap">
          <div
            class="cozy-compare"
            role="slider"
            tabindex="0"
            aria-label="Slide to compare original photo and sketched portrait"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow="50"
          >
            <img src="./images/me-sketch.png" alt="Sketched portrait of Sandra" class="cozy-compare__img cozy-compare__img--sketch" />
            <div class="cozy-compare__reveal">
              <img src="./images/me.jpg" alt="Original photo of Sandra" class="cozy-compare__img cozy-compare__img--orig" />
            </div>
            <span class="cozy-compare__tag cozy-compare__tag--left">ORIGINAL</span>
            <span class="cozy-compare__tag cozy-compare__tag--right">SKETCH</span>
            <div class="cozy-compare__divider" aria-hidden="true">
              <span class="cozy-compare__handle">&#8596;</span>
            </div>
          </div>
          <p class="cozy-compare__caption">Use the slider handle or &larr; &rarr; keys to compare Original &amp; Sketch</p>
        </div>

        <div class="cozy-about-copy">
          <p>
            I&rsquo;m an MCA student with a background in Computer Applications and a growing passion for technology, software development and Artificial Intelligence.
          </p>
          <p>
            My journey into technology started with curiosity about how applications work and how technology can turn ideas into practical solutions. During my undergraduate studies, I explored programming, web development, databases and various areas of computer science.
          </p>
          <p>
            I&rsquo;ve had the opportunity to work on academic and personal projects, gain exposure through professional training and participate in technical activities that have helped me grow both personally and professionally.
          </p>
          <p>
            I&rsquo;m someone who enjoys learning new things, exploring creative ideas and challenging myself to step outside my comfort zone. Currently, I&rsquo;m strengthening my programming skills and exploring the exciting possibilities of Artificial Intelligence and Machine Learning.
          </p>
          <p>
            My goal is to become an AI Engineer and contribute to building intelligent solutions that make a meaningful difference.
          </p>
          <p><strong>Still learning, always growing, and excited about what&rsquo;s ahead.</strong></p>
        </div>
      </div>
    `},education:{kicker:"03 · STUDY DESK",title:"Education",html:`
      <div class="cozy-timeline">
        <div class="cozy-timeline__item">
          <span class="cozy-timeline__year">2026 &ndash; 2028 (Expected) &middot; Currently Pursuing</span>
          <h4>Master of Computer Applications (MCA)</h4>
          <p class="cozy-timeline__place">Rajagiri College of Social Sciences &middot; MG University</p>
        </div>
        <div class="cozy-timeline__item">
          <span class="cozy-timeline__year">2023 &ndash; 2026</span>
          <h4>Bachelor of Computer Applications (BCA)</h4>
          <p class="cozy-timeline__place">SCMS School of Technology and Management</p>
          <p class="cozy-timeline__meta"><strong>Academic Recognition:</strong> Academic Topper with a CGPA of <strong>9.03</strong> (2023&ndash;2024)</p>
        </div>
      </div>
    `},skills:{kicker:"04 · BOOKSHELF",title:"Technical Toolkit",html:`
      <div class="cozy-skills-list">
        <div class="cozy-skill-group">
          <h4>Programming</h4>
          <div class="cozy-tag-row">
            <span class="cozy-tag">Python</span>
            <span class="cozy-tag">Java</span>
            <span class="cozy-tag">C</span>
            <span class="cozy-tag">C++</span>
            <span class="cozy-tag">JavaScript</span>
            <span class="cozy-tag">PHP</span>
          </div>
        </div>
        <div class="cozy-skill-group">
          <h4>Frontend &amp; Backend</h4>
          <div class="cozy-tag-row">
            <span class="cozy-tag">HTML5</span>
            <span class="cozy-tag">CSS3</span>
            <span class="cozy-tag">JavaScript</span>
            <span class="cozy-tag">PHP</span>
            <span class="cozy-tag">Node.js</span>
            <span class="cozy-tag">Express.js</span>
          </div>
        </div>
        <div class="cozy-skill-group">
          <h4>Database &amp; AI / Data Science</h4>
          <div class="cozy-tag-row">
            <span class="cozy-tag">MySQL</span>
            <span class="cozy-tag">SQL</span>
            <span class="cozy-tag">Artificial Intelligence</span>
            <span class="cozy-tag">Machine Learning</span>
            <span class="cozy-tag">Data Science Fundamentals</span>
          </div>
        </div>
        <div class="cozy-skill-group">
          <h4>Tools &amp; Core CS</h4>
          <div class="cozy-tag-row">
            <span class="cozy-tag">Git</span>
            <span class="cozy-tag">GitHub</span>
            <span class="cozy-tag">VS Code</span>
            <span class="cozy-tag">XAMPP</span>
            <span class="cozy-tag">DSA</span>
            <span class="cozy-tag">OOP</span>
            <span class="cozy-tag">DBMS</span>
            <span class="cozy-tag">OS</span>
            <span class="cozy-tag">Computer Networks</span>
          </div>
        </div>
        <div class="cozy-info-card">
          <h4>Currently Exploring</h4>
          <p>Advanced AI concepts, Machine Learning, data analytics and intelligent application development.</p>
        </div>
      </div>
    `},projects:{kicker:"05 · PINBOARD",title:"Projects — Things I’ve Built",html:`
      <p class="cozy-panel__intro">
        I enjoy transforming ideas into practical applications that solve real-world problems.
      </p>
      <div class="cozy-cards-grid cozy-cards-grid--projects">
        <article class="cozy-card">
          <img src="./images/project-saferoad.jpg" alt="SafeRoad AI-Powered Road Safety Application UI" class="cozy-card__img" />
          <h3 class="cozy-card__title">SafeRoad</h3>
          <p class="cozy-card__desc"><strong>Individual Project &middot; AI-Powered Road Safety Application</strong><br />Identifies potholes and analyses road conditions to support safer road travel.</p>
          <ul class="cozy-project-meta">
            <li><strong>Features:</strong> Image-based pothole detection, AI road risk classification (Low/Medium/High/Severe), GPS location, heatmap visualisation, public hazard reporting.</li>
            <li><strong>My Role:</strong> Individual developer.</li>
          </ul>
          <div class="cozy-tag-row">
            <span class="cozy-tag">React Native</span>
            <span class="cozy-tag">JavaScript</span>
            <span class="cozy-tag">Node.js</span>
            <span class="cozy-tag">Express.js</span>
            <span class="cozy-tag">MySQL</span>
            <span class="cozy-tag">TensorFlow</span>
            <span class="cozy-tag">Gemini API</span>
          </div>
          <a class="cozy-action-btn" href="https://github.com/SandraLukose/saferoad" target="_blank" rel="noreferrer">GitHub Repository &#8599;</a>
        </article>

        <article class="cozy-card">
          <img src="./images/project-notezy.jpg" alt="Notezy Web-Based Note Management Application UI" class="cozy-card__img" />
          <h3 class="cozy-card__title">Notezy</h3>
          <p class="cozy-card__desc"><strong>Academic Project &middot; Web-Based Note Management Application</strong><br />Helps users create, organise and manage their personal notes in one place.</p>
          <ul class="cozy-project-meta">
            <li><strong>Features:</strong> Create, edit, save and delete notes; organise personal information; database-backed persistent storage.</li>
            <li><strong>My Role:</strong> Academic project development.</li>
          </ul>
          <div class="cozy-tag-row">
            <span class="cozy-tag">HTML</span>
            <span class="cozy-tag">CSS</span>
            <span class="cozy-tag">JavaScript</span>
            <span class="cozy-tag">PHP</span>
            <span class="cozy-tag">MySQL</span>
          </div>
          <a class="cozy-action-btn" href="https://github.com/SandraLukose/notezy" target="_blank" rel="noreferrer">GitHub Repository &#8599;</a>
        </article>
      </div>
    `},achievements:{kicker:"06 · TROPHY SHELF",title:"Academic Achievements",html:`
      <div class="cozy-stack">
        <div class="cozy-award-row">
          <span class="cozy-award-icon" aria-hidden="true">&#9733;</span>
          <div>
            <h4>Academic Topper</h4>
            <p>CGPA 9.03 &middot; 2023&ndash;2024</p>
          </div>
        </div>
        <div class="cozy-award-row">
          <span class="cozy-award-icon" aria-hidden="true">&#9733;</span>
          <div>
            <h4>Project Presentation &amp; Viva Voce Recognition</h4>
            <p>Received recognition and a prize.</p>
          </div>
        </div>
        <div class="cozy-award-row">
          <span class="cozy-award-icon" aria-hidden="true">&#9733;</span>
          <div>
            <h4>MPOWER &ndash; Best Team Champions</h4>
            <p>Part of the winning team.</p>
          </div>
        </div>
      </div>
    `},certifications:{kicker:"07 · CERTIFICATE WALL",title:"Certifications & Development",html:`
      <p class="cozy-panel__intro">
        Every new skill adds to the journey. Credentials and professional development activities from my resume.
      </p>
      <div class="cozy-cards-grid">
        <article class="cozy-card">
          <img src="./images/certs/cert-fullstack-verdant.jpg" alt="Full Stack Web Development Certificate - Verdant IT Solutions" class="cozy-card__img" />
          <h3 class="cozy-card__title">Full Stack Web Development</h3>
          <p class="cozy-card__desc">Verdant IT Solutions &middot; Dec 2024</p>
          <p class="cozy-card__desc">Training in frontend and backend development (02-12-2024 to 11-12-2024).</p>
          <a class="cozy-action-btn" href="./images/certs/cert-fullstack-verdant.jpg" target="_blank" rel="noreferrer">View Certificate &#8599;</a>
        </article>
        <article class="cozy-card">
          <iframe
            src="./images/certs/cert-r-bigdata-scms.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH"
            title="R for Big Data Processing and Analytics Certificate - SCMS"
            class="cozy-card__img"
          ></iframe>
          <h3 class="cozy-card__title">R for Big Data Processing &amp; Analytics</h3>
          <p class="cozy-card__desc">SCMS Value Added Course &middot; 2025&ndash;2026 (22 Apr 2026)</p>
          <a class="cozy-action-btn" href="./images/certs/cert-r-bigdata-scms.pdf" target="_blank" rel="noreferrer">View Certificate (PDF) &#8599;</a>
        </article>
        <article class="cozy-card">
          <img src="./images/certs/cert-zoople-aiml.jpg" alt="Data Science, AI & Machine Learning Internship Certificate - Zoople Technologies" class="cozy-card__img" />
          <h3 class="cozy-card__title">Data Science, AI &amp; Machine Learning</h3>
          <p class="cozy-card__desc">Zoople Technologies &middot; May&ndash;Jun 2025</p>
          <p class="cozy-card__desc">Internship in Data Science, AI &amp; ML (05 May 2025 to 05 June 2025).</p>
          <a class="cozy-action-btn" href="./images/certs/cert-zoople-aiml.jpg" target="_blank" rel="noreferrer">View Certificate &#8599;</a>
        </article>
        <article class="cozy-card">
          <img src="./images/certs/cert-asap-peer-learning.jpg" alt="AI & Digital Skills Peer Learning Certificate - ASAP Kerala" class="cozy-card__img" />
          <h3 class="cozy-card__title">AI &amp; Digital Skills Peer Learning</h3>
          <p class="cozy-card__desc">ASAP Kerala &middot; World Youth Skills Day 2025</p>
          <p class="cozy-card__desc">Batch Mentor &ndash; CIRCLE CAMPAIGN peer-learning session.</p>
          <a class="cozy-action-btn" href="./images/certs/cert-asap-peer-learning.jpg" target="_blank" rel="noreferrer">View Certificate &#8599;</a>
        </article>
        <article class="cozy-card">
          <img src="./images/certs/cert-ncaics-2026.jpg" alt="National Conference Paper Presentation Certificate - NCAICS DiST 2026" class="cozy-card__img" />
          <h3 class="cozy-card__title">National Conference Paper Presentation</h3>
          <p class="cozy-card__desc">NCAICS 2026 &middot; DiST &middot; 17 Feb 2026</p>
          <p class="cozy-card__desc"><em>&ldquo;A Review on Comparative Analysis of Feature Selection Techniques Using Information Gain, Sparsity Adjusted Information Gain&rdquo;</em></p>
          <a class="cozy-action-btn" href="./images/certs/cert-ncaics-2026.jpg" target="_blank" rel="noreferrer">View Certificate &#8599;</a>
        </article>
      </div>
    `},experience:{kicker:"08 · PHOTO STRING",title:"Leadership & Experience",html:`
      <div class="cozy-stack">
        <div class="cozy-info-card">
          <h4>2025 &middot; Data Science, AI and Machine Learning Internship &mdash; Zoople Technologies</h4>
          <p>Practical exposure to Data Science fundamentals, Artificial Intelligence concepts, and Machine Learning fundamentals.</p>
        </div>
        <div class="cozy-two-col">
          <div class="cozy-info-card">
            <h4>Leadership &amp; Coordination</h4>
            <ul class="cozy-list">
              <li><strong>Invitation Coordinator</strong> &ndash; AROHA UG</li>
              <li><strong>Batch Coordinator</strong> &ndash; ASAP Circle Camp</li>
            </ul>
          </div>
          <div class="cozy-info-card">
            <h4>Events &amp; Volunteering</h4>
            <ul class="cozy-list">
              <li><strong>Technical Event Host</strong> &ndash; On-stage coordination</li>
              <li><strong>National Service Scheme (NSS)</strong> &ndash; 2023&ndash;2025</li>
            </ul>
          </div>
        </div>
        <div class="cozy-info-card">
          <h4>Moments &amp; Photos</h4>
          <div class="cozy-photo-grid">
            <img src="./images/memories/moment-01.jpg" alt="Graduation celebration with friends" class="cozy-random-photo" />
            <img src="./images/memories/moment-02.jpg" alt="Workshop group photo" class="cozy-random-photo" />
            <img src="./images/memories/moment-03.jpg" alt="Team SHVASA group photo" class="cozy-random-photo" />
          </div>
        </div>
      </div>
    `}};function Un(o,{prefersReducedMotion:e=!1,onReturnToLock:t=null,onExitStart:i=null,onExitZoomOut:r=null}={}){if(!o)return{open:()=>{},reset:()=>{}};const a=o.querySelector("#cozyViewport"),s=o.querySelector("#cozyRoomWorld"),n=o.querySelector("#cozyWalker"),l=o.querySelector("#cozyWalkerBubble"),c=Array.from(o.querySelectorAll("[data-jump-section]")),d=Array.from(o.querySelectorAll("[data-cozy-section]")),p=o.querySelector("#cozyWindowReturn"),h=o.querySelector("#cozyDimVeil"),f=o.querySelector("#cozyThemeToggle"),m=o.querySelector("#cozyPanelModal"),u=o.querySelector("#cozyPanelKicker"),v=o.querySelector("#cozyPanelTitle"),g=o.querySelector("#cozyPanelBody"),x=o.querySelector("#cozyPanelClose"),S=Array.from(o.querySelectorAll("[data-close-cozy-panel]"));let k=!1,y=!1,P=!1,T=null,C=0,_=0,E=0,B=140,$=140,V=0,j=null,G=null;const W={left:!1,right:!1},Q=()=>!a||!s?0:Math.max(0,s.offsetWidth-a.clientWidth),te=A=>Math.max(0,Math.min(Q(),A)),ye=A=>A.offsetLeft+A.offsetWidth*.5,L=()=>{if(!a||d.length===0)return;const A=C+a.clientWidth*.5;let X=d[0].dataset.cozySection,ie=1/0;for(const ce of d){const Ye=Math.abs(ye(ce)-A);Ye<ie&&(ie=Ye,X=ce.dataset.cozySection)}c.forEach(ce=>{ce.classList.toggle("is-active",ce.dataset.jumpSection===X)})},O=()=>{if(!s||!a)return;const A=o.dataset.pov==="character",X=C-_;if(_=C,A&&!y){let re=0,ke=0;!e&&Math.abs(X)>.25?(V+=Math.min(.45,Math.abs(X)*.045),re=Math.sin(V)*4.5,ke=Math.max(-2.2,Math.min(2.2,-X*.09))):V=0,s.style.transform=`translate3d(${-C.toFixed(2)}px, ${re.toFixed(2)}px, 65px) rotateY(${ke.toFixed(2)}deg)`}else s.style.transform=`translate3d(${-C.toFixed(2)}px, 0, 0)`;const ie=Math.max(1,Q()),ce=C/ie,Ye=140,at=Math.max(Ye+120,s.offsetWidth-200),we=Ye+ce*(at-Ye);if(B+=(we-B)*.22,n){n.style.transform=`translate3d(${B.toFixed(2)}px, 0, 0)`;const re=B-$;Math.abs(re)>.25&&!e?(n.classList.add("is-walking"),n.dataset.facing=re>=0?"right":"left"):n.classList.remove("is-walking")}$=B,L()},F=()=>{if(!k){j=null;return}y||(W.left&&(E=te(E-15)),W.right&&(E=te(E+15))),e?C=E:(C+=(E-C)*.14,Math.abs(E-C)<.2&&(C=E)),O(),j=requestAnimationFrame(F)},ge=()=>{j||(j=requestAnimationFrame(F))},se=()=>{j&&(cancelAnimationFrame(j),j=null)},b=A=>{const X=d.find(ie=>ie.dataset.cozySection===A);!X||!a||(E=te(ye(X)-a.clientWidth*.5))},M=()=>{if(!g)return;const A=g.querySelector(".cozy-compare");if(A){const re=A.querySelector(".cozy-compare__reveal"),ke=A.querySelector(".cozy-compare__divider");let fe=50;const Ve=Re=>{fe=Math.max(0,Math.min(100,Re)),re&&(re.style.clipPath=`inset(0 ${100-fe}% 0 0)`),ke&&(ke.style.left=`${fe}%`),A.setAttribute("aria-valuenow",String(Math.round(fe)))};Ve(50);let Yt=!1;const pt=Re=>{const Ht=A.getBoundingClientRect();Ht.width<=0||Ve((Re-Ht.left)/Ht.width*100)};A.addEventListener("pointerdown",Re=>{var Ht;Yt=!0,(Ht=A.setPointerCapture)==null||Ht.call(A,Re.pointerId),pt(Re.clientX)}),A.addEventListener("pointermove",Re=>{Yt&&pt(Re.clientX)}),A.addEventListener("pointerup",()=>{Yt=!1}),A.addEventListener("pointercancel",()=>{Yt=!1}),A.addEventListener("keydown",Re=>{Re.key==="ArrowLeft"?(Re.preventDefault(),Ve(fe-5)):Re.key==="ArrowRight"&&(Re.preventDefault(),Ve(fe+5))})}const X=Array.from(g.querySelectorAll("[data-tech-filter]")),ie=Array.from(g.querySelectorAll("[data-tech]"));X.forEach(re=>{re.addEventListener("click",()=>{const ke=re.dataset.techFilter;X.forEach(fe=>fe.classList.toggle("is-active",fe===re)),ie.forEach(fe=>{const Ve=fe.dataset.tech||"";fe.hidden=ke!=="all"&&!Ve.includes(ke)})})});const ce=g.querySelector("#cozyRandomPhotoInput"),Ye=g.querySelector("#cozyRandomPhotoGrid");ce==null||ce.addEventListener("change",()=>{const re=Array.from(ce.files||[]);if(!re.length||!Ye)return;const ke=Array.from(Ye.querySelectorAll(".cozy-photo-slot-card"));re.forEach((fe,Ve)=>{const Yt=URL.createObjectURL(fe),pt=document.createElement("img");pt.src=Yt,pt.alt=fe.name,pt.className="cozy-random-photo",ke[Ve]?ke[Ve].replaceWith(pt):Ye.appendChild(pt)})}),g.querySelectorAll("[data-jump-panel]").forEach(re=>{re.addEventListener("click",()=>{const ke=re.getAttribute("data-jump-panel"),fe=d.find(Ve=>Ve.dataset.cozySection===ke);z(ke,fe)})}),g.querySelectorAll("[data-placeholder-action]").forEach(re=>{re.addEventListener("click",ke=>{ke.preventDefault();const fe=re.getAttribute("data-placeholder-action");re.textContent=`Replace ${fe} URL`})});const at=g.querySelector("#cozyContactForm"),we=g.querySelector("#cozyFormStatus");at==null||at.addEventListener("submit",re=>{re.preventDefault(),we&&(we.textContent="Note saved locally! Connect a form endpoint or mailto to send."),at.reset()})},I=()=>{if(P)return;if(P=!0,y&&D(),W.left=!1,W.right=!1,i==null||i(),e){r==null||r();return}const A=d.find(ce=>ce.dataset.cozySection==="exit"),X=A&&a?te(ye(A)-a.clientWidth*.5):Q(),ie={x:C};G&&(clearTimeout(G),G=null),T=w.timeline({onComplete:()=>{T=null,r==null||r()}}),T.to(ie,{x:X,duration:.9,ease:"power2.inOut",onUpdate:()=>{C=ie.x,E=ie.x,O()},onComplete:()=>{n&&(n.classList.remove("is-walking"),n.classList.add("is-waving")),l&&(l.textContent="Bye, thanks for visiting!",l.classList.add("is-visible"))}}).to(h,{opacity:.72,duration:.55,delay:.35,ease:"power2.inOut"})},z=(A,X)=>{if(A==="exit"){I();return}const ie=Hn[A];if(!(!ie||!m)){if(y=!0,W.left=!1,W.right=!1,X&&a){const ce=ye(X);E=te(ce-a.clientWidth*.5),C=E,O(),!e&&s&&(s.style.transformOrigin=`${ce}px ${X.offsetTop+X.offsetHeight*.5}px`,w.to(s,{scale:1.15,duration:.36,ease:"power2.out"}))}if(u&&(u.textContent=ie.kicker),v&&(v.textContent=ie.title),g&&(g.innerHTML=ie.html,M()),m.hidden=!1,!e){const ce=m.querySelector(".cozy-panel__card");ce&&w.fromTo(ce,{y:18,scale:.96,opacity:0},{y:0,scale:1,opacity:1,duration:.28,ease:"power3.out"})}x==null||x.focus({preventScroll:!0})}},D=()=>{!m||m.hidden||(y=!1,m.hidden=!0,!e&&s?w.to(s,{scale:1,duration:.28,ease:"power2.out",onComplete:()=>{s.style.transformOrigin="center center"}}):s&&w.set(s,{scale:1}),a==null||a.focus({preventScroll:!0}))};f==null||f.addEventListener("click",()=>{const A=o.dataset.theme==="dark"?"light":"dark";o.dataset.theme=A;const X=f.querySelector(".cozy-theme-btn__icon"),ie=f.querySelector(".cozy-theme-btn__text");X&&(X.innerHTML=A==="dark"?"&#9728;":"&#9790;"),ie&&(ie.textContent=A==="dark"?"Light":"Dark")}),c.forEach(A=>{A.addEventListener("click",()=>{P||(y&&D(),A.dataset.jumpSection==="exit"?I():b(A.dataset.jumpSection))})}),d.forEach(A=>{A.addEventListener("click",()=>{z(A.dataset.cozySection,A)})}),S.forEach(A=>A.addEventListener("click",D)),p==null||p.addEventListener("click",()=>{y&&D(),t==null||t()}),a==null||a.addEventListener("wheel",A=>{if(!k||y)return;A.preventDefault();const X=Math.abs(A.deltaX)>Math.abs(A.deltaY)?A.deltaX:A.deltaY;E=te(E+X*1.25)},{passive:!1});let R=!1,N=0,H=0;a==null||a.addEventListener("pointerdown",A=>{var X;!k||y||A.target.closest(".cozy-station, #cozyWindowReturn")||(R=!0,N=A.clientX,H=E,(X=a.setPointerCapture)==null||X.call(a,A.pointerId))}),a==null||a.addEventListener("pointermove",A=>{R&&(E=te(H+(N-A.clientX)))});const U=()=>{R=!1};return a==null||a.addEventListener("pointerup",U),a==null||a.addEventListener("pointercancel",U),window.addEventListener("keydown",A=>{if(k){if(A.key==="Escape"&&y){A.stopPropagation(),D();return}y||(A.key==="ArrowRight"||A.key==="d"||A.key==="D"?(A.preventDefault(),W.right=!0):(A.key==="ArrowLeft"||A.key==="a"||A.key==="A")&&(A.preventDefault(),W.left=!0))}}),window.addEventListener("keyup",A=>{(A.key==="ArrowRight"||A.key==="d"||A.key==="D")&&(W.right=!1),(A.key==="ArrowLeft"||A.key==="a"||A.key==="A")&&(W.left=!1)}),{open:()=>{if(k=!0,y=!1,C=0,E=0,B=140,$=140,W.left=!1,W.right=!1,m&&(m.hidden=!0),s&&w.set(s,{scale:1,x:0}),o.hidden=!1,l&&(l.textContent="Hi, come look around!",l.classList.add("is-visible"),G&&clearTimeout(G),G=setTimeout(()=>{l.classList.remove("is-visible")},4500)),!e&&n){n.classList.add("is-walking"),n.dataset.facing="right";const A={x:-90};w.to(A,{x:140,duration:.95,ease:"power2.out",onUpdate:()=>{B=A.x,n.style.transform=`translate3d(${B.toFixed(2)}px, 0, 0)`},onComplete:()=>{n.classList.remove("is-walking"),$=B}})}else n&&(n.style.transform="translate3d(140px, 0, 0)");O(),ge(),a==null||a.focus({preventScroll:!0})},reset:()=>{k=!1,y=!1,P=!1,T&&(T.kill(),T=null),se(),G&&(clearTimeout(G),G=null),n&&n.classList.remove("is-walking","is-waving"),h&&w.set(h,{opacity:0}),m&&(m.hidden=!0),s&&w.set(s,{clearProps:"all"}),o.hidden=!0}}}const Te=window.matchMedia("(prefers-reduced-motion: reduce)").matches,or=document.getElementById("roomIntro"),Ct=document.getElementById("roomView");document.getElementById("studioScene");const Ii=document.getElementById("characterRig");document.getElementById("studioBio");document.querySelectorAll(".studio-wordmark");const Xn=document.getElementById("backToGalleryBtn"),lr=document.getElementById("zoomToggleBtn"),cr=document.getElementById("laptopTrigger"),Oi=document.querySelector(".studio-top"),$i=document.getElementById("laptopScreenSurface"),ee=document.getElementById("laptopActiveScreen"),ot=document.getElementById("laptopHelloText"),vt=document.getElementById("laptopHelloCursor"),de=document.getElementById("laptopScreenContent"),mi=document.getElementById("laptopTypedText"),_i=document.getElementById("laptopCursor"),Vt=document.getElementById("bootStage"),Gt=document.getElementById("glowLine"),ht=document.getElementById("powerBootWrap"),Ce=document.getElementById("swipeUnlockTrack"),Le=document.getElementById("swipeUnlockLabel"),$e=document.getElementById("swipeMiniPusher"),it=document.getElementById("pusherBubble"),q=document.getElementById("startPowerBtn"),ft=document.getElementById("activeHelloText"),ma=document.getElementById("lockClock"),_a=document.getElementById("lockDate"),ms=document.getElementById("sandraOs"),$n=document.getElementById("cozyStudioRoom"),Qe=document.getElementById("cozyExitSkipBtn"),Ze=document.getElementById("cozyEndCard"),lt=document.getElementById("cozyVisitAgainBtn"),jt=document.getElementById("laptopMount"),yi=document.getElementById("zoomOutBtn"),Mi=document.getElementById("cornerModal"),Vn=document.getElementById("modalKicker"),Gn=document.getElementById("modalHeading"),ya=document.getElementById("modalBody"),Qn=document.getElementById("prevCornerBtn"),Zn=document.getElementById("nextCornerBtn");Te?or.style.display="none":w.timeline().from(".room-intro__inner > *",{y:18,opacity:0,duration:.55,stagger:.1,ease:"power2.out"}).to(or,{opacity:0,duration:.75,delay:.75,ease:"power2.inOut",onComplete:()=>{or.style.display="none"}});const _s=jn({onEnterRoom:()=>{_s.setActive(!1),Ct.hidden=!1,At(0,!0),Te||w.fromTo(Ct,{opacity:0},{opacity:1,duration:.45,ease:"power2.out"})}});Xn.addEventListener("click",()=>{Vr(),At(0,!0),Ct.hidden=!0,_s.setActive(!0)});let dr=0,ur=0,ci=0,di=0,va=0;!Te&&Ii&&(window.addEventListener("pointermove",o=>{if(Ct.hidden)return;if(va=performance.now(),me>.35){dr=0,ur=0;return}const e=(o.clientX/window.innerWidth-.5)*2,t=(o.clientY/window.innerHeight-.5)*2;dr=e*6.5,ur=-t*3.8}),w.ticker.add(()=>{if(Ct.hidden)return;const o=performance.now(),e=o-va>1800,t=o*.001,i=e&&me<=.35?Math.sin(t*.75)*2.2:0,r=e&&me<=.35?Math.cos(t*.55)*1.2:0,a=me<=.35?Math.sin(t*1.35)*1.8:0,s=me>.35?0:e?i:dr,n=me>.35?0:e?r:ur;if(ci+=(s-ci)*.065,di+=(n-di)*.065,me>.35&&Math.abs(ci)<.03&&Math.abs(di)<.03){Ii.style.transform!=="none"&&(Ii.style.transform="none");return}Ii.style.transform=`rotateY(${ci.toFixed(2)}deg) rotateX(${di.toFixed(2)}deg) translate3d(${(ci*.75).toFixed(1)}px, ${(a-di*.5).toFixed(1)}px, 0)`}));let me=0,ct=0,Oe=!1,vi=null;const Tr=[];let Ge=null;const Nt="Guess Who's Behind the Portfolio?",pr="Sandra.";function Ur(){Ge&&(clearTimeout(Ge),Ge=null),ot&&(ot.textContent=Nt),vt&&(vt.hidden=!0)}function Kn(){if(Ur(),!ot||!vt||Te||ct>0)return;vt.hidden=!1;let o=0,e=!1;function t(){ct>0||Ct.hidden||(e?(o-=1,ot.textContent=Nt.slice(0,o),o<=0?(e=!1,Ge=setTimeout(t,420)):Ge=setTimeout(t,42)):(o+=1,ot.textContent=Nt.slice(0,o),o>=Nt.length?(e=!0,Ge=setTimeout(t,1400)):Ge=setTimeout(t,85)))}ot.textContent="",Ge=setTimeout(t,280)}function Jn(){for(;Tr.length;)clearTimeout(Tr.pop())}function Ot(o,e){const t=setTimeout(o,e);return Tr.push(t),t}function eo(o){if(!ot||!vt||Te){Ur(),o();return}Ge&&(clearTimeout(Ge),Ge=null);const e=ot.textContent||"";if(e===Nt){vt.hidden=!0,o();return}let t=e.length;vt.hidden=!1;function i(){ct!==0&&(t+=1,ot.textContent=Nt.slice(0,t),t<Nt.length?Ot(i,24):Ot(()=>{vt.hidden=!0,o()},220))}Ot(i,24)}let gt=null;function ys(){gt&&(gt.kill(),gt=null),Qe&&(Qe.hidden=!0),ee&&(ee.hidden=!0,w.set(ee,{clearProps:"all"})),jt&&w.set(jt,{clearProps:"all"}),qt.reset(),me=0,Oe=!1,ei(0),Ze&&(Ze.hidden=!1,Te?w.set(Ze,{opacity:1}):w.fromTo(Ze,{opacity:0},{opacity:1,duration:.38,ease:"power2.out"}),lt==null||lt.focus({preventScroll:!0}))}const to=Yn(ms),qt=Un($n,{prefersReducedMotion:Te,onExitStart:()=>{Qe&&(Qe.hidden=!1)},onExitZoomOut:()=>{if(Te||!ee||!$i){ys();return}const o=$i.getBoundingClientRect();gt&&gt.kill(),gt=w.timeline({onComplete:()=>{gt=null}}),gt.to(ee,{left:o.left,top:o.top,width:o.width,height:o.height,borderRadius:"6px",duration:.65,ease:"power3.inOut",onComplete:()=>{qt.reset(),ee.hidden=!0,w.set(ee,{clearProps:"all"}),me=0,Oe=!1,ei(0)}}).to(jt,{transformOrigin:"50% 100%",rotateX:-78,scaleY:.22,opacity:.65,duration:.42,ease:"power2.in"}).add(()=>{Qe&&(Qe.hidden=!0),Ze&&(Ze.hidden=!1,w.fromTo(Ze,{opacity:0},{opacity:1,duration:.35,ease:"power2.out"}),lt==null||lt.focus({preventScroll:!0}))})},onReturnToLock:()=>{if(de){if(Ft=!1,kt(0),q&&(w.set(q,{x:0}),q.setAttribute("aria-valuenow","0")),$e&&w.set($e,{x:0}),Le&&(Le.style.opacity="1"),it&&(it.textContent="Help me push!"),oi(),Ke||(Ke=setInterval(oi,15e3)),de.hidden=!1,Te){w.set(de,{yPercent:0,opacity:1,scale:1}),qt.reset(),q==null||q.focus({preventScroll:!0});return}w.fromTo(de,{yPercent:-100,opacity:1,scale:1},{yPercent:0,duration:.6,ease:"power3.out",onComplete:()=>{qt.reset(),q==null||q.focus({preventScroll:!0})}})}}});let Jt=null,Ke=null;function oi(){const o=new Date;if(ma){const e=String(o.getHours()).padStart(2,"0"),t=String(o.getMinutes()).padStart(2,"0");ma.textContent=`${e}:${t}`}_a&&(_a.textContent=o.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}))}function vs(){Jn(),Jt&&(Jt.kill(),Jt=null),Ke&&(clearInterval(Ke),Ke=null),de&&(de.hidden=!1,w.set(de,{opacity:0,y:0,yPercent:0})),ft&&(ft.hidden=!0,w.set(ft,{opacity:0,y:12})),mi&&(mi.textContent=""),_i&&(_i.hidden=!0),Vt&&(Vt.hidden=!0),Gt&&w.set(Gt,{scaleX:0,opacity:1}),ht&&(ht.hidden=!0,w.set(ht,{scale:1,opacity:1})),q&&(w.set(q,{x:0}),q.setAttribute("aria-valuenow","0")),$e&&w.set($e,{x:0}),Ce&&(Ce.dataset.pushState="resting"),it&&(it.textContent="Help me push!"),Le&&(Le.style.opacity="1"),ee&&(ee.hidden=!0,w.set(ee,{clearProps:"all"})),jt&&w.set(jt,{clearProps:"all"}),Qe&&(Qe.hidden=!0),Ze&&(Ze.hidden=!0),to.reset(),qt.reset()}Qe==null||Qe.addEventListener("click",()=>{ys()});lt==null||lt.addEventListener("click",()=>{Ze&&(Ze.hidden=!0),jt&&w.set(jt,{clearProps:"all"}),me=1,Oe=!0,ei(1),Zi(),ee&&(ee.hidden=!1),de&&(de.hidden=!1,w.set(de,{opacity:1,y:0,yPercent:0,scale:1})),Ft=!1,kt(0),q&&(w.set(q,{x:0}),q.setAttribute("aria-valuenow","0")),$e&&w.set($e,{x:0}),Le&&(Le.style.opacity="1"),it&&(it.textContent="Help me push!"),oi(),Ke||(Ke=setInterval(oi,1e3)),q==null||q.focus({preventScroll:!0})});function Zi(){ee&&(ee.style.left="0px",ee.style.top="0px",ee.style.width=`${window.innerWidth}px`,ee.style.height=`${window.innerHeight}px`)}window.addEventListener("resize",()=>{Oe&&ee&&!ee.hidden&&Zi()});function Cr(){if(!(!de||!ft||!mi||!_i)){if(oi(),Ke=setInterval(oi,1e3),Te){w.set(de,{opacity:1}),ft.hidden=!1,w.set(ft,{opacity:1,y:0}),mi.textContent=pr,Vt&&(Vt.hidden=!1),ht&&(ht.hidden=!1);return}w.to(de,{opacity:1,duration:.35,ease:"power2.out"}),ft.hidden=!1,w.fromTo(ft,{opacity:0,y:14},{opacity:1,y:0,duration:.45,ease:"power2.out"}),Ot(()=>{if(!Oe)return;_i.hidden=!1;let o=0;function e(){if(Oe){if(o<pr.length){o+=1,mi.textContent=pr.slice(0,o),Ot(e,95);return}Ot(()=>{Oe&&(_i.hidden=!0,!(!Vt||!Gt||!ht)&&(Vt.hidden=!1,Jt=w.timeline({onComplete:()=>{Jt=null}}),Jt.fromTo(Gt,{scaleX:0,opacity:1},{scaleX:1,duration:.85,ease:"power2.out"}).to(Gt,{scaleX:0,duration:.55,delay:.15,ease:"power2.inOut"}).set(Gt,{opacity:0}).set(ht,{hidden:!1}).fromTo(ht,{scale:.4,opacity:0},{scale:1,opacity:1,duration:.45,ease:"back.out(1.5)"})))},650)}}Ot(e,260)},380)}}function io(){if(!ee||!$i)return;if(vs(),Te){Zi(),ee.hidden=!1,Cr();return}const o=$i.getBoundingClientRect();ee.hidden=!1,w.set(ee,{left:o.left,top:o.top,width:o.width,height:o.height,borderRadius:"6px",boxShadow:"0 28px 70px rgba(15, 8, 24, 0.52)"}),vi=w.timeline({onComplete:()=>{vi=null,Cr()}}).to(ee,{y:-12,scale:1.03,duration:.28,ease:"power2.out"}).to(ee,{left:0,top:0,width:window.innerWidth,height:window.innerHeight,y:0,scale:1,borderRadius:"0px",boxShadow:"none",duration:.95,ease:"power3.inOut"})}function ei(o){if(me=Math.max(0,Math.min(1,o)),Oi){const e=me>.5;Oi.hidden=e,Oi.style.opacity=e?"0":"1",Oi.style.pointerEvents=e?"none":"auto"}yi&&(yi.hidden=me<.85)}function At(o,e=!1){const t=Math.max(0,Math.min(1,o));if(vi&&(vi.kill(),vi=null),ct=t,t===0){me=0,Oe=!1,ei(0),vs(),Kn();return}if(e||Te){Ur(),me=1,Oe=!0,ei(1),Zi(),ee&&(ee.hidden=!1),Cr();return}eo(()=>{ct===1&&(me=1,Oe=!0,ei(1),io())})}let Ft=!1;function kt(o){Ce&&(o<=0?(Ce.dataset.pushState="resting",it&&(it.textContent="Help me push!")):o<40?Ce.dataset.pushState="push-1":o<80?Ce.dataset.pushState="push-2":o<100?Ce.dataset.pushState="push-3":(Ce.dataset.pushState="celebrate",it&&(it.textContent="Yay!")))}function Bi(o=!1){if(Ft||!Oe||!de||!ms)return;Ft=!0,Ke&&(clearInterval(Ke),Ke=null);const e=Ce?Math.max(0,Ce.clientWidth-q.offsetLeft-q.offsetWidth-8):240;if(Te){de.hidden=!0,qt.open();return}const t=()=>{kt(100),Le&&(Le.style.opacity="0"),qt.open(),w.to(de,{yPercent:-100,duration:.65,delay:.42,ease:"power3.inOut",onComplete:()=>{Ft=!1,kt(0),$e&&w.set($e,{x:0}),w.set(q,{x:0}),w.set(de,{yPercent:0,scale:1}),de.hidden=!0}})};if(o){w.to([q,$e],{x:e,duration:.16,ease:"power2.out",onComplete:t});return}const i={x:0};w.to(i,{x:e,duration:.65,ease:"power1.inOut",onUpdate:()=>{w.set([q,$e],{x:i.x});const r=Math.min(99,Math.max(1,Math.round(i.x/e*100)));q.setAttribute("aria-valuenow",String(r)),kt(r),Le&&(Le.style.opacity=String(Math.max(0,1-i.x/(e*.65))))},onComplete:t})}if(de){let o=0,e=!1;de.addEventListener("pointerdown",t=>{!Oe||Ft||t.target.closest("#startPowerBtn")||(e=!0,o=t.clientY)}),de.addEventListener("pointerup",t=>{e&&(e=!1,o-t.clientY>36&&Bi())}),de.addEventListener("pointercancel",()=>{e=!1})}if(q&&Ce){let o=!1,e=0,t=0,i=!1;const r=()=>Math.max(1,Ce.clientWidth-q.offsetLeft-q.offsetWidth-8);let a=null;q.addEventListener("pointerdown",n=>{!Oe||Ft||(n.stopPropagation(),a&&(clearTimeout(a),a=null),o=!0,i=!1,e=n.clientX-t,q.setPointerCapture(n.pointerId))}),q.addEventListener("pointermove",n=>{if(!o)return;const l=r(),c=Math.max(0,Math.min(l,n.clientX-e));Math.abs(c-t)>4&&(i=!0),t=c,w.set([q,$e],{x:t});const d=Math.round(t/l*100);q.setAttribute("aria-valuenow",String(d)),kt(d),Le&&(Le.style.opacity=String(Math.max(0,1-t/(l*.65))))});const s=()=>{if(!o)return;o=!1;const n=r();if(t>=n*.85)t=0,Bi(!0);else{const l=i&&t>6;t=0,q.setAttribute("aria-valuenow","0"),w.to([q,$e],{x:0,duration:.3,ease:"power2.out"}),Le&&(Le.style.opacity="1"),l&&!Te?(Ce.dataset.pushState="stumble",a=setTimeout(()=>{Ce.dataset.pushState="giggle",a=setTimeout(()=>{kt(0)},550)},320)):kt(0)}};q.addEventListener("pointerup",s),q.addEventListener("pointercancel",s),q.addEventListener("click",n=>{n.stopPropagation(),i||Bi()}),q.addEventListener("keydown",n=>{(n.key==="ArrowRight"||n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Bi())})}const xa=document.getElementById("sandraWindow");Ct.addEventListener("wheel",o=>{Ct.hidden||!Mi.hidden||xa&&!xa.hidden||Oe&&ct>=1&&o.deltaY>0||(o.preventDefault(),o.deltaY>8&&ct<1?At(1):o.deltaY<-6&&ct>0&&At(0))},{passive:!1});cr==null||cr.addEventListener("click",()=>{ct<1&&At(1)});lr==null||lr.addEventListener("click",()=>At(me>.5?0:1));yi==null||yi.addEventListener("click",()=>At(0));function ro(o){const e=o.querySelector(".compare-layer--sketch"),t=o.querySelector(".compare-divider"),i=o.querySelector(".compare-tag--left"),r=o.querySelector(".compare-tag--right");let a=44,s=!1;function n(c){const d=Math.max(2,Math.min(98,c));a=d,e.style.clipPath=`inset(0 ${100-d}% 0 0)`,t.style.left=`${d}%`,o.setAttribute("aria-valuenow",String(Math.round(d))),i&&(i.style.opacity=d<24?"0":"1"),r&&(r.style.opacity=d>76?"0":"1")}function l(c){const d=o.getBoundingClientRect();d.width&&n((c-d.left)/d.width*100)}n(44),o.addEventListener("pointerdown",c=>{c.stopPropagation(),s=!0,o.setPointerCapture(c.pointerId),l(c.clientX)}),o.addEventListener("pointermove",c=>{s&&l(c.clientX)}),o.addEventListener("pointerup",()=>s=!1),o.addEventListener("pointercancel",()=>s=!1),o.addEventListener("keydown",c=>{c.key==="ArrowLeft"?(c.preventDefault(),n(a-6)):c.key==="ArrowRight"&&(c.preventDefault(),n(a+6))})}function ao(o){if(o==="about")return{kicker:"00 / ABOUT ME",heading:"SANDRA MARIAM LUKOSE.",html:`
        <div class="about-panel">
          <figure class="about-panel__frame">
            <img src="./images/me-cutout.png" alt="Sandra Mariam Lukose portrait" />
            <figcaption class="about-panel__cap">PURSUING MCA &middot; WEB DEVELOPER</figcaption>
          </figure>
          <div>
            <p class="project-panel__desc">
              Pursuing MCA &middot; Web Developer &middot; Aspiring AI Engineer. Building thoughtful web experiences where clear structure meets expressive visual craft.
            </p>
            <div class="about-stats">
              <div class="about-stat"><strong>3+</strong><span>Years of BCA academic journey</span></div>
              <div class="about-stat"><strong>5+</strong><span>Programming languages explored</span></div>
              <div class="about-stat"><strong>1</strong><span>Academic project developed</span></div>
            </div>
          </div>
        </div>`};if(o==="projects"){const e=Fn.notesharing;return{kicker:`01 / ${e.type} · ${e.year}`,heading:e.title.toUpperCase(),html:`
        <p class="project-panel__desc">${e.description} Drag across the frame to compare the early sketch and final product.</p>
        <div class="compare-slider" role="slider" tabindex="0" aria-label="Compare sketch and final product" aria-valuemin="0" aria-valuemax="100" aria-valuenow="44">
          <div class="compare-layer compare-layer--live">${e.liveSvg}</div>
          <div class="compare-layer compare-layer--sketch">${e.sketchSvg}</div>
          <span class="compare-tag compare-tag--left">SKETCH</span>
          <span class="compare-tag compare-tag--right">FINAL</span>
          <div class="compare-divider" aria-hidden="true"><span class="compare-handle">&#8596;</span></div>
        </div>`}}return o==="journey"?{kicker:"02 / TIMELINE",heading:"JOURNEY.",html:`
        <ol class="journey-list">
          <li class="journey-item"><span class="journey-item__year">2023</span><div><strong>Completed BCA Journey</strong><span>CGPA: 9.03 &middot; Computer applications, web development, and programming.</span></div><span class="label-mono">BCA &middot; 9.03</span></li>
          <li class="journey-item"><span class="journey-item__year">2026</span><div><strong>Pursuing MCA Journey</strong><span>Software engineering, full-stack systems, and artificial intelligence.</span></div><span class="label-mono">MCA</span></li>
          <li class="journey-item"><span class="journey-item__year">NEXT</span><div><strong>Web Developer &amp; Aspiring AI Engineer</strong><span>Bringing thoughtful interfaces together with intelligent systems.</span></div><span class="label-mono">GOAL</span></li>
        </ol>`}:{kicker:"03 / SAY HELLO",heading:"CONTACT.",html:`
      <div class="contact-list">
        <a class="contact-item" href="mailto:sandralukose140@gmail.com" data-copy="sandralukose140@gmail.com">
          <span class="label-mono contact-item__label">01 / EMAIL</span><span class="contact-item__val">sandralukose140@gmail.com</span><span class="label-mono">COPY &#8599;</span>
        </a>
        <a class="contact-item" href="https://www.linkedin.com/in/sandra-lukose" target="_blank" rel="noreferrer">
          <span class="label-mono contact-item__label">02 / LINKEDIN</span><span class="contact-item__val">www.linkedin.com/in/sandra-lukose</span><span class="label-mono">OPEN &#8599;</span>
        </a>
        <a class="contact-item" href="https://github.com/SandraLukose" target="_blank" rel="noreferrer">
          <span class="label-mono contact-item__label">03 / GITHUB</span><span class="contact-item__val">https://github.com/SandraLukose</span><span class="label-mono">OPEN &#8599;</span>
        </a>
      </div>`}}function so(o){const e=o.querySelector(".compare-slider");e&&ro(e),o.querySelectorAll("[data-copy]").forEach(t=>{t.addEventListener("click",i=>{const r=t.getAttribute("data-copy");navigator.clipboard&&r&&(i.preventDefault(),navigator.clipboard.writeText(r).catch(()=>{}),t.classList.add("is-copied"),setTimeout(()=>t.classList.remove("is-copied"),2e3))})})}const ti=["about","projects","journey","contact"];let Xr=0;function $r(o){Xr=Math.max(0,ti.indexOf(o));const e=ao(o);Vn.textContent=e.kicker,Gn.textContent=e.heading,ya.innerHTML=e.html,so(ya),Mi.hidden=!1,Te||w.fromTo(Mi.querySelector(".corner-modal__card"),{y:20,scale:.97,opacity:0},{y:0,scale:1,opacity:1,duration:.3,ease:"power3.out"})}function Vr(){Mi.hidden=!0}document.querySelectorAll("[data-open-corner]").forEach(o=>{o.addEventListener("click",()=>$r(o.getAttribute("data-open-corner")))});Qn.addEventListener("click",()=>{$r(ti[(Xr-1+ti.length)%ti.length])});Zn.addEventListener("click",()=>{$r(ti[(Xr+1)%ti.length])});document.querySelectorAll("[data-close-modal]").forEach(o=>o.addEventListener("click",Vr));window.addEventListener("keydown",o=>{if(o.key==="Escape"){const e=document.getElementById("cozyPanelModal");if(e&&!e.hidden)return;Mi.hidden?me>.2&&At(0):Vr()}});
