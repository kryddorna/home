/* Kryddorna — plain JavaScript, no build step needed. */
"use strict";
/* ---- Spice tips data ---- */
const T = (ur, en) => ({ ur, en });
const tag = {
    roast: T("بھونائی", "Roasting"), whole: T("ثابت مصالحے", "Whole spices"), heat: T("مرچ کنٹرول", "Heat control"),
    tarka: T("تڑکا", "Tarka"), rice: T("چاول", "Rice"), store: T("سنبھال", "Storage"), salan: T("سالن", "Salan"),
    finish: T("آخری ٹچ", "Finishing"), dahi: T("دہی", "Dahi"),
};
const tips = [
    { mood: "warn", sass: 3, tag: tag.roast,
        ur: "زیرہ ہلکی آنچ پر بھونیں اور خوشبو آتے ہی پلیٹ میں نکال لیں۔ دھواں اٹھے تو وہ خوشبو کا اگلا لیول نہیں ہے!",
        en: "Dry-roast zeera on low heat and tip it onto a plate the moment it smells nutty. If it's smoking, that's not 'extra flavour' — that's a fire drill." },
    { mood: "smug", sass: 4, tag: tag.whole,
        ur: "پلاؤ کے لیے ہری الائچی بس ذرا سی چٹخائیں۔ خوشبو نکالنی ہے، پرانی دشمنی نہیں!",
        en: "For pulao, just crack the green elaichi lightly. You're releasing aroma, not settling an old family feud." },
    { mood: "eyeroll", sass: 4, tag: tag.heat,
        ur: "ہلدی پہلے ایک چٹکی ڈالیں، پھر رنگ دیکھیں۔ دال پکا رہے ہیں، مہندی کی تقریب نہیں سجا رہے!",
        en: "Haldi: start with one pinch, then judge the colour. You're cooking daal, not dyeing a mehndi dupatta." },
    { mood: "wink", sass: 3, tag: tag.finish,
        ur: "قصوری میتھی آخر میں ہتھیلیوں پر مسل کر ڈالیں۔ پوری مٹھی ڈال دی تو آج میتھی ہی مہمانِ خصوصی ہو گی!",
        en: "Crush kasuri methi between your palms and add it right at the end. Throw in a whole fistful and the methi becomes the chief guest." },
    { mood: "smug", sass: 3, tag: tag.roast,
        ur: "دھنیا ثابت ہو تو ذرا سا بھونیں، ٹھنڈا کریں، پھر کوٹیں۔ اتنا ہی جتنا چاہیے، محلے کی چکی کل بھی کھلی ہو گی!",
        en: "Toast whole dhania lightly, let it cool, then grind only what you need. The chakki down the road opens again tomorrow, promise." },
    { mood: "warn", sass: 5, tag: tag.heat,
        ur: "لال مرچ تھوڑی ڈال کر سالن چکھیں، پھر ضرورت ہو تو اور ڈالیں۔ واپس نکالنے والی چمچی ابھی ایجاد نہیں ہوئی!",
        en: "Add lal mirch a little at a time and taste as you go. The spoon that takes chilli back OUT hasn't been invented yet." },
    { mood: "proud", sass: 3, tag: tag.tarka,
        ur: "تڑکے میں پہلے زیرہ چٹخائیں، پھر لہسن ڈالیں۔ دونوں کو ایک ساتھ دوڑائیں گی تو لہسن جلنے میں پہلے نمبر پر آئے گا!",
        en: "In a tarka, let the zeera crackle first, then add the garlic. Race them together and garlic wins gold — in burning." },
    { mood: "wink", sass: 2, tag: tag.dahi,
        ur: "رائتے کے لیے بھنا زیرہ موٹا موٹا کوٹیں اور اوپر چھڑکیں۔ تھوڑی سی محنت پر اتنی واہ واہ؟ بس راز اپنے پاس رکھیے!",
        en: "Coarsely crush roasted zeera and scatter it over raita. Tiny effort, huge applause. Keep the secret to yourself." },
    { mood: "smug", sass: 4, tag: tag.rice,
        ur: "پلاؤ کا پانی ہلکا سا سمندر جیسا نمکین ہو۔ پھیکے چاول بعد میں ٹھیک نہیں ہوتے، بس پلیٹ میں بیٹھ کر آپ کو گھورتے رہتے ہیں!",
        en: "Salt your pulao water until it tastes like a mild sea. Bland rice can't be fixed later — it just sits on the plate, judging you." },
    { mood: "eyeroll", sass: 5, tag: tag.salan,
        ur: "مصالحہ تب تک بھونیں جب تک کناروں سے تیل نہ چھوڑ دے۔ ابھی سے بور ہو گئیں؟ مبارک ہو، آدھا کام ہو گیا!",
        en: "Bhuno the masala until the oil separates at the edges. Bored already? Congratulations, you're halfway there." },
    { mood: "wink", sass: 3, tag: tag.finish,
        ur: "گرم مصالحہ آخر میں ڈالیں۔ شروع میں ڈال دیا تو مہمانوں کے آنے سے پہلے ہی تھک کر سو جائے گا!",
        en: "Garam masala goes in at the end. Add it at the start and it'll be exhausted and asleep before the guests even arrive." },
    { mood: "warn", sass: 4, tag: tag.store,
        ur: "مصالحے ہوا بند برنی میں، چولہے سے دور رکھیں۔ چولہے کے ساتھ رکھا مصالحہ دان سہولت نہیں، خود کو آہستہ آہستہ بھون رہا ہے!",
        en: "Keep spices in airtight jars, away from the stove. A masala dabba next to the flame isn't 'convenient' — it's slow-roasting itself." },
    { mood: "shock", sass: 5, tag: tag.store,
        ur: "پسے ہوئے مصالحے چھ مہینے میں اپنا دم کھو دیتے ہیں۔ کزن کی شادی والی ہلدی؟ اب اسے رخصت کر دیں!",
        en: "Ground spices lose their punch in roughly six months. That haldi from your cousin's wedding? It's time to let it go." },
    { mood: "smug", sass: 4, tag: tag.salan,
        ur: "ادرک لہسن کا پیسٹ تب تک بھونیں جب تک کچی بو نہ چلی جائے۔ سالن میں کچا لہسن ایسا جرم ہے جس کے گواہ پورے دسترخوان پر بیٹھے ہوتے ہیں!",
        en: "Cook ginger-garlic paste until the raw smell is gone — about a minute. Raw lehsan in a salan is a crime with an entire dastarkhwan of witnesses." },
    { mood: "eyeroll", sass: 4, tag: tag.salan,
        ur: "قورمے کی پیاز گہری سنہری کریں، کالی نہیں۔ براؤن اور برباد میں فرق ہوتا ہے، چاہے دونوں ب سے شروع ہوں!",
        en: "For qorma, fry onions to a deep golden brown — not black. 'Caramelised' and 'cremated' are different words for a reason." },
    { mood: "shock", sass: 3, tag: tag.dahi,
        ur: "دہی پھینٹ کر دھیمی آنچ پر ڈالیں۔ تیز آنچ اور دہی کا ملاپ صرف پھٹا ہوا پچھتاوا دیتا ہے!",
        en: "Whisk the dahi and add it on low heat. High heat plus yogurt equals curdled regret." },
    { mood: "proud", sass: 4, tag: tag.rice,
        ur: "بریانی کو دم پر دس منٹ آرام کرنے دیں۔ ہر دو منٹ بعد ڈھکن اٹھانا نگرانی نہیں، تخریب کاری ہے!",
        en: "Let biryani rest on dum for ten minutes before you open it. Peeking every two minutes isn't supervision — it's sabotage." },
    { mood: "warn", sass: 3, tag: tag.whole,
        ur: "ثابت گرم مصالحہ تیل میں پہلے ڈالیں تاکہ خوشبو چھوڑے، اور کھانے سے پہلے تیز پتہ نکال دیں۔ کوئی مہمان اسے چبانا نہیں چاہتا!",
        en: "Bloom whole garam masala in the oil first, and fish out the tez patta before serving. No guest has ever wanted to chew a bay leaf." },
];
const chat = T("گپ شپ", "Chit-chat");
const pokes = [
    { mood: "wink", sass: 2, tag: chat, ur: "جی جی، فرمائیے! بس جلدی، ہانڈی چولہے پر ہے۔", en: "Yes, yes, tell me! Just be quick, the pot is on the stove." },
    { mood: "smug", sass: 3, tag: chat, ur: "میرا مشورہ مفت ہے، بس اس کے لیے صبر آپ کو خود لانا ہو گا۔", en: "My advice is free. The patience it needs, you'll have to bring yourself." },
    { mood: "proud", sass: 2, tag: chat, ur: "نمک اور مشورہ، دونوں اندازے سے ڈالیں۔ ناپ تول صرف دکان والوں کا کام ہے۔", en: "Salt and advice both go in by andaza. Measuring cups are for shopkeepers." },
    { mood: "eyeroll", sass: 3, tag: chat, ur: "کھانا ٹھنڈا ہو رہا ہے اور آپ مجھ سے گپ شپ کر رہے ہیں؟ پہلے کھائیں، پھر باتیں!", en: "The food is getting cold and you're chatting with me? Eat first, talk later!" },
    { mood: "wink", sass: 2, tag: chat, ur: "پوری ترکیب بتا دیتی، مگر آخری قدم صرف نانی جان کو معلوم ہے۔", en: "I'd share the whole recipe, but the final step is known only to Nani Jaan." },
    { mood: "proud", sass: 1, tag: chat, ur: "ایک کپ چائے ہوتی تو پوری کہانی سناتی، شروع سے آخر تک!", en: "With one cup of chai, I'd tell you the whole story, start to finish!" },
    { mood: "shock", sass: 2, tag: chat, ur: "اوہو! مصالحہ دان کھلا رہ گیا تھا۔ یاد دلانے کا شکریہ!", en: "Oh ho! I left the masala dabba open. Thanks for reminding me!" },
    { mood: "smug", sass: 3, tag: chat, ur: "میں چالیس سال سے کھانا پکا رہی ہوں، اور آج بھی سب سے مشکل سوال یہی ہے: آج کیا پکائیں؟", en: "Forty years of cooking, and the hardest question is still: what do we cook today?" },
];

