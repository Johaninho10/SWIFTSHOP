import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Ban,
  AlertTriangle,
  RefreshCw,
  ShoppingBag,
  ShoppingCart,
  Home,
  Copy,
  Check,
  Loader2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { useGetPaymentStatusQuery } from "../app/services/payment";

type PaymentStatus = "SUCCESS" | "FAILURE" | "PENDING" | "CANCELLED";

type PayementStatusResponse = {
  success: boolean | PaymentStatus;
  status?: PaymentStatus;
  message?: string;
};

type StatusConfig = {
  title: string;
  subtitle: string;
  badge: string;
  badgeClass: string;
  iconBgClass: string;
  iconColorClass: string;
  ringClass: string;
  accentBarClass: string;
  Icon: typeof CheckCircle2;
};

const STATUS_CONFIG: Record<PaymentStatus, StatusConfig> = {
  SUCCESS: {
    title: "Payment Successful!",
    subtitle:
      "Thank you for your purchase. Your order is confirmed and we are getting it ready for you.",
    badge: "Confirmed",
    badgeClass:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30",
    iconBgClass: "bg-emerald-50 dark:bg-emerald-500/15",
    iconColorClass: "text-emerald-600 dark:text-emerald-400",
    ringClass: "ring-emerald-500/20",
    accentBarClass: "from-emerald-400 via-emerald-500 to-teal-500",
    Icon: CheckCircle2,
  },
  PENDING: {
    title: "Payment Pending",
    subtitle:
      "Your transaction is currently being verified. This usually takes just a few moments.",
    badge: "Processing",
    badgeClass:
      "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300 border-amber-200 dark:border-amber-500/30",
    iconBgClass: "bg-amber-50 dark:bg-amber-500/15",
    iconColorClass: "text-amber-600 dark:text-amber-400",
    ringClass: "ring-amber-500/20",
    accentBarClass: "from-amber-400 via-amber-500 to-orange-400",
    Icon: Clock,
  },
  FAILURE: {
    title: "Payment Failed",
    subtitle:
      "We couldn't complete your payment. Please check your payment details or try again from your cart.",
    badge: "Failed",
    badgeClass:
      "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300 border-rose-200 dark:border-rose-500/30",
    iconBgClass: "bg-rose-50 dark:bg-rose-500/15",
    iconColorClass: "text-rose-600 dark:text-rose-400",
    ringClass: "ring-rose-500/20",
    accentBarClass: "from-rose-400 via-rose-500 to-red-500",
    Icon: XCircle,
  },
  CANCELLED: {
    title: "Payment Cancelled",
    subtitle:
      "Your payment was cancelled. No charges were made and your items are still saved in your cart.",
    badge: "Cancelled",
    badgeClass:
      "bg-slate-100 text-slate-700 dark:bg-gray-700/60 dark:text-gray-300 border-slate-200 dark:border-gray-600",
    iconBgClass: "bg-slate-100 dark:bg-gray-800",
    iconColorClass: "text-slate-600 dark:text-gray-300",
    ringClass: "ring-slate-400/20",
    accentBarClass: "from-slate-400 via-slate-500 to-gray-500",
    Icon: Ban,
  },
};

const VALID_STATUSES: PaymentStatus[] = [
  "SUCCESS",
  "FAILURE",
  "PENDING",
  "CANCELLED",
];

const resolveStatus = (data?: PayementStatusResponse): PaymentStatus | null => {
  if (!data) return null;
  if (data.status && VALID_STATUSES.includes(data.status)) {
    return data.status;
  }
  if (
    typeof data.success === "string" &&
    VALID_STATUSES.includes(data.success)
  ) {
    return data.success;
  }
  return null;
};

