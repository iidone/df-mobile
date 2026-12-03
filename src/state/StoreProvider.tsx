import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';
import { Alert } from 'react-native';

import {
  addToCart as persistAddToCart,
  changeCartQuantity,
  createQuickOrder as persistQuickOrder,
  getCartItems,
  getFavoriteIds,
  getProducts,
  initializeDatabase,
  toggleFavorite as persistToggleFavorite,
  type CartSelection,
  type QuickOrderInput,
} from '../db/database';
import type { CartItem, Product } from '../types';

type StoreContextValue = {
  products: Product[];
  favorites: string[];
  cart: CartItem[];
  ready: boolean;
  error: string | null;
  toggleFavorite: (productId: string) => Promise<void>;
  addToCart: (productId: string, selection: CartSelection) => Promise<boolean>;
  saveQuickOrder: (input: QuickOrderInput) => Promise<boolean>;
  setCartQuantity: (variantKey: string, quantity: number) => Promise<void>;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: PropsWithChildren) {
  const [products, setProducts] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const [nextProducts, favoriteIds, cartItems] = await Promise.all([
      getProducts(),
      getFavoriteIds(),
      getCartItems(),
    ]);
    setProducts(nextProducts);
    setFavorites(favoriteIds);
    setCart(cartItems);
  }, []);

  useEffect(() => {
    let active = true;
    initializeDatabase()
      .then(refresh)
      .then(() => {
        if (active) setReady(true);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : 'Не удалось открыть локальную базу данных.',
          );
        }
      });
    return () => {
      active = false;
    };
  }, [refresh]);

  const toggleFavorite = useCallback(
    async (productId: string) => {
      try {
        await persistToggleFavorite(productId);
        setFavorites(await getFavoriteIds());
      } catch (cause) {
        Alert.alert(
          'Не удалось обновить избранное',
          cause instanceof Error ? cause.message : 'Ошибка локальной базы данных.',
        );
      }
    },
    [],
  );

  const addToCart = useCallback(
    async (productId: string, selection: CartSelection) => {
      try {
        await persistAddToCart(productId, selection);
        setCart(await getCartItems());
        return true;
      } catch (cause) {
        Alert.alert(
          'Не удалось добавить изделие',
          cause instanceof Error ? cause.message : 'Ошибка локальной базы данных.',
        );
        return false;
      }
    },
    [],
  );

  const saveQuickOrder = useCallback(async (input: QuickOrderInput) => {
    try {
      await persistQuickOrder(input);
      return true;
    } catch (cause) {
      Alert.alert(
        'Не удалось сохранить заявку',
        cause instanceof Error ? cause.message : 'Ошибка локальной базы данных.',
      );
      return false;
    }
  }, []);

  const setCartQuantity = useCallback(
    async (variantKey: string, quantity: number) => {
      try {
        await changeCartQuantity(variantKey, quantity);
        setCart(await getCartItems());
      } catch (cause) {
        Alert.alert(
          'Не удалось обновить корзину',
          cause instanceof Error ? cause.message : 'Ошибка локальной базы данных.',
        );
      }
    },
    [],
  );

  const value = useMemo(
    () => ({
      products,
      favorites,
      cart,
      ready,
      error,
      toggleFavorite,
      addToCart,
      saveQuickOrder,
      setCartQuantity,
    }),
    [
      products,
      favorites,
      cart,
      ready,
      error,
      toggleFavorite,
      addToCart,
      saveQuickOrder,
      setCartQuantity,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
}
