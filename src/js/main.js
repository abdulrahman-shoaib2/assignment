/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 *
 * to load and display data
 * Fetch and display meal categories in #categories-grid
 * Fetch and display recipes in #recipes-grid
 * Hide the loading overlay when data is loaded
 * Update the recipe count text
 */

import { MealDBApi } from "./api/mealdb.js";
import { DisplayUI } from "./ui/display.js";
import { AsideMenu } from "./ui/components.js";
import { Foods } from "./state/appState.js";

const todayFoods = new Foods();
// todayFoods.addFood('a','d','adsf');
// if(todayFoods.foods.length == 3){
//   todayFoods.removeFood('a');
//   todayFoods.removeFood('d');
// }
// console.log(todayFoods.foods)


// api baseURL
const api = new MealDBApi("https://nutriplan-api.vercel.app/api");

// display cards
const display = new DisplayUI();

// for Aside to work
const asideMenu = new AsideMenu(
  document.getElementById("header-menu-btn"),
  document.getElementById("sidebar"),
  document.getElementById("sidebar-overlay"),
  document.getElementById("sidebar-close-btn"),
);
let recipesCards = document.querySelectorAll(".recipe-card");
let currentRecipes = "";
let allAreasRecipes = "";

const loading = document.getElementById("app-loading-overlay");
const recipeloading = document.getElementById("recipes-loading");
const productloading = document.getElementById("products-loading");
const productEmpty = document.getElementById("products-empty");
let filterdProducts = [];

async function displayData() {
  try {
    // get the areas data and display it in a area-grid
    await getAreas();

    // get the categories data  and display it in a categories-grid
    await getCategories();

    // get the categories data  and display it in a recipes-grid  and display its count in recipes-count
    await getRecipes();

    // ! Events
    // search using Input, areas , categories
    await SearchForMeal();

    recipesCards = document.querySelectorAll(".recipe-card");
    getMealById();

    // recipes grid views
    components();

    await searchForProduct();
  } catch (e) {
  } finally {
    loading.classList.add("loading");
  }

  const foodLogDate = document.getElementById("foodlog-date");
  function today(date) {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
  }
  const date = new Date();
  foodLogDate.innerText = today(date);
}

async function getAreas() {
  const areas = await api.fetchMeals("/meals/areas?limit=24");
  display.displayAreas(areas, document.getElementById("areas-grid"));
}

async function getCategories() {
  const categories = await api.fetchMeals("/meals/categories?limit=24");
  display.displayCategories(
    categories,
    document.getElementById("categories-grid"),
  );
}
async function getRecipes() {
  try {
    document.getElementById("recipes-grid").innerHTML = "";

    recipeloading.classList.remove("loading");
    const allRecipes = await api.fetchMeals("/meals/search?limit=24");
    currentRecipes = allRecipes;
    allAreasRecipes = allRecipes;
    display.displayRecipes(
      allRecipes,
      document.getElementById("recipes-grid"),
      document.getElementById("recipes-count"),
    );
  } catch (e) {
    display.displayRecipeError("recipes-grid");
  } finally {
    recipeloading.classList.add("loading");
  }
}

