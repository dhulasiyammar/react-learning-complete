// Import createStore and combineReducers here.
import { createStore, combineReducers } from "redux";
// Import the slice reducers here.
import { cartReducer } from "../features/cart/cartSlice.js";
import { inventoryReducer } from "../features/inventory/inventorySlice.js";
import { currencyFilterReducer } from "../features/currencyFilter/currencyFilterSlice.js";
// Create and export the store here.

const reducers = combineReducers({
  inventory: inventoryReducer,
  cart: cartReducer,
  currencyFilter: currencyFilterReducer,
});

export const store = createStore(reducers);
