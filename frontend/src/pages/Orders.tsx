import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Skeleton from "@mui/material/Skeleton";
import {
  Package,
  Check,
  Clock,
  Truck,
  PackageCheck,
  XCircle,
  ShoppingBag,
  RotateCcw,
  AlertTriangle,
  RefreshCw,
  Copy,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { useGetOrdersQuery } from "../app/services/user";
import type { Order } from "../types/types";

type FilterStatus =
  | "ALL"
  | "PENDING"
  | "PROCESSING"
  | "SHIPPING"
  | "DELIVERED"
  | "CANCELLED";

interface Tab {
  status: FilterStatus;
  label: string;
}

interface OrdersResponse {
  success: boolean;
  orders?: Order[];
}

const TABS: Tab[] = [
  { status: "ALL", label: "All Orders" },
  { status: "PENDING", label: "Pending" },
  { status: "PROCESSING", label: "Processing" },
  { status: "SHIPPING", label: "Shipping" },
  { status: "DELIVERED", label: "Delivered" },
  { status: "CANCELLED", label: "Cancelled" },
];

const PROGRESS_STEPS: {
  key: Exclude<FilterStatus, "ALL" | "CANCELLED">;
  label: string;
  Icon: typeof Clock;
}[] = [
  { key: "PENDING", label: "Pending", Icon: Clock },
  { key: "PROCESSING", label: "Processing", Icon: Package },
  { key: "SHIPPING", label: "Shipping", Icon: Truck },
  { key: "DELIVERED", label: "Delivered", Icon: PackageCheck },
];

const STATUS_BADGES: Record<
  Exclude<FilterStatus, "ALL">,
  {
    label: string;
    pillClass: string;
    dotClass: string;
  }
> = {
  PENDING: {
    label: "Pending",
    pillClass:
      "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300 border-amber-200 dark:border-amber-500/30",
    dotClass: "bg-amber-500",
  },
  PROCESSING: {
    label: "Processing",
    pillClass:
      "bg-purple-100 text-purple-800 dark:bg-purple-500/15 dark:text-purple-300 border-purple-200 dark:border-purple-500/30",
    dotClass: "bg-purple-500",
  },
  SHIPPING: {
    label: "Shipping",
    pillClass:
      "bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
    dotClass: "bg-blue-500",
  },
  DELIVERED: {
    label: "Delivered",
    pillClass:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30",
    dotClass: "bg-emerald-500",
  },
  CANCELLED: {
    label: "Cancelled",
    pillClass:
      "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 border-rose-200 dark:border-rose-500/30",
    dotClass: "bg-rose-500",
  },
};

const Orders = () => {
  const [selectedStatus, setSelectedStatus] = useState<FilterStatus>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useGetOrdersQuery(null);
  const typedData = data as OrdersResponse | undefined;

  const orders = useMemo(() => {
    const list = typedData?.orders ?? [];
    return [...list].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [typedData?.orders]);

  const statusCounts = useMemo(() => {
    const counts: Record<FilterStatus, number> = {
      ALL: orders.length,
      PENDING: 0,
      PROCESSING: 0,
      SHIPPING: 0,
      DELIVERED: 0,
      CANCELLED: 0,
    };
    for (const order of orders) {
      counts[order.status] += 1;
    }
    return counts;
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus =
        selectedStatus === "ALL" || order.status === selectedStatus;
      const matchesSearch = !q || order.id.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [orders, selectedStatus, searchQuery]);

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(
        () => setCopiedId((prev) => (prev === id ? null : prev)),
        2000,
      );
    } catch {
      // Ignore clipboard errors in unsupported browsers
    }
  };

  const resetFilters = () => {
    setSelectedStatus("ALL");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-[10vh] pb-20 transition-colors">
      <Navbar />

      <main className="px-4 sm:px-6 md:px-[5%] lg:px-[10%] pt-8 z-1">
        {/* Page Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white">
              My Orders
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
              Track, manage, and review your recent purchases
            </p>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="flex flex-wrap gap-2 items-center mb-7">
          {TABS.map((tab) => {
            const isActive = tab.status === selectedStatus;
            const count = statusCounts[tab.status];
            return (
              <button
                key={tab.status}
                onClick={() => setSelectedStatus(tab.status)}
                className={`inline-flex items-center gap-2 rounded-full py-2 px-4 text-xs sm:text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : "bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 text-slate-700 dark:text-gray-300 hover:border-primary/40 hover:text-primary dark:hover:text-blue-400"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 dark:bg-gray-800 text-slate-500 dark:text-gray-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Content States */}
        {isLoading ? (
          <div className="flex flex-col gap-4">
            {new Array(3).fill(0).map((_, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-2xl p-5 space-y-4"
              >
                <div className="flex justify-between items-center">
                  <Skeleton
                    variant="rounded"
                    animation="wave"
                    className="w-48! h-6! rounded-lg! dark:bg-gray-800/60!"
                  />
                  <Skeleton
                    variant="rounded"
                    animation="wave"
                    className="w-28! h-6! rounded-lg! dark:bg-gray-800/60!"
                  />
                </div>
                <div className="flex gap-4 items-center">
                  <Skeleton
                    variant="rounded"
                    animation="wave"
                    className="w-18! h-18! rounded-xl! shrink-0 dark:bg-gray-800/60!"
                  />
                  <div className="flex-1 space-y-2">
                    <Skeleton
                      variant="rounded"
                      animation="wave"
                      className="w-2/3! h-4! dark:bg-gray-800/60!"
                    />
                    <Skeleton
                      variant="rounded"
                      animation="wave"
                      className="w-1/3! h-4! dark:bg-gray-800/60!"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-3xl p-10 text-center max-w-md mx-auto mt-8 shadow-xs">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-rose-50 dark:bg-rose-500/15 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-rose-500" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
              Couldn&apos;t load your orders
            </h2>
            <p className="text-sm text-slate-500 dark:text-gray-400 mb-6">
              Something went wrong while fetching your order history. Please try
              again.
            </p>
            <button
              onClick={() => refetch()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition cursor-pointer"
            >
              <RefreshCw size={16} />
              <span>Retry</span>
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-3xl p-10 sm:p-14 text-center max-w-lg mx-auto mt-8 shadow-xs">
            <div className="w-20 h-20 mx-auto mb-5 rounded-3xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
              <ShoppingBag className="w-10 h-10 text-primary dark:text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
              No orders yet
            </h2>
            <p className="text-sm text-slate-500 dark:text-gray-400 mb-7 leading-relaxed">
              You haven&apos;t placed any orders yet. Explore our latest
              products and start shopping!
            </p>
            <Link
              to="/search"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 shadow-md transition"
            >
              <ShoppingBag size={17} />
              <span>Browse Products</span>
            </Link>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-3xl p-10 text-center max-w-md mx-auto mt-8 shadow-xs">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-slate-100 dark:bg-gray-800 flex items-center justify-center">
              <Package className="w-8 h-8 text-slate-400" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
              No matching orders
            </h2>
            <p className="text-sm text-slate-500 dark:text-gray-400 mb-6">
              No orders match your current filter or search query.
            </p>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition cursor-pointer"
            >
              <RotateCcw size={15} />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {filteredOrders.map((order, idx) => {
              const badge = STATUS_BADGES[order.status];
              const totalAmount =
                order.payment?.amount ??
                order.orderItems.reduce(
                  (sum, item) => sum + item.product.price * item.quantity,
                  0,
                );
              const totalItems = order.orderItems.reduce(
                (sum, item) => sum + item.quantity,
                0,
              );
              const currentStepIndex = PROGRESS_STEPS.findIndex(
                (step) => step.key === order.status,
              );

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(idx * 0.04, 0.25),
                  }}
                  className="bg-white dark:bg-gray-900 border border-slate-200/90 dark:border-gray-800 rounded-2xl shadow-xs hover:shadow-[0px_0px_10px_rgba(0,0,0,0.1)] transition-shadow overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="px-4 sm:px-6 py-4 border-b border-slate-100 dark:border-gray-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50/60 dark:bg-gray-900/60">
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopyId(order.id)}
                        title="Copy full Order ID"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-semibold text-slate-800 dark:text-gray-100 hover:text-primary dark:hover:text-blue-400 transition cursor-pointer"
                      >
                        <span>{order.id}</span>
                        {copiedId === order.id ? (
                          <Check size={13} className="text-emerald-500" />
                        ) : (
                          <Copy size={13} className="text-slate-400" />
                        )}
                      </button>

                      <span className="text-slate-300 dark:text-gray-700">
                        •
                      </span>

                      <span className="text-xs sm:text-sm text-slate-500 dark:text-gray-400">
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${badge.pillClass}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${badge.dotClass}`}
                        />
                        {badge.label}
                      </span>
                    </div>

                    <div className="text-base sm:text-lg font-bold text-primary dark:text-blue-400">
                      {Math.round(totalAmount).toLocaleString()} FCFA
                    </div>
                  </div>

                  {/* Order Tracking Progress Bar (for non-cancelled orders) */}
                  {order.status !== "CANCELLED" ? (
                    <div className="px-4 sm:px-6 pt-4 pb-2 border-b border-slate-100 dark:border-gray-800/80">
                      <div className="grid grid-cols-4 gap-2">
                        {PROGRESS_STEPS.map((step, stepIdx) => {
                          const isCompleted = stepIdx <= currentStepIndex;
                          const isCurrent = stepIdx === currentStepIndex;
                          return (
                            <div
                              key={step.key}
                              className="flex flex-col items-center text-center relative"
                            >
                              <div
                                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors z-5 ${
                                  isCompleted
                                    ? "bg-primary text-white shadow-xs"
                                    : "bg-slate-100 dark:bg-gray-800 text-slate-400 dark:text-gray-500"
                                } ${
                                  isCurrent
                                    ? "ring-4 ring-primary/15 dark:ring-blue-500/20"
                                    : ""
                                }`}
                              >
                                <step.Icon size={14} />
                              </div>
                              <span
                                className={`mt-1.5 text-[11px] sm:text-xs font-medium ${
                                  isCompleted
                                    ? "text-slate-800 dark:text-gray-200"
                                    : "text-slate-400 dark:text-gray-500"
                                }`}
                              >
                                {step.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="px-4 sm:px-6 py-2.5 bg-rose-50/50 dark:bg-rose-500/5 border-b border-slate-100 dark:border-gray-800/80 flex items-center gap-2 text-xs text-rose-600 dark:text-rose-400">
                      <XCircle size={15} />
                      <span>This order has been cancelled.</span>
                    </div>
                  )}

                  {/* Order Items */}
                  <div className="px-4 sm:px-6 py-4 divide-y divide-slate-100 dark:divide-gray-800">
                    {order.orderItems.map((item) => {
                      const imgUrl = item.product?.images?.[0]?.url || "";
                      const productLink = item.productId
                        ? `/product/${item.productId}`
                        : null;
                      const lineTotal =
                        (item.product?.price ?? 0) * item.quantity;

                      return (
                        <div
                          key={item.id}
                          className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#E6E9F2] dark:bg-gray-800 shrink-0 flex items-center justify-center p-2 overflow-hidden">
                              {imgUrl ? (
                                <img
                                  src={imgUrl}
                                  alt={item.product?.title || "Product"}
                                  className="w-full h-full object-contain"
                                  loading="lazy"
                                />
                              ) : (
                                <Package className="w-7 h-7 text-slate-400" />
                              )}
                            </div>

                            <div className="min-w-0 space-y-1">
                              {productLink ? (
                                <Link
                                  to={productLink}
                                  className="text-sm sm:text-base font-semibold text-slate-800 dark:text-gray-100 hover:text-primary dark:hover:text-blue-400 transition truncate block"
                                >
                                  {item.product?.title || "Ordered Product"}
                                </Link>
                              ) : (
                                <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-gray-100 truncate">
                                  {item.product?.title || "Ordered Product"}
                                </p>
                              )}

                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-gray-400">
                                <span>
                                  Qty:{" "}
                                  <strong className="text-slate-700 dark:text-gray-200">
                                    {item.quantity}
                                  </strong>
                                </span>
                                {item.color && (
                                  <span className="inline-flex items-center gap-1.5">
                                    <span>Color:</span>
                                    <span
                                      className="w-3 h-3 rounded-full border border-slate-300 dark:border-gray-600 inline-block"
                                      style={{ backgroundColor: item.color }}
                                      title={item.color}
                                    />
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-gray-100">
                              {lineTotal.toLocaleString()} FCFA
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-xs text-slate-400 dark:text-gray-500">
                                {(item.product?.price ?? 0).toLocaleString()}{" "}
                                FCFA each
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Card Footer */}
                  <div className="px-4 sm:px-6 py-3.5 bg-slate-50/70 dark:bg-gray-800/40 border-t border-slate-100 dark:border-gray-800 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm text-slate-500 dark:text-gray-400">
                      {totalItems} {totalItems === 1 ? "item" : "items"} in this
                      order
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Orders;
