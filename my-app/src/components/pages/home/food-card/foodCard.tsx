import type { FoodItem } from "../../../../../data/foodData";

export const FoodCard = ({data}: FoodItem) => {console.log(data)
  return (
    <div>
      <img src={data.image} />

      <h1>{data.name}</h1>

      <p>{data.price}</p>

      <button onClick={}>افزودن+</button>
    </div>
  );
};
