(function () {
  const FILLINGS = [
    { name: "Клубничная — ваниль или шоколад", cat: "berry", extra: 0, tag: "Хит заказов", desc: "Нежный бисквит на выбор (ваниль или шоколад), крем-чиз на сливках и ягодное конфи из спелой клубники.", layers: ["Крем-чиз на натуральных сливках", "Конфи из спелой клубники", "Ванильный или шоколадный бисквит"] },
    { name: "Шоколад–банан", cat: "choco", extra: 0, tag: "Любимец детей", desc: "Насыщенный шоколадный бисквит, спелый банан в мягкой карамели и сливочный крем-чиз.", layers: ["Сливочный крем-чиз", "Спелый банан в карамели", "Влажный шоколадный бисквит"] },
    { name: "Ежевика", cat: "berry", extra: 0, tag: "Ягодная свежесть", desc: "Воздушный ванильный бисквит с бархатным ежевичным пюре лёгкой кислинки и нежным сырным кремом.", layers: ["Крем-чиз на сливках", "Ежевичное конфи с ягодами", "Воздушный ванильный бисквит"] },
    { name: "Манго", cat: "exotic", extra: 0, tag: "Солнечный вкус", desc: "Тропическое пюре альфонсо-манго в сочетании с плотным кремом на маскарпоне и ванильным коржом.", layers: ["Сырный крем со сливками", "Тропическое компоте из манго", "Ванильный бисквит"] },
    { name: "Маракуйя–банан", cat: "exotic", extra: 0, tag: "Яркий контраст", desc: "Освежающая кислинка маракуйи, сладкий банан и нежный сливочный мусс-крем.", layers: ["Нежный крем-чиз", "Маракуйя и спелый банан", "Ванильный бисквит"] },
    { name: "Сникерс — шоколад, карамель, арахис", cat: "choco", extra: 0, tag: "Сытный десерт", desc: "Шоколадные коржи, тягучая домашняя солёная карамель, обжаренный арахис и шоколадный крем.", layers: ["Шоколадно-сливочный крем", "Домашняя карамель и жареный арахис", "Шоколадный бисквит"] },
    { name: "Медовик", cat: "exotic", extra: 0, tag: "Домашняя классика", desc: "Тонкие ароматные медовые коржи на цветочном мёде со сметанно-сливочным кремом.", layers: ["Сметанно-сливочный крем", "Карамельная пропитка", "Тонкие медовые коржи"] },
    { name: "Малина — ваниль или шоколад", cat: "berry", extra: 0, tag: "Нежная ягода", desc: "Душистая малина в бархатном конфи с бисквитом на ваш выбор — классическим ванильным или шоколадным.", layers: ["Крем-чиз на сливках", "Конфи из садовой малины", "Ванильный или шоколадный бисквит"] },
    { name: "Вишня — ваниль или шоколад", cat: "berry", extra: 0, tag: "Яркая вишня", desc: "Цельная вишня в густом ягодном соусе с нежным кремом и ванильными либо шоколадными коржами.", layers: ["Крем-чиз на сливках", "Вишнёвое компоте с цельной ягодой", "Ванильный или шоколадный бисквит"] },
    { name: "Красный бархат с клубникой", cat: "berry", extra: 0, tag: "Праздничный разрез", desc: "Бархатные влажные коржи с лёгкой шоколадной нотой, белоснежный крем-чиз и клубничная начинка.", layers: ["Белоснежный крем-чиз", "Клубничное конфи", "Коржи «Красный бархат»"] },
    { name: "Красный бархат с вишней", cat: "berry", extra: 0, tag: "Контраст вкусов", desc: "Эффектный красный бисквит в сочетании с вишнёвой кислинкой и плотным сливочным кремом.", layers: ["Белоснежный крем-чиз", "Вишнёвая прослойка", "Коржи «Красный бархат»"] },
    { name: "Чёрная смородина", cat: "berry", extra: 0, tag: "Аромат лета", desc: "Насыщенный ягодный вкус чёрной смородины, который идеально балансирует сладость сливочного крема.", layers: ["Крем-чиз на сливках", "Прослойка из чёрной смородины", "Ванильный бисквит"] },
    { name: "Шоколадный с белым и молочным муссом", cat: "choco", extra: 400, tag: "Авторский · +400 ₽/кг", desc: "Шоколадный бисквит и два слоя воздушного бельгийского мусса — на белом и молочном шоколаде.", layers: ["Мусс на белом шоколаде", "Мусс на молочном шоколаде", "Шоколадный бисквит"] },
    { name: "Фисташка–малина", cat: "exotic", extra: 400, tag: "Авторский · +400 ₽/кг", desc: "Бисквит и крем на натуральной фисташковой пасте с яркой прослойкой из спелой малины.", layers: ["Фисташковый крем-чиз", "Малиновое конфи", "Фисташковый бисквит"] }
  ];

  const state = {
    weightMode: "bento450",
    kg: 1.5,
    fillingIndex: 0,
    occasion: "День рождения",
    inscription: "С ДНЁМ РОЖДЕНИЯ, МОЙ ЛЮБИМЫЙ ЧЕЛОВЕЧЕК",
    decor: "hearts",
    collage: false
  };
  const DECOR_MAP = {
    hearts: { label: "красные сердечки", items: ["♥", "♥", "♥", "♥", "♥", "♥"], color: "#c8332b" },
    stars: { label: "золотые звёзды", items: ["✦", "★", "✦", "★", "✦", "★"], color: "#c58f2a" },
    berries: { label: "ягодный акцент", items: ["●", "●", "●", "●", "●", "●"], color: "#8c1d40" },
    minimal: { label: "минимализм без посыпки", items: [], color: "transparent" }
  };
  const POS = [
    "top:10px;left:44px", "top:8px;right:46px", "top:28px;right:18px",
    "bottom:14px;left:42px", "bottom:10px;right:48px", "bottom:30px;right:18px"
  ];

  const fillingSelect = document.getElementById("fillingSelect");
  const fillingHint = document.getElementById("fillingHint");
  const atlasEl = document.getElementById("fillingsAtlas");
  let activeTasting = 0;

  FILLINGS.forEach((f, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = f.extra ? `${f.name} (+${f.extra} ₽/кг)` : f.name;
    fillingSelect.appendChild(opt);
  });

  function calcPrice() {
    const f = FILLINGS[state.fillingIndex];
    const kgFactor = state.weightMode === "bento450" ? 0.45 : state.weightMode === "bento600" ? 0.6 : state.kg;
    let base = state.weightMode === "bento450" ? 1300 : state.weightMode === "bento600" ? 1600 : Math.round(2200 * state.kg);
    const extraFilling = Math.round(f.extra * kgFactor);
    const extraCollage = state.collage ? 150 : 0;
    return base + extraFilling + extraCollage;
  }

  function renderStudio() {
    const f = FILLINGS[state.fillingIndex];
    const weightText = state.weightMode === "bento450" ? "Бенто 400–450 г" : state.weightMode === "bento600" ? "Макси-бенто 600 г" : `Торт ${state.kg} кг`;
    document.getElementById("previewWeightBadge").textContent = weightText;
    document.getElementById("previewOccasionBadge").textContent = state.occasion;
    document.getElementById("livePipingText").textContent = state.inscription.trim() || "ВАША НАДПИСЬ НА ТОРТЕ";
    document.getElementById("liveCanvas").dataset.photo = state.collage ? "collage" : "single";

    const decorCfg = DECOR_MAP[state.decor];
    const layer = document.getElementById("liveDecorLayer");
    layer.innerHTML = decorCfg.items.map((ch, i) => `<span style="${POS[i]};color:${decorCfg.color}">${ch}</span>`).join("");

    document.getElementById("summaryTitle").textContent = `${weightText} · ${f.name}`;
    document.getElementById("summarySub").textContent = `${state.collage ? "Коллаж 2–4 фото" : "Сахарная печать 1 фото"} · Декор: ${decorCfg.label}`;
    document.getElementById("liveTotalPrice").textContent = `${calcPrice().toLocaleString("ru-RU")} ₽`;
    fillingHint.textContent = f.desc;
  }

  function renderAtlas(cat) {
    atlasEl.innerHTML = "";
    FILLINGS.forEach((f, idx) => {
      if (cat === "premium" && f.extra === 0) return;
      if (cat !== "all" && cat !== "premium" && f.cat !== cat) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "flavor-chip" + (idx === activeTasting ? " active" : "");
      btn.innerHTML = `<span>${f.name}</span>${f.extra ? `<span class="plus-tag">+${f.extra} ₽/кг</span>` : ""}`;
      btn.addEventListener("click", () => {
        activeTasting = idx;
        renderAtlas(cat);
        updateTastingCard(idx);
      });
      atlasEl.appendChild(btn);
    });
  }

  function updateTastingCard(idx) {
    const f = FILLINGS[idx];
    document.getElementById("tastingTag").textContent = f.tag;
    document.getElementById("tastingTitle").textContent = f.name;
    document.getElementById("tastingDesc").textContent = f.desc;
    document.getElementById("layerDiagram").innerHTML = `
      <div class="layer-cream">${f.layers[0]}</div>
      <div class="layer-jam">${f.layers[1]}</div>
      <div class="layer-sponge">${f.layers[2]}</div>`;
    document.getElementById("tastingSurcharge").textContent = f.extra ? `Доплата за авторскую рецептуру: +${f.extra} ₽/кг` : "Входит в базовую стоимость";
  }

  document.querySelectorAll('input[name="weightMode"]').forEach((r) => {
    r.addEventListener("change", () => {
      state.weightMode = r.value;
      document.querySelectorAll(".format-option").forEach((el) => el.classList.toggle("active", el.contains(r)));
      document.getElementById("kgSliderBox").hidden = state.weightMode !== "big1kg";
      renderStudio();
    });
  });

  document.getElementById("kgRange").addEventListener("input", (e) => {
    state.kg = parseFloat(e.target.value);
    document.getElementById("kgValueLabel").textContent = `${state.kg} кг`;
    renderStudio();
  });

  fillingSelect.addEventListener("change", (e) => {
    state.fillingIndex = Number(e.target.value);
    renderStudio();
  });

  document.querySelectorAll("#occasionPills .pill-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#occasionPills .pill-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      state.occasion = b.dataset.occasion;
      renderStudio();
    });
  });

  document.getElementById("cakeInscription").addEventListener("input", (e) => {
    state.inscription = e.target.value;
    renderStudio();
  });

  document.querySelectorAll("#decorPills .pill-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#decorPills .pill-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      state.decor = b.dataset.decor;
      renderStudio();
    });
  });

  const collageBtn = document.getElementById("collageToggle");
  collageBtn.addEventListener("click", () => {
    state.collage = !state.collage;
    collageBtn.setAttribute("aria-pressed", String(state.collage));
    renderStudio();
  });

  document.querySelectorAll(".tab-btn").forEach((t) => {
    t.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      renderAtlas(t.dataset.cat);
    });
  });

  document.getElementById("applyFillingBtn").addEventListener("click", () => {
    state.fillingIndex = activeTasting;
    fillingSelect.value = String(activeTasting);
    renderStudio();
    document.getElementById("studio").scrollIntoView({ behavior: "smooth" });
  });

  function buildOrderText() {
    const f = FILLINGS[state.fillingIndex];
    const w = state.weightMode === "bento450" ? "400–450 г" : state.weightMode === "bento600" ? "600 г" : `${state.kg} кг`;
    return `Заказ торта с фото: ${w}, начинка «${f.name}», повод: ${state.occasion}, фото: ${state.collage ? "коллаж 2–4 шт." : "1 фото"}, надпись: «${state.inscription}», ориентир: ${calcPrice()} ₽.`;
  }

  document.getElementById("copyOrderBtn").addEventListener("click", () => {
    const status = document.getElementById("orderStatus");
    if (navigator.clipboard) navigator.clipboard.writeText(buildOrderText());
    status.textContent = "Параметры торта скопированы в буфер обмена — можно сразу вставить в чат.";
  });

  document.getElementById("cakeOrderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("orderStatus").textContent = "Заявка на макет принята! Подготовим эскиз с вашим фото и свяжемся для согласования.";
    e.target.reset();
    renderStudio();
  });

  renderStudio();
  renderAtlas("all");
  updateTastingCard(0);
})();
