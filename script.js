/* Add your own photos: put them in the images folder and add a line below. */
var IMAGES=[
  {src:'images/dawn-ridges.jpg',title:'Dawn Ridges',cat:'Nature'},
  {src:'images/midnight-skyline.jpg',title:'Midnight Skyline',cat:'City'},
  {src:'images/ringed-planet.jpg',title:'Ringed Planet',cat:'Space'},
  {src:'images/wave-bands.jpg',title:'Wave Bands',cat:'Abstract'},
  {src:'images/misty-pines.jpg',title:'Misty Pines',cat:'Nature'},
  {src:'images/neon-horizon.jpg',title:'Neon Horizon',cat:'City'},
  {src:'images/violet-nebula.jpg',title:'Violet Nebula',cat:'Space'},
  {src:'images/overlap.jpg',title:'Overlap',cat:'Abstract'},
  {src:'images/ocean-sunset.jpg',title:'Ocean Sunset',cat:'Nature'},
  {src:'images/golden-towers.jpg',title:'Golden Towers',cat:'City'},
  {src:'images/solar-eclipse.jpg',title:'Solar Eclipse',cat:'Space'},
  {src:'images/low-poly-aurora.jpg',title:'Low Poly Aurora',cat:'Abstract'}
];

(function(){
  var $=function(id){return document.getElementById(id)};
  var grid=$('grid'),filtersEl=$('filters'),lb=$('lb'),lbImg=$('lbimg');
  var cats=['All'];IMAGES.forEach(function(im){if(cats.indexOf(im.cat)<0)cats.push(im.cat);});
  var visible=[],pos=0,lastFocus=null,timer=null;

  /* thumbnails */
  var items=IMAGES.map(function(im,i){
    var b=document.createElement('button');b.type='button';b.className='item';b.setAttribute('aria-label','Open '+im.title);
    var img=document.createElement('img');img.src=im.src;img.alt=im.title+' ('+im.cat+')';img.loading='lazy';
    var cap=document.createElement('span');cap.className='cap';
    var t=document.createElement('b');t.textContent=im.title;var c=document.createElement('span');c.textContent=im.cat;
    cap.append(t,c);b.append(img,cap);
    b.onclick=function(){openLb(i);};
    grid.appendChild(b);return b;
  });

  /* filters */
  var chips=cats.map(function(c){
    var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=c;
    b.onclick=function(){apply(c);};filtersEl.appendChild(b);return b;
  });
  function apply(cat){
    visible=[];
    items.forEach(function(it,i){
      var show=cat==='All'||IMAGES[i].cat===cat;
      it.hidden=!show;it.classList.remove('big','pop');
      if(show)visible.push(i);
    });
    visible.forEach(function(idx,n){
      var it=items[idx];if(n%5===0&&visible.length>2)it.classList.add('big');
      it.style.animationDelay=(n*45)+'ms';void it.offsetWidth;it.classList.add('pop');
    });
    chips.forEach(function(b){b.setAttribute('aria-pressed',b.textContent===cat);});
    $('count').textContent=visible.length+(visible.length===1?' image':' images')+(cat==='All'?'':' in '+cat);
  }

  /* lightbox */
  function show(p){
    pos=(p+visible.length)%visible.length;var im=IMAGES[visible[pos]];
    lbImg.classList.remove('in');
    var pre=new Image();pre.onload=function(){lbImg.src=im.src;lbImg.alt=im.title;requestAnimationFrame(function(){lbImg.classList.add('in');});};pre.src=im.src;
    $('lbtitle').textContent=im.title;$('lbcat').textContent=im.cat;$('lbcount').textContent=(pos+1)+' / '+visible.length;
    var n=new Image();n.src=IMAGES[visible[(pos+1)%visible.length]].src;
  }
  function openLb(i){
    lastFocus=document.activeElement;pos=Math.max(0,visible.indexOf(i));
    lb.hidden=false;document.body.style.overflow='hidden';
    var multi=visible.length>1;$('lbprev').hidden=!multi;$('lbnext').hidden=!multi;$('lbplay').hidden=!multi;
    show(pos);$('lbclose').focus();
  }
  function closeLb(){stop();lb.hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus();}
  function next(){show(pos+1);}function prev(){show(pos-1);}
  function stop(){clearInterval(timer);timer=null;$('lbplay').setAttribute('aria-pressed','false');$('lbplay').textContent='▶ Slideshow';}
  function play(){
    if(timer){stop();return;}
    $('lbplay').setAttribute('aria-pressed','true');$('lbplay').textContent='❚❚ Pause';
    timer=setInterval(next,3000);
  }
  $('lbclose').onclick=closeLb;
  $('lbnext').onclick=function(){stop();next();};
  $('lbprev').onclick=function(){stop();prev();};
  $('lbplay').onclick=play;
  lb.addEventListener('click',function(e){if(e.target===lb||e.target.id==='stage')closeLb();});
  addEventListener('keydown',function(e){
    if(lb.hidden)return;
    if(e.key==='Escape')closeLb();
    else if(e.key==='ArrowRight'){stop();next();}
    else if(e.key==='ArrowLeft'){stop();prev();}
    else if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();play();}
    else if(e.key==='Tab'){
      var f=[].filter.call(lb.querySelectorAll('button'),function(b){return !b.hidden;});
      var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  /* swipe */
  var sx=null;
  lb.addEventListener('pointerdown',function(e){if(e.target===lbImg||e.target.id==='stage')sx=e.clientX;});
  lb.addEventListener('pointerup',function(e){
    if(sx===null)return;var dx=e.clientX-sx;sx=null;
    if(Math.abs(dx)>50){stop();dx<0?next():prev();}
  });
  apply('All');
})();
