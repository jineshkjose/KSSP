/* Renders the recipe list and cards from data.js in the current language */
(function(){
  var D = window.AROGYAM;
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function tbl(rows){ return '<table class="nut">' + rows.map(function(r){ return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>'; }).join("") + '</table>'; }

  function render(){
    var lang = window.AG_LANG ? window.AG_LANG() : "ml";
    var t = D.ui[lang];
    document.getElementById("rc-count").textContent = D.recipes.length + " " + t.count;
    document.getElementById("rc-toc").innerHTML = D.recipes.map(function(r, i){
      return '<li><a href="#'+r.id+'"><span class="rc-tw"><img src="'+r.image+'" alt="" loading="lazy"><span class="rc-num">'+(i+1)+'</span></span><span>'+esc(r[lang].title)+'</span></a></li>';
    }).join("");
    document.getElementById("rc-recipes").innerHTML = D.recipes.map(function(r, i){
      var x = r[lang], main = "";
      if (x.ingredients.length) main += '<h3>'+esc(t.ingredients)+'</h3><ul class="ing">' + x.ingredients.map(function(s){ return '<li>'+esc(s)+'</li>'; }).join("") + '</ul>';
      if (x.method.length) main += '<h3>'+esc(t.method)+'</h3><ol class="steps2">' + x.method.map(function(s){ return '<li>'+esc(s)+'</li>'; }).join("") + '</ol>';
      if (x.notes.length) main += '<div class="rc-notes"><h3>'+esc(t.notes)+'</h3><ul>' + x.notes.map(function(s){ return '<li>'+esc(s)+'</li>'; }).join("") + '</ul></div>';
      var side = '<h3>'+esc(t.nutrition)+'</h3>' + tbl(x.nutrition);
      if (x.breakdown) side += '<div class="rc-bd"><h4>'+esc(t.breakdown)+'</h4>' + tbl(x.breakdown) + '</div>';
      return '<article class="rc" id="'+r.id+'">' +
        '<img class="rc-photo" src="'+r.image+'" alt="'+esc(x.title)+'" loading="lazy">' +
        '<div class="rc-head"><h2><span class="rc-num">'+(i+1)+'</span>'+esc(x.title)+'</h2>' +
        '<div class="rc-tags">' + x.tags.map(function(g){ return '<span class="rc-tag">'+esc(g)+'</span>'; }).join("") + '</div>' +
        '<div class="rc-serving">'+esc(x.serving)+'</div></div>' +
        '<div class="rc-body"><div class="rc-main">'+main+'</div><aside class="rc-side">'+side+'</aside></div>' +
        '<a class="rc-totop" href="#top">↑ '+esc(t.top)+'</a></article>';
    }).join("");
  }
  document.addEventListener("langchange", render);
  if (document.readyState !== "loading") render(); else document.addEventListener("DOMContentLoaded", render);
})();
