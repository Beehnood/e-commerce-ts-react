import  { useEffect, useState } from "react";
import { FiFilter } from "react-icons/fi";
import ProductItem from "../components/ProductItem";
import { getProducts } from "../services/api";
import { Link } from "react-router-dom";
import type { IProduct } from "../components/types/serveres";

function Store() {

const [product, setProduct] = useState<IProduct[]>([])

useEffect(()=>{
    getProducts().then((result)=> {
        setProduct(result)
    })

}, [])

  return (
    <main className="container mx-auto px-4  py-8">
      <h1 className="text-violet-600 flex justify-center font-bold items-center text-3xl">
        Les Nouvautés{" "}
      </h1>
      {/* Barre de filtres */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div className="flex items-center bg-white rounded-lg shadow-sm px-4 py-2 w-full md:w-auto">
          <FiFilter className="text-gray-500 mr-2" />
          <select className="bg-transparent border-none focus:ring-0">
            <option>Toutes catégories</option>
            <option>Vêtements</option>
            <option>Chaussures</option>
            <option>Électronique</option>
            <option>Accessoires</option>
          </select>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <input
            type="text"
            placeholder="Rechercher un produit..."
            className="flex-grow px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Rechercher
          </button>
        </div>
      </div>

      {/* Liste des produits */}
      <div className="  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {product.map((items) => (
            <Link key={items.id} to={`/product/${items.id}`}>
                <ProductItem {...items} />
            </Link>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-10">
        <nav className="flex items-center gap-1">
          <button className="px-3 py-1 rounded-lg border hover:bg-gray-100">
            Précédent
          </button>
          <button className="px-3 py-1 rounded-lg bg-blue-600 text-white">
            1
          </button>
          <button className="px-3 py-1 rounded-lg border hover:bg-gray-100">
            2
          </button>
          <button className="px-3 py-1 rounded-lg border hover:bg-gray-100">
            3
          </button>
          <button className="px-3 py-1 rounded-lg border hover:bg-gray-100">
            Suivant
          </button>
        </nav>
      </div>
    </main>
  );
}

export default Store;
