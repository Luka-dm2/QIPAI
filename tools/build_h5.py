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
import hashlib, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / 'index.html').read_text(encoding='utf-8')

CSS = r"""
/*h5-adapt*/
html,body{background:#F7F2EA;overscroll-behavior:none;touch-action:manipulation}
#stage .sb,#stage .cap,#stage .hbar{display:none!important}
#h5bg{position:fixed;left:0;top:0;right:0;bottom:0;z-index:0;pointer-events:none;display:none}
#h5bg:before,#h5bg:after{display:none!important}
#h5ml,#h5mr{position:fixed;top:0;bottom:0;z-index:95;pointer-events:none;display:none}
#h5ml{left:0}#h5mr{right:0}
"""

JS = r"""
/*h5-adapt*/window.__H5=1;(function(){
  var ST=document.getElementById('stage'),APP=document.getElementById('app'),FX=document.getElementById('fx');
  if(!ST||!APP)return;
  // CUT: design status-bar band removed from the top; DH: design height left visible (844-44)
  // FLOOR: gaps are never squeezed below this; TOPMIN: first floating row keeps this much air at the top
  var CUT=44,DH=800,BASE=844,FLOOR=8,TOPMIN=8,MAXE=240,SAT=0,SAB=0;
  var RC=0,SK=null,MEM={},W0=390,H0=800,phone=true,S=1,DY=0,map=null,info={};
  // the room each gap had to keep is remembered on the device (per build), so from the second visit on a table opens
  // already at its final spacing and size instead of settling during the first hands
  var MKEY='qp-h5-room-__BUILD__',msave=0;
  try{MEM=JSON.parse(localStorage.getItem(MKEY)||'{}')||{};
    for(var li=localStorage.length-1;li>=0;li--){var lk=localStorage.key(li);if(lk&&lk.indexOf('qp-h5-room-')===0&&lk!==MKEY)localStorage.removeItem(lk)}
  }catch(e){MEM={}}
  function saveMem(){if(msave)return;msave=setTimeout(function(){msave=0;try{localStorage.setItem(MKEY,JSON.stringify(MEM))}catch(e){}},600)}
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
  var BG=document.createElement('div'),ML=document.createElement('div'),MR=document.createElement('div');
  BG.id='h5bg';ML.id='h5ml';MR.id='h5mr';document.body.insertBefore(BG,document.body.firstChild);document.body.appendChild(ML);document.body.appendChild(MR);
  function paintBg(page,mg,dim,stacked){ // side margins (very short screens only) take the page's own background on phones, the dark backdrop elsewhere
    var col='#0B0D10',img=false;
    if(page&&page.__h5bg){page.style.background='';page.__h5bg=0}
    if(phone){var cs=page&&getComputedStyle(page);col=cs&&cs.backgroundColor;img=!!cs&&cs.backgroundImage!=='none';
      if(!col||col==='rgba(0, 0, 0, 0)'||col==='transparent')col=getComputedStyle(APP).backgroundColor}
    if(document.body.style.backgroundColor!==col){document.body.style.backgroundColor=col;document.documentElement.style.backgroundColor=col}
    if(phone&&mg>0.75&&img){ // a felt table: paint it once across the whole screen instead of a strip with plain margins
      var cn=String(page.className).replace(/(^|\s)page(?=\s|$)/,' ').trim();
      if(BG.className!==cn)BG.className=cn;if(BG.style.display!=='block')BG.style.display='block';
      if(!stacked){page.style.background='none';page.__h5bg=1} // a page lying on another one (the compare view) keeps its own felt: it hides the page under it
      if(APP.style.background!=='transparent')APP.style.background='transparent';
    }else{if(BG.style.display!=='none')BG.style.display='none';if(APP.style.background)APP.style.background=''}
    var on=phone&&mg>0.75&&dim;
    [ML,MR].forEach(function(m){
      if(!on){if(m.style.display!=='none')m.style.display='none';return}
      m.style.width=Math.ceil(mg)+'px';m.style.background=dim;m.style.display='block'});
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
    var np=0;for(i=0;i<APP.children.length;i++){var c=APP.children[i];if(c.classList.contains('page')){page=c;np++}else ovl.push(c)}
    if(page)kids=[].slice.call(page.children);
    var all=kids.concat(ovl);restoreHeights(all);
    if(!phone){ // desktop or landscape: whole 800-tall canvas, centred
      var sd=Math.min(W0/390,H0/DH,1.6);place(sd,0,(W0-390*sd)/2,(H0-DH*sd)/2);
      paintBg(page,0,'');map=null;all.forEach(function(e){shift(e,0)});misc();info={mode:'fit',s:sd};return;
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
      var a=(TR||e.__h5base===undefined?m0[i][0]:e.__h5base)-CUT,h=m0[i][1],b,L=e.offsetLeft,Rr=L+e.offsetWidth,ch=e.children,q,c1;
      if(h<=0&&ch.length&&ch.length<200){ // an empty-sized holder whose parts are placed inside it (a mahjong river): take the box of its parts
        var t0=1e9,b0=-1e9,l0=1e9,r0=-1e9;
        for(q=0;q<ch.length;q++){c1=ch[q];if(c1.offsetParent!==e||!c1.offsetHeight)continue;
          t0=Math.min(t0,c1.offsetTop);b0=Math.max(b0,c1.offsetTop+c1.offsetHeight);l0=Math.min(l0,c1.offsetLeft);r0=Math.max(r0,c1.offsetLeft+c1.offsetWidth)}
        if(b0>t0){a+=t0;h=b0-t0;Rr=L+r0;L+=l0}
      }
      b=a+h;
      if(h<=0||b<=0||a>=DH){shift(e,0);return}
      if(h>=0.55*DH){big.push({e:e,a:a,b:b,cs:cs});return}
      var up=0,dn=0;
      if(m0[i][1]>0&&ch.length&&ch.length<80&&cs.overflowY==='visible'){for(q=0;q<ch.length;q++){c1=ch[q];if(c1.offsetParent!==e)continue;var t1=c1.offsetTop,h1=c1.offsetHeight;if(!h1)continue;
        if(-t1>up)up=-t1;if(t1+h1-h>dn)dn=t1+h1-h}up=Math.min(up,80);dn=Math.min(dn,80)}
      items.push({e:e,a:Math.max(a-up,0),b:Math.min(b+dn,DH),l:L,r:Rr,sig:String(e.className).split(' ')[0]});
    });
    // skeleton: the kinds of element this screen has had since it opened. Only they decide the spacing, so cards,
    // bubbles, tips and buttons coming and going during play do not move anything else.
    var pkey=page?page.className:'',sigs=items.map(function(it){return it.sig});
    if(!SK||SK.key!==pkey)SK={key:pkey,set:new Set(sigs)};
    else{var keep=new Set(sigs.filter(function(g){return SK.set.has(g)}));
      SK=keep.size<0.5*SK.set.size?{key:pkey,set:new Set(sigs)}:{key:pkey,set:keep}}
    var SKL=items.filter(function(it){return SK.set.has(it.sig)}),T0L=items.filter(function(it){return !SK.set.has(it.sig)});
    SKL.sort(function(x,y){return x.a-y.a});
    var cl=[];
    SKL.forEach(function(it){var c=cl[cl.length-1];if(c&&it.a<c.b-0.5){c.b=Math.max(c.b,it.b);c.items.push(it)}else cl.push({a:it.a,b:it.b,items:[it]});it.c=cl.length-1});
    // things of one kind on one row (the cards of a play, a row of buttons) move as one piece
    var TRN=[],rows={};
    T0L.sort(function(x,y){return x.a-y.a||x.l-y.l});
    T0L.forEach(function(it){var key=it.sig+':'+Math.round(it.a)+':'+Math.round(it.b),g=rows[key];
      if(g){g.l=Math.min(g.l,it.l);g.r=Math.max(g.r,it.r);g.els.push(it.e)}else{g=rows[key]={a:it.a,b:it.b,l:it.l,r:it.r,sig:it.sig,els:[it.e]};TRN.push(g)}});
    // rows that touch in the design (the two rows of a long play, a tag on a card) are one rigid piece
    var par=TRN.map(function(_,i){return i});
    function fnd(i){while(par[i]!==i)i=par[i]=par[par[i]];return i}
    function hit(x,y){return x.a<y.b-0.5&&y.a<x.b-0.5&&x.l<y.r-0.5&&y.l<x.r-0.5}
    var FXC=/^(hfx|hsub|hz|hsum|hnum|flowb)$/; // the round-end show over the table centre is one piece
    for(i=0;i<TRN.length;i++)for(k=i+1;k<TRN.length;k++)if(hit(TRN[i],TRN[k])||(FXC.test(TRN[i].sig)&&FXC.test(TRN[k].sig)))par[fnd(k)]=fnd(i);
    var BLm={},BL=[];
    TRN.forEach(function(g,i){var rt=fnd(i),B=BLm[rt];
      if(B){B.a=Math.min(B.a,g.a);B.b=Math.max(B.b,g.b);B.l=Math.min(B.l,g.l);B.r=Math.max(B.r,g.r);B.parts.push(g);B.els=B.els.concat(g.els)}
      else{B=BLm[rt]={a:g.a,b:g.b,l:g.l,r:g.r,parts:[g],els:g.els.slice()};BL.push(B)}});
    // a piece that sits on something of the skeleton (a bubble on a seat) moves with it
    BL.forEach(function(B){var best=0;B.parts.forEach(function(g){SKL.forEach(function(P){if(hit(g,P)){var o=Math.min(g.b,P.b)-Math.max(g.a,P.a);if(o>best){best=o;B.pin=P.c}}})})});
    BL.sort(function(x,y){return x.a-y.a});
    var FREE=BL.filter(function(B){return B.pin===undefined}),PIN=BL.filter(function(B){return B.pin!==undefined});
    PIN.forEach(function(B){B.c=B.pin});
    var n=cl.length,w,Wg,wb,cap,D,s,dy,ox,oy,fb,sh,placed;
    var a0=n?cl[0].a:0,bump=(n&&a0>0.5&&a0<TOPMIN)?TOPMIN-a0:0;
    var b0=n?DH-cl[n-1].b:DH,bcut=(n&&b0<60)?Math.max(0,Math.min(22,b0-12)):0; // no home-indicator band in a browser
    // R[k]: room gap k keeps for the come-and-go things inside it (k=n is the gap under the last block). A gap that once
    // needed the room keeps it for as long as this screen is open, so the layout does not breathe as they come and go.
    var mem=MEM[pkey]||(MEM[pkey]={}),gk=[],R=[],lim=[];
    for(k=1;k<n;k++){gk[k]=Math.round(cl[k-1].b)+'_'+Math.round(cl[k].a);lim[k]=Math.max(0,cl[k].a-cl[k-1].b-FLOOR)}
    gk[n]='B'+(n?Math.round(cl[n-1].b):0);lim[n]=Math.max(0,b0-bcut-FLOOR);
    for(k=1;k<n;k++)if(cl[k].items.some(function(it){return it.sig==='hand'||it.sig==='mjhand'}))lim[k]=0; // picked cards rise into the gap above a hand
    for(k=1;k<=n;k++)R[k]=Math.min(lim[k],mem[gk[k]]||0);
    function aboveY(y){var i=-1;for(var q=0;q<n;q++)if(cl[q].b<=y+0.5)i=q;return i}
    function belowY(y){for(var q=0;q<n;q++)if(cl[q].a>=y-0.5)return q;return n}
    function pp(X){return X.parts||[X]}
    var GT=8; // air kept between two pieces that sat one above the other in the design
    for(var pass=0;pass<8;pass++){
      w=[0];Wg=0;
      for(k=1;k<n;k++){var x=Math.max(0,lim[k]-R[k]);w.push(x);Wg+=x}
      wb=Math.max(0,lim[n]-R[n]);cap=Wg+wb;
      D=Math.min(dyF,MAXE)-bump+bcut;s=s0;dy=Math.min(dyF,MAXE);ox=0;oy=0;fb=false;
      if(D<-cap){fb=true;D=-cap;dy=D+bump-bcut;s=(H0-SAT-SAB)/(DH+dy);ox=(W0-390*s)/2}
      else if(dyF>MAXE){oy=(H0-SAT-SAB-(DH+MAXE)*s)/2}
      DY=Math.round(dy);
      var tot=cap||0,r=tot?D/tot:0;sh=[];
      for(k=0;k<n;k++)sh[k]=(k?sh[k-1]+w[k]*r:bump);
      map={c:cl,sh:sh};
      cl.forEach(function(c,k){c.items.forEach(function(it){it.d=sh[k]})});
      // everything else follows the spacing at its centre, then stays below whatever was above it in the design and above
      // whatever was below it (side by side or not: parts such as a seat's card count stick out of their box)
      PIN.forEach(function(B){B.d=sh[B.pin]});
      FREE.forEach(function(E){E.d=at((E.a+E.b)/2)});
      placed=SKL.concat(PIN);
      FREE.forEach(function(E){
        placed.forEach(function(P){var m=-1e9;pp(E).forEach(function(ge){pp(P).forEach(function(gp){if(gp.b<=ge.a)m=Math.max(m,gp.b+Math.min(ge.a-gp.b,GT)-ge.a)})});
          if(m>-1e8&&E.d<P.d+m)E.d=P.d+m});
        placed.push(E);
      });
      for(i=FREE.length-1;i>=0;i--){(function(E){
        placed.forEach(function(P){if(P===E)return;var M=1e9;pp(E).forEach(function(ge){pp(P).forEach(function(gp){if(gp.a>=ge.b)M=Math.min(M,gp.a-Math.min(gp.a-ge.b,GT)-ge.b)})});
          if(M<1e8&&E.d>P.d+M)E.d=P.d+M});
      })(FREE[i])}
      // still squeezed into something above? then the gap they share is too small: give it the missing room and lay out again
      var add={},any=false;
      BL.forEach(function(E){placed.forEach(function(P){
        if(P===E)return;
        pp(E).forEach(function(ge){pp(P).forEach(function(gp){
          var hi,lo,H,Lo;if(gp.b<=ge.a){hi=gp;lo=ge;H=P;Lo=E}else if(gp.a>=ge.b){hi=ge;lo=gp;H=E;Lo=P}else return;
          var v=hi.b+H.d+Math.min(lo.a-hi.b,GT)-(lo.a+Lo.d);
          if(v>0.5){var i0=Math.max(1,(H.c!==undefined?H.c:aboveY(hi.a))+1),j0=Lo.c!==undefined?Lo.c:belowY(lo.b);for(var q=i0;q<=j0;q++)add[q]=Math.max(add[q]||0,v+1)}
        })});
      })});
      for(var q in add){var nr=Math.min(lim[q],R[q]+add[q]);if(nr>R[q]+0.01){R[q]=nr;any=true}}
      if(!any)break;
    }
    for(k=1;k<=n;k++)if(R[k]>0&&mem[gk[k]]!==R[k]){mem[gk[k]]=R[k];saveMem()}
    place(s,dy,ox,oy+SAT);
    var dimc='';ovl.forEach(function(e){if(!dimc&&e.classList.contains('mask')){var c0=getComputedStyle(e);if(c0.display!=='none')dimc=c0.backgroundColor}});
    paintBg(page,fb?ox:0,dimc,np>1);
    SKL.forEach(function(it){shift(it.e,it.d)});
    BL.forEach(function(E){E.els.forEach(function(e){shift(e,E.d)})});
    big.forEach(function(o){
      var sa=at(o.a),sb=at(o.b);
      if(/auto|scroll/.test(o.cs.overflowY)){o.e.__h5h=o.e.style.height;o.e.style.height=Math.max(80,o.b-o.a+sb-sa)+'px';shift(o.e,sa)}
      else shift(o.e,at((o.a+o.b)/2));
    });
    overlays(ovl,m0,m1,kids.length);
    misc();
    info={ms:+(performance.now()-T0).toFixed(2),mode:fb?'fallback':'fill',s:s,dyF:Math.round(dyF),dy:DY,cap:Math.round(cap),D:Math.round(D),bump:bump,bcut:bcut,n:n,skel:SKL.length,trn:BL.length,pin:PIN.length,res:R.filter(function(x){return x>0}).map(Math.round)};
  }
  function overlays(ovl,m0,m1,off){
    var Hc=DH+DY,items=[];
    ovl.forEach(function(e,i){
      var j=off+i;
      if(m0[j][0]!==m1[j][0]||m0[j][1]!==m1[j][1]){   // follows the screen height
        var hh=m0[j][1],room=Hc-8,kk=1,dyb=0,dxb=0;
        if(hh>room+0.5&&m1[j][1]===hh&&getComputedStyle(e).position==='absolute'){
          var scr=null;for(var c2=0;c2<e.children.length;c2++){if(/auto|scroll/.test(getComputedStyle(e.children[c2]).overflowY)){scr=e.children[c2];break}}
          if(scr&&e.style.height){e.__h5h=e.style.height;e.style.height=Math.round(room)+'px'}
          else if(TR){kk=room/hh;var cs2=getComputedStyle(e),o2=(cs2.transformOrigin||'0 0').split(' '),ox2=parseFloat(o2[0])||0,oy2=parseFloat(o2[1])||0;
            dxb=(e.offsetWidth/2-ox2)*(1-kk);dyb=(hh-oy2)*(1-kk)}
        }
        setT(e,dxb,dyb,kk);return}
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

JS = JS.replace('__BUILD__', hashlib.md5(src.encode('utf-8')).hexdigest()[:8])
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
