export class Foods {
  static foodList = [];
  constructor() {}
  get foods() {
    return Foods.foodList;
  }
  get today() {
    const date = new Date();
    return (this.today = date.getDay());
  }

  addFood(foodItem) {
    if (Foods.foodList.length != 0) {
      if (foodItem["barcode"]) {
        let isMatched = Foods.foodList.reduce((res, item) => {
          console.log(
            item["barcode"],
            foodItem["barcode"],
            item.barcode == foodItem["barcode"],
            res,
          );
          if (item.barcode) {
            return item.barcode == foodItem["barcode"];
          } else {
            return true;
          }
        }, true);
        if (!isMatched) {
          console.log("doesnt exists");
          foodItem['logID']= Foods.foodList.length;
          Foods.foodList.push(foodItem);
        } else {
          console.log("exists");
        }
      }
      if (!Foods.foodList.includes(foodItem) && !foodItem["barcode"]) {
        console.log(
          Foods.foodList.includes(foodItem) &&
            !foodItem["barcode"] + " so adding: " + foodItem,
        );
        foodItem['logID']= Foods.foodList.length;
        console.log(foodItem)
        Foods.foodList.push(foodItem);
      }
    } else {
      foodItem['logID']= Foods.foodList.length;
      Foods.foodList.push(foodItem);
    }
    return Foods.foodList;
  }
  removeFood(foodItem) {
    if (Foods.foodList.includes(foodItem)) {
      Foods.foodList.splice(
        Foods.foodList.indexOf(foodItem),
        Foods.foodList.indexOf(foodItem) + 1,
      );
    }
    return Foods.foodList;
  }
  clearAllLogs(){
    return Foods.foodList = [];
  }
}
