// // src/context/CartProvider.jsx
// import React, { useReducer } from 'react';
// import CartContext from './CartContext'; // ✅ using existing context

// const initialState = {
//   cartItems: [],
// };

// const reducer = (state, action) => {
//   switch (action.type) {
//     case 'ADD_TO_CART': {
//       const existing = state.cartItems.find(item => item.product.id === action.payload.id);
//       if (existing) {
//         return {
//           ...state,
//           cartItems: state.cartItems.map(item =>
//             item.product.id === action.payload.id
//               ? { ...item, quantity: item.quantity + 1 }
//               : item
//           ),
//         };
//       } else {
//         return {
//           ...state,
//           cartItems: [...state.cartItems, { product: action.payload, quantity: 1 }],
//         };
//       }
//     }
//     case 'REMOVE_FROM_CART': {
//       const updatedCart = state.cartItems
//         .map(item =>
//           item.product.id === action.payload
//             ? { ...item, quantity: item.quantity - 1 }
//             : item
//         )
//         .filter(item => item.quantity > 0);
//       return {
//         ...state,
//         cartItems: updatedCart,
//       };
//     }
//     case 'CLEAR_CART':
//       return initialState;
//     default:
//       return state;
//   }
// };

// const CartProvider = ({ children }) => {
//   const [state, dispatch] = useReducer(reducer, initialState);
//   return (
//     <CartContext.Provider value={{ state, dispatch }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export default CartProvider;

