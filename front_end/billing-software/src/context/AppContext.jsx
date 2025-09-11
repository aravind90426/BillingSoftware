import { createContext, useEffect, useState } from "react";
import { fetchCategories } from "../service/CategoryService";
import { fetchItem } from "../service/ItemService";

export const AppContext = createContext(null);

export const AppContextProvider = (props) => {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [auth, setAuth] = useState({ token: null, role: null });
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token && role) {
      setAuth({ token, role });
    }
  }, []);

  // Add to cart
  const addToCart = (item) => {
    setCartItems((prevCartItems) => {
      const existingItem = prevCartItems.find((cartItem) => cartItem.name === item.name);

      if (existingItem) {
        return prevCartItems.map((cartItem) =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCartItems, { ...item, quantity: 1 }];
      }
    });
  };

 
  const removeFromCart = (itemName) => {
    console.log("test")
   setCartItems((prevCartItems) => 
    prevCartItems.filter((cartItem) => cartItem.name !== itemName)
    );
    console.log(cartItems);
  };

    
const updateQuantity = (itemName, newQuantity) => {
  setCartItems(prevCartItems => {
    return prevCartItems
      .map(cartItem =>
        cartItem.name === itemName
          ? { ...cartItem, quantity: newQuantity }
          : cartItem
      )
      .filter(cartItem => cartItem.quantity > 0); 
  });
};

    
  useEffect(() => {
  async function loadData() {
    if (auth.token && auth.role) {
      try {
        const response = await fetchCategories();
        const itemsRes = await fetchItem();
        setCategories(response.data);
        setItems(itemsRes.data);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    }
  }
  loadData();
}, [auth]); 


    const setAuthData = (token, role) => {
        setAuth({ token, role });
    }

  const clearCart = () => {
    setCartItems([]);
  }
  
   
    const contextValue = {
        categories,
        setCategories,
        auth,
        setAuthData,
        items,
        setItems,
        addToCart,
        cartItems,
        removeFromCart,
        updateQuantity,
        clearCart
        
        
    };

    return (
        <AppContext.Provider value={contextValue}>
            {props.children}
        </AppContext.Provider>
    );
};

