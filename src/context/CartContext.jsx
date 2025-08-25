import React, { createContext,  useReducer,useContext } from 'react';
//  import useCart  from '../context/useCart';

const CartContext = createContext();

export const useCart = () =>  useContext(CartContext);
// export default CartContext;


const initialState = {
  cartItems: [], // each item: { product, quantity }
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cartItems.find(item => item.product.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          cartItems: state.cartItems.map(item =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        return {
          ...state,
          cartItems: [...state.cartItems, { product: action.payload, quantity: 1 }],
        };
      }
    }
    case 'REMOVE_FROM_CART': {
      let updatedCart = state.cartItems.map(item =>
        item.product.id === action.payload
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ).filter(item => item.quantity > 0);
      return {
        ...state,
        cartItems: updatedCart,
      };
    }
    // return {
    //   ...state,
    //   cartItems: state.cartItems.filter(item => item.product.id !== action.payload),
    // };
    case 'CLEAR_CART':
      return initialState;
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

// ✅ Add helper functions so ProductDetail can use them
  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };


// ✅ Add helper functions so ProductDetail can use them


  return <CartContext.Provider value={{ state, dispatch,addToCart, removeFromCart, clearCart }}>{children}</CartContext.Provider>;
};




//new code
