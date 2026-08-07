import { storage } from 'redux-persist/lib/storage/index';
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import cartReducer from "../cartreducer";

import {
    persistReducer,
    persistStore,
} from "redux-persist";

// import storage from "redux-persist/lib/storage";


const persistConfig = {
    key: "root",
    storage,
};


const rootReducer = combineReducers({
    cart: cartReducer,
});


const persistedReducer = persistReducer(
    persistConfig,
    rootReducer
);


export const store = configureStore({
    reducer: persistedReducer,

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});


export const persistor = persistStore(store);


export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;