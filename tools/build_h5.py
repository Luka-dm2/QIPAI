#!/usr/bin/env python3
"""Build h5.html (phone-browser version of the demo) from index.html.

What changes compared with index.html:
- no fake phone chrome: the status bar (9:41, signal, battery), the mini-program capsule and the
  home-indicator bar are hidden, and the 44px status-bar band is cut off the top;
- the page fills the phone screen: the 390px design width is scaled to the screen width and the
  height follows the screen. Elements positioned from the top are re-spaced by shrinking or
  growing the vertical gaps between them, so nothing is squashed or overlapped. Very short
  screens (more than 96px shorter than the design) are scaled down a little instead, with the
  side margins painted in the page's own background colour.

Run after every change to index.html:  python3 tools/build_h5.py
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / 'index.html').read_text(encoding='utf-8')

CSS = r"""
/*h5-adapt*/
html,body{background:#F7F2EA;overscroll-behavior:none;touch-action:manipulation}
#stage .sb,#stage .cap,#stage .hbar{display:none!important}
"""

JS = r"""
/*h5-adapt*/window.__H5=1;(function(){
  var ST=document.getElementById('stage'),APP=document.getElementById('app'),FX=document.getElementById('fx');
  if(!ST||!APP)return;
  // CUT: design status-bar band removed from the top; DH: design height left visible (844-44)
  // FLOOR: gaps are never squeezed below this; TOPMIN: first floating row keeps this much air at the top
  var CUT=44,DH=800,BASE=844,FLOOR=8,TOPMIN=8,MAXE=240,SAT=0,SAB=0;
  var RC=0,SK=null,W0=390,H0=800,phone=true,S=1,DY=0,map=null,info={};
  var TR=window.CSS&&CSS.supports&&CSS.supports('translate','0 1px');
  function shift(e,d){setT(e,0,d,1)}
  function setT(e,dx,dy,k){
    dx=Math.round(dx*10)/10||0;dy=Math.round(dy*10)/10||0;
    if(TR){
      var v=(dx||dy)?dx+'px '+dy+'px':'',q=k!==1?String(Math.round(k*1000)/1000):'';
      if(e.style.translate!==v)e.style.translate=v;if(e.style.scale!==q)e.style.scale=q;return}
    if(e.__h5top===undefined){if(!dy)return;e.__h5top=e.style.top;e.__h5base=e.offsetTop}
    var t=dy?(e.__h5base+dy)+'px':e.__h5top;if(e.style.top!==t)e.style.top=t;
  }
  function place(s,dy,ox,oy){
    S=s;DY=Math.round(dy);
    ST.style.transformOrigin='0 0';ST.style.transform='scale('+s+')';ST.style.clipPath='inset('+CUT+'px 0 0 0)';
    ST.style.left=ox+'px';ST.style.top=(oy-CUT*s)+'px';ST.style.height=(BASE+DY)+'px';
  }
  function at(y){ // how far content at visible design-y moves
    if(!map)return 0;var c=map.c,sh=map.sh,n=c.length;
    if(!n)return 0;
    if(y<=c[0].a)return c[0].a>0?sh[0]*Math.max(0,y)/c[0].a:sh[0];
    for(var k=0;k<n;k++){
      if(y<=c[k].b)return sh[k];
      if(k+1<n&&y<c[k+1].a)return sh[k]+(sh[k+1]-sh[k])*(y-c[k].b)/(c[k+1].a-c[k].b);
    }
    var gb=DH-c[n-1].b;return gb>0?sh[n-1]+(DY-sh[n-1])*Math.min(1,(y-c[n-1].b)/gb):DY;
  }
  function paintBg(page){ // margins (if any) take the page colour on phones, the dark backdrop elsewhere
    var col='#0B0D10';
    if(phone){var cs=page&&getComputedStyle(page);col=cs&&cs.backgroundColor;
      if(!col||col==='rgba(0, 0, 0, 0)'||col==='transparent')col=getComputedStyle(APP).backgroundColor}
    if(document.body.style.backgroundColor!==col){document.body.style.backgroundColor=col;document.documentElement.style.backgroundColor=col}
  }
  var probe=document.createElement('div');
  probe.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';
  document.body.appendChild(probe);
  function fit(){
    var W=document.documentElement.clientWidth||innerWidth,H=innerHeight,ae=document.activeElement;
    // the on-screen keyboard must not squeeze the page while typing
    if(ae&&/^(INPUT|TEXTAREA)$/.test(ae.tagName)&&W===W0&&H<H0)return;
    W0=W;H0=H;phone=!(W0>600||W0/H0>0.8);
    var cs=getComputedStyle(probe);SAT=parseFloat(cs.paddingTop)||0;SAB=parseFloat(cs.paddingBottom)||0;
    relayout();
  }
  function restoreHeights(list){list.forEach(function(e){if(e.__h5h!==undefined){e.style.height=e.__h5h;e.__h5h=undefined}})}
  function relayout(){
    var T0=performance.now();RC++;
    var page=null,kids=[],ovl=[],i,k;
    for(i=0;i<APP.children.length;i++){var c=APP.children[i];if(c.classList.contains('page'))page=c;else ovl.push(c)}
    if(page)kids=[].slice.call(page.children);
    var all=kids.concat(ovl);restoreHeights(all);paintBg(page);
    if(!phone){ // desktop or landscape: whole 800-tall canvas, centred
      var sd=Math.min(W0/390,H0/DH,1.6);place(sd,0,(W0-390*sd)/2,(H0-DH*sd)/2);
      map=null;all.forEach(function(e){shift(e,0)});misc();info={mode:'fit',s:sd};return;
    }
    var s0=W0/390,dyF=(H0-SAT-SAB)/s0-DH,pr=Math.abs(dyF)>=1?Math.round(dyF):100;
    ST.style.height=BASE+'px';
    var m0=all.map(function(e){return [e.offsetTop,e.offsetHeight]});
    ST.style.height=(BASE+pr)+'px';
    var m1=all.map(function(e){return [e.offsetTop,e.offsetHeight]});
    var items=[],big=[];
    kids.forEach(function(e,i){
      if(m0[i][0]!==m1[i][0]||m0[i][1]!==m1[i][1]){shift(e,0);return}      // already follows the screen height
      var cs=getComputedStyle(e);if(cs.display==='none'||cs.position!=='absolute'){shift(e,0);return}
      var a=(TR||e.__h5base===undefined?m0[i][0]:e.__h5base)-CUT,h=m0[i][1],b=a+h;
      if(h<=0||b<=0||a>=DH){shift(e,0);return}
      if(h>=0.55*DH){big.push({e:e,a:a,b:b,cs:cs});return}
      var L=e.offsetLeft;
      items.push({e:e,a:Math.max(a,0),b:Math.min(b,DH),l:L,r:L+e.offsetWidth,sig:String(e.className).split(' ')[0]+':'+Math.round(a)+':'+h});
    });
    // skeleton: elements that have stayed put since this screen opened. Only they decide the spacing, so cards,
    // bubbles, tips and buttons coming and going during play never move anything else.
    var pkey=page?page.className:'',sigs=items.map(function(it){return it.sig});
    if(!SK||SK.key!==pkey)SK={key:pkey,set:new Set(sigs)};
    else{var keep=new Set(sigs.filter(function(g){return SK.set.has(g)}));
      SK=keep.size<0.5*SK.set.size?{key:pkey,set:new Set(sigs)}:{key:pkey,set:keep}}
    var SKL=items.filter(function(it){return SK.set.has(it.sig)}),TRN=items.filter(function(it){return !SK.set.has(it.sig)});
    SKL.sort(function(x,y){return x.a-y.a});
    var cl=[];
    SKL.forEach(function(it){var c=cl[cl.length-1];if(c&&it.a<c.b-0.5){c.b=Math.max(c.b,it.b);c.items.push(it)}else cl.push({a:it.a,b:it.b,items:[it]})});
    var n=cl.length,w=[0],Wg=0;
    for(k=1;k<n;k++){var x=Math.max(0,cl[k].a-cl[k-1].b-FLOOR);w.push(x);Wg+=x}
    var a0=n?cl[0].a:0,bump=(n&&a0>0.5&&a0<TOPMIN)?TOPMIN-a0:0;
    var b0=n?DH-cl[n-1].b:DH,bcut=(n&&b0<60)?Math.max(0,Math.min(22,b0-12)):0; // no home-indicator band in a browser
    var wb=Math.max(0,b0-bcut-FLOOR),cap=Wg+wb;
    var D=Math.min(dyF,MAXE)-bump+bcut,s=s0,dy=Math.min(dyF,MAXE),ox=0,oy=0,fb=false;
    if(D<-cap){fb=true;D=-cap;dy=D+bump-bcut;s=(H0-SAT-SAB)/(DH+dy);ox=(W0-390*s)/2}
    else if(dyF>MAXE){oy=(H0-SAT-SAB-(DH+MAXE)*s)/2}
    place(s,dy,ox,oy+SAT);
    var tot=cap||0,r=tot?D/tot:0,sh=[];
    for(k=0;k<n;k++)sh[k]=(k?sh[k-1]+w[k]*r:bump);
    map={c:cl,sh:sh};
    cl.forEach(function(c,k){c.items.forEach(function(it){it.d=sh[k];shift(it.e,sh[k])})});
    // everything else follows the spacing at its centre, then keeps clear of whatever it cleared before
    TRN.sort(function(x,y){return x.a-y.a});
    TRN.forEach(function(E){E.d=at((E.a+E.b)/2)});
    var placed=SKL.slice();
    TRN.forEach(function(E){
      placed.forEach(function(P){if(P.r>E.l&&P.l<E.r&&P.b<=E.a){var g=Math.min(E.a-P.b,4);if(E.a+E.d<P.b+P.d+g)E.d=P.b+P.d+g-E.a}});
      placed.push(E);
    });
    for(i=TRN.length-1;i>=0;i--){(function(E){
      placed.forEach(function(P){if(P!==E&&P.r>E.l&&P.l<E.r&&P.a>=E.b){var g=Math.min(P.a-E.b,4);if(E.b+E.d>P.a+P.d-g)E.d=P.a+P.d-g-E.b}});
    })(TRN[i])}
    TRN.forEach(function(E){shift(E.e,E.d)});
    big.forEach(function(o){
      var sa=at(o.a),sb=at(o.b);
      if(/auto|scroll/.test(o.cs.overflowY)){o.e.__h5h=o.e.style.height;o.e.style.height=Math.max(80,o.b-o.a+sb-sa)+'px';shift(o.e,sa)}
      else shift(o.e,at((o.a+o.b)/2));
    });
    overlays(ovl,m0,m1,kids.length);
    misc();
    info={ms:+(performance.now()-T0).toFixed(2),mode:fb?'fallback':'fill',s:s,dyF:Math.round(dyF),dy:DY,cap:Math.round(cap),D:Math.round(D),bump:bump,bcut:bcut,n:n,skel:SKL.length,trn:TRN.length};
  }
  function overlays(ovl,m0,m1,off){
    var Hc=DH+DY,items=[];
    ovl.forEach(function(e,i){
      var j=off+i;
      if(m0[j][0]!==m1[j][0]||m0[j][1]!==m1[j][1]){setT(e,0,0,1);return}   // follows the screen height
      var cs=getComputedStyle(e);if(cs.position!=='absolute'||cs.display==='none'||m0[j][1]<=0){setT(e,0,0,1);return}
      var a=m0[j][0]-CUT;items.push({e:e,a:a,b:a+m0[j][1],l:e.offsetLeft,cs:cs});
    });
    if(!items.length)return;
    items.sort(function(x,y){return x.a-y.a});
    var cl=[];
    items.forEach(function(it){var c=cl[cl.length-1];if(c&&it.a<c.b-0.5){c.b=Math.max(c.b,it.b);it.c=cl.length-1}else{cl.push({a:it.a,b:it.b});it.c=cl.length-1}});
    var n=cl.length,A=cl[0].a,B=cl[n-1].b,Hg=B-A,avail=Hc-16,sh=[0],k=1,top,i;
    for(i=1;i<n;i++)sh[i]=0;
    if(Hg>avail){ // squeeze the gaps between overlay parts, then scale the whole group if it still does not fit
      var ex=[0],E=0;for(i=1;i<n;i++){var x=Math.max(0,cl[i].a-cl[i-1].b-FLOOR);ex.push(x);E+=x}
      var take=Math.min(Hg-avail,E),r=E?take/E:0;for(i=1;i<n;i++)sh[i]=sh[i-1]-ex[i]*r;
      Hg-=take;if(Hg>avail)k=avail/Hg;top=8+(avail-Hg*k)/2;
    }else{
      top=Math.abs((A+B)/2-DH/2)<60?A+DY/2:A+at(A);
      top=Math.max(8,Math.min(top,Hc-8-Hg));
    }
    items.forEach(function(it){
      var tt=top+k*(it.a+sh[it.c]-A);
      if(k===1||!TR){setT(it.e,0,tt-it.a,1);return}
      var o=(it.cs.transformOrigin||'0 0').split(' '),ox=parseFloat(o[0])||0,oy=parseFloat(o[1])||0;
      setT(it.e,195+k*(it.l-195)-it.l-ox*(1-k),tt-it.a-oy*(1-k),k);
    });
  }
  function misc(){
    var t=document.getElementById('toast'),d=document.getElementById('demoTab');
    if(t)shift(t,DY/2);if(d)shift(d,DY/2);
    if(!FX)return;var y=at(286);for(var i=0;i<FX.children.length;i++){var c=FX.children[i];if(!c.classList.contains('dim'))shift(c,y)}
  }
  new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++){var t=ms[i].target;if(t===APP||(t.parentNode===APP&&t.classList&&t.classList.contains('page'))){relayout();return}}
  }).observe(APP,{childList:true,subtree:true});
  if(FX)new MutationObserver(misc).observe(FX,{childList:true});
  addEventListener('resize',fit);addEventListener('orientationchange',function(){setTimeout(fit,300)});
  window.__h5r=relayout;
  window.__h5={get rc(){return RC},fit:fit,relayout:relayout,at:at,get map(){return map},get info(){return info},get dy(){return DY},get s(){return S}};
  fit();setTimeout(fit,300);
})();
"""

out = src
out = re.sub(r'<title>[^<]*</title>', '<title>棋牌好友局 · H5 演示</title>', out, count=1)
# run the H5 relayout right after each render (before the demo's FLIP measurement), so card slide animations start from the shifted positions
out, nhook = re.subn(r'(\w\.innerHTML=\(\w+\[\w\.n\]\|\|\w+\.home\)\(\)\+\(\w\?\w+\[\w\.n\]\(\):""\)\+\("function"==typeof \w+\?\w+\(\):""\)),', r'\1,window.__h5r&&window.__h5r(),', out, count=1)
assert nhook == 1, 'render hook not found'

out = out.replace('user-scalable=no">', 'user-scalable=no,viewport-fit=cover">', 1)
out = out.replace('<title>', '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="棋牌好友局"><title>', 1)
i = out.find('</style>')
assert i > 0
out = out[:i] + CSS + out[i:]
j = out.rfind('</body>')
assert j > 0
out = out[:j] + '<script>' + JS + '</script>' + out[j:]
(ROOT / 'h5.html').write_text(out, encoding='utf-8')
print('h5.html', len(out))
