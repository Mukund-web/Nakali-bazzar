import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {

  const [product, setProduct] = useState([]);
  const [cart, setCart] = useState([]);

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products");

      setProduct(res.data.products);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ADD TO CART
 

      const addtocart = (productItem) => {
    setCart([...cart, productItem]);
  };
  

    // const existingItem = cart.find(
    //   (item) => item.id === product.id
    // );

    // if (existingItem) {

    //   const updatedCart = cart.map((item) =>
    //     item.id === product.id
    //       ? { ...item, qty: item.qty + 1 }
    //       : item
    //   );

    //   setCart(updatedCart);

    // } else {

    //   setCart([
    //     ...cart,
    //     {
    //       ...product,
    //       qty: 1
    //     }
    //   ]);

    // }
  

  // REMOVE ITEM
  const removefromcart = (id) => {

    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);
  };

  return (
    <AppContext.Provider
      value={{
        product,
        cart,
        addtocart,
        removefromcart
      }}
    >
      {children}
    </AppContext.Provider>
  );
};