const Status = () => {
  const { reference } = useParams<{ reference: string }>();
  const [copied, setCopied] = useState(false);
  const confettiFiredRef = useRef(false);

  const { data, isLoading, isFetching, isError, refetch } =
    useGetPaymentStatusQuery(reference ?? "", {
      skip: !reference,
    });

  const paymentStatus = resolveStatus(
    data as PayementStatusResponse | undefined,
  );

  // Poll automatically while payment is PENDING
  useEffect(() => {
    if (paymentStatus !== "PENDING" || !reference) return;
    const interval = setInterval(() => {
      refetch();
    }, 5000);
    return () => clearInterval(interval);
  }, [paymentStatus, reference, refetch]);

  // Fire celebratory confetti once when payment status is SUCCESS
  useEffect(() => {
    if (paymentStatus !== "SUCCESS" || confettiFiredRef.current) return;
    confettiFiredRef.current = true;

    const colors = ["#10b981", "#0040a1", "#3b82f6", "#f59e0b", "#ec4899"];

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.55 },
      colors,
    });

    const timeout = setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0.15, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 0.85, y: 0.65 },
        colors,
      });
    }, 250);

    return () => clearTimeout(timeout);
  }, [paymentStatus]);

  const handleCopyId = async () => {
    if (!reference) return;
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors in unsupported contexts
    }
  };

  const config = paymentStatus ? STATUS_CONFIG[paymentStatus] : null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-[10vh] flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        {isLoading ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl border border-slate-200/80 dark:border-gray-800 shadow-xl p-8 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
              Checking Payment Status
            </h1>
            <p className="text-sm text-slate-500 dark:text-gray-400">
              Please wait while we verify your transaction details...
            </p>
          </motion.div>
        ) : !reference || isError || !config ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl border border-slate-200/80 dark:border-gray-800 shadow-xl overflow-hidden"
          >
            <div className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-rose-50 dark:bg-rose-500/15 flex items-center justify-center ring-8 ring-rose-500/10">
                <AlertTriangle className="w-8 h-8 text-rose-600 dark:text-rose-400" />
              </div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                Unable to Load Order
              </h1>
              <p className="text-sm text-slate-500 dark:text-gray-400 leading-relaxed mb-7">
                We couldn&apos;t retrieve the payment status for this order. It
                may not exist or you may not have permission to view it.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => refetch()}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 active:scale-[0.98] transition cursor-pointer"
                >
                  <RefreshCw size={16} />
                  <span>Try Again</span>
                </button>
                <Link
                  to="/"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-200 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-gray-700 transition"
                >
                  <Home size={16} />
                  <span>Go Home</span>
                </Link>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl border border-slate-200/80 dark:border-gray-800 shadow-xl overflow-hidden"
          >
            {/* Top Status Accent Bar */}
            <div className={`h-1.5 w-full bg-linear-to-r`} />

            <div className="p-6 sm:p-9 text-center">
              {/* Animated Status Icon */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 18,
                  delay: 0.1,
                }}
                className={`w-20 h-20 mx-auto mb-5 rounded-3xl ${config.iconBgClass} flex items-center justify-center ring-8 ${config.ringClass}`}
              >
                <config.Icon
                  className={`w-10 h-10 ${config.iconColorClass} ${
                    paymentStatus === "PENDING" ? "animate-pulse" : ""
                  }`}
                  strokeWidth={2}
                />
              </motion.div>

              {/* Status Pill Badge */}
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border mb-3 ${config.badgeClass}`}
              >
                {paymentStatus === "PENDING" && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                )}
                {config.badge}
              </span>

              {/* Title & Description */}
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white mb-2.5">
                {config.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-500 dark:text-gray-400 leading-relaxed max-w-md mx-auto mb-6">
                {config.subtitle}
              </p>

              {/* Order Reference Box */}
              <div className="bg-slate-50 dark:bg-gray-800/70 border border-slate-200/80 dark:border-gray-700/70 rounded-2xl px-4 py-3 mb-7 flex items-center justify-between gap-3">
                <div className="text-left min-w-0">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 dark:text-gray-500 block">
                    Order Reference
                  </span>
                  <span className="text-xs sm:text-sm font-mono font-medium text-slate-700 dark:text-gray-200 truncate block">
                    {reference}
                  </span>
                </div>
                <button
                  onClick={handleCopyId}
                  title="Copy order reference"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 text-slate-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Status-specific Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                {paymentStatus === "SUCCESS" && (
                  <>
                    <Link
                      to="/search"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 shadow-md hover:shadow-lg active:scale-[0.98] transition"
                    >
                      <ShoppingBag size={17} />
                      <span>Continue Shopping</span>
                    </Link>
                    <Link
                      to="/"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-200 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-gray-700 transition"
                    >
                      <Home size={17} />
                      <span>Back to Home</span>
                    </Link>
                  </>
                )}

                {paymentStatus === "PENDING" && (
                  <>
                    <button
                      onClick={() => refetch()}
                      disabled={isFetching}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 shadow-md disabled:opacity-70 active:scale-[0.98] transition cursor-pointer"
                    >
                      <RefreshCw
                        size={17}
                        className={isFetching ? "animate-spin" : ""}
                      />
                      <span>
                        {isFetching ? "Refreshing..." : "Refresh Status"}
                      </span>
                    </button>
                    <Link
                      to="/"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-200 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-gray-700 transition"
                    >
                      <Home size={17} />
                      <span>Back to Home</span>
                    </Link>
                  </>
                )}

                {(paymentStatus === "FAILURE" ||
                  paymentStatus === "CANCELLED") && (
                  <>
                    <Link
                      to="/cart"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 shadow-md hover:shadow-lg active:scale-[0.98] transition"
                    >
                      <ShoppingCart size={17} />
                      <span>
                        {paymentStatus === "FAILURE"
                          ? "Retry Payment"
                          : "Return to Cart"}
                      </span>
                    </Link>
                    <Link
                      to="/search"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 dark:bg-gray-800 text-slate-700 dark:text-gray-200 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-gray-700 transition"
                    >
                      <ShoppingBag size={17} />
                      <span>Browse Products</span>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Status;
