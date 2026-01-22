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

import {EndPoint } from './api/mealdb2.js';



async function start(){
  const mealsCategoriesEP =  new EndPoint('/meals/categories');
  const mealsCategoriesData = await mealsCategoriesEP.fetchData();

  


}

start()