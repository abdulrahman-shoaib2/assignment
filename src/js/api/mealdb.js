/**
 * fetch data from the API
 * Base URL: https://www.themealdb.com/api/json/v1/1/
 * /categories.php	Get all categories
 * /search.php?s={query}	Search meals by name
 * /lookup.php?i={id}	Get meal by ID
 * /filter.php?c={category}	Filter by category
 * /filter.php?a={area}	Filter by area/cuisine
 * /random.php	Get random meal
 * 
 *  Add loading states while fetching data
 * Implement error handling for API calls
 * Save favorites to localStorage
 */


export class MealDBApi{
  constructor(baseURL){
    this.baseURL = baseURL;
    this.backendResponse = null;
    this.responseData = null;
  }
  get backendResponse (){
    return this.backendResponse
  }

  set backendResponse (response){

  }

  async fetchMeals(path,query=false,options={method:'GET'}) {
    try {
      if(options.method == 'POST'){
        options = {
        		method: options.method,
            body: JSON.stringify(options.body),
            headers:{
              'x-api-key':'lo1RSxQ3zptvR7nHYcqRIyh8wS4X0bbMHiEfTcHL',
              "Content-Type": "application/json"
	        	}
        }
      }
      const response = await fetch( `${this.baseURL+(path?path:'')+(query?'?'+query:'')}`, options )
         if(response.ok == true) {
        const BackendData = await response.json();
        this.backendResponse = BackendData;
        this.responseData = BackendData.results ||BackendData.result || BackendData.data;
        return BackendData.results ||BackendData.result || BackendData.data;
      
      }else {
        throw new Error('failed to fetch Meals')
      }
    } catch (error) {
        console.error('Failed to fetch')
    }finally {
      }
  }
}