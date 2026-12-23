/* Home behaviour: project panel, About panel, Gallery panel, next/back buttons, menu close */
(function(){function init(){try{var stack=document.getElementById('hx-stack');var view=document.getElementById('hx-view');if(!stack||!view){return}var hint=document.querySelector('.hx-hint');var right=stack.parentNode;var current=null;function isDesk(){return window.matchMedia('(min-width:992px)').matches}function items(){return [].slice.call(stack.querySelectorAll('.hx-item'))}function rows(){return [].slice.call(document.querySelectorAll('.hx-row[data-case]'))}function sections(){return [].slice.call(view.querySelectorAll('section.cs[id]'))}function sec(id){if(id==='about')return view.querySelector('section.ab');if(id==='gallery')return view.querySelector('section.gl');return sections().filter(function(s){return s.id===id})[0]}function active(id){rows().forEach(function(r){r.classList.toggle('is-active',r.getAttribute('data-case')===id)})}function spy(){if(current)return;var its=items();if(!its.length)return;var ref=isDesk()?stack.getBoundingClientRect().top+stack.clientHeight*0.3:window.innerHeight*0.3;var cur=its[0];its.forEach(function(it){if(it.getBoundingClientRect().top<=ref)cur=it});active(cur.getAttribute('data-case'))}function place(){if(isDesk()){var r=right.getBoundingClientRect();var top=Math.max(r.top,110);view.style.left=r.left+'px';view.style.width=r.width+'px';view.style.top=top+'px';view.style.height=(window.innerHeight-top-24)+'px';view.style.maxHeight='none';document.documentElement.style.overflow=''}else{view.style.left='';view.style.width='';view.style.top='';view.style.height='';view.style.maxHeight='';document.documentElement.style.overflow='hidden'}}function playVids(s){[].slice.call(s.querySelectorAll('video')).forEach(function(v){try{v.muted=true;v.defaultMuted=true;v.loop=true;v.autoplay=true;v.setAttribute('muted','');v.setAttribute('loop','');v.setAttribute('playsinline','');var p=v.play();if(p&&p.catch){p.catch(function(){})}}catch(e){}})}function fit(){var g=sec('gallery');if(!g)return;[].slice.call(g.querySelectorAll('.gl-item')).forEach(function(it){var m=it.querySelector('.gl-media');if(!m)return;var v=it.querySelector('video');var im=it.querySelector('img.gl-img');function set(w,h){if(!w||!h)return;if(v){m.style.aspectRatio=w+' / '+h}it.classList.toggle('is-land',w/h>=1.15)}if(v){if(v.videoWidth){set(v.videoWidth,v.videoHeight)}if(!v._glf){v._glf=1;try{v.preload='auto'}catch(e){}v.addEventListener('loadedmetadata',function(){set(v.videoWidth,v.videoHeight)});v.addEventListener('loadeddata',function(){set(v.videoWidth,v.videoHeight)})}}else if(im){if(im.naturalWidth){set(im.naturalWidth,im.naturalHeight)}else if(!im._glf){im._glf=1;im.addEventListener('load',function(){set(im.naturalWidth,im.naturalHeight)})}}})}function open(id){var target=sec(id);if(!target)return;var y0=window.pageYOffset;var panel=(id==='about'||id==='gallery');sections().forEach(function(s){s.style.display=s===target?'':'none'});var ab=sec('about');if(ab)ab.style.display=id==='about'?'':'none';var gl=sec('gallery');if(gl)gl.style.display=id==='gallery'?'':'none';view.classList.toggle('is-about',panel);current=id;stack.classList.add('is-hidden');view.classList.add('is-open');place();view.scrollTop=0;if(hint)hint.classList.add('is-off');active(panel?'':id);playVids(target);if(id==='gallery'){fit();[350,1200,3000,6000,10000].forEach(function(ms){window.setTimeout(function(){if(current==='gallery')fit()},ms)})}window.setTimeout(function(){if(current===id)playVids(target)},350);[0,60,160,360,700].forEach(function(ms){window.setTimeout(function(){if(current&&isDesk()&&Math.abs(window.pageYOffset-y0)>1){window.scrollTo({top:y0,left:0,behavior:'instant'})}},ms)})}function close(){if(!current)return;current=null;view.classList.remove('is-open');view.classList.remove('is-about');stack.classList.remove('is-hidden');view.style.left='';view.style.width='';view.style.top='';view.style.height='';view.style.maxHeight='';document.documentElement.style.overflow='';if(hint)hint.classList.toggle('is-off',stack.scrollTop>24);spy()}function stop(e){e.preventDefault();e.stopImmediatePropagation()}document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var al=t.closest('a[href$="#about"],a[href$="#gallery"]');if(al&&!t.closest('#hx-view')&&document.getElementById('hx-view')){var d0=t.closest('details');if(d0)d0.removeAttribute('open');stop(e);open((al.getAttribute('href')||'').slice(-8)==='#gallery'?'gallery':'about');return}var ml=t.closest('.wx-menu-panel a');if(ml){var d=t.closest('details');if(d)d.removeAttribute('open');return}var nb=t.closest('.hx-vbtn-next');if(nb&&current){stop(e);if(current==='about'||current==='gallery')return;var ss=sections();var ci=ss.indexOf(sec(current));var ns=ss[(ci+1)%ss.length];if(ns)open(ns.id);return}var bk=t.closest('.hx-vbtn');if(bk){stop(e);close();return}var nx=t.closest('#hx-view a');if(nx){var h=nx.getAttribute('href')||'';if(h.charAt(0)==='#'&&sec(h.slice(1))){stop(e);open(h.slice(1))}return}var tr=t.closest('.hx-row[data-case]');if(tr){stop(e);open(tr.getAttribute('data-case'));return}var it=t.closest('.hx-item[data-case]');if(it&&(t.closest('.hx-lead')||t.closest('.hx-read'))){stop(e);open(it.getAttribute('data-case'))}},true);document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});stack.addEventListener('scroll',function(){spy();if(hint&&!current){hint.classList.toggle('is-off',stack.scrollTop>24)}},{passive:true});window.addEventListener('scroll',spy,{passive:true});window.addEventListener('resize',function(){if(current)place();spy()});window.addEventListener('load',fit);sections().forEach(function(s){s.style.display='none'});var ab0=sec('about');if(ab0)ab0.style.display='none';var gl0=sec('gallery');if(gl0)gl0.style.display='none';fit();spy();var hh=(location.hash||'').replace('#','').replace('hx-','');if(sec(hh))open(hh);window.addEventListener('hashchange',function(){var h2=(location.hash||'').replace('#','').replace('hx-','');if(sec(h2)&&current!==h2)open(h2)})}catch(err){if(window.console)console.error('hx',err)}}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}})();