async function SearchForMeal() {
  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", async (e) => {
    try {
      document.getElementById("recipes-grid").innerHTML = "";
      recipeloading.classList.remove("loading");

      const searchRecipes = await api.fetchMeals(
        "/meals/search",
        `q=${e.target.value}&page=1&limit=24`,
      );
      display.displayRecipes(
        searchRecipes,
        document.getElementById("recipes-grid"),
        document.getElementById("recipes-count"),
      );
      recipesCards = document.querySelectorAll(".recipe-card");
      // search for meal by id
      getMealById();
    } catch (e) {
      display.displayRecipeError("recipes-grid");
    } finally {
      recipeloading.classList.add("loading");
    }
  });

  const areasBtns = Array.from(document.getElementById("areas-grid").children);
  //categoriesBtns
  areasBtns.forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      btn.classList.remove("hover:bg-gray-200", "bg-gray-100", "text-gray-700");
      btn.classList.add("hover:bg-emerald-700", "bg-emerald-600", "text-white");
      areasBtns.forEach((otherBtn) => {
        if (otherBtn.innerText != btn.innerText) {
          otherBtn.classList.add(
            "hover:bg-gray-200",
            "bg-gray-100",
            "text-gray-700",
          );
          otherBtn.classList.remove(
            "hover:bg-emerald-700",
            "bg-emerald-600",
            "text-white",
          );
        }
      });

      try {
        document.getElementById("recipes-grid").innerHTML = "";
        recipeloading.classList.remove("loading");

        if (e.target.innerText != `All Cuisines`) {
          const areaRecipes = await api.fetchMeals(
            "/meals/filter",
            `area=${e.target.innerText.toLowerCase()}&page=1&limit=25`,
          );
          display.displayRecipes(
            areaRecipes,
            document.getElementById("recipes-grid"),
            document.getElementById("recipes-count"),
          );
          currentRecipes = areaRecipes;
        } else {
          display.displayRecipes(
            allAreasRecipes,
            document.getElementById("recipes-grid"),
            document.getElementById("recipes-count"),
          );
        }
        recipesCards = document.querySelectorAll(".recipe-card");
        // search for meal by id
        getMealById();
      } catch (e) {
        display.displayRecipeError("recipes-grid");
      } finally {
        recipeloading.classList.add("loading");
      }
    });
  });

  const categoriesBtns = document.querySelectorAll("#categories-grid");
  categoriesBtns.forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      try {
        document.getElementById("recipes-grid").innerHTML = "";
        recipeloading.classList.remove("loading");

        if (e.target.innerText != `All Categories`) {
          const categoryRecipes = await api.fetchMeals(
            "/meals/filter",
            `category=${e.target.innerText.toLowerCase()}&limit=25`,
          );
          display.displayRecipes(
            categoryRecipes,
            document.getElementById("recipes-grid"),
            document.getElementById("recipes-count"),
          );
          currentRecipes = categoryRecipes;
        } else {
          display.displayRecipes(
            currentRecipes,
            document.getElementById("recipes-grid"),
            document.getElementById("recipes-count"),
          );
        }
        recipesCards = document.querySelectorAll(".recipe-card");
        // search for meal by id
        getMealById();
      } catch (e) {
        display.displayRecipeError("recipes-grid");
      } finally {
        recipeloading.classList.add("loading");
      }
    });
  });
}
function components() {
  const listViewBtn = document.getElementById("list-view-btn");
  const gridViewBtn = document.getElementById("grid-view-btn");
  const recipesGrid = document.getElementById("recipes-grid");
  listViewBtn.addEventListener("click", (e) => {
    listViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");
    listViewBtn.children[0].classList.replace("text-gray-500", "text-gray-700");

    gridViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");
    gridViewBtn.children[0].classList.replace("text-gray-700", "text-gray-500");

    recipesGrid.classList.replace("grid-cols-4", "grid-cols-2");

    recipesCards.forEach((card) => {
      card.classList.add("flex");
      card.children[0].classList.add("listView-img");
    });
  });
  gridViewBtn.addEventListener("click", (e) => {
    gridViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");
    gridViewBtn.children[0].classList.replace("text-gray-500", "text-gray-700");

    listViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");
    listViewBtn.children[0].classList.replace("text-gray-700", "text-gray-500");

    recipesGrid.classList.replace("grid-cols-2", "grid-cols-4");

    recipesCards.forEach((card) => {
      card.classList.remove("flex");
      card.children[0].classList.remove("listView-img");
    });
  });

  // asidemenu buttons
  const tabs = [
    document.getElementById("meals-recipes-container"),
    document.getElementById("products-section"),
    document.getElementById("foodlog-section"),
  ];
  const tabsBtns = Array.from(document.querySelectorAll("ul li .nav-link"));
  tabsBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      btn.classList.add("bg-emerald-50", "text-emerald-700");
      btn.classList.remove("text-gray-600", "hover:bg-gray-50");
      tabsBtns.forEach((otherBtn) => {
        if (otherBtn != btn) {
          otherBtn.classList.remove("bg-emerald-50", "text-emerald-700");
          otherBtn.classList.add("text-gray-600", "hover:bg-gray-50");
        }
      });

      tabs.forEach((tab, index) => {
        if (index == tabsBtns.indexOf(btn)) {
          tab.classList.remove("hidden");
        } else {
          tab.classList.add("hidden");
        }
      });
    });
  });
}

function getMealById() {
  recipesCards.forEach((card) => {
    let id = 53322;
    card.addEventListener("click", async (e) => {
      document.getElementById("meal-details").classList.remove("hidden");
      document.getElementById("meals-recipes-sections").classList.add("hidden");

      // let imageSrc = e.currentTarget.children[0].children[0].src;
      // let cardName = e.currentTarget.children[1].children[0];
      id = card.getAttribute("data-meal-id");
      const [clickedCardDetails] = currentRecipes.filter((recipe) => {
        if (recipe.id == id) return recipe;
      });
      // const byRecipeID = await api.fetchMeals(`/meals/${id}`);
      display.displayMealDetails(
        clickedCardDetails,
        document.getElementById("meal-details"),
        "back-to-meals-btn",
      );
      display.displayNutritionLoading(
        "nutrition-facts-container",
        "log-meal-btn",
      );
      try {
        const analyzedRecipe = await api.fetchMeals(
          "/nutrition/analyze",
          false,
          {
            method: "POST",
            body: {
              recipeName: clickedCardDetails.name,
              ingredients: clickedCardDetails["ingredients"].map(
                (ing) => `${ing.measure} ${ing.ingredient}`,
              ),
            },
          },
        );
        display.displayNutrition(
          clickedCardDetails,
          analyzedRecipe,
          "hero-calories",
          "hero-servings",
          "nutrition-facts-container",
          "log-meal-btn",
        );
        document.getElementById('confirm-log-meal').addEventListener('click',()=>{
          // console.log('hi', analyzedRecipe, clickedCardDetails)
          
          display.displayLogs(todayFoods.addFood(analyzedRecipe),clickedCardDetails)
          document.getElementById('log-meal-modal').classList.add('hidden')
          console.log(todayFoods.foods)
        })
          clearAllLogs()

      } catch (e) {
        console.log(e)
      } finally {
      }
    });
  });
}

