import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Loader2,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { toast } from "react-hot-toast";
import { useSignUpMutation } from "../app/services/auth";

type Inputs = {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
};

type UI = {
  theme: string;
};

type State = {
  ui: UI;
};

const SignUp = () => {
  const theme = useSelector((state: State) => state?.ui?.theme);
  const [showPassword, setShowPassword] = useState(false);
  const [signUp] = useSignUpMutation();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    try {
      const result = await signUp(data).unwrap();

      if (result.success) {
        toast.success(result.message);
        navigate("/verify-email");
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        console.log(error);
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
        className="w-full max-w-110 bg-white dark:bg-gray-900 rounded-3xl border border-slate-200/80 dark:border-gray-800 shadow-xl overflow-hidden"
      >

        {/* Right Form Panel */}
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

          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white">
              Create an Account
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-gray-400">
              Join the technological experience today
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* First & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="signup-firstname"
                  className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-gray-300 block"
                >
                  First Name
                </label>
                <div className="relative">
                  <User
                    size={17}
                    className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-400"
                  />
                  <input
                    id="signup-firstname"
                    type="text"
                    autoComplete="given-name"
                    placeholder="John"
                    className={`w-full bg-gray-50 dark:bg-gray-800 border pl-11 pr-4 py-3 text-sm rounded-xl text-slate-800 dark:text-gray-100 placeholder:text-slate-400 transition ${
                      errors.firstname
                        ? "border-rose-500 ring-1 ring-rose-500/40"
                        : "border-slate-200 dark:border-gray-700 focus:border-primary dark:focus:border-blue-500 focus:ring-2 focus:ring-primary/15"
                    }`}
                    {...register("firstname", {
                      required: "First name is required",
                      setValueAs: (value: string) => value.trim(),
                    })}
                  />
                </div>
                {errors.firstname && (
                  <p className="text-rose-500 dark:text-rose-400 text-xs font-medium">
                    {errors.firstname.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="signup-lastname"
                  className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-gray-300 block"
                >
                  Last Name
                </label>
                <div className="relative">
                  <User
                    size={17}
                    className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-400"
                  />
                  <input
                    id="signup-lastname"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Doe"
                    className={`w-full bg-gray-50 dark:bg-gray-800 border pl-11 pr-4 py-3 text-sm rounded-xl text-slate-800 dark:text-gray-100 placeholder:text-slate-400 transition ${
                      errors.lastname
                        ? "border-rose-500 ring-1 ring-rose-500/40"
                        : "border-slate-200 dark:border-gray-700 focus:border-primary dark:focus:border-blue-500 focus:ring-2 focus:ring-primary/15"
                    }`}
                    {...register("lastname", {
                      required: "Last name is required",
                      setValueAs: (value: string) => value.trim(),
                    })}
                  />
                </div>
                {errors.lastname && (
                  <p className="text-rose-500 dark:text-rose-400 text-xs font-medium">
                    {errors.lastname.message}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="signup-email"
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
                  id="signup-email"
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
                      value:
                        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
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
              <label
                htmlFor="signup-password"
                className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-gray-300 block"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={17}
                  className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-400"
                />
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
                  className={`w-full bg-gray-50 dark:bg-gray-800 border pl-11 pr-11 py-3 text-sm rounded-xl text-slate-800 dark:text-gray-100 placeholder:text-slate-400 transition ${
                    errors.password
                      ? "border-rose-500 ring-1 ring-rose-500/40"
                      : "border-slate-200 dark:border-gray-700 focus:border-primary dark:focus:border-blue-500 focus:ring-2 focus:ring-primary/15"
                  }`}
                  {...register("password", {
                    required: "The password is required",
                    minLength: {
                      value: 6,
                      message: "Password must contain at least 6 characters",
                    },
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
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-gray-400">
            Already have an account?{" "}
            <Link
              to="/signin"
              className="font-semibold text-primary dark:text-blue-400 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUp;
