import { useState } from "react";
import {
  Mail,
  Lock,
  Loader2,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import { useSignInMutation } from "../app/services/auth";
import { setUser } from "../app/features/user";
import { setCart } from "../app/features/cart";

type Inputs = {
  email: string;
  password: string;
};

type UI = {
  theme: string;
};

type State = {
  ui: UI;
};

const SignIn = () => {
  const theme = useSelector((state: State) => state?.ui?.theme);
  const [showPassword, setShowPassword] = useState(false);
  const [signIn] = useSignInMutation();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    try {
      const result = await signIn(data).unwrap();
      if (result.success) {
        localStorage.setItem("user", JSON.stringify(result.user));
        dispatch(setUser(result.user));
        dispatch(setCart(result.cart));
        toast.success(result.message);
        navigate("/");
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Unknown Error");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4 py-10 transition-colors">
      <motion.div
        initial={{ y: 18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-100 bg-white dark:bg-gray-900 rounded-3xl border border-slate-200/80 dark:border-gray-800 shadow-xl overflow-hidden"
      >
        <div className="p-6 sm:p-10 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-gray-400 hover:text-primary dark:hover:text-blue-400 transition"
            >
              <ArrowLeft size={14} />
              <span>Back to store</span>
            </Link>

            <Link to="/" className="lg:hidden">
              <img
                src={theme === "dark" ? "/logo-white.png" : "/logo.png"}
                alt="SWIFTSHOP"
                className="h-8 object-contain"
              />
            </Link>
          </div>

          <div className="mb-7">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white">
              Sign In
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-gray-400">
              Enter your credentials to access your account
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="signin-email"
                className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-gray-300 block"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={17}
                  className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-400"
                />
                <input
                  id="signin-email"
                  type="email"
                  autoComplete="email"
                  placeholder="example@abc.com"
                  className={`w-full bg-gray-50 dark:bg-gray-800 border pl-11 pr-4 py-3 text-sm rounded-xl text-slate-800 dark:text-gray-100 placeholder:text-slate-400 transition ${
                    errors.email
                      ? "border-rose-500 ring-1 ring-rose-500/40"
                      : "border-slate-200 dark:border-gray-700 focus:border-primary dark:focus:border-blue-500 focus:ring-2 focus:ring-primary/15"
                  }`}
                  {...register("email", {
                    required: "The email is required",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "Invalid email format",
                    },
                    setValueAs: (value: string) => value.trim(),
                  })}
                />
              </div>
              {errors.email && (
                <p className="text-rose-500 dark:text-rose-400 text-xs font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="signin-password"
                  className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-gray-300"
                >
                  Password
                </label>
                <Link
                  to="/reset-password"
                  className="text-xs font-semibold text-primary dark:text-blue-400 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  size={17}
                  className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-400"
                />
                <input
                  id="signin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className={`w-full bg-gray-50 dark:bg-gray-800 border pl-11 pr-11 py-3 text-sm rounded-xl text-slate-800 dark:text-gray-100 placeholder:text-slate-400 transition ${
                    errors.password
                      ? "border-rose-500 ring-1 ring-rose-500/40"
                      : "border-slate-200 dark:border-gray-700 focus:border-primary dark:focus:border-blue-500 focus:ring-2 focus:ring-primary/15"
                  }`}
                  {...register("password", {
                    required: "The password is required",
                    setValueAs: (value: string) => value.trim(),
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 -translate-y-1/2 right-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-rose-500 dark:text-rose-400 text-xs font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 bg-primary hover:bg-primary/90 disabled:bg-primary/60 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg active:scale-[0.99] transition flex justify-center items-center gap-2 text-sm cursor-pointer disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-gray-400">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-primary dark:text-blue-400 hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignIn;
