import { useLocation, Link } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

function Navbar() {
  const totalItems = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-emerald-200">
      <div className="w-full flex items-center h-12 justify-center">
        <div className="flex items-center gap-5">
          <Link
            to="/"
            className={`text-lg font-bold ${isActive("/") ? "underline" : ""}`}
          >
            Home
          </Link>
          <Link
            to="/products"
            className={`text-lg font-bold ${
              isActive("/products") ? "underline" : ""
            }`}
          >
            Products
          </Link>
        </div>
        <div className="relative flex items-center">
          <div className="flex absolute -right-100 gap-2 items-center">
            {totalItems > 0 && (
              <span className=" bg-emerald-950 text-white text-xs font-bold rounded-2xl h-5 w-5 flex items-center justify-center ">
                {totalItems}
              </span>
            )}

            <span>Cart</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
