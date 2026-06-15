import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { firestore } from "./firebase-config";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import darkLogo from "../Components/assets/DarkLogo.png";
import usePageTitle from "../Hooks/usePageTitle";

function ChangeCredentials() {
  usePageTitle();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Form state
  const [oldUsername, setOldUsername] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  // Validation functions
  const validateUsername = (username) => {
    const hasLetter = /[a-zA-Z]/.test(username);
    const hasNumber = /[0-9]/.test(username);
    const isValidLength = username.length >= 8;

    if (!isValidLength) {
      return "Username must be at least 8 characters long";
    }
    if (!hasLetter) {
      return "Username must contain at least one letter";
    }
    if (!hasNumber) {
      return "Username must contain at least one number";
    }
    return null;
  };

  const validatePassword = (password) => {
    if (password.length < 8) {
      return "Password must be at least 8 characters long";
    }
    return null;
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validate new username
    const usernameError = validateUsername(newUsername);
    if (usernameError) {
      setError(usernameError);
      return;
    }

    // Validate new password
    const passwordError = validatePassword(newPassword);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    setLoading(true);

    try {
      // Fetch current admin document
      const adminDocRef = doc(firestore, "admin", "admin");
      const adminDoc = await getDoc(adminDocRef);

      if (!adminDoc.exists()) {
        setError("Admin account not found. Please contact support.");
        setLoading(false);
        return;
      }

      const adminData = adminDoc.data();

      // Verify old username and password with document
      if (adminData.userName !== oldUsername) {
        setError("Old username is incorrect");
        setLoading(false);
        return;
      }

      if (adminData.pass !== oldPassword) {
        setError("Old password is incorrect");
        setLoading(false);
        return;
      }

      // Update ONLY username and password in the document
      await updateDoc(adminDocRef, {
        userName: newUsername,
        pass: newPassword,
      });

      // Update session storage with new username (if user was logged in)
      if (sessionStorage.getItem("isAdminLoggedIn") === "true") {
        sessionStorage.setItem("adminUsername", newUsername);
      }

      setSuccess(
        "Credentials updated successfully! Please login with your new credentials.",
      );

      // Clear form
      setOldUsername("");
      setNewUsername("");
      setOldPassword("");
      setNewPassword("");

      // Redirect to admin login page after 2 seconds
      setTimeout(() => {
        navigate("/admin");
      }, 2000);
    } catch (err) {
      console.error("Update error:", err);
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image - Full Page */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={darkLogo}
          alt="Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Change Credentials Card */}
      <div className="relative min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md animate-fade-in-up">
          <div className="relative bg-white/20 backdrop-blur-md rounded-2xl shadow-2xl border border-white/30 p-8 md:p-10">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"></div>

            {/* Icon Section */}
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Change Credentials
              </h2>
              <p className="text-blue-200 text-sm">
                Update your admin login information
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm text-center">
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="mb-4 p-3 bg-green-500/20 border border-green-500/50 rounded-lg text-green-200 text-sm text-center">
                {success}
              </div>
            )}

            {/* Change Credentials Form */}
            <form onSubmit={handleUpdate} className="space-y-6">
              {/* Username Section */}
              <div>
                <h3 className="text-white text-md font-semibold mb-3 border-b border-white/20 pb-2">
                  Username Settings
                </h3>

                {/* Old Username Field */}
                <div className="mb-4">
                  <label className="block text-white text-sm font-semibold mb-2">
                    Old Username
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg
                        className="w-5 h-5 text-blue-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                    <input
                      type="text"
                      placeholder="Enter old username"
                      value={oldUsername}
                      onChange={(e) => setOldUsername(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* New Username Field */}
                <div>
                  <label className="block text-white text-sm font-semibold mb-2">
                    New Username
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg
                        className="w-5 h-5 text-green-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                    <input
                      type="text"
                      placeholder="Enter new username (min 8 chars, letters & numbers)"
                      value={newUsername}
                      onChange={(e) => setNewUsername(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300"
                    />
                  </div>
                  <p className="text-blue-200 text-xs mt-1">
                    Must contain at least 8 characters, including letters and
                    numbers
                  </p>
                </div>
              </div>

              {/* Password Section */}
              <div>
                <h3 className="text-white text-md font-semibold mb-3 border-b border-white/20 pb-2">
                  Password Settings
                </h3>

                {/* Old Password Field */}
                <div className="mb-4">
                  <label className="block text-white text-sm font-semibold mb-2">
                    Old Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg
                        className="w-5 h-5 text-blue-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                      </svg>
                    </div>
                    <input
                      type="password"
                      placeholder="Enter old password"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* New Password Field */}
                <div>
                  <label className="block text-white text-sm font-semibold mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg
                        className="w-5 h-5 text-green-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                      </svg>
                    </div>
                    <input
                      type="password"
                      placeholder="Enter new password (min 8 characters)"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-white placeholder-blue-200/70 transition-all duration-300"
                    />
                  </div>
                  <p className="text-blue-200 text-xs mt-1">
                    Must be at least 8 characters long
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-4">
                {/* Update Credentials Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2 group disabled:opacity-50 disabled:transform-none"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      <span>Updating...</span>
                    </>
                  ) : (
                    <>
                      <span>Update Credentials</span>
                      <svg
                        className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                    </>
                  )}
                </button>

                {/* Back to Login */}
                <div className="text-center">
                  <Link
                    to="/admin"
                    className="text-blue-300 hover:text-white transition-colors duration-300 text-sm"
                  >
                    ← Back to Login
                  </Link>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ChangeCredentials;
