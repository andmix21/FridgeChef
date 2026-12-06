const INGREDIENT_ICONS = {
  "Картофель": "🥔",
  "Помидоры": "🍅",
  "Огурцы": "🥒",
  "Лук": "🧅",
  "Чеснок": "🧄",
  "Морковь": "🥕",
  "Болгарский перец": "🫑",
  "Зелень": "🌿",
  "Капуста": "🥬",
  "Яйца": "🥚",
  "Молоко": "🥛",
  "Сыр": "🧀",
  "Сметана": "🫙",
  "Творог": "🥣",
  "Сливочное масло": "🧈",
  "Кефир": "🥛",
  "Куриное филе": "🍗",
  "Фарш": "🥩",
  "Спагетти": "🍝",
  "Рис": "🍚",
  "Гречка": "🌾",
  "Мука": "🌾",
  "Хлеб": "🍞",
  "Консервированный тунец": "🐟",
  "Яблоко": "🍎",
  "Сахар": "🧂"
};

function getIngredientIcon(name) {
  return INGREDIENT_ICONS[name] || "🍽️";
}

const SHELVES = [
  {
    icon: "🥬",
    title: "Овощи и зелень",
    items: ["Картофель", "Помидоры", "Огурцы", "Лук", "Чеснок", "Морковь", "Болгарский перец", "Зелень", "Капуста"]
  },
  {
    icon: "🥚",
    title: "Молочное и яйца",
    items: ["Яйца", "Молоко", "Сыр", "Сметана", "Творог", "Сливочное масло", "Кефир"]
  },
  {
    icon: "🌾",
    title: "Мясо, крупы и бакалея",
    items: ["Куриное филе", "Фарш", "Спагетти", "Рис", "Гречка", "Мука", "Хлеб", "Консервированный тунец"]
  }
];