/* ================= Spice sprinkles on click ================= */
(function sprinkles(){
  const colors = ["#cf4128", "#dba100", "#8f4926", "#6b831d", "#9f243c"];
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  window.addEventListener("pointerdown", function(event){
    if(event.button !== 0 || motion.matches) return;
    for(let i = 0; i < 16; i++){
      const grain = document.createElement("i");
      grain.className = "spice";
      grain.setAttribute("aria-hidden", "true");
      const drift = (Math.random() - .5) * 58;
      grain.style.left = event.clientX + "px";
      grain.style.top = event.clientY + "px";
      grain.style.background = colors[i % colors.length];
      grain.style.borderRadius = i % 3 === 0 ? "2px 6px" : "80% 30%";
      grain.style.width = (3 + Math.random() * 4) + "px";
      grain.style.height = (3 + Math.random() * 6) + "px";
      document.body.append(grain);
      const angle = Math.random() * 180;
      const anim = grain.animate([
        {transform: "translate(0,0) rotate(" + angle + "deg)", opacity: 1},
        {transform: "translate(" + drift * .55 + "px,9px) rotate(" + angle * 2 + "deg)", opacity: 1, offset: .26},
        {transform: "translate(" + drift + "px," + (30 + Math.random() * 60) + "px) rotate(" + angle * 3 + "deg)", opacity: 0}
      ], {duration: 500 + Math.random() * 320, easing: "ease-in"});
      anim.onfinish = function(){ grain.remove(); };
    }
  }, {passive: true});
})();

