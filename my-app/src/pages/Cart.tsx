import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../reducer/store/store";
import { deleteFromCart, increaseQty, decreaseQty } from "../reducer/cartreducer";

export const Cart = () => {
  const dispatch = useDispatch();
  const cartData = useSelector((state: RootState) => state.cart);
  
  console.log("Cart items:", cartData);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">سبد خرید</h2>
      
      {cartData.length === 0 ? (
        <p className="text-gray-500">سبد خرید خالی است</p>
      ) : (
        <div className="space-y-4">
          {cartData.map((item) => (
            <div 
              key={item.id} 
              className="flex items-center justify-between border p-4 rounded-lg shadow-sm"
            >
              <div className="flex items-center gap-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-gray-600">
                    {item.price.toLocaleString()} تومان
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  className="bg-blue-500 text-white w-8 h-8 rounded hover:bg-blue-600"
                  onClick={() => dispatch(increaseQty({ id: item.id }))}
                >
                  +
                </button>
                <span className="text-lg font-bold w-8 text-center">{item.qty}</span>
                <button 
                  className="bg-blue-500 text-white w-8 h-8 rounded hover:bg-blue-600"
                  onClick={() => dispatch(decreaseQty({ id: item.id }))}
                >
                  -
                </button>
                <button 
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  onClick={() => dispatch(deleteFromCart(item.id))}
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
          
          {/* Total */}
          <div className="mt-4 p-4 bg-gray-100 rounded-lg">
            <p className="font-bold text-lg">
              مجموع: {cartData.reduce((total, item) => 
                total + (item.price * item.qty), 0
              ).toLocaleString()} تومان
            </p>
          </div>
        </div>
      )}
    </div>
  );
};