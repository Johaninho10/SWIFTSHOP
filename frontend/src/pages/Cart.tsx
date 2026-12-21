import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  ArrowLeft,
  ShoppingBag,
  Trash2,
  Loader,
} from "lucide-react";
import toast from "react-hot-toast";
import { useClearCartMutation } from "../app/services/cart";
import { setCart } from "../app/features/cart";
import { useCreateCheckoutMutation } from "../app/services/order";
import Footer from "../components/Footer";

type Image = {
  url: string;
};

type Product = {
  id: string;
  title: string;
  brand: string;
  description: string;
  price: number;
  saved: boolean;
  images: Image[];
};

type CartItems = {
  product: Product;
  quantity: number;
  color: string;
};

type Cart = {
  cart: CartItems[];
};

type User = {
  user: {};
};

type Store = {
  cart: Cart;
  user: User;
};

const Cart = () => {
  const cart = useSelector((store: Store) => store.cart.cart);
  const user = useSelector((store: Store) => store.user.user);
  const navigate = useNavigate();
  const [clearCart, { isLoading }] = useClearCartMutation();
  const dispatch = useDispatch();

  const [createCheckout, { isLoading: isCheckoutLoading }] =
    useCreateCheckoutMutation();

  const subtotal = cart.reduce(
    (acc, item) => acc + item.quantity * item.product.price,
    0,
  );
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;

  const handleClearCart = async () => {
    try {
      const result = await clearCart(null).unwrap();

      if (result.success) {
        toast.success(result.message);
        dispatch(setCart([]));
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleCreateCheckout = async () => {
    try {
      const result = await createCheckout(null).unwrap();

      if (result.success) {
        window.location.assign(result.checkoutUrl);
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 pt-[10vh]">
      <Navbar />

      {cart.length === 0 ? (
        /* ── Empty State ── */
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="w-24 h-24 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-6">
            <ShoppingCart
              size={40}
              className="text-primary dark:text-primary/80"
            />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-gray-100 mb-2">
            Your cart is empty
          </h1>
          <p className="text-slate-500 dark:text-gray-400 mb-8 max-w-xs">
            Looks like you haven't added anything yet. Start shopping and find
            something you'll love!
          </p>
          <button
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 active:scale-95 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={18} />
            Continue Shopping
          </button>
        </div>
      ) : (
        /* ── Cart with items ── */
        <div className="flex-1 px-4 md:px-[5%] lg:px-[10%] py-8">
          {/* Page header */}

          <div className="grid grid-cols-1 md:grid-cols-[3fr_1.5fr] gap-8 items-center mb-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-slate-800 dark:text-gray-100">
                  Your Cart
                </h1>
                <span className="inline-flex items-center justify-center min-w-7 h-7 px-2 rounded-full bg-primary text-white text-xs font-semibold">
                  {cart.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              </div>
              <button
                onClick={handleClearCart}
                disabled={isLoading}
                className="flex justify-center items-center gap-x-2 dark:bg-red-900/20 text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 px-2 py-2 rounded-md  disabled:opacity-40 transition-colors text-xs font-medium"
              >
                {isLoading ? (
                  <Loader size={18} className="animate-spin" />
                ) : (
                  <Trash2 size={18} />
                )}
                <span>Clear Cart</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[3fr_1.5fr] gap-8 items-start">
            {/* ── Cart items list ── */}
            <div className="flex flex-col space-y-4">
              {cart.map((item, index) => (
                <CartItem {...item} key={index} />
              ))}
            </div>

            {/* ── Order Summary ── */}
            <div className="rounded-2xl border border-slate-200 dark:border-gray-700/60 bg-white dark:bg-gray-900 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-5 py-4 border-b border-slate-100 dark:border-gray-700/60 flex items-center gap-2">
                <ShoppingBag size={18} className="text-primary" />
                <h2 className="text-base font-semibold text-slate-700 dark:text-gray-200">
                  Order Summary
                </h2>
              </div>

              {/* Line items */}
              <div className="px-5 py-4 flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-500 dark:text-gray-400">
                    Subtotal ({cart.length}{" "}
                    {cart.length === 1 ? "item" : "items"})
                  </p>
                  <p className="text-sm font-medium text-slate-700 dark:text-gray-200">
                    {subtotal.toLocaleString()} FCFA
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-500 dark:text-gray-400">
                    Service Fee (10%)
                  </p>
                  <p className="text-sm font-medium text-slate-700 dark:text-gray-200">
                    {serviceFee.toLocaleString(undefined, {
                      maximumFractionDigits: 0,
                    })}{" "}
                    FCFA
                  </p>
                </div>
              </div>

              {/* Total */}
              <div className="px-5 py-4 border-t border-slate-100 dark:border-gray-700/60 flex justify-between items-center">
                <p className="font-semibold text-slate-800 dark:text-gray-100">
                  Total
                </p>
                <p className="text-xl font-bold text-primary dark:text-primary/90">
                  {total.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}{" "}
                  FCFA
                </p>
              </div>

              {/* Checkout button */}
              <div className="px-5 pb-5">
                <button
                  disabled={isCheckoutLoading}
                  className={`w-full bg-primary hover:bg-primary/90 active:scale-95 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ${isCheckoutLoading ? "opacity-60" : ""}`}
                  onClick={() => {
                    if (user) {
                      handleCreateCheckout()
                    } else {
                      navigate("/signin");
                    }
                  }}
                >
                  {isCheckoutLoading ? <Loader size={24} className="animate-spin"/> : <ShoppingBag size={18} />}
                  Proceed to Checkout
                </button>
                <button
                  className="w-full mt-3 text-sm text-slate-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary/80 py-2 transition-colors flex items-center justify-center gap-1.5"
                  onClick={() => navigate("/")}
                >
                  <ArrowLeft size={14} />
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default Cart;
