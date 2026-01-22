
export class DBApi{
  #URL = 'https://nutriplan-api.vercel.app/api'
  constructor(){
    this.baseURL  = this.#URL
  }
  set baseURL(url){
    this.#URL = url
  }
  get baseURL(){
    console.log(this.#URL)
    return this.#URL
  }
  
  async fetchData(){
    throw new Error('fetchData method must be implemented by subclass');
  }

}

export class EndPoint extends DBApi{
  #apiKey = 'lo1RSxQ3zptvR7nHYcqRIyh8wS4X0bbMHiEfTcHL';
  #result = null;
  #backendResponse = null;

  constructor( path=false, query=false, options={method:'GET'},){  
    super();
    this.setOptions = options;
    this.setPath = path;
    this.setQuery =query;
  }



  set setPath(path){
    if(typeof path === 'string' || path === false){
      this.path = path;
      return;
    }
    throw new Error('Path must be a string');
  }

  set setQuery(query){
    if(Array.isArray(query) || query === false){
      this.query = query;
      return;
    }
    throw new Error('Query must be an array of strings');
  };  

  set setOptions(options){
    if(typeof options === 'object' && options !== null){
      this.options = options;
      return;
    }
    throw new Error('Options must be an object');
  };
  get result(){
    return this.#result;
  }
  get backendResponse(){
    return this.#backendResponse
  }

  async fetchData() {
    try {
      if(this.options.method == 'POST'){
        this.options = {
            method: this.options.method,
            body: JSON.stringify(this.options.body),
            headers:{
              'x-api-key': this.#apiKey,
              "Content-Type": "application/json"
            }
        }
      }
      const response = await fetch( `${this.baseURL+(this.path?this.path:'')+(this.query?'?'+this.query.join('&'):'')}`, this.options )
         if(response.ok == true) {
        const BackendData = await response.json();
        this.#backendResponse = BackendData;
        this.#result = BackendData.results ||BackendData.result || BackendData.data;
        return BackendData.results ||BackendData.result || BackendData.data;
      
      }else {
        throw new Error('failed to fetch the data')
      }
    } catch (error) {
        console.error('Error fetching data:', error);
      // 
    }finally {
      
      //  
      }
  }
  
}