const DEFAULT_RECIPES = [
  {
    id: 1,
    title: "Омлет с помидорами и сыром",
    category: "Завтрак",
    time: 12,
    calories: 290,
    image: "./assets/img/omelet.jpg",
    thumb: "./assets/img/thumb/omelet.jpg",
    ingredients: ["Яйца", "Молоко", "Помидоры", "Сыр", "Зелень"],
    description: "Взбейте яйца с молоком, вылейте на разогретую сковороду, добавьте нарезанные помидоры и тертый сыр. Готовьте под крышкой 7 минут."
  },
  {
    id: 2,
    title: "Куриное филе в сметанном соусе с гречкой",
    category: "Обед",
    time: 30,
    calories: 460,
    image: "./assets/img/grechka.jpg",
    thumb: "./assets/img/thumb/grechka.jpg",
    ingredients: ["Куриное филе", "Сметана", "Лук", "Чеснок", "Гречка"],
    description: "Обжарьте кусочки курицы с луком, добавьте сметану и чеснок, потушите 12 минут. Подавайте с отварной гречкой."
  },
  {
    id: 3,
    title: "Паста с тунцом и томатами",
    category: "Ужин",
    time: 20,
    calories: 430,
    image: "./assets/img/pasta.jpg",
    thumb: "./assets/img/thumb/pasta.jpg",
    ingredients: ["Спагетти", "Консервированный тунец", "Помидоры", "Чеснок", "Зелень"],
    description: "Отварите спагетти, прогрейте на сковороде нарезанные томаты с чесноком и тунцом, затем объедините с пастой и зеленью."
  },
  {
    id: 4,
    title: "Картофельные драники со сметаной",
    category: "Завтрак",
    time: 25,
    calories: 350,
    image: "./assets/img/draniki.jpg",
    thumb: "./assets/img/thumb/draniki.jpg",
    ingredients: ["Картофель", "Яйца", "Лук", "Мука", "Сметана"],
    description: "Натрите картофель и лук, вмешайте яйцо и ложку муки. Обжарьте небольшие оладьи до золотистой корочки и подавайте со сметаной."
  },
  {
    id: 5,
    title: "Курица, запеченная с картофелем и чесноком",
    category: "Ужин",
    time: 45,
    calories: 490,
    image: "./assets/img/chicken.jpg",
    thumb: "./assets/img/thumb/chicken.jpg",
    ingredients: ["Куриное филе", "Картофель", "Чеснок", "Лук", "Сметана"],
    description: "Натрите курицу чесноком и сметаной, выложите на противень вместе с дольками картофеля и лука, запекайте 35–40 минут до румяной корочки."
  },
  {
    id: 6,
    title: "Сырники со сметаной",
    category: "Завтрак",
    time: 20,
    calories: 340,
    image: "./assets/img/syrniki.jpg",
    thumb: "./assets/img/thumb/syrniki.jpg",
    ingredients: ["Творог", "Яйца", "Мука", "Сметана", "Сливочное масло"],
    description: "Разомните творог с яйцом и мукой, сформируйте аккуратные сырники и обжарьте на сливочном масле с двух сторон до золотистого цвета."
  },
  {
    id: 7,
    title: "Шакшука по-домашнему",
    category: "Завтрак",
    time: 18,
    calories: 310,
    image: "./assets/img/shakshuka.jpg",
    thumb: "./assets/img/thumb/shakshuka.jpg",
    ingredients: ["Яйца", "Помидоры", "Болгарский перец", "Лук", "Чеснок", "Зелень"],
    description: "Потушите нарезанные томаты, перец, лук и чеснок до густого соуса, сделайте углубления, разбейте туда яйца и доведите под крышкой до готовности белка."
  },
  {
    id: 8,
    title: "Свежий салат из огурцов и томатов",
    category: "Перекус",
    time: 10,
    calories: 180,
    image: "./assets/img/salad.jpg",
    thumb: "./assets/img/thumb/salad.jpg",
    ingredients: ["Огурцы", "Помидоры", "Лук", "Зелень", "Сметана"],
    description: "Крупно нарежьте свежие огурцы и спелые томаты, добавьте тонкие полукольца лука, рубленую зелень и заправьте сметаной."
  },
  {
    id: 9,
    title: "Домашние тонкие блины",
    category: "Перекус",
    time: 25,
    calories: 330,
    image: "./assets/img/pancakes.jpg",
    thumb: "./assets/img/thumb/pancakes.jpg",
    ingredients: ["Яйца", "Молоко", "Мука", "Сливочное масло"],
    description: "Взбейте яйца с теплым молоком и просеянной мукой до однородности, добавьте растопленное сливочное масло и выпекайте тонкие румяные блинчики."
  },
  {
    id: 10,
    title: "Сливочное ризотто с курицей и сыром",
    category: "Обед",
    time: 35,
    calories: 470,
    image: "./assets/img/risotto.jpg",
    thumb: "./assets/img/thumb/risotto.jpg",
    ingredients: ["Рис", "Куриное филе", "Сыр", "Лук", "Чеснок", "Сливочное масло"],
    description: "Обжарьте лук, чеснок и кусочки курицы, всыпьте рис и постепенно вливайте горячий бульон или воду. В конце вмешайте тертый сыр и сливочное масло."
  },
  {
    id: 11,
    title: "Густой овощной суп с курицей",
    category: "Обед",
    time: 40,
    calories: 280,
    image: "./assets/img/soup.jpg",
    thumb: "./assets/img/thumb/soup.jpg",
    ingredients: ["Куриное филе", "Картофель", "Морковь", "Лук", "Капуста", "Зелень"],
    description: "Сварите легкий куриный бульон, добавьте нарезанный картофель, морковь, лук и капусту, варите 20 минут и подавайте со свежей зеленью."
  },
  {
    id: 12,
    title: "Жареный рис с яйцом и овощами",
    category: "Ужин",
    time: 20,
    calories: 390,
    image: "./assets/img/friedrice.jpg",
    thumb: "./assets/img/thumb/friedrice.jpg",
    ingredients: ["Рис", "Яйца", "Морковь", "Лук", "Чеснок", "Зелень"],
    description: "Быстро обжарьте мелко нарезанную морковь, лук и чеснок, сдвиньте в сторону, прогрейте взбитые яйца и смешайте с отварным рисом и зеленью."
  }
];

