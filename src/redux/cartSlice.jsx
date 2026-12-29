import { createSlice } from '@reduxjs/toolkit'
import { safeParse } from '../utils/session';

const initialState = safeParse('cart', []);


export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(state, action) {
            const found = state.find(item => item.id === action.payload.id);
            if (found) found.quantity = Math.min(5, (found.quantity || 1) + 1);
            else if (state.length < 20) state.push({ ...action.payload, quantity: Math.min(5, Math.max(1, action.payload.quantity || 1)) });
        },
        clearCart() { return []; },
        deleteFromCart(state, action) {
            return state.filter(item => item.id != action.payload.id);
        },
        incrementQuantity: (state, action) => {
            state = state.map(item => {
                if (item.id === action.payload) {
                    item.quantity = Math.min(5, item.quantity + 1);
                }
                return item;
            });
        },
        decrementQuantity: (state, action) => {
            state = state.map(item => {
                if (item.quantity !== 1) {
                    if (item.id === action.payload) {
                        item.quantity--;
                    }
                }
                return item;

            })
        },
    },
})

// Action creators are generated for each case reducer function
export const { addToCart, clearCart, deleteFromCart, incrementQuantity, decrementQuantity } = cartSlice.actions

export default cartSlice.reducer