import { useParams } from "react-router-dom";
import Button from "../components/Button";
import type { IProduct } from "../components/types/serveres";
import { useEffect, useState } from "react";
import { getProduct } from "../services/api";
import { useShoppingCartContext } from "../context/ShopingCartContext";



function Product() {

const params = useParams<{id: string}>();
const[product, setProduct] = useState<IProduct>()

const {handleIncreaseProductQty,handleDecreaseProductQty,handleRemoveProductCart,getProductQty,cartItems} = useShoppingCartContext();

useEffect (() => {
    getProduct(params.id as string).then(data =>{
        setProduct(data)
    })
}, [ ])

console.log(cartItems)
  return (
    <div>
      <div className="shadow bg-gray-200 rounded-2xl w-64 mt-8">
        <div className="justify-center">
          <img className="w-full " src={product?.image} alt="image" />

          <div className="flex justify-between flex-row-reverse px-4 mt-2">
            <h3>{product?.title}</h3>
            <span>{product?.price}</span>
          </div>
        </div>
        <div className="px-4">
          <p className="line-clamp-2">{product?.description}</p>
        </div>
        <button></button>
      </div>
      <Button
        variant="primary"
        onClick={() => {
          handleIncreaseProductQty(parseInt(params.id as string));
        }}
      >
       Ajouter
      </Button>
      <span className="items-center py-3">{getProductQty(parseInt(params.id as string))}</span>
      <Button
        variant="primary"
        onClick={() => {
          handleDecreaseProductQty(parseInt(params.id as string));
        }}
      >
        -
      </Button>

      <Button
      variant="danger"
      onClick={() => {
        handleRemoveProductCart(parseInt(params.id as string));
      }}
      >
        supprimer
      </Button>

    </div>
  );
}

export default Product;
