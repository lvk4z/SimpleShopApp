import type { Product } from "../types/product";
import { addToCart, removeFromCart } from "../store/slices/cartSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const quantity = useAppSelector(
    (state) =>
      state.cart.items.find((item) => item.product.id === product.id)
        ?.quantity ?? 0
  );

  return (
    <div className="rounded-2xl border-2 flex justify-between h-max p-10">
      <img src={product.image} alt={product.title} className="h-50 w-50" />
      <div className="flex flex-col justify-between">
        <div>
          <h3>{product.title}</h3>
          <p>Category: {product.category}</p>
          <p>Price: {product.price.toFixed(2)} $</p>
        </div>
        <div className="flex justify-end">
          {quantity > 0 ? (
            <div className="flex gap-6 items-center">
              <button
                className="font-bold bg-emerald-700 w-10 h-10 text-white"
                onClick={() => dispatch(removeFromCart(product.id))}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                className="font-bold bg-emerald-700 w-10 h-10 text-white"
                onClick={() => dispatch(addToCart(product))}
              >
                +
              </button>
            </div>
          ) : (
            <button
              className="bg-emerald-700 p-2 text-white"
              onClick={() => dispatch(addToCart(product))}
            >
              Dodaj do koszyka
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
