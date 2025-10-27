import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { productsApi } from '../lib/api';

interface CartItem {
  id: string;
  product_id: string;
  quantity: number;
  product: {
    name: string;
    price: number;
    image_url: string;
    stock: number;
  };
}

interface CartContextType {
  items: CartItem[];
  loading: boolean;
  addToCart: (productId: string, quantity: number) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  itemCount: number;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // For now, we'll use localStorage for cart since we don't have MongoDB cart setup
  useEffect(() => {
    if (user) {
      const savedCart = localStorage.getItem(`cart_${user.id}`);
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        // Filter out invalid items (missing price)
        const validItems = parsedCart.filter((item: CartItem) => 
          item.product && typeof item.product.price === 'number'
        );
        setItems(validItems);
        if (validItems.length !== parsedCart.length) {
          // Save cleaned cart back to storage
          saveCartToStorage(validItems);
        }
      }
    } else {
      setItems([]);
    }
  }, [user]);

  const saveCartToStorage = (cartItems: CartItem[]) => {
    if (user) {
      localStorage.setItem(`cart_${user.id}`, JSON.stringify(cartItems));
    }
  };

  const addToCart = async (productId: string, quantity: number) => {
    if (!user) return;

    setLoading(true);
    try {
      const existingItemIndex = items.findIndex(item => item.product_id === productId);

      if (existingItemIndex > -1) {
        const updatedItems = [...items];
        updatedItems[existingItemIndex].quantity += quantity;
        setItems(updatedItems);
        saveCartToStorage(updatedItems);
      } else {
        // Fetch product details from API
        console.log('Fetching product:', productId);
        const product = await productsApi.getById(productId);
        console.log('Product fetched:', product);
        
        const newItem: CartItem = {
          id: Date.now().toString(),
          product_id: productId,
          quantity,
          product: {
            name: product.name || 'Unknown Product',
            price: Number(product.price) || 0,
            image_url: product.images?.[0] || '/api/placeholder/300/300',
            stock: product.inventoryCount || product.stock || 0
          }
        };
        console.log('New cart item created:', newItem);
        const updatedItems = [...items, newItem];
        setItems(updatedItems);
        saveCartToStorage(updatedItems);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      await removeFromCart(itemId);
      return;
    }

    const updatedItems = items.map(item =>
      item.id === itemId ? { ...item, quantity } : item
    );
    setItems(updatedItems);
    saveCartToStorage(updatedItems);
  };

  const removeFromCart = async (itemId: string) => {
    const updatedItems = items.filter(item => item.id !== itemId);
    setItems(updatedItems);
    saveCartToStorage(updatedItems);
  };

  const clearCart = async () => {
    setItems([]);
    if (user) {
      localStorage.removeItem(`cart_${user.id}`);
    }
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      items,
      loading,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      itemCount,
      total
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
