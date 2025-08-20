
import CartItem from '../components/CartItem'
import {  useShoppingCartContext } from '../context/ShopingCartContext'

export function Cart() {

const{cartItems} = useShoppingCartContext();


  return (
    <div>
      {cartItems.map(item =>(
        <CartItem {...item}/>
      ))}
      
    </div>
  )
}