let selectedIngredients = new Set();

function loadRecipes() {
  try {
    const saved = JSON.parse(localStorage.getItem("chef_fridge_recipes_v3"));
    if (Array.isArray(saved) && saved.length > 0) return saved;
  } catch (e) {}
  return DEFAULT_RECIPES;
}

let recipes = loadRecipes();

const burgerBtn = document.getElementById("burgerBtn");
const mainNav = document.getElementById("mainNav");

function closeMobileMenu() {
  if (!burgerBtn || !mainNav) return;
  mainNav.classList.remove("open");
  burgerBtn.setAttribute("aria-expanded", "false");
}

if (burgerBtn && mainNav) {
  burgerBtn.addEventListener("click", e => {
    e.stopPropagation();
    const isOpen = mainNav.classList.toggle("open");
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", e => {
    if (!mainNav.contains(e.target) && !burgerBtn.contains(e.target)) {
      closeMobileMenu();
    }
  });
}

function navigateTo(route) {
  const targetView = document.getElementById(`view-${route}`);
  if (!targetView) return;

  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  targetView.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("data-route") === route);
  });

  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Навигация между разделами
document.querySelectorAll("[data-route]").forEach(btn => {
  btn.addEventListener("click", e => {
    const route = btn.getAttribute("data-route");
    if (!route) return;
    if (btn.tagName === "A") e.preventDefault();
    navigateTo(route);
  });
});

