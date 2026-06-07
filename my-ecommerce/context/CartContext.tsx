'use client';

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { Product, CartItem } from '@/types';
import toast from 'react-hot-toast';

interface FlyToCartOptions {
  sourceElement: HTMLElement;
  onComplete?: () => void;
}

type CartAction =
  | { type: 'ADD_TO_CART'; product: Product; flyOptions?: FlyToCartOptions }
  | { type: 'REMOVE_FROM_CART'; id: string }
  | { type: 'UPDATE_QUANTITY'; id: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_CART'; cart: CartItem[] };

interface CartState {
  cart: CartItem[];
  isQuickCartOpen: boolean;
}

const initialState: CartState = {
  cart: [],
  isQuickCartOpen: false,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingIndex = state.cart.findIndex(item => item.id === action.product.id);
      if (existingIndex !== -1) {
        const newCart = [...state.cart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + 1,
        };
        return { ...state, cart: newCart };
      }
      return { ...state, cart: [...state.cart, { ...action.product, quantity: 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(item => item.id !== action.id) };
    case 'UPDATE_QUANTITY': {
      if (action.quantity <= 0) {
        return { ...state, cart: state.cart.filter(item => item.id !== action.id) };
      }
      const newCart = state.cart.map(item =>
        item.id === action.id ? { ...item, quantity: action.quantity } : item
      );
      return { ...state, cart: newCart };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'SET_CART':
      return { ...state, cart: action.cart };
    default:
      return state;
  }
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, flyOptions?: FlyToCartOptions) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isQuickCartOpen: boolean;
  openQuickCart: () => void;
  closeQuickCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { cart, isQuickCartOpen } = state;

  // Load from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'SET_CART', cart: parsed });
      } catch (e) {
        console.error('Failed to parse cart from localStorage');
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart]);

  const openQuickCart = useCallback(() => {
    dispatch({ type: 'SET_CART', cart });
    // Using a separate state update approach
  }, [cart]);

  const closeQuickCart = useCallback(() => {
    // Handled via state
  }, []);

  const animateFly = useCallback((sourceElement: HTMLElement, onComplete?: () => void) => {
    const clone = sourceElement.cloneNode(true) as HTMLElement;
    clone.style.position = 'fixed';
    clone.style.zIndex = '9999';
    clone.style.transition = 'all 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1)';
    clone.style.width = '50px';
    clone.style.height = '50px';
    clone.style.borderRadius = '50%';
    clone.style.objectFit = 'cover';
    clone.style.pointerEvents = 'none';
    const rect = sourceElement.getBoundingClientRect();
    clone.style.top = `${rect.top}px`;
    clone.style.left = `${rect.left}px`;
    document.body.appendChild(clone);

    const cartIcon = document.querySelector('#cart-icon-target');
    const cartRect = cartIcon?.getBoundingClientRect() || { top: 20, left: window.innerWidth - 60 };

    clone.animate([
      { transform: 'scale(1)', top: `${rect.top}px`, left: `${rect.left}px`, opacity: 1 },
      { transform: 'scale(0.2)', top: `${cartRect.top}px`, left: `${cartRect.left}px`, opacity: 0.5 }
    ], {
      duration: 600,
      easing: 'cubic-bezier(0.2, 0.9, 0.4, 1.1)',
      fill: 'forwards'
    });

    setTimeout(() => {
      clone.remove();
      if (onComplete) onComplete();
    }, 600);
  }, []);

  const addToCart = useCallback((product: Product, flyOptions?: FlyToCartOptions) => {
    if (flyOptions) {
      const { sourceElement, onComplete } = flyOptions;
      animateFly(sourceElement, onComplete);
    }

    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      toast.success(`Added another ${product.name} to cart!`, { icon: '🛒' });
    } else {
      toast.success(`${product.name} added to cart!`, { icon: '🎉' });
    }

    dispatch({ type: 'ADD_TO_CART', product, flyOptions });
  }, [cart, animateFly]);

  const removeFromCart = useCallback((id: string) => {
    const product = cart.find(item => item.id === id);
    if (product) {
      toast.error(`${product.name} removed from cart`, { icon: '🗑️' });
    }
    dispatch({ type: 'REMOVE_FROM_CART', id });
  }, [cart]);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    const oldItem = cart.find(item => item.id === id);
    if (!oldItem) return;
    if (quantity <= 0) {
      toast.error(`${oldItem.name} removed from cart`, { icon: '🗑️' });
      dispatch({ type: 'REMOVE_FROM_CART', id });
      return;
    }
    if (oldItem.quantity !== quantity) {
      toast(`Quantity updated to ${quantity}`, { icon: '🔄' });
    }
    dispatch({ type: 'UPDATE_QUANTITY', id, quantity });
  }, [cart]);

  const clearCart = useCallback(() => {
    toast('Cart cleared', { icon: '🧹' });
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isQuickCartOpen,
        openQuickCart: () => {},
        closeQuickCart: () => {},
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