/* ================= Masala Boss (cook) ================= */
(function cook(){
  const stage = document.querySelector(".cook-stage");
  if(!stage) return;
  const $ = function(sel){ return stage.querySelector(sel); };
  const figure = $(".cook-figure");
  const hint = $(".poke-hint");
  const title = $(".cook-top h2");
  const [btnUr, btnEn] = stage.querySelectorAll(".lang-switch button");
  const tagEl = $(".tip-tag");
  const live = $(".cook-bubble .sr-only");
  const textEl = $(".tip-text");
  const meter = $(".sass-meter");
  const [btnPrev, btnNext, btnShuffle] = stage.querySelectorAll(".cook-controls .cook-btn");
  const count = $(".tip-count");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const UI = {
    ur: {title: "مصالحہ باس کے مشورے", hints: ["مجھ پر ٹیپ کریں، مشورہ مفت ہے!", "کلک کریں، ہانڈی کا ایک راز بتاتی ہوں!", "ٹیپ کریں: مشورہ مفت، مرچ اضافی!", "آئیے، دو منٹ گپ شپ ہو جائے!"], poke: "باورچی سے بات کریں", next: "اگلا مشورہ", shuffle: "کوئی بھی سنائیں", sass: "طنز", useful: "سو فیصد کام کا", warning: "گپ شپ", level: "طنز کی سطح "},
    en: {title: "Masala Boss says…", hints: ["Tap me, advice is free!", "Click me for a kitchen secret!", "Tap me: advice free, chilli extra!", "Come, let's have a little gup-shup!"], poke: "Talk to the cook", next: "Next tip", shuffle: "Surprise me", sass: "Sarcasm", useful: "Useful: 100%", warning: "Chit-chat", level: "Sarcasm level "}
  };
  const chili = function(on){
    return '<svg viewBox="0 0 24 16" class="chili' + (on ? " on" : "") + '" aria-hidden="true"><path d="M4 5q6 2 11 0 5-2 7 1-3 7-11 8-6 0-7-9z" fill="' + (on ? "#d6312a" : "#efe2cf") +
      '" stroke="#45273b" stroke-width="1.4" stroke-linejoin="round"/><path d="M3 6Q1 2 4 1" fill="none" stroke="#3f9b37" stroke-width="2" stroke-linecap="round"/></svg>';
  };
  const graphemes = function(text, lang){
    if(window.Intl && Intl.Segmenter) return Array.from(new Intl.Segmenter(lang, {granularity: "grapheme"}).segment(text), function(s){ return s.segment; });
    return Array.from(text);
  };

  let lang = "ur", index = 0, poke = null, pokeCount = 0, timer = 0, hintIndex = 0;

  function setMood(mood, talking){
    stage.className = "cook-stage mood-" + mood + (talking ? " talking" : "");
  }
  function replay(cls){
    figure.classList.remove("popped", "poked");
    void figure.offsetWidth; // restart CSS animation
    figure.classList.add(cls);
  }
  function render(){
    const tip = poke || tips[index];
    const t = UI[lang];
    const text = tip[lang];
    title.textContent = t.title;
    hint.textContent = t.hints[hintIndex % t.hints.length]; hint.lang = lang;
    figure.setAttribute("aria-label", t.poke);
    btnUr.setAttribute("aria-pressed", String(lang === "ur"));
    btnEn.setAttribute("aria-pressed", String(lang === "en"));
    btnNext.innerHTML = t.next + ' <span aria-hidden="true">✳</span>';
    btnShuffle.innerHTML = t.shuffle + ' <span aria-hidden="true">🎲</span>';
    tagEl.textContent = poke ? t.warning : tip.tag[lang];
    live.lang = lang; live.textContent = text;
    meter.setAttribute("aria-label", t.level + tip.sass + "/5");
    let m = "<span>" + t.sass + "</span>";
    for(let n = 1; n <= 5; n++) m += chili(n <= tip.sass);
    if(!poke) m += '<span class="useful">' + t.useful + "</span>";
    meter.innerHTML = m;
    count.textContent = (poke ? "—" : index + 1) + " / " + tips.length;

    textEl.lang = lang; textEl.dir = lang === "ur" ? "rtl" : "ltr";
    window.clearInterval(timer);
    const parts = graphemes(text, lang);
    const caret = '<span class="caret"></span>';
    if(reduce){ textEl.innerHTML = ""; textEl.append(text); textEl.insertAdjacentHTML("beforeend", caret); setMood(tip.mood, false); return; }
    let i = 0;
    textEl.innerHTML = caret;
    setMood(tip.mood, true);
    timer = window.setInterval(function(){
      i += 1;
      textEl.textContent = parts.slice(0, i).join("");
      textEl.insertAdjacentHTML("beforeend", caret);
      if(i >= parts.length){ window.clearInterval(timer); setMood(tip.mood, false); }
    }, lang === "ur" ? 34 : 24);
  }
  function go(step){ poke = null; index = (index + step + tips.length) % tips.length; replay("popped"); render(); }
  function shuffle(){ poke = null; let n = index; while(n === index) n = Math.floor(Math.random() * tips.length); index = n; replay("popped"); render(); }
  function doPoke(e){
    if(e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    poke = pokes[pokeCount % pokes.length]; pokeCount += 1;
    replay("poked"); render();
  }

  btnPrev.addEventListener("click", function(){ go(-1); });
  btnNext.addEventListener("click", function(){ go(1); });
  btnShuffle.addEventListener("click", shuffle);
  btnUr.addEventListener("click", function(){ lang = "ur"; render(); });
  btnEn.addEventListener("click", function(){ lang = "en"; render(); });
  figure.addEventListener("pointerdown", doPoke);
  figure.addEventListener("keydown", doPoke);

  // pupils follow the pointer
  if(!reduce){
    const svg = stage.querySelector(".cook-svg");
    window.addEventListener("pointermove", function(e){
      const b = svg.getBoundingClientRect();
      const dx = e.clientX - (b.left + b.width * .4), dy = e.clientY - (b.top + b.height * .31);
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
      stage.style.setProperty("--px", (dx / d * 2.6 * k).toFixed(2) + "px");
      stage.style.setProperty("--py", (dy / d * 2.6 * k).toFixed(2) + "px");
    }, {passive: true});
  }
  window.setInterval(function(){
    hintIndex += 1;
    const list = UI[lang].hints;
    hint.classList.remove("swap"); void hint.offsetWidth; hint.classList.add("swap");
    hint.textContent = list[hintIndex % list.length];
  }, 4000);
  render();
})();

/* ================= Reviews (saved in this browser) ================= */
(function reviews(){
  const section = document.getElementById("reviews");
  if(!section) return;
  const KEY = "kryddorna-reviews";
  const list = section.querySelector("div");
  const form = section.querySelector("form");
  const status = form.querySelector(".status");
  const stars = Array.from(form.querySelectorAll(".star"));
  let rating = 5;

  function load(){ try{ return JSON.parse(localStorage.getItem(KEY) || "[]"); }catch(e){ return []; } }
  function save(all){ try{ localStorage.setItem(KEY, JSON.stringify(all)); return true; }catch(e){ return false; } }
  function paintStars(){
    stars.forEach(function(label, i){
      const input = label.querySelector("input");
      input.checked = i + 1 === rating;
      label.querySelector("span").textContent = i < rating ? "★" : "☆";
    });
  }
  function show(){
    const all = load();
    list.querySelectorAll("p.empty, article.review").forEach(function(n){ n.remove(); });
    const oldMsg = list.querySelector("h2 + p"); if(oldMsg) oldMsg.remove();
    if(all.length === 0){
      const p = document.createElement("p"); p.className = "empty";
      p.textContent = "First to the table? Tell us which dish you tried.";
      list.append(p); return;
    }
    all.forEach(function(r){
      const a = document.createElement("article"); a.className = "review";
      const s = document.createElement("strong"); s.textContent = r.name;
      const st = document.createElement("div"); st.className = "stars"; st.setAttribute("aria-label", r.stars + " out of 5 stars"); st.textContent = "★".repeat(r.stars);
      const p = document.createElement("p"); p.textContent = r.comment;
      a.append(s, " · " + r.dish, st, p);
      list.append(a);
    });
  }
  stars.forEach(function(label, i){
    label.querySelector("input").addEventListener("change", function(){ rating = i + 1; paintStars(); });
  });
  form.addEventListener("submit", function(e){
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim(), comment = String(data.get("comment") || "").trim();
    if(!name || !comment){ status.textContent = "Please add your name and a comment."; return; }
    const all = load();
    all.unshift({id: Date.now(), name: name.slice(0, 60), dish: String(data.get("dish")), stars: rating, comment: comment.slice(0, 1000)});
    if(!save(all)){ status.textContent = "Your review could not be saved. Please try again."; return; }
    form.reset(); rating = 5; paintStars();
    status.textContent = "Your review is on the menu. Thank you!";
    show();
  });
  paintStars(); show();
})();
