import { useEffect, useState } from "react";
import Button from "../components/Button";
import { getProduct } from "../services/api";
import type { IProduct } from "../components/types/serveres";
import { useShoppingCartContext } from "../context/ShopingCartContext";
import { Link } from "react-router-dom";
interface ICartItem {
  id: number;
  qty: number;
}

export default function CartItem({ id, qty }: ICartItem) {
  const [product, setProduct] = useState<IProduct>();
  const {
    handleIncreaseProductQty,
    handleDecreaseProductQty,
    handleRemoveProductCart,
  } = useShoppingCartContext();

  useEffect(() => {
    getProduct(id).then((data) => {
      setProduct(data);
    });
  }, []);
  return (
    <div className="flex items-center gap-2 my-4 border-b  shadow rounded-2xl">
      <Link to={`/product/${id}`}>
        <img src={product?.image} />
      </Link>

      <div className=" gap-4">
        <h2>{product?.title}</h2>
        <span>{product?.price}</span>
      </div>
      <div className="mt-11">
        <Button onClick={() => handleIncreaseProductQty(id)} variant="primary">
          +
        </Button>
        <span>{qty}</span>
        <Button onClick={() => handleDecreaseProductQty(id)} variant="primary">
          -
        </Button>
        <Button onClick={() => handleRemoveProductCart(id)} variant="danger">
          Remove
        </Button>
      </div>
      <div>
        <Button variant="success"> Payer </Button>
      </div>
    </div>
  );
}
