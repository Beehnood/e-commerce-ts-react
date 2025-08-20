import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";


interface IShopingCart {
    children: React.ReactNode
}

interface ICartItem{
    id: number,
    qty:number
}

interface ShoppingCartContext{
    cartItems: ICartItem[],
    handleIncreaseProductQty: (id: number)=> void,
    handleDecreaseProductQty: (id: number)=> void,
     handleRemoveProductCart: (id: number) =>void,
    getProductQty: (id:number) => number,
    cartQty: number
}

export const ShoppingCartContext = createContext({} as ShoppingCartContext);

export const useShoppingCartContext = () => {
    return useContext(ShoppingCartContext)
}

export function ShoppingCartProvider({children}: IShopingCart) {
  
    const [cartItems, setCartItems] = useLocalStorage<ICartItem[]>("cartItems" , []);

    const handleIncreaseProductQty = (id: number ) =>{
        setCartItems ((currentItems) => {
            const selectedItem = currentItems.find(item => item.id == id);
            if (selectedItem == null){
                return [...currentItems, {id: id, qty:1 }]
            }
            else{
                return currentItems.map(item =>{
                    if(item.id == id){
                        return {
                            ...item,
                            qty:item.qty + 1
                        }
                    }else{
                        return item;
                    }
                })
            }
        } )
    }

      const handleDecreaseProductQty =(id: number) =>{

    setCartItems((currenItems) => {
      const selectedItem = currenItems.find((item)=>item.id == id);

     

      if(selectedItem?.qty === 1){
        return currenItems.filter(item => item.id !== id)
      }
      else {
        return currenItems.map((item) => {
          if(item.id == id) {
            return {...item, qty : item.qty - 1 };
          } else {
            return item;
          }
        })
      }

    })

  }

  const handleRemoveProductCart =(id: number) => {
    setCartItems((currenItems) => currenItems.filter(item => item.id !== id))

  }

  const getProductQty = (id: number) => {

    return cartItems.find(item => item.id == id)?.qty || 0 ;
  }

  const cartQty = cartItems.reduce((totalQty, item)=> totalQty + item.qty, 0);




return(
    <ShoppingCartContext.Provider value={{cartItems,cartQty, handleIncreaseProductQty,handleDecreaseProductQty,handleRemoveProductCart,getProductQty }}>
        {children}
    </ShoppingCartContext.Provider>
)
}