// Отрисовка полок холодильника
function renderShelves(filterText = "") {
  const container = document.getElementById("shelvesContainer");
  const query = filterText.trim().toLowerCase();

  container.innerHTML = SHELVES.map(shelf => {
    const filteredItems = shelf.items.filter(item => item.toLowerCase().includes(query));
    if (filteredItems.length === 0) return "";

    const selectedOnShelf = shelf.items.filter(item => selectedIngredients.has(item)).length;

    return `
      <div class="shelf-box">
        <div class="shelf-head">
          <div class="shelf-title">${shelf.icon} ${shelf.title}</div>
          <span class="shelf-counter">${selectedOnShelf}/${shelf.items.length}</span>
        </div>
        <div class="shelf-items">
          ${filteredItems.map(item => {
            const isSelected = selectedIngredients.has(item);
            return `
              <button type="button"
                class="ing-chip ${isSelected ? "selected" : ""}"
                onclick="toggleIngredient('${item}')">
                <span>${getIngredientIcon(item)}</span>
                <span>${item}${isSelected ? " ✓" : ""}</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function toggleIngredient(name) {
  if (selectedIngredients.has(name)) {
    selectedIngredients.delete(name);
  } else {
    selectedIngredients.add(name);
  }
  updateAll();
}

function renderSelectedPills() {
  const wrap = document.getElementById("selectedPills");
  document.getElementById("statSelectedCount").textContent = selectedIngredients.size;
  document.getElementById("statRecipesCount").textContent = recipes.length;

  if (selectedIngredients.size === 0) {
    wrap.innerHTML = `<span class="empty-hint">Пока ничего не выбрано - выберите продукты ниже</span>`;
    return;
  }

  wrap.innerHTML = Array.from(selectedIngredients).map(item => `
    <button type="button" class="pill-active" onclick="toggleIngredient('${item}')">
      <span>${getIngredientIcon(item)}</span>
      <span>${item} &times;</span>
    </button>
  `).join("");
}

function renderRecipes() {
  const category = document.getElementById("categoryFilter").value;
  const maxTime = Number(document.getElementById("timeFilter").value);
  const minMatch = Number(document.getElementById("matchFilter").value);
  const search = document.getElementById("recipeSearch").value.trim().toLowerCase();

  const evaluated = recipes.map(recipe => {
    const have = recipe.ingredients.filter(ing => selectedIngredients.has(ing));
    const missing = recipe.ingredients.filter(ing => !selectedIngredients.has(ing));
    const percent = Math.round((have.length / recipe.ingredients.length) * 100);
    return { ...recipe, have, missing, percent };
  });

  const filtered = evaluated
    .filter(r => category === "all" || r.category === category)
    .filter(r => r.time <= maxTime)
    .filter(r => r.percent >= minMatch)
    .filter(r => r.title.toLowerCase().includes(search))
    .sort((a, b) => b.percent - a.percent || a.missing.length - b.missing.length);

  document.getElementById("resultsCounter").textContent = `Найдено: ${filtered.length}`;
  const grid = document.getElementById("recipesGrid");

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card">По заданным фильтрам блюд не найдено. Попробуйте ослабить условия или добавить продукты на полки.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(r => {
    const matchClass = r.percent >= 75 ? "match-high" : r.percent >= 40 ? "match-mid" : "match-low";
    const imgSrc = r.thumb || r.image || "./assets/img/omelet.jpg";
    return `
      <article class="recipe-card">
        <div>
          <div class="recipe-thumb" onclick="openRecipeModal(${r.id})">
            <img src="${imgSrc}" alt="${r.title}" loading="lazy">
            <span class="match-badge ${matchClass}">Совпадение: ${r.percent}%</span>
          </div>
          <div class="recipe-body">
            <div class="recipe-top">
              <span class="badge">${r.category}</span>
              <span class="recipe-meta">${r.time} мин &bull; ${r.calories} ккал</span>
            </div>
            <h3>${r.title}</h3>
            <p class="recipe-desc">${r.description}</p>
            <div class="tags-wrap">
              ${r.ingredients.map(ing => `
                <span class="tag ${selectedIngredients.has(ing) ? "have" : "missing"}">
                  ${getIngredientIcon(ing)} ${ing}
                </span>
              `).join("")}
            </div>
          </div>
        </div>
        <div class="recipe-foot">
          <button type="button" class="btn btn-outline btn-full" onclick="openRecipeModal(${r.id})">Открыть рецепт</button>
        </div>
      </article>
    `;
  }).join("");
}

function openRecipeModal(id) {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;

  const modal = document.getElementById("recipeModal");
  const content = document.getElementById("modalContent");
  const imgSrc = recipe.image || recipe.thumb || "./assets/img/omelet.jpg";

  content.innerHTML = `
    <div class="modal-hero-img">
      <img src="${imgSrc}" alt="${recipe.title}">
    </div>
    <div class="modal-meta-row">
      <span class="badge">${recipe.category}</span>
      <span class="recipe-meta">${recipe.time} мин &bull; ${recipe.calories} ккал</span>
    </div>
    <h2 style="margin: 10px 0 12px;">${recipe.title}</h2>
    <h4 style="margin: 14px 0 8px;">Необходимые продукты:</h4>
    <div class="tags-wrap" style="margin-bottom: 16px;">
      ${recipe.ingredients.map(ing => `
        <span class="tag ${selectedIngredients.has(ing) ? "have" : "missing"}">
          ${getIngredientIcon(ing)} ${ing} ${selectedIngredients.has(ing) ? "(есть)" : "(нужно докупить)"}
        </span>
      `).join("")}
    </div>
    <h4 style="margin-bottom: 8px;">Приготовление:</h4>
    <p>${recipe.description}</p>
  `;

  modal.classList.add("open");
}

document.getElementById("modalCloseBtn").addEventListener("click", () => {
  document.getElementById("recipeModal").classList.remove("open");
});

document.getElementById("modalBackdrop").addEventListener("click", () => {
  document.getElementById("recipeModal").classList.remove("open");
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    document.getElementById("recipeModal").classList.remove("open");
    closeMobileMenu();
  }
});

document.getElementById("ingredientSearch").addEventListener("input", e => {
  renderShelves(e.target.value);
});

document.getElementById("clearFridgeBtn").addEventListener("click", () => {
  selectedIngredients.clear();
  updateAll();
});

