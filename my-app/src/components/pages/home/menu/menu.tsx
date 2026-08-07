import { FoodCard } from "../food-card/foodCard";
import { foods,type FoodItem } from "../../../../../data/foodData";

export const Menu = () => {
  console.log(foods);
  return (
    <div className="grid grid-cols-2  px-2 justify-center gap-3 ">
      {foods.map((food:FoodItem) => {
       
       return<FoodCard data={food} />;
      })}
    </div>
  );
};


