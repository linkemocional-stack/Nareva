(function(){
  var WA="59169881727";
  var sys=document.body.dataset.sys, base=document.body.dataset.title;
  var arts=[].slice.call(document.querySelectorAll(".chp")), links=[].slice.call(document.querySelectorAll("#toc a"));
  var V=(window.NAREVA_VIDEOS||{})[sys]||{};
  document.querySelectorAll("[data-wa]").forEach(function(a){
    var m=a.dataset.msg||"Hola, tengo una consulta sobre "+base+" de Nareva";
    a.href="https://wa.me/"+WA+"?text="+encodeURIComponent(m);a.target="_blank";a.rel="noopener";
  });
  document.querySelectorAll(".vid").forEach(function(d){
    var id=V[d.dataset.v];
    if(id){d.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'" title="Video del capítulo" loading="lazy" allow="accelerometer;encrypted-media;picture-in-picture" allowfullscreen></iframe>';}
    else{d.innerHTML='<div class="nov"><i></i><span>Video de este capítulo: próximamente en YouTube.</span></div>';}
  });
  function show(){
    var k=(location.hash||"").replace("#c-","");
    var a=arts.filter(function(x){return x.dataset.k===k})[0]||arts[0];
    arts.forEach(function(x){
      var on=x===a;
      if(on&&x.hidden){x.hidden=false;}
      else if(!on){x.hidden=true;}
    });
    links.forEach(function(l){l.classList.toggle("on",l.dataset.k===a.dataset.k)});
    var on=document.querySelector("#toc a.on"); if(on&&on.scrollIntoView&&innerWidth>860){on.scrollIntoView({block:"nearest"});}
    document.title=a.querySelector("h1").textContent+" · NAREVA";
    if(a.dataset.seen){return} a.dataset.seen=1;
  }
  addEventListener("hashchange",function(){show();scrollTo({top:0})});
  show();
  var q=document.getElementById("q");
  if(q)q.addEventListener("input",function(){
    var t=q.value.toLowerCase().trim();
    links.forEach(function(l){l.hidden=t&&l.textContent.toLowerCase().indexOf(t)<0});
  });
  if(innerWidth<=860){var d=document.querySelector(".sdm");if(d&&location.hash)d.open=false;
    links.forEach(function(l){l.addEventListener("click",function(){d.open=false})});}
})();
