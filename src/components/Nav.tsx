import React from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { useShoppingCartContext } from "../context/ShopingCartContext";

function Nav() {
  const { cartQty } = useShoppingCartContext();
  return (
    <div className="bg-gray-600 g-32 p-4 flex items-center ">
      <nav className="flex items-center justify-around pl-64 container ">
        <div className="flex justify-center">
          <ul className="flex justify-center text-amber-50 pl-32 items-center gap-6">
            <li className="">
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/Store">Store</Link>
            </li>
          </ul>
        </div>

        <div className="text-white flex justify-center items-center font-bold">
          <Link to="/Cart">
            {" "}
            <button>
              {" "}
              <div className=" flex bg-red-600 rounded-full px-1 text-sm items-center w-5">
                <span>{cartQty !== 0 ? cartQty : ""}</span>
              </div>{" "}
              <FiShoppingCart className="mr-1" />
            </button>
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default Nav;
