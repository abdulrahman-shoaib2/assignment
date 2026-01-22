/**
 *  Implement search functionality (use #search-input)
 *  Filter recipes when clicking on a category
 *  Show meal details when clicking on a recipe card
 * Implement sidebar navigation between pages
 * Create different views (Meals, Products, Food Log)
 */

// =========== Loading Spinner Design ============
/*
<div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>
*/

// =========== Empty State Design ============
/*
<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>
*/

export class Components{
  constructor(){
  }
  


}

export class States {
  constructor() { };

  static loadingSpinner() {
    return `
    <div class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
    </div>
    `;
  }

  static emptyState() {
    return `
    <div class="flex flex-col items-center justify-center py-12 text-center">
        <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
        </div>
        <p class="text-gray-500 text-lg">No recipes found</p>
        <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
    </div>
    `;
  }   

  
};

export class AsideMenu  {
  constructor(menuBtn, Sidebar, SidebarOverlay, closeBtn) {
    this.menuBtn = menuBtn;
    this.Sidebar = Sidebar;
    this.SidebarOverlay = SidebarOverlay;
    this.closeBtn = closeBtn;

    this.menuBtn.addEventListener('click', (e) => {
      this.openAsideMenu()
    });  
    this.closeBtn.addEventListener('click', (e) => {
      this.closeAsideMenu();
    });
    document.addEventListener('click', (event) => {
      if(event.target == this.SidebarOverlay){
        this.closeAsideMenu();
      }  
    });

  } 

  openAsideMenu() {
    this.Sidebar.classList.add('open');
    this.SidebarOverlay.classList.add('active'); 

  }
  closeAsideMenu( ) {
    this.Sidebar.classList.remove('open');
    this.SidebarOverlay.classList.remove('active');   
  }  
};  