/* Project images and videos slide up and fade in as they enter the viewport */
(function(){
  if(!('IntersectionObserver' in window))return;
  var els=[].slice.call(document.querySelectorAll('.cs-img,.cs-video'));
  if(!els.length)return;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){en.target.classList.add('is-in')}
      else if(en.boundingClientRect.width===0){en.target.classList.remove('is-in')}
    });
  },{threshold:0.06,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(el){el.classList.add('rv');if(reduce)el.classList.add('rv-soft');io.observe(el)});
})();

/* Case study layer: group each case study into sections, and list them under the active project in the Index */
(function(){
  function slug(t){return (t||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')}
  function group(){
    var out={};
    [].slice.call(document.querySelectorAll('section.cs[id]')).forEach(function(s){
      var main=s.querySelector('.cs-main');if(!main||main.querySelector('.cs-sec')){return}
      var cur=null,list=[],used={};
      [].slice.call(main.children).forEach(function(k){
        if(k.classList.contains('cs-flabel')){
          var base=s.id+'-'+slug(k.textContent),id=base,n=2;
          while(used[id]){id=base+'-'+(n++)}used[id]=1;
          cur=document.createElement('div');cur.className='cs-sec';cur.id=id;
          main.insertBefore(cur,k);cur.appendChild(k);list.push({el:cur,label:k.textContent})
        }else if(cur){cur.appendChild(k)}
      });
      out[s.id]=list
    });
    return out
  }
  function init(){
    var groups=group();
    var view=document.getElementById('hx-view'),rows=document.querySelector('.hx-rows');
    if(!view||!rows){return}
    var subs={};
    Object.keys(groups).forEach(function(id){
      var row=rows.querySelector('.hx-row[data-case="'+id+'"]');if(!row||!groups[id].length){return}
      var sub=document.createElement('div');sub.className='hx-sub';sub.setAttribute('data-for',id);
      var list=document.createElement('div');list.className='hx-sublist';
      groups[id].forEach(function(g){
        var a=document.createElement('a');a.className='hx-sublink';a.href='#'+g.el.id;a.textContent=g.label;a.setAttribute('data-sec',g.el.id);list.appendChild(a)
      });
      sub.appendChild(list);row.parentNode.insertBefore(sub,row.nextSibling);subs[id]=sub;
      var cs=view.querySelector('section.cs#'+id);
      if(cs&&!cs.querySelector('.cs-chips')){
        var nav=document.createElement('nav');nav.className='cs-chips';nav.setAttribute('aria-label','Sections');
        groups[id].forEach(function(g){
          var c=document.createElement('a');c.className='cs-chip';c.href='#'+g.el.id;c.textContent=g.label;c.setAttribute('data-sec',g.el.id);nav.appendChild(c)
        });
        cs.insertBefore(nav,cs.firstChild)
      }
    });
    function openId(){
      if(!view.classList.contains('is-open')||view.classList.contains('is-about')){return null}
      var ss=[].slice.call(view.querySelectorAll('section.cs[id]'));
      for(var i=0;i<ss.length;i++){if(ss[i].style.display!=='none'){return ss[i].id}}
      return null
    }
    var shown=null,lockSec=null,lockUntil=0;
    function spy(){
      var id=openId();if(!id||!subs[id]){return}
      var line=view.getBoundingClientRect().top+140,cur=groups[id][0];
      var lk=Date.now()<lockUntil?groups[id].filter(function(g){return g.el.id===lockSec})[0]:null;
      groups[id].forEach(function(g){if(g.el.getBoundingClientRect().top<=line){cur=g}});
      if(view.scrollHeight-view.scrollTop-view.clientHeight<4&&view.scrollTop>0){cur=groups[id][groups[id].length-1]}
      if(lk){cur=lk}
      [].slice.call(subs[id].querySelectorAll('.hx-sublink')).forEach(function(a){a.classList.toggle('is-on',a.getAttribute('data-sec')===cur.el.id)});
      var cs=document.getElementById(id);
      if(cs){[].slice.call(cs.querySelectorAll('.cs-chip')).forEach(function(a){
        var on=a.getAttribute('data-sec')===cur.el.id;a.classList.toggle('is-on',on);
        if(on){a.setAttribute('aria-current','true');var bar=a.parentNode;if(bar.scrollWidth>bar.clientWidth){bar.scrollLeft=a.offsetLeft-16}}else{a.removeAttribute('aria-current')}
      })}
    }
    function sync(){
      var id=openId();
      if(id!==shown){
        shown=id;
        Object.keys(subs).forEach(function(k){subs[k].classList.toggle('is-open',k===id)});
        [].slice.call(rows.querySelectorAll('.hx-row')).forEach(function(r){r.classList.toggle('is-expanded',r.getAttribute('data-case')===id)})
      }
      spy()
    }
    new MutationObserver(sync).observe(view,{attributes:true,attributeFilter:['class','style'],subtree:true});
    view.addEventListener('scroll',spy,{passive:true});
    function jump(e){
      var a=e.target.closest?e.target.closest('.hx-sublink,.cs-chip'):null;if(!a){return}
      e.preventDefault();e.stopPropagation();
      var t=document.getElementById(a.getAttribute('data-sec'));if(!t){return}
      lockSec=a.getAttribute('data-sec');lockUntil=Date.now()+1000;setTimeout(spy,1050);spy();
      var bar=a.classList.contains('cs-chip')?a.parentNode.offsetHeight:0;
      var y=t.getBoundingClientRect().top-view.getBoundingClientRect().top+view.scrollTop-24-bar;
      view.scrollTo({top:Math.max(0,y),behavior:'smooth'})
    }
    rows.addEventListener('click',jump,true);
    view.addEventListener('click',jump,true);
    sync()
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}
})();

/* Strategy / Design switch: swaps the Index rows and the project cards between the two lanes */
(function(){
  function init(){
    var stack=document.getElementById('hx-stack'),view=document.getElementById('hx-view'),idx=document.querySelector('.hx-index');
    if(!stack||!view||!idx){return}
    var hold=document.createElement('div'),lane=null;
    [].slice.call(idx.querySelectorAll('.hx-row[data-case]')).forEach(function(r){if(!r.getAttribute('data-lane')){r.setAttribute('data-lane','design')}});
    [].slice.call(stack.querySelectorAll('.hx-item')).forEach(function(i){if(!i.getAttribute('data-lane')){i.setAttribute('data-lane','design')}});
    [].slice.call(idx.querySelectorAll('.hx-sub[data-for]')).forEach(function(s){
      var r=idx.querySelector('.hx-row[data-case="'+s.getAttribute('data-for')+'"]');if(r){s.setAttribute('data-lane',r.getAttribute('data-lane'))}
    });
    var count=idx.querySelector('.hx-ihead span:last-child');
    function pad(n){return n<10?'0'+n:''+n}
    function apply(next){
      if(next===lane){return}
      lane=next;
      [].slice.call(stack.querySelectorAll('.hx-item')).forEach(function(i){if(i.getAttribute('data-lane')!==next){hold.appendChild(i)}});
      [].slice.call(hold.querySelectorAll('.hx-item')).forEach(function(i){if(i.getAttribute('data-lane')===next){stack.appendChild(i)}});
      idx.setAttribute('data-lane',next);
      [].slice.call(document.querySelectorAll('.hx-lane')).forEach(function(b){
        var on=b.getAttribute('data-pick')===next;b.classList.toggle('is-on',on);b.setAttribute('aria-selected',on?'true':'false')
      });
      if(count){var n=idx.querySelectorAll('.hx-row[data-lane="'+next+'"]').length;count.textContent='['+pad(n)+' Projects]'}
      stack.scrollTop=0;
      try{stack.dispatchEvent(new Event('scroll'))}catch(e){}
    }
    function closeView(){
      if(!view.classList.contains('is-open')){return}
      var back=view.querySelector('.hx-vbtn:not(.hx-vbtn-next)');if(back){back.click()}
    }
    function caseOpen(){
      var ss=[].slice.call(view.querySelectorAll('section.cs[id]'));
      for(var i=0;i<ss.length;i++){if(ss[i].style.display!=='none'&&view.classList.contains('is-open')&&!view.classList.contains('is-about')){return ss[i].id}}
      return null
    }
    var h=(location.hash||'').replace('#','').replace('hx-','');
    var hr=h?idx.querySelector('.hx-row[data-case="'+h+'"]'):null;
    apply(hr?hr.getAttribute('data-lane'):'design');
    document.addEventListener('click',function(e){
      var b=e.target.closest?e.target.closest('.hx-lane'):null;if(!b){return}
      e.preventDefault();closeView();apply(b.getAttribute('data-pick'))
    });
    window.addEventListener('click',function(e){
      var t=e.target;if(!t.closest){return}
      var rw=t.closest('.hx-row[data-case]');
      if(rw&&e.isTrusted&&rw.getAttribute('data-case')===caseOpen()){e.preventDefault();e.stopPropagation();closeView();return}
      var a=t.closest('[data-go]');
      if(a){
        var row=idx.querySelector('.hx-row[data-case="'+a.getAttribute('data-go')+'"]');if(!row){return}
        e.preventDefault();e.stopPropagation();closeView();apply(row.getAttribute('data-lane'));row.click();return
      }
      var nb=t.closest('.hx-vbtn-next');
      if(nb){
        var cur=caseOpen();if(!cur){return}
        var rs=[].slice.call(idx.querySelectorAll('.hx-row[data-lane="'+lane+'"]'));
        var ci=-1;rs.forEach(function(r,i){if(r.getAttribute('data-case')===cur){ci=i}});
        if(ci<0){return}
        e.preventDefault();e.stopPropagation();rs[(ci+1)%rs.length].click()
      }
    },true)
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}
})();
