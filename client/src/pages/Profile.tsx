import React, { useState, useEffect, useRef } from "react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import {
  User as UserIcon,
  Mail,
  Calendar,
  Lock,
  LogOut,
  Edit3,
  Save,
  Loader2,
  X,
  ShieldCheck,
  AlertCircle,
  KeyRound,
  Camera,
} from "lucide-react";
import { toast } from "sonner";

const Profile: React.FC = () => {
  const { user, logout, updateProfile, changePassword, uploadAvatar } = useAuth();

  // Parse initial first & last name from user object
  const initialFirstName = user?.firstName || (user?.name ? user.name.split(" ")[0] : "Vanshika");
  const initialLastName = user?.lastName || (user?.name ? user.name.split(" ").slice(1).join(" ") : "Sharma");

  const [firstName, setFirstName] = useState(initialFirstName);
  const [lastName, setLastName] = useState(initialLastName);
  const [gender, setGender] = useState(user?.gender || "Prefer not to say");

  // Read-only / locked state for Profile editing
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmittingInfo, setIsSubmittingInfo] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  // Hidden file input ref for avatar upload
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Password Modals state
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  // Password fields
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [validationError, setValidationError] = useState("");

  const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);

  useEffect(() => {
    if (user) {
      const fn = user.firstName || (user.name ? user.name.split(" ")[0] : "");
      const ln = user.lastName || (user.name ? user.name.split(" ").slice(1).join(" ") : "");
      setFirstName(fn);
      setLastName(ln);
      if (user.gender) setGender(user.gender);
    }
  }, [user]);

  const fullName = `${firstName} ${lastName}`.trim() || user?.name || "User";

  const getInitials = (nameStr: string) => {
    if (!nameStr) return "AJ";
    const parts = nameStr.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return nameStr.slice(0, 2).toUpperCase();
  };

  const formatJoinDate = (dateStr?: string) => {
    if (!dateStr) return "7 July 2026";
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return "7 July 2026";
    }
  };

  const handleAvatarClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleAvatarFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingAvatar(true);
    try {
      await uploadAvatar(file);
      toast.success("Profile picture updated successfully!");
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || "Failed to upload avatar.";
      toast.error(msg);
    } finally {
      setIsUploadingAvatar(false);
      if (e.target) e.target.value = "";
    }
  };

  const handleCancelEditing = () => {
    if (user) {
      setFirstName(user.firstName || (user.name ? user.name.split(" ")[0] : ""));
      setLastName(user.lastName || (user.name ? user.name.split(" ").slice(1).join(" ") : ""));
      setGender(user.gender || "Prefer not to say");
    }
    setIsEditing(false);
  };

  const handleSavePersonalInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim()) {
      toast.error("First Name cannot be empty.");
      return;
    }

    setIsSubmittingInfo(true);
    try {
      await updateProfile({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        gender,
      });
      toast.success("Profile updated successfully!");
      setIsEditing(false);
    } catch {
      toast.error("Failed to update profile.");
    } finally {
      setIsSubmittingInfo(false);
    }
  };

  const handleOpenStep2 = () => {
    setShowConfirmModal(false);
    setShowPasswordModal(true);
    setNewPassword("");
    setConfirmPassword("");
    setValidationError("");
  };

  const handleClosePasswordModal = () => {
    setShowPasswordModal(false);
    setNewPassword("");
    setConfirmPassword("");
    setValidationError("");
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");

    if (!newPassword) {
      setValidationError("Please enter a new password.");
      return;
    }
    if (newPassword.length < 6) {
      setValidationError("Password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setValidationError("Passwords do not match.");
      return;
    }

    setIsSubmittingPassword(true);
    try {
      await changePassword(newPassword, confirmPassword);
      toast.success("Password updated successfully!");
      handleClosePasswordModal();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || "Failed to update password.";
      setValidationError(msg);
      toast.error(msg);
    } finally {
      setIsSubmittingPassword(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-16">
        {/* Hidden File Input for Avatar */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleAvatarFileSelect}
          accept="image/*"
          className="hidden"
        />

        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-soft text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Interactive Circular Profile Picture with Hover Overlay */}
            <div
              onClick={handleAvatarClick}
              className="relative group cursor-pointer h-24 w-24 shrink-0 rounded-full overflow-hidden shadow-md border-4 border-white transition-all hover:shadow-lg"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={fullName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-tr from-indigo-600 via-indigo-700 to-purple-600 text-2xl font-extrabold text-white tracking-wider">
                  {getInitials(fullName)}
                </div>
              )}

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[11px] font-semibold gap-1">
                {isUploadingAvatar ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    <Camera className="h-4 w-4" />
                    <span>Change Photo</span>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {fullName}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-500 flex items-center justify-center sm:justify-start gap-1.5">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                {user?.email}
              </p>
              <div className="pt-1 flex items-center justify-center sm:justify-start gap-2 text-xs font-semibold text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-indigo-500" />
                <span>Member Since • {formatJoinDate(user?.createdAt)}</span>
              </div>
            </div>
          </div>

          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 hover:border-slate-300 transition-all shadow-sm shrink-0"
            >
              <Edit3 className="h-4 w-4 text-indigo-600" />
              <span>Edit Profile</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCancelEditing}
                disabled={isSubmittingInfo}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSavePersonalInfo}
                disabled={isSubmittingInfo}
                className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-indigo-700 transition-colors disabled:opacity-50"
              >
                {isSubmittingInfo ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Personal Information Section */}
        <div id="personal-info-section" className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-soft">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <UserIcon className="h-4 w-4 text-indigo-600" />
              Personal Information
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              {isEditing
                ? "Update your name and gender preferences below"
                : "Your account credentials and personal information"}
            </p>
          </div>

          <form onSubmit={handleSavePersonalInfo} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  First Name
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  disabled={!isEditing}
                  required
                  className={`w-full rounded-2xl border px-4 py-2.5 text-xs font-medium transition-colors ${
                    isEditing
                      ? "border-slate-200 bg-slate-50/60 text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
                      : "border-slate-100 bg-slate-100/50 text-slate-600 cursor-not-allowed"
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Last Name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  disabled={!isEditing}
                  className={`w-full rounded-2xl border px-4 py-2.5 text-xs font-medium transition-colors ${
                    isEditing
                      ? "border-slate-200 bg-slate-50/60 text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
                      : "border-slate-100 bg-slate-100/50 text-slate-600 cursor-not-allowed"
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={user?.email || ""}
                  disabled={true}
                  className="w-full rounded-2xl border border-slate-100 bg-slate-100/60 px-4 py-2.5 text-xs font-medium text-slate-500 cursor-not-allowed"
                />
                <p className="mt-1 text-[11px] text-slate-400 font-medium flex items-center gap-1">
                  <Lock className="h-3 w-3 text-slate-400 shrink-0" />
                  <span>Email cannot be changed after account creation.</span>
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Gender
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  disabled={!isEditing}
                  className={`w-full rounded-2xl border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                    isEditing
                      ? "border-slate-200 bg-slate-50/60 text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
                      : "border-slate-100 bg-slate-100/50 text-slate-600 cursor-not-allowed"
                  }`}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </div>
          </form>
        </div>

        {/* Account Section */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-soft">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <Lock className="h-4 w-4 text-indigo-600" />
              Account
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Manage your password and security credentials
            </p>
          </div>

          <div className="space-y-6">
            {/* Password Block */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-slate-200/70 bg-slate-50/50">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-indigo-600" />
                  Password
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Keep your account secure by updating your password whenever needed.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowConfirmModal(true)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-indigo-700 transition-colors shrink-0"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Change Password</span>
              </button>
            </div>

            {/* Logout Block */}
            <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Session
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Sign out of your active Veloura account
                </p>
              </div>

              <button
                onClick={logout}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50/60 px-5 py-2.5 text-xs font-bold text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition-colors shrink-0"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Step 1: Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Change Password?</h3>
              </div>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 font-medium leading-relaxed mb-6">
              Are you sure you want to change your password? After updating your password, you'll need to use the new password the next time you sign in.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleOpenStep2}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-indigo-700 transition-colors"
              >
                <span>Continue</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Password Form Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                  <Lock className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Update Password</h3>
              </div>
              <button
                onClick={handleClosePasswordModal}
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              {validationError && (
                <div className="flex items-center gap-2 rounded-2xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setValidationError("");
                  }}
                  placeholder="Min 6 characters"
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-xs font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setValidationError("");
                  }}
                  placeholder="Re-enter new password"
                  required
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-xs font-medium text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleClosePasswordModal}
                  disabled={isSubmittingPassword}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingPassword}
                  className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-indigo-700 transition-colors disabled:opacity-50"
                >
                  {isSubmittingPassword ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Updating...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" />
                      <span>Update Password</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Profile;