document.getElementById("loadStarterKitBtn").addEventListener("click", () => {
  ["Яйца", "Молоко", "Помидоры", "Сыр", "Лук", "Картофель"].forEach(i => selectedIngredients.add(i));
  updateAll();
});

["categoryFilter", "timeFilter", "matchFilter", "recipeSearch"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderRecipes);
});

// Форма добавления рецепта
const newTitle = document.getElementById("newTitle");
const newCategory = document.getElementById("newCategory");
const newTime = document.getElementById("newTime");
const newCalories = document.getElementById("newCalories");
const newIngredients = document.getElementById("newIngredients");
const newImage = document.getElementById("newImage");
const newDescription = document.getElementById("newDescription");

function updatePreview() {
  document.getElementById("prevTitle").textContent = newTitle.value.trim() || "Название вашего блюда";
  document.getElementById("prevCategory").textContent = newCategory.value;
  document.getElementById("prevTime").textContent = newTime.value || "20";
  document.getElementById("prevCalories").textContent = newCalories.value || "320";
  document.getElementById("prevImage").src = newImage.value;
  document.getElementById("prevDescription").textContent = newDescription.value.trim() || "Здесь появится описание рецепта, которое вы введете в форму слева.";

  const list = newIngredients.value.split(",").map(s => s.trim()).filter(Boolean);
  document.getElementById("prevIngredients").innerHTML = (list.length ? list : ["Творог", "Яйца"])
    .map(item => `<span class="tag">${getIngredientIcon(item)} ${item}</span>`).join("");
}

[newTitle, newCategory, newTime, newCalories, newIngredients, newImage, newDescription].forEach(el => {
  el.addEventListener("input", updatePreview);
  el.addEventListener("change", updatePreview);
});

document.getElementById("addRecipeForm").addEventListener("submit", e => {
  e.preventDefault();
  const parsedIngredients = newIngredients.value
    .split(",")
    .map(item => item.trim())
    .filter(Boolean)
    .map(item => item.charAt(0).toUpperCase() + item.slice(1));

  if (parsedIngredients.length === 0) return;

  const chosenImg = newImage.value;
  const created = {
    id: Date.now(),
    title: newTitle.value.trim(),
    category: newCategory.value,
    time: Number(newTime.value),
    calories: Number(newCalories.value),
    image: chosenImg,
    thumb: chosenImg,
    ingredients: parsedIngredients,
    description: newDescription.value.trim()
  };

  recipes.unshift(created);
  localStorage.setItem("chef_fridge_recipes_v3", JSON.stringify(recipes));

  e.target.reset();
  updatePreview();
  updateAll();

  navigateTo("home");
});

// Форма обратной связи в разделе Контакты
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");
if (contactForm && contactStatus) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    contactStatus.textContent = "Сообщение отправлено. Мы ответим в течение 2 рабочих дней.";
    contactForm.reset();
  });
}

// Калькулятор годовых расходов прототипа
const calcDomain = document.getElementById("calcDomain");
const calcHosting = document.getElementById("calcHosting");
const calcSupport = document.getElementById("calcSupport");

function updateCalculator() {
  if (!calcDomain || !calcHosting || !calcSupport) return;
  const domain = Number(calcDomain.value || 0);
  const hosting = Number(calcHosting.value || 0);
  const support = Number(calcSupport.value || 0) * 12;
  const year = domain + hosting + support;

  const yearEl = document.getElementById("calcYear");
  const monthEl = document.getElementById("calcMonth");
  if (yearEl) yearEl.textContent = year.toLocaleString("ru-RU") + " ₽/год";
  if (monthEl) monthEl.textContent = Math.round(year / 12).toLocaleString("ru-RU") + " ₽/мес.";
}

[calcDomain, calcHosting, calcSupport].forEach(el => {
  if (el) {
    el.addEventListener("input", updateCalculator);
    el.addEventListener("change", updateCalculator);
  }
});

function updateAll() {
  renderShelves(document.getElementById("ingredientSearch").value);
  renderSelectedPills();
  renderRecipes();
}

updateAll();
updateCalculator();