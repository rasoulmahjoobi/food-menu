import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CartProps {
  id: string;        // ✅ Changed from number to string
  name: string;
  image: string;
  price: number;     // ✅ Changed from string to number (matches your data)
  qty: number;
}

// ✅ Start with empty array
const initialState: CartProps[] = [];

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartProps>) => {
      // Check if item already exists in cart
      const existingItem = state.find(
        (item) => item.id === action.payload.id
      );
      
      if (existingItem) {
        // If exists, increase quantity
        existingItem.qty += 1;
        console.log("Quantity increased for:", existingItem.name);
      } else {
        // If new, add it with qty: 1
        state.push({
          ...action.payload,
          qty: 1
        });
        console.log("Added new item:", action.payload.name);
      }
    },
    
    deleteFromCart: (state, action: PayloadAction<string>) => {
      // ✅ action.payload is now string (the id)
      return state.filter((item) => item.id !== action.payload);
    },
    
    increaseQty: (state, action: PayloadAction<{ id: string }>) => {
      // ✅ id is now string
      const item = state.find((food) => food.id === action.payload.id);
      if (item) {
        item.qty += 1;
        console.log("Increased quantity for:", item.name);
      }
    },
    
    decreaseQty: (state, action: PayloadAction<{ id: string }>) => {
      // ✅ id is now string
      const item = state.find((food) => food.id === action.payload.id);
      if (item) {
        if (item.qty > 1) {
          item.qty -= 1;
          console.log("Decreased quantity for:", item.name);
        } else {
          // Remove item if qty becomes 0
          return state.filter((food) => food.id !== action.payload.id);
        }
      }
      return state;
    },
  }
});

export const {
  addToCart,
  deleteFromCart,
  increaseQty,
  decreaseQty
} = cartSlice.actions;

export default cartSlice.reducer;