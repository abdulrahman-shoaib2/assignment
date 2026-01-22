export class DisplayUI {
  constructor() {}

  displayAreas(list, container, limit = 10) {
    container.innerHTML += list
      .map((x) => {
        return `<button
      class="area-filter-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
    >
      ${x.name}
    </button>
  `;
      })
      .slice(0, limit)
      .join(" ");
  }

  /* 
  area: "Uruguayan"
  category: "Dessert"
  id: "53322"
  ingredients: (7) [{…}, {…}, {…}, {…}, {…}, {…}, {…}]
  instructions: (4) ['For the caramel place 100 grams of sugar in a fryi…. My containers yield about 120 milliliters each.', 'Preheat oven to 150 degrees Celsius and look for a…container all your four flan containers fit into.', 'Heat milk with 45 grams of sugar and the cut and s…tes. An inserted toothpick should come out clean.', 'Let cool inside the container for an hour before t…late. Serve with some dulce de leche on the side.']
  name: "Flan"
  source: "https://jennyisbaking.com/2019/12/20/uruguayan-flan-and-merry-christmas/"
  tags: []
  thumbnail: "https://www.themealdb.com/images/media/meals/0s80wo1764374393.jpg"
  youtube: "https://www.youtube.com/watch?v=rpv_PXIoysE"

*/

  displayRecipes(list, container, counter) {
    counter.innerHTML = `Showing ${list.length} recipes`;
    container.innerHTML = list
      .map((x) => {
        return `            <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${x.id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${x.thumbnail}"
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${x.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${x.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${x.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${x.instructions[0]}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${x.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${x.area}
                  </span>
                </div>
              </div>
            </div>
  `;
      })
      .join(" ");
  }

  displayCategories(list, container, limit = 12) {
    const iconsInfo = {
      Beef: {
        icon: "drumstick-bite",
        gradient: { from: "rose-400", to: "rose-500" }, // red tones for meat
        bg: "rose",
      },
      Chicken: {
        icon: "drumstick-bite",
        gradient: { from: "yellow-400", to: "orange-500" }, // warm yellow/orange
        bg: "yellow",
      },
      Dessert: {
        icon: "cake-candles",
        gradient: { from: "pink-400", to: "pink-500" }, // sweet pink/purple
        bg: "pink",
      },
      Lamb: {
        icon: "drumstick-bite",
        gradient: { from: "emerald-400", to: "green-500" }, // fresh greens
        bg: "emerald",
      },
      Miscellaneous: {
        icon: "bowl-rice",
        gradient: { from: "gray-500", to: "gray-600" }, // neutral grays
        bg: "gray",
      },
      Pasta: {
        icon: "bowl-food",
        gradient: { from: "amber-400", to: "orange-500" }, // pasta golden tones
        bg: "amber",
      },
      Pork: {
        icon: "bacon",
        gradient: { from: "red-400", to: "rose-500" }, // bacon red
        bg: "red",
      },
      Seafood: {
        icon: "fish",
        gradient: { from: "sky-400", to: "blue-500" }, // ocean blues
        bg: "cyan",
      },
      Side: {
        icon: "plate-wheat",
        gradient: { from: "amber-400", to: "orange-500" }, // warm side dish tones
        bg: "amber",
      },
      Starter: {
        icon: "utensils",
        gradient: { from: "teal-400", to: "cyan-500" }, // fresh teal
        bg: "teal",
      },
      Vegan: {
        icon: "leaf",
        gradient: { from: "green-400", to: "emerald-500" }, // plant-based greens
        bg: "green",
      },
      Vegetarian: {
        icon: "seedling",
        gradient: { from: "lime-400", to: "green-500" }, // earthy greens
        bg: "lime",
      },
    };
    container.innerHTML = list
      .map((x) => {
        const bgColor = iconsInfo[x.name]?.bg || "green";
        const fromColor = iconsInfo[x.name]?.gradient.from || "green-400";
        const toColor = iconsInfo[x.name]?.gradient.to || "emerald-500";
        const icon = iconsInfo[x.name]?.icon || " ";
        return `
            <div
              class="category-card bg-gradient-to-br from-${bgColor}-50 to-${bgColor}-50 rounded-xl p-3 border border-${bgColor}-200 hover:border-${bgColor}-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="Beef"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-${fromColor} to-${toColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-${icon}"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${x.name}</h3>
                </div>
              </div>
            </div>
  `;
      })
      .slice(0, limit)
      .join(" ");
  }

  displayMealDetails(meal, container, backBtn) {
    container.innerHTML = `
            <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${meal.thumbnail}"
                alt="Teriyaki Chicken Casserole"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${meal.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${meal.area}</span
                  >
                  ${
                    meal.tags.length > 0
                      ? meal.tags
                          .map(function (x) {
                            return `<span class="px-3 py-1 bg-orange-500 text-white text-sm font-semibold rounded-full">${x}</span>`;
                          })
                          .join(" ")
                      : ""
                  }
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${meal.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">Calculating...</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="${meal.id}"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${meal["ingredients"].length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                   ${meal["ingredients"]
                     .map((x) => {
                       return `<div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      placeholder=""
                      title="x"
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${x.measure}</span>  ${x.ingredient}
                    </span>
                  </div>`;
                     })
                     .join(" ")}

                  
     
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                  ${meal["instructions"]
                    .map((x) => {
                      return `                  <div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                      ${meal["instructions"].indexOf(x) + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                      ${x}
                    </p>
                  </div>`;
                    })
                    .join(" ")}
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${meal.youtube.replace("watch?v=", "embed/")}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                </div>

              </div>
            </div>
          </div>
        </div>
    `;

    const backBtnElm = document.getElementById(backBtn);
    backBtnElm.addEventListener("click", (e) => {
      document
        .getElementById("meals-recipes-sections")
        .classList.remove("hidden");
      document.getElementById("meal-details").classList.add("hidden");
    });
  }

  displayNutrition(
    clickedCard,
    analyze,
    textCalories,
    textServing,
    textContainer,
    textBtn,
  ) {
    const caloriesElm = document.getElementById(textCalories);
    const servingElm = document.getElementById(textServing);
    const logMealBtn = document.getElementById(textBtn);
    const container = document.getElementById(textContainer);
    logMealBtn.innerHTML = `<i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>`;
    logMealBtn.classList =
      "flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all";

    const mealModel = document.getElementById("log-meal-modal");

    document.getElementById("modal-calories").innerText =
      analyze.perServing.calories;
    document.getElementById("modal-protein").innerText =
      analyze.perServing.protein + "g";
    document.getElementById("modal-carbs").innerText =
      analyze.perServing.carbs + "g";
    document.getElementById("modal-fat").innerText =
      analyze.perServing.fat + "g";

    mealModel.children[1].children[0].children[1].children[1].innerText =
      clickedCard.name;
    mealModel.children[1].children[0].children[0].src = clickedCard.thumbnail;
    //     model.children[0].children[0].innerText+='lasdjdflklkjsdfalkj;sdaf';

    caloriesElm.innerText = analyze.perServing.calories + " cal/serving";
    servingElm.innerText = analyze.servings;
    container.innerHTML = `
                      
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${analyze.perServing.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${analyze.totals.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${analyze.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: ${(analyze.perServing.protein / 50) * 100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${analyze.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: ${(analyze.perServing.carbs / 250) * 100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${analyze.perServing.fat}
g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: ${(analyze.perServing.fat / 65) * 100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${analyze.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: ${(analyze.perServing.fiber / 80) * 100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${analyze.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: ${(analyze.perServing.sugar / 75) * 100}%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>

    `;
    logMealBtn.addEventListener("click", (e) => {
      mealModel.classList.remove("hidden");
      document
        .getElementById("logMealModelOverlay")
        .addEventListener("click", (event) => {
          mealModel.classList.add("hidden");
        });
      document
        .getElementById("cancel-log-meal")
        .addEventListener("click", (event) => {
          mealModel.classList.add("hidden");
        });

      let count = Number(document.getElementById("meal-servings").value);
      document
        .getElementById("increase-servings")
        .addEventListener("click", () => {
          if (document.getElementById("meal-servings").value >= 10) return;
          count += 0.5;
          document.getElementById("meal-servings").value = count;
        });
      document
        .getElementById("decrease-servings")
        .addEventListener("click", () => {
          if (document.getElementById("meal-servings").value <= 0.5) return;
          count -= 0.5;
          document.getElementById("meal-servings").value = count;
        });
    });
  }

  displayProducts(list, container, inputValue) {
    document.getElementById("products-count").innerText =
      `${list ? "Found " + list.length + ' products for "' + inputValue + '"' : ""}`;
    console.log | inputValue;
    container.innerHTML = list
      .map((product) => {
        let nova = Math.floor(Math.random() * 5);
        return `
              <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${product.barcode}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${product.image}"
                    alt="Product Name"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase grade-${product.nutritionGrade.toUpperCase() ? product.nutritionGrade : "unknown"} "
                  >
                    Nutri-Score ${product.nutritionGrade.toUpperCase()}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 hidden right-2 nova-${nova} bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA ${nova}"
                  >
                    ${nova}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${product.brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${product.name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>$.5g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${product.nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${product.nutrients.protein}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${product.nutrients.carbs}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${product.nutrients.fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${product.nutrients.sugar}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>
        `;
      })
      .join("");
  }

  displayProductsCategories(list, container) {
    const productCategories = {
      breakfast_cereals: {
        label: "Breakfast Cereals",
        icon: "wheat-awn",
        gradient: { from: "amber-500", to: "orange-500" },
        bg: "amber-50",
      },
      beverages: {
        label: "Beverages",
        icon: "bottle-water",
        gradient: { from: "blue-500", to: "cyan-500" },
        bg: "blue-50",
      },
      snacks: {
        label: "Snacks",
        icon: "cookie",
        gradient: { from: "purple-500", to: "pink-500" },
        bg: "purple-50",
      },
      dairy: {
        label: "Dairy Products",
        icon: "cheese",
        gradient: { from: "sky-400", to: "blue-500" },
        bg: "sky-50",
      },
      fruits: {
        label: "Fruits",
        icon: "apple-whole",
        gradient: { from: "red-500", to: "rose-500" },
        bg: "red-50",
      },
      vegetables: {
        label: "Vegetables",
        icon: "carrot",
        gradient: { from: "green-500", to: "emerald-500" },
        bg: "green-50",
      },
      breads: {
        label: "Breads",
        icon: "bread-slice",
        gradient: { from: "amber-600", to: "yellow-500" },
        bg: "amber-50",
      },
      meats: {
        label: "Meats",
        icon: "drumstick-bite",
        gradient: { from: "red-600", to: "rose-600" },
        bg: "red-50",
      },
      frozen_foods: {
        label: "Frozen Foods",
        icon: "snowflake",
        gradient: { from: "cyan-500", to: "blue-600" },
        bg: "cyan-50",
      },
      sauces: {
        label: "Sauces & Condiments",
        icon: "jar",
        gradient: { from: "orange-500", to: "red-500" },
        bg: "orange-50",
      },
    };
    container.innerHTML = list
      .map((product) => {
        let productDesicon = "";
        if (!product || !product.name) {
          const key = product.name.replace(/\s+/g, "_").toLowerCase();
          if (productCategories.hasOwnProperty(key)) {
            productDesicon = productCategories[key];
          } else {
            productDesicon = "cookie";
          }
        }

        return `
          <button
            class="product-category-btn px-4 py-2 bg-emerald-100 text-white rounded-lg text-sm font-medium whitespace-nowrap  transition-al l"
          >
            <i class="fa-solid fa-${productDesicon} mr-1.5"></i>${product.name}
          </button>
        `;
      })
      .slice(0, 10)
      .join(" ");
  }
  displayNutritionLoading(textContainer, textBtn) {
    const LogBtn = document.getElementById(textBtn);
    const container = document.getElementById(textContainer);
    LogBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>
                        <span>Calculating...</span>`;
    LogBtn.classList =
      "flex items-center gap-2 px-6 py-3 bg-gray-300 text-gray-500 rounded-xl font-semibold cursor-not-allowed transition-all";
    container.innerHTML = `
    <div class="text-center py-8">
                <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 mb-4">
                    <i class="fa-solid fa-calculator text-emerald-600 text-xl animate-pulse"></i>
                </div>
                <p class="text-gray-700 font-medium mb-1">Calculating Nutrition</p>
                <p class="text-sm text-gray-500">Analyzing ingredients...</p>
                <div class="mt-4 flex justify-center">
                    <div class="flex space-x-1">
                        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 0ms"></div>
                        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 150ms"></div>
                        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 300ms"></div>
                    </div>
                </div>
            </div>
  `;
  }

  displayRecipeError(text) {
    const container = document.getElementById(text);
    container.innerHTML = `
                        <div
                      class="flex flex-col items-center justify-center py-12 text-center col-span-full row-span-full h-full"
                    >
                      <div
                        class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4"
                      >
                        <i class="text-2xl text-gray-400" data-fa-i2svg=""
                          ><svg
                            class="svg-inline--fa fa-magnifying-glass"
                            data-prefix="fas"
                            data-icon="magnifying-glass"
                            role="img"
                            viewBox="0 0 512 512"
                            aria-hidden="true"
                            data-fa-i2svg=""
                          >
                            <path
                              fill="currentColor"
                              d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"
                            ></path></svg
                        ></i>
                      </div>
                      <p class="text-gray-500 text-lg">
                        No recipes found. Try a different search term.
                      </p>
                    </div>
    `;
  }

  displayProductModel(product, id) {
    const modelID = document.getElementById(id);

    /*
  barcode: "6111242100992"
brand: "Perly"
image: "https://images.openfoodfacts.org/images/products/611/124/210/0992/front_fr.172.400.jpg"
name: "Perly"
novaGroup: 3
nutrients: 
  calories: 97
  carbs: 9.4
  fat: 3
  fiber: 0
  protein: 8
  sodium: 0
  sugar: 0

nutritionGrade

  */

    modelID.innerHTML = `      
    <div
        id="ProductModelOverlay"
        class="fixed w-full h-full bg-black/50"
      >
    </div>
    <div
        class="bg-white rounded-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto z-50"
      >
        <div class="p-6">
          <!-- Header -->
          <div class="flex items-start gap-6 mb-6">
            <div
              class="w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0"
            >
              <img
                src="${product.image}"
                alt="cruesly mélange de noix"
                class="w-full h-full object-contain"
              />
            </div>
            <div class="flex-1">
              <p class="text-sm text-emerald-600 font-semibold mb-1">${product.brand}</p>
              <h2 class="text-2xl font-bold text-gray-900 mb-2">
                ${product.name}
              </h2>
              <p class="text-sm text-gray-500 mb-3">450 g</p>

              <div class="flex items-center gap-3">
                <div
                  class="flex items-center gap-2 px-3 py-1.5 rounded-lg grade-${product.nutritionGrade}-bg"
                  style=""
                >
                  <span
                    class="w-8 h-8 rounded flex items-center justify-center text-white font-bold grade-${product.nutritionGrade}"
                    style=""
                  >
                    ${product.nutritionGrade}
                  </span>
                  <div>
                    <p class="text-xs font-bold grade-${product.nutritionGrade}-text" style="">
                      Nutri-Score
                    </p>
                    <p class="text-[10px] text-gray-600">Good</p>
                  </div>
                </div>

                <div
                  class="flex items-center nova-${product.novaGroup} gap-2 px-3 py-1.5 rounded-lg"
                  style=""
                >
                  <span
                    class="w-8 h-8 rounded-full flex items-center nova-${product.novaGroup}-bg justify-center text-white font-bold"
                    style=""
                  >
                    ${product.novaGroup}
                  </span>
                  <div>
                    <p class="text-xs font-bold  nova-${product.novaGroup}-text "style="">NOVA</p>
                    <p class="text-[10px] text-gray-600">Ultra-processed</p>
                  </div>
                </div>
              </div>
            </div>
            <button
              class="close-product-modal text-gray-400 hover:text-gray-600"
            >
              <i class="text-2xl" data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-xmark"
                  data-prefix="fas"
                  data-icon="xmark"
                  role="img"
                  viewBox="0 0 384 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"
                  ></path></svg
              ></i>
            </button>
          </div>

          <!-- Nutrition Facts -->
          <div
            class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 mb-6 border border-emerald-200"
          >
            <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <i class="text-emerald-600" data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-chart-pie"
                  data-prefix="fas"
                  data-icon="chart-pie"
                  role="img"
                  viewBox="0 0 576 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M512.4 240l-176 0c-17.7 0-32-14.3-32-32l0-176c0-17.7 14.4-32.2 31.9-29.9 107 14.2 191.8 99 206 206 2.3 17.5-12.2 31.9-29.9 31.9zM222.6 37.2c18.1-3.8 33.8 11 33.8 29.5l0 197.3c0 5.6 2 11 5.5 15.3L394 438.7c11.7 14.1 9.2 35.4-6.9 44.1-34.1 18.6-73.2 29.2-114.7 29.2-132.5 0-240-107.5-240-240 0-115.5 81.5-211.9 190.2-234.8zM477.8 288l64 0c18.5 0 33.3 15.7 29.5 33.8-10.2 48.4-35 91.4-69.6 124.2-12.3 11.7-31.6 9.2-42.4-3.9L374.9 340.4c-17.3-20.9-2.4-52.4 24.6-52.4l78.2 0z"
                  ></path></svg
              ></i>
              Nutrition Facts
              <span class="text-sm font-normal text-gray-500">(per 100g)</span>
            </h3>

            <div class="text-center mb-4 pb-4 border-b border-emerald-200">
              <p class="text-4xl font-bold text-gray-900">${product.nutrients.calories}</p>
              <p class="text-sm text-gray-500">Calories</p>
            </div>

            <div class="grid grid-cols-4 gap-4">
              <div class="text-center">
                <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    class="bg-emerald-500 h-2 rounded-full"
                    style="width: ${product.nutrients.protein}%"
                  ></div>
                </div>
                <p class="text-lg font-bold text-emerald-600">${product.nutrients.protein.toFixed(1)}g</p>
                <p class="text-xs text-gray-500">Protein</p>
              </div>
              <div class="text-center">
                <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    class="bg-blue-500 h-2 rounded-full"
                    style="width: ${product.nutrients.carbs}%"
                  ></div>
                </div>
                <p class="text-lg font-bold text-blue-600">${product.nutrients.carbs.toFixed(1)}g</p>
                <p class="text-xs text-gray-500">Carbs</p>
              </div>
              <div class="text-center">
                <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    class="bg-purple-500 h-2 rounded-full"
                    style="width: ${product.nutrients.fat}%"
                  ></div>
                </div>
                <p class="text-lg font-bold text-purple-600">${product.nutrients.fat.toFixed(1)}g</p>
                <p class="text-xs text-gray-500">Fat</p>
              </div>
              <div class="text-center">
                <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div
                    class="bg-orange-500 h-2 rounded-full"
                    style="width: ${product.nutrients.sugar}%"
                  ></div>
                </div>
                <p class="text-lg font-bold text-orange-600">${product.nutrients.sugar.toFixed(1)}g</p>
                <p class="text-xs text-gray-500">Sugar</p>
              </div>
            </div>

            <div
              class="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-emerald-200"
            >
              <div class="text-center">
                <p class="text-sm font-semibold text-gray-900">${product.nutrients.fat.toFixed(1)}g</p>
                <p class="text-xs text-gray-500">Saturated Fat</p>
              </div>
              <div class="text-center">
                <p class="text-sm font-semibold text-gray-900">${product.nutrients.fiber.toFixed(1)}g</p>
                <p class="text-xs text-gray-500">Fiber</p>
              </div>
              <div class="text-center">
                <p class="text-sm font-semibold text-gray-900">${product.nutrients.sodium.toFixed(1)}g</p>
                <p class="text-xs text-gray-500">Salt</p>
              </div>
            </div>
          </div>

          <!-- Additional Info -->

          <div class="bg-gray-50 rounded-xl p-5 mb-6">
            <h3 class="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <i class="text-gray-600" data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-list"
                  data-prefix="fas"
                  data-icon="list"
                  role="img"
                  viewBox="0 0 512 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z"
                  ></path></svg
              ></i>
              Ingredients
            </h3>
            <p class="text-sm text-gray-600 leading-relaxed">
              _avoine_ complète (32%), _blé_ complet (18%), sirop de glucose,
              huile de tournesol, sucre, _amandes_ grillées (4,2%), _noisettes_
              (4%), oligofructose, _noix de Pécan_ (1,5%), farine de _blé_,
              farine de riz, _noix du Brésil_ (1%), miel, arômes naturels,
              antioxydant (tocophérol).
            </p>
          </div>

          <div class="bg-red-50 rounded-xl p-5 mb-6 border border-red-200">
            <h3 class="font-bold text-red-700 mb-2 flex items-center gap-2">
              <i data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-triangle-exclamation"
                  data-prefix="fas"
                  data-icon="triangle-exclamation"
                  role="img"
                  viewBox="0 0 512 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3 23.9 22.3 12.6 0 23-9.7 23.9-22.3l7.4-104c1.3-18.2-13.1-33.7-31.4-33.7z"
                  ></path></svg
              ></i>
              Allergens
            </h3>
            <p class="text-sm text-red-600">en:gluten,en:nuts</p>
          </div>

          <!-- Actions -->
          <div class="flex gap-3">
            <button
              class="add-product-to-log flex-1 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all"
              data-barcode="3168930010265"
            >
              <i class="mr-2" data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-plus"
                  data-prefix="fas"
                  data-icon="plus"
                  role="img"
                  viewBox="0 0 448 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"
                  ></path></svg></i
              >Log This Food
            </button>
            <button
              class="close-product-modal flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
            >
              Close
            </button>
          </div>
        </div>
      </div>`;

    // document.querySelector('.add-product-to-log')
    const cloesBtns = document.querySelectorAll(".close-product-modal");
    const overLay = document.getElementById("ProductModelOverlay");
    const buttons = [...cloesBtns, overLay];
    buttons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (buttons.includes(e.currentTarget)) {
          modelID.classList.add("hidden");
        }
      });
    });
  }
  displayLogs(logsList,card) {
    document.getElementById("foodlog-today-section").innerHTML =
      ` 
      <h3 class="text-lg font-bold text-gray-900 mb-4">
        <i class="fa-solid fa-fire text-orange-500 mr-2"></i>
        Today's Nutrition
      </h3>

      <!-- Progress Bars -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <!-- Calories Progress -->
        <div class="bg-emerald-50 rounded-xl p-4">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-medium text-gray-700">Calories</span>
            <span class="text-xs text-emerald-600">0%</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2.5 mb-2">
            <div
              class="h-2.5 rounded-full bg-emerald-500"
              style="width: 0%"
            ></div>
          </div>
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-emerald-600">0 kcal</span>
            <span class="text-gray-400">/ 2000 kcal</span>
          </div>
        </div>
        <!-- Protein Progress -->

        <div class="bg-blue-50 rounded-xl p-4">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-medium text-gray-700">Protein</span>
            <span class="text-xs text-blue-600">0%</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2.5 mb-2">
            <div class="h-2.5 rounded-full bg-blue-500" style="width: 0%"></div>
          </div>
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-blue-600">0 g</span>
            <span class="text-gray-400">/ 50 g</span>
          </div>
        </div>
        <!-- Carbs Progress -->

        <div class="bg-amber-50 rounded-xl p-4">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-medium text-gray-700">Carbs</span>
            <span class="text-xs text-amber-600">0%</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2.5 mb-2">
            <div class="h-2.5 rounded-full bg-amber-500" style="width: 0%"></div>
          </div>
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-amber-600">0 g</span>
            <span class="text-gray-400">/ 250 g</span>
          </div>
        </div>

        <!-- Fat Progress -->

        <div class="bg-purple-50 rounded-xl p-4">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-medium text-gray-700">Fat</span>
            <span class="text-xs text-purple-600">0%</span>
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2.5 mb-2">
            <div class="h-2.5 rounded-full bg-purple-500" style="width: 0%"></div>
          </div>
          <div class="flex items-center justify-between text-xs">
            <span class="font-bold text-purple-600">0 g</span>
            <span class="text-gray-400">/ 65 g</span>
          </div>
        </div>
      </div>

      <!-- Daily Log -->
      <div class="border-t border-gray-200 pt-4">
        <div class="flex items-center justify-between mb-3">
          <h4 class="text-sm font-semibold text-gray-700" id='logs-count'></h4>

          <button
            id="clear-foodlog"
            class="text-red-500 hover:text-red-600 text-sm font-medium"
          >
            <i class="mr-1" data-fa-i2svg=""
              ><svg
                class="svg-inline--fa fa-trash"
                data-prefix="fas"
                data-icon="trash"
                role="img"
                viewBox="0 0 448 512"
                aria-hidden="true"
                data-fa-i2svg=""
              >
                <path
                  fill="currentColor"
                  d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"
                ></path></svg></i
            >Clear All
          </button>
        </div>
        <!-- Logged State -->
        <div class="pb-4 flex flex-col gap-4">
          <!-- start product -->
              ${this.productLog(logsList , card)}
          <!-- End product -->
        </div>

        <!-- Empty State -->
        <div id="logged-items-list" class="space-y-2 hidden">
          <div class="text-center py-8 text-gray-500">
            <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
            <p class="font-medium">No meals logged today</p>
            <p class="text-sm">Add meals from the Meals page or scan products</p>
          </div>
          <div class="flex justify-center gap-3">
            <a
              href="#meals"
              class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all"
            >
              <i data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-plus"
                  data-prefix="fas"
                  data-icon="plus"
                  role="img"
                  viewBox="0 0 448 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"
                  ></path></svg
              ></i>
              Browse Recipes
            </a>
            <a
              href="/products"
              class="nav-link inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
            >
              <i data-fa-i2svg=""
                ><svg
                  class="svg-inline--fa fa-barcode"
                  data-prefix="fas"
                  data-icon="barcode"
                  role="img"
                  viewBox="0 0 448 512"
                  aria-hidden="true"
                  data-fa-i2svg=""
                >
                  <path
                    fill="currentColor"
                    d="M32 32C14.3 32 0 46.3 0 64L0 448c0 17.7 14.3 32 32 32s32-14.3 32-32L64 64c0-17.7-14.3-32-32-32zm88 0c-13.3 0-24 10.7-24 24l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24zm72 32l0 384c0 17.7 14.3 32 32 32s32-14.3 32-32l0-384c0-17.7-14.3-32-32-32s-32 14.3-32 32zm208-8l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24s-24 10.7-24 24zm-96 0l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24s-24 10.7-24 24z"
                  ></path></svg
              ></i>
              Scan Product
            </a>
          </div>
        </div>
      </div>
      `;
      document.getElementById('logs-count').innerText = `Logged Items (${logsList.length})`;

  }
  productLog(list,card=''){
    let cartona = '';
    list.forEach((item)=>{
      if(!item['barcode']){

        cartona += `
            <div class="space-y-3 max-h-96 overflow-y-auto" data-log-id='${item.logID}'>
                <div
                  class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all"
                >
                  <div class="flex items-center gap-4">
                    <img
                      src="${card.thumbnail}"
                      alt="${item.recipeName}"
                      class="w-14 h-14 rounded-xl object-cover"
                    />
                    <div>
                      <p class="font-semibold text-gray-900">${item.recipeName}</p>
                      <p class="text-sm text-gray-500">
                        ${item.servings} serving
                        <span class="mx-1">•</span>
                        <span class="text-emerald-600">Recipe</span>
                      </p>
                      <p class="text-xs text-gray-400 mt-1">7:39 PM</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-4">
                    <div class="text-right">
                      <p class="text-lg font-bold text-emerald-600">${item.perServing.calories}</p>
                      <p class="text-xs text-gray-500">kcal</p>
                    </div>
                    <div class="hidden md:flex gap-2 text-xs text-gray-500">
                      <span class="px-2 py-1 bg-blue-50 rounded">${item.perServing.protein}g P</span>
                      <span class="px-2 py-1 bg-amber-50 rounded">${item.perServing.carbs}g C</span>
                      <span class="px-2 py-1 bg-purple-50 rounded">${item.perServing.fat}g F</span>
                    </div>
                    <button
                      class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2"
                      data-index="0"
                    >
                      <i data-fa-i2svg=""
                        ><svg
                          class="svg-inline--fa fa-trash-can"
                          data-prefix="fas"
                          data-icon="trash-can"
                          role="img"
                          viewBox="0 0 448 512"
                          aria-hidden="true"
                          data-fa-i2svg=""
                        >
                          <path
                            fill="currentColor"
                            d="M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"
                          ></path></svg
                      ></i>
                    </button>
                  </div>
                </div>
              </div>
        `

      }else{
        cartona += `
              
              <div class="space-y-3 max-h-96 overflow-y-auto" data-log-id='${item.logID}>
                <div
                  class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all"
                >
                  <div class="flex items-center gap-4">
                    <div
                      class="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center"
                    >
                      <i class="text-blue-600 text-xl" data-fa-i2svg=""
                        ><svg
                          class="svg-inline--fa fa-box"
                          data-prefix="fas"
                          data-icon="box"
                          role="img"
                          viewBox="0 0 448 512"
                          aria-hidden="true"
                          data-fa-i2svg=""
                        >
                          <path
                            fill="currentColor"
                            d="M369.4 128l-34.3-48-222.1 0-34.3 48 290.7 0zM0 148.5c0-13.3 4.2-26.3 11.9-37.2L60.9 42.8C72.9 26 92.3 16 112.9 16l222.1 0c20.7 0 40.1 10 52.1 26.8l48.9 68.5c7.8 10.9 11.9 23.9 11.9 37.2L448 416c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 148.5z"
                          ></path></svg
                      ></i>
                    </div>
                    <div>
                      <p class="font-semibold text-gray-900">
                        Rillettes du Mans - La véritable
                      </p>
                      <p class="text-sm text-gray-500">
                        Bordeau Chesnel, Savencia
                        <span class="mx-1">•</span>
                        <span class="text-blue-600">Product</span>
                      </p>
                      <p class="text-xs text-gray-400 mt-1">6:08 PM</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-4">
                    <div class="text-right">
                      <p class="text-lg font-bold text-emerald-600">431</p>
                      <p class="text-xs text-gray-500">kcal</p>
                    </div>
                    <div class="hidden md:flex gap-2 text-xs text-gray-500">
                      <span class="px-2 py-1 bg-blue-50 rounded">16.2g P</span>
                      <span class="px-2 py-1 bg-amber-50 rounded">0.4g C</span>
                      <span class="px-2 py-1 bg-purple-50 rounded">40.5g F</span>
                    </div>
                    <button
                      class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2"
                      data-index="0"
                    >
                      <i data-fa-i2svg=""
                        ><svg
                          class="svg-inline--fa fa-trash-can"
                          data-prefix="fas"
                          data-icon="trash-can"
                          role="img"
                          viewBox="0 0 448 512"
                          aria-hidden="true"
                          data-fa-i2svg=""
                        >
                          <path
                            fill="currentColor"
                            d="M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"
                          ></path></svg
                      ></i>
                    </button>
                  </div>
                </div>
              </div>
        `
      }
    })
    return cartona

  }
}