async function searchForProduct() {
  const productSearchInput = document.getElementById("product-search-input");
  const productSearchBtn = document.getElementById("search-product-btn");

  productSearchBtn.addEventListener("click", async (event) => {
    try {
      productloading.classList.remove("loading");
      document.getElementById("products-grid").innerHTML = "";
      productEmpty.classList.add("hidden");
      const searchProduct = await api.fetchMeals(
        "/products/search",
        `q=${productSearchInput.value}&limit=24`,
      );
      filterdProducts = searchProduct;
      display.displayProducts(
        filterdProducts,
        document.getElementById("products-grid"),
        productSearchInput.value,
      );
      productModel();
    } catch (e) {
      productEmpty.classList.remove("hidden");
    } finally {
      productloading.classList.add("loading");
    }
  });

  // search by code
  productByBarcode();

  const nutriScoreFilterBtns = document.querySelectorAll(".nutri-score-filter");
  nutriScoreFilterBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      let filterdProductsByNutri;
      if (e.target.innerText.toLowerCase() != "all") {
        filterdProductsByNutri = filterdProducts.filter((product) => {
          return (
            product.nutritionGrade.toLowerCase() ==
            e.target.innerText.toLowerCase()
          );
        });
      } else {
        filterdProductsByNutri = filterdProducts;
      }
      display.displayProducts(
        filterdProductsByNutri,
        document.getElementById("products-grid"),
        e.target.innerText + " Nutri-Score",
      );
      productModel();
    });
  });

  const productCategories = document.querySelectorAll(".product-category-btn");
  productCategories.forEach((categoryBtn) => {
    categoryBtn.addEventListener("click", async (e) => {
      const productsByCategory = await api.fetchMeals(
        "/products/category/" + e.currentTarget.getAttribute("data-category"),
      );
      filterdProducts = productsByCategory;
      display.displayProducts(
        productsByCategory,
        document.getElementById("products-grid"),
        categoryBtn.innerText + " Category",
      );
      productModel();
    });
  });
}

function productByBarcode(value = false) {
  // const barcodeInput = document.getElementById("barcode-input");
  const lookupBarcodeBtn = document.getElementById("lookup-barcode-btn");
  let barcodeInputValue;

  lookupBarcodeBtn.addEventListener("click", async (event) => {
    try {
      barcodeInputValue =
        value || document.getElementById("barcode-input").value;
      if (
        barcodeInputValue != "" &&
        Number(barcodeInputValue) == barcodeInputValue
      ) {
        console.log("hi", barcodeInputValue);
        productloading.classList.remove("loading");
        document.getElementById("products-grid").innerHTML = "";
        productEmpty.classList.add("hidden");
        const searchProduct = await getProduct(barcodeInputValue);
        filterdProducts = [searchProduct];
        display.displayProducts(
          filterdProducts,
          document.getElementById("products-grid"),
          barcodeInputValue,
        );
        productModel();
      }
    } catch (e) {
      productEmpty.classList.remove("hidden");
    } finally {
      productloading.classList.add("loading");
    }
  });
}

async function getProduct(barcode) {
  return await api.fetchMeals(`/products/barcode/${barcode}`);
}
function productModel() {
  const productsList = document.querySelectorAll(".product-card");
  productsList.forEach((product) => {
    product.addEventListener("click", async (e) => {
      try {
        const prodcuctData = await getProduct(
          e.currentTarget.getAttribute("data-barcode"),
        );
        display.displayProductModel(prodcuctData, 'product-detail-modal');
        document
          .getElementById("product-detail-modal")
          .classList.remove("hidden");

          document.querySelector('.add-product-to-log').addEventListener('click',()=>{
            display.displayLogs(todayFoods.addFood(prodcuctData))
            document.getElementById("product-detail-modal").classList.add("hidden");

          }).then(()=>{
            clearAllLogs()
          })
          

      } catch (e) {
      } finally {
      }
    });
  });
}

function clearAllLogs(){
  const clearAllBtn = document.getElementById('clear-foodlog');
  clearAllBtn.addEventListener('click',(e)=>{
    console.log('hi')
    // display.productLog(todayFoods.clearAllLogs(),{})
  })  
}

displayData();

