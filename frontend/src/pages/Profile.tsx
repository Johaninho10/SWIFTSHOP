import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  User,
  Lock,
  Eye,
  EyeOff,
  Save,
  ShieldCheck,
  Package,
  Heart,
  ShoppingCart,
  LogOut,
  Loader2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useForm, type SubmitHandler } from "react-hook-form";
import {
  useUpdateInformationsMutation,
  useUpdatePasswordMutation,
} from "../app/services/user";
import { setUser } from "../app/features/user";
import toast from "react-hot-toast";
import { useSignOutMutation } from "../app/services/auth";
import { setCart } from "../app/features/cart";

type User = {
  user: {
    firstname: string;
    lastname: string;
    email: string;
  };
};

type State = {
  user: User;
};

interface InfoInputs {
  firstname: string;
  lastname: string;
}

interface PasswordsInputs {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const Profile = () => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [updateInfos] = useUpdateInformationsMutation();
  const [updatePassword] = useUpdatePasswordMutation();
  const [signOut, { isLoading: signoutLoading }] = useSignOutMutation();
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const handleSubmitInfos: SubmitHandler<InfoInputs> = async (inputs) => {
    try {
      const result = await updateInfos(inputs).unwrap();
      console.log(result);
      
      if (result.success) {
        dispatch(setUser(result.user));
        toast.success(result.message);
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleSubmitPasswords: SubmitHandler<PasswordsInputs> = async (
    inputs,
  ) => {
    try {
      const result = await updatePassword(inputs).unwrap();

      if (result.success) {
        toast.success(result.message);
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleSignOut = async () => {
    try {
      const result = await signOut({}).unwrap();
      if (result.success) {
        toast.success(result.message);
        localStorage.removeItem("user");
        dispatch(setUser(null));
        dispatch(setCart([]));

        navigate("/");
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const {
    register: registerInfos,
    handleSubmit: submitInfos,
    formState: { isSubmitting: isInfosSubmitting, errors: infosErros },
  } = useForm<InfoInputs>();

  const {
    register: PasswordsRegister,
    handleSubmit: submitPasswords,
    formState: { errors: passwordsErrors, isSubmitting: isPasswordsSubmitting },
  } = useForm<PasswordsInputs>();
  const user = useSelector((state: State) => state.user.user);

  const initials =
    `${user.firstname.trim()[0]}${user.lastname.trim()[0]}`.toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-[10vh] pb-20 transition-colors">
      <Navbar />

      <main className="px-4 sm:px-6 md:px-[5%] lg:px-[10%] pt-8">
        {/* Page Header */}
        <div className="mb-7">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-gray-400">
            Manage your personal information, security settings, and preferences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Profile Summary & Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* User Card */}
            <div className="bg-white dark:bg-gray-900 border border-slate-200/90 dark:border-gray-800 rounded-2xl overflow-hidden shadow-xs">
              <div className="h-24 bg-linear-to-r from-inverse via-[#0b2a64] to-primary" />

              <div className="px-6 pb-6 -mt-11 text-center">
                <div className="relative inline-block">
                  <div className="w-22 h-22 rounded-full bg-primary text-white text-2xl font-bold flex items-center justify-center border-4 border-white dark:border-gray-900 shadow-md">
                    {initials}
                  </div>
                </div>

                <h2 className="mt-3 text-lg font-bold text-slate-800 dark:text-white">
                  {user.firstname} {user.lastname}
                </h2>
                <p className="text-sm text-slate-500 dark:text-gray-400 truncate">
                  {user.email}
                </p>
                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-slate-100 dark:border-gray-800">
                  <Link
                    to="/orders"
                    className="p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-gray-800/70 transition text-center"
                  >
                    <Package
                      size={18}
                      className="mx-auto text-primary dark:text-blue-400 mb-1"
                    />
                    <span className="block text-sm font-bold text-slate-800 dark:text-white">
                      Orders
                    </span>
                  </Link>

                  <Link
                    to="/wishlist"
                    className="p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-gray-800/70 transition text-center"
                  >
                    <Heart size={18} className="mx-auto text-rose-500 mb-1" />
                    <span className="block text-sm font-bold text-slate-800 dark:text-white">
                      Wishlist
                    </span>
                  </Link>

                  <Link
                    to="/cart"
                    className="p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-gray-800/70 transition text-center"
                  >
                    <ShoppingCart
                      size={18}
                      className="mx-auto text-emerald-500 mb-1"
                    />
                    <span className="block text-sm font-bold text-slate-800 dark:text-white">
                      Cart
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Forms */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Personal Information Card */}
            <form
              onSubmit={submitInfos(handleSubmitInfos)}
              className="bg-white dark:bg-gray-900 border border-slate-200/90 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-gray-800">
                <div className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-blue-400 flex items-center justify-center">
                  <User size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                    Personal Information
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-gray-400">
                    Update your name, contact details, and delivery address
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400 block">
                    First Name
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      defaultValue={user.firstname}
                      {...registerInfos("firstname", {
                        required: "The firstname is required",
                        setValueAs: (value: string) => value.trim(),
                      })}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border  text-slate-800 dark:text-gray-100 ${infosErros.firstname ? "border-red-500 ring-1 ring-rose-500/40" : "border-slate-200 dark:border-gray-700 focus:border-primary"}  transition`}
                    />
                  </div>
                  {infosErros.firstname && (
                    <span className="text-sm text-red-500">
                      {infosErros.firstname.message}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400 block">
                    Last Name
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      defaultValue={user.lastname}
                      {...registerInfos("lastname", {
                        required: "The lastname is required",
                        setValueAs: (value: string) => value.trim(),
                      })}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border  text-slate-800 dark:text-gray-100 ${infosErros.lastname ? "border-red-500 ring-1 ring-rose-500/40" : "border-slate-200 dark:border-gray-700 focus:border-primary"}  transition`}
                    />
                  </div>
                  {infosErros.lastname && (
                    <span className="text-sm text-red-500">
                      {infosErros.lastname.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  disabled={isInfosSubmitting}
                  type="submit"
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary ${isInfosSubmitting ? "opacity-70" : ""} text-white text-sm font-semibold hover:bg-primary/90 shadow-xs active:scale-[0.98] transition cursor-pointer`}
                >
                  {!isInfosSubmitting ? (
                    <Save size={16} />
                  ) : (
                    <Loader2 size={20} className="animate-spin" />
                  )}
                  <span>Save Changes</span>
                </button>
              </div>
            </form>

            {/* Security & Password Card */}
            <form
              onSubmit={submitPasswords(handleSubmitPasswords)}
              className="bg-white dark:bg-gray-900 border border-slate-200/90 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-gray-800">
                <div className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary dark:text-blue-400 flex items-center justify-center">
                  <Lock size={20} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                    Security &amp; Password
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-gray-400">
                    Keep your account protected with a strong password
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400 block">
                    Current Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type={showCurrentPassword ? "text" : "password"}
                      placeholder="Enter current password"
                      {...PasswordsRegister("currentPassword", {
                        required: "The current password is required",
                      })}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border  text-slate-800 dark:text-gray-100 ${passwordsErrors.currentPassword ? "border-red-500 ring-1 ring-rose-500/40" : "border-slate-200 dark:border-gray-700 focus:border-primary"}  transition`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword((prev) => !prev)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 cursor-pointer"
                    >
                      {showCurrentPassword ? (
                        <EyeOff size={16} />
                      ) : (
                        <Eye size={16} />
                      )}
                    </button>
                  </div>
                  {passwordsErrors.currentPassword && (
                    <span className="text-sm text-red-500">
                      {passwordsErrors.currentPassword.message}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400 block">
                      New Password
                    </label>
                    <div className="relative">
                      <Lock
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type={showNewPassword ? "text" : "password"}
                        {...PasswordsRegister("newPassword", {
                          required: "The new password is required",
                        })}
                        placeholder="Enter new password"
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border  text-slate-800 dark:text-gray-100 ${passwordsErrors.newPassword ? "border-red-500 ring-1 ring-rose-500/40" : "border-slate-200 dark:border-gray-700 focus:border-primary"}  transition`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword((prev) => !prev)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 cursor-pointer"
                      >
                        {showNewPassword ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}
                      </button>
                    </div>
                    {passwordsErrors.newPassword && (
                      <span className="text-sm text-red-500">
                        {passwordsErrors.newPassword.message}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-gray-400 block">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <Lock
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        {...PasswordsRegister("confirmPassword", {
                          required: "The confirmed password is required",
                        })}
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm new password"
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 border  text-slate-800 dark:text-gray-100 ${passwordsErrors.confirmPassword ? "border-red-500 ring-1 ring-rose-500/40" : "border-slate-200 dark:border-gray-700 focus:border-primary"}  transition`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-gray-200 cursor-pointer"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}
                      </button>
                    </div>
                    {passwordsErrors.confirmPassword && (
                      <span className="text-sm text-red-500">
                        {passwordsErrors.confirmPassword.message}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  disabled={signoutLoading}
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 text-sm font-semibold hover:bg-rose-100 dark:hover:bg-rose-500/20 transition cursor-pointer"
                >
                  {!signoutLoading ? (
                    <LogOut size={16} />
                  ) : (
                    <Loader2 size={20} className="animate-spin" />
                  )}
                  <span>{signoutLoading ? "Signing Out..." : "Sign Out"}</span>
                </button>

                <button
                  type="submit"
                  disabled={isPasswordsSubmitting}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary ${isPasswordsSubmitting ? "opacity-70" : ""} text-white text-sm font-semibold hover:bg-primary/90 shadow-xs active:scale-[0.98] transition cursor-pointer`}
                >
                  {!isPasswordsSubmitting ? (
                    <ShieldCheck size={16} />
                  ) : (
                    <Loader2 size={20} className="animate-spin" />
                  )}
                  <span>Update Password</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
