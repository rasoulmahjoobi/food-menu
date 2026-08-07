import type { FoodItem } from "../../../../../data/foodData";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../../reducer/cartreducer";

export const FoodCard = ({ data }: { data: FoodItem }) => {
  const dispatch = useDispatch();
  
  return (
    <div className="rounded-2xl border-gray-400 flex flex-col gap-3 items-center justify-center mt-2 mb-2 p-4">
      <img 
        src={data.image} 
        alt={data.name} 
        className="w-32 h-32 object-cover rounded"
      />
      <h1 className="font-bold">{data.name}</h1>
      <p className="text-gray-600">{data.price.toLocaleString()} تومان</p>
      <button 
        className="bg-indigo-400 text-white px-4 py-2 rounded hover:bg-indigo-500"
        onClick={() => dispatch(addToCart({
          id: data.id,        // ✅ Now it's a string "1", "2", etc.
          name: data.name,
          image: data.image, 
          price: data.price  , // ✅ Now it's a number 320000
          qty:1
        }))}
      >
        افزودن+
      </button>
    </div>
  );
};