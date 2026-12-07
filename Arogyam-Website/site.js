/* Arogya Gramam – shared page script: language switch, mobile menu, BMI calculator, plate tabs */
(function(){
  var root = document.documentElement;

  function getLang(){
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ml" || q === "en") return q;
    try { var s = localStorage.getItem("arogyam-lang"); if (s === "ml" || s === "en") return s; } catch(e){}
    return "ml";
  }
  function setLang(lang, push){
    root.setAttribute("data-lang", lang);
    root.lang = lang;
    document.querySelectorAll(".langs button").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false"); });
    var t = document.querySelector('meta[name="title-' + lang + '"]');
    if (t) document.title = t.content;
    if (push){
      try { localStorage.setItem("arogyam-lang", lang); } catch(e){}
      var u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(null, "", u);
    }
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }
  window.AG_LANG = function(){ return root.getAttribute("data-lang") || "ml"; };

  document.addEventListener("DOMContentLoaded", function(){
    setLang(getLang(), false);
    document.querySelectorAll(".langs button").forEach(function(b){
      b.addEventListener("click", function(){ setLang(b.dataset.lang, true); });
    });

    var burger = document.querySelector(".burger"), menu = document.querySelector(".menu");
    if (burger && menu){
      burger.addEventListener("click", function(){
        var open = menu.classList.toggle("open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
      menu.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ menu.classList.remove("open"); }); });
    }

    // YouTube: load the player only when clicked (keeps pages fast)
    document.querySelectorAll(".yt").forEach(function(box){
      function play(){
        if (box.querySelector("iframe")) return;
        var f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + box.dataset.id + "?autoplay=1&rel=0";
        f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        f.allowFullscreen = true; f.title = box.getAttribute("aria-label") || "YouTube video";
        box.innerHTML = ""; box.appendChild(f);
      }
      box.addEventListener("click", play);
      box.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " "){ e.preventDefault(); play(); } });
    });

    // Plate tabs (men / women)
    document.querySelectorAll("[data-tabs]").forEach(function(box){
      var btns = box.querySelectorAll(".tabs button");
      btns.forEach(function(b){
        b.addEventListener("click", function(){
          btns.forEach(function(x){ x.setAttribute("aria-selected", x === b ? "true" : "false"); });
          box.querySelectorAll("[data-panel]").forEach(function(p){ p.hidden = p.dataset.panel !== b.dataset.tab; });
        });
      });
    });

    // BMI calculator
    var f = document.getElementById("bmi-form");
    if (f){
      var cats = [
        { max: 18.5, cls: "c1", ml: "ഭാരക്കുറവ്", en: "Underweight", tip_ml: "ഡോക്ടറുടെയോ ഡയറ്റീഷ്യന്റെയോ ഉപദേശം തേടുക; പോഷകസമൃദ്ധമായ ഭക്ഷണം ഉറപ്പാക്കുക.", tip_en: "Talk to a doctor or dietitian and make sure you eat enough nourishing food." },
        { max: 25, cls: "c2", ml: "ആരോഗ്യകരമായ ഭാരം", en: "Healthy weight", tip_ml: "നല്ലത്! സമീകൃത ഭക്ഷണവും ദിവസേനയുള്ള വ്യായാമവും തുടരുക.", tip_en: "Good! Keep up a balanced diet and daily exercise." },
        { max: 30, cls: "c3", ml: "അമിതഭാരം", en: "Overweight", tip_ml: "മധുരവും എണ്ണയും കുറയ്ക്കുക, ദിവസവും 30 മിനിറ്റ് നടക്കുക.", tip_en: "Cut down on sugar and oil, and walk for 30 minutes every day." },
        { max: 35, cls: "c4", ml: "പൊണ്ണത്തടി – ഗ്രേഡ് 1", en: "Obesity – Class I", tip_ml: "ഡോക്ടറെ കണ്ട് ഷുഗർ, BP, കൊളസ്ട്രോൾ എന്നിവ പരിശോധിക്കുക.", tip_en: "See a doctor and check your sugar, BP and cholesterol." },
        { max: 40, cls: "c5", ml: "പൊണ്ണത്തടി – ഗ്രേഡ് 2", en: "Obesity – Class II", tip_ml: "ഡോക്ടറുടെ നിർദ്ദേശപ്രകാരം ഭാരം കുറയ്ക്കാനുള്ള പദ്ധതി തുടങ്ങുക.", tip_en: "Start a weight-loss plan with your doctor's advice." },
        { max: Infinity, cls: "c6", ml: "പൊണ്ണത്തടി – ഗ്രേഡ് 3", en: "Obesity – Class III", tip_ml: "എത്രയും വേഗം ഡോക്ടറുടെ സഹായം തേടുക.", tip_en: "Please get medical help soon." }
      ];
      var out = document.getElementById("bmi-out"), last = null;
      function render(){
        var lang = window.AG_LANG();
        if (!last){
          out.innerHTML = lang === "en"
            ? '<div class="big" style="color:#9aa89c">–</div><div class="cat">Enter your weight and height</div>'
            : '<div class="big" style="color:#9aa89c">–</div><div class="cat">ഭാരവും ഉയരവും നൽകുക</div>';
          return;
        }
        var c = last.c, pos = Math.max(0, Math.min(100, (last.bmi - 12) / (45 - 12) * 100));
        var color = getComputedStyle(document.querySelector("." + c.cls)).backgroundColor;
        out.innerHTML = '<div class="big" style="color:' + color + '">' + last.bmi.toFixed(1) + '</div>' +
          '<div class="cat" style="color:' + color + '">' + (lang === "en" ? c.en : c.ml) + '</div>' +
          '<div class="gauge"><i style="left:calc(' + pos + '% - 2px)"></i></div>' +
          '<p style="margin:12px 0 0">' + (lang === "en" ? c.tip_en : c.tip_ml) + '</p>';
      }
      function calc(e){
        if (e) e.preventDefault();
        var w = parseFloat(f.weight.value), h = parseFloat(f.height.value);
        if (f.unit.value === "cm") h = h / 100;
        if (!(w > 0) || !(h > 0.5) || h > 2.6){ last = null; render(); return; }
        var bmi = w / (h * h), c = cats.filter(function(x){ return bmi < x.max; })[0];
        last = { bmi: bmi, c: c }; render();
      }
      f.addEventListener("submit", calc);
      f.addEventListener("input", calc);
      document.addEventListener("langchange", render);
      render();
    }
  });
})();
