import { Link } from "react-router-dom";
import { ArrowRight, Flame } from "lucide-react";
import { useGetBestSellersQuery } from "../app/services/products";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";

type Image = {
  url: string;
};

type Product = {
  id: string;
  title: string;
  brand: string;
  description: string;
  price: number;
  rate: number;
  reviews: number;
  saved: boolean;
  images: Image[];
};

type Data = {
  success: boolean;
  products: Product[];
};

const BestSellers = () => {
  const { data, isLoading } = useGetBestSellersQuery(null) as {
    data?: Data;
    isLoading: boolean;
  };

  if (!isLoading && (!data?.success || !data.products?.length)) {
    return null;
  }

  return (
    <section className="px-4 sm:px-6 md:px-[5%] lg:px-[10%] dark:bg-gray-950 pt-6 pb-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-primary dark:text-blue-400">
            <Flame size={14} />
            Top Picks
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800 dark:text-gray-100">
            Best Sellers
          </h2>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-gray-400">
            Most popular products over the last 30 days
          </p>
        </div>

        <Link
          to="/search"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary dark:text-blue-400 hover:underline shrink-0"
        >
          <span>View All</span>
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="pt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
        {isLoading
          ? new Array(5)
              .fill(0)
              .map((_, index) => <ProductCardSkeleton key={index} />)
          : data?.products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
      </div>
    </section>
  );
};

export default BestSellers;
