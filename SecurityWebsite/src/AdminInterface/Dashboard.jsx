import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { firestore } from "./firebase-config";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import darkLogo from "../Components/assets/DarkLogo.png";
import usePageTitle from "../Hooks/usePageTitle";

function Dashboard() {
  usePageTitle("Admin Dashboard");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submissions, setSubmissions] = useState([]);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);

  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  // Check authentication on mount
  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("isAdminLoggedIn");
    if (!isLoggedIn) {
      navigate("/admin");
    }
  }, [navigate]);

  // Fetch submissions from Firebase "Requests" collection
  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const q = query(
          collection(firestore, "Requests"),
          orderBy("createdAt", "desc"),
        );
        const querySnapshot = await getDocs(q);
        const contacts = [];
        querySnapshot.forEach((doc) => {
          contacts.push({ id: doc.id, ...doc.data() });
        });
        setSubmissions(contacts);
      } catch (error) {
        console.error("Error fetching submissions:", error);
      } finally {
        setLoading(false);
      }
    };

    const isLoggedIn = sessionStorage.getItem("isAdminLoggedIn");
    if (isLoggedIn) {
      fetchSubmissions();
    } else {
      setLoading(false);
    }
  }, []);

  // Function to calculate time ago
  const getTimeAgo = (timestamp) => {
    if (!timestamp) return "Unknown";

    const now = new Date();
    const createdDate = timestamp.toDate
      ? timestamp.toDate()
      : new Date(timestamp);
    const diffMs = now - createdDate;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24)
      return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    if (diffDays < 30) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
    if (diffMonths < 12)
      return `${diffMonths} month${diffMonths > 1 ? "s" : ""} ago`;
    return `${diffYears} year${diffYears > 1 ? "s" : ""} ago`;
  };

  // Logout function
  const handleLogout = () => {
    sessionStorage.removeItem("isAdminLoggedIn");
    sessionStorage.removeItem("adminUsername");
    navigate("/admin");
  };

  // Filter submissions
  const filteredSubmissions = submissions.filter((submission) => {
    const matchesSearch =
      searchTerm === "" ||
      (submission.name &&
        submission.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (submission.email &&
        submission.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (submission.phone && submission.phone.includes(searchTerm));

    let matchesDateRange = true;
    const submissionDate = submission.createdAtDate || submission.date;

    if (startDate && endDate && submissionDate) {
      const subDate = new Date(submissionDate);
      const start = new Date(startDate);
      const end = new Date(endDate);
      matchesDateRange = subDate >= start && subDate <= end;
    } else if (startDate && submissionDate) {
      const subDate = new Date(submissionDate);
      const start = new Date(startDate);
      matchesDateRange = subDate >= start;
    } else if (endDate && submissionDate) {
      const subDate = new Date(submissionDate);
      const end = new Date(endDate);
      matchesDateRange = subDate <= end;
    }

    return matchesSearch && matchesDateRange;
  });

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredSubmissions.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );
  const totalPages = Math.ceil(filteredSubmissions.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setStartDate("");
    setEndDate("");
    setCurrentPage(1);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const truncateMessage = (message, maxLength = 80) => {
    if (!message) return "No message";
    if (message.length <= maxLength) return message;
    return message.substring(0, maxLength) + "...";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0 w-full h-full fixed">
        <img
          src={darkLogo}
          alt="Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative min-h-screen px-4 py-8 md:px-8 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          {/* ================================================ */}
          {/* 🚀 UPDATED HEADER SECTION WITH SETTINGS BUTTON */}
          {/* ================================================ */}
          <div className="mb-8 animate-fade-in-up">
            <div className="relative overflow-hidden bg-linear-to-r from-blue-600/20 via-blue-500/20 to-blue-600/20 backdrop-blur-md rounded-2xl border border-white/20 p-6 mb-6">
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-blue-400/10 to-transparent animate-shimmer"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl animate-pulse delay-1000"></div>

              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-4">
                {/* Left Side - Title & Welcome */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-blue-500 rounded-full blur-lg animate-ping opacity-20"></div>
                    <div className="relative w-14 h-14 bg-linear-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-6">
                      <svg
                        className="w-7 h-7 text-white animate-pulse"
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
                    </div>
                  </div>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-1 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                      Admin Dashboard
                    </h1>
                    <p className="text-blue-200 text-sm flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                      </span>
                      Welcome back,{" "}
                      {sessionStorage.getItem("adminUsername") || "Admin"}
                    </p>
                  </div>
                </div>

                {/* Right Side - Action Buttons */}
                <div className="flex items-center gap-3">
                  {/* Total Requests Stat Button */}
                  <div className="group relative overflow-hidden bg-white/10 backdrop-blur-md rounded-xl px-5 py-2.5 border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-lg cursor-pointer">
                    <div className="absolute inset-0 bg-linear-to-r from-blue-600/0 via-blue-600/20 to-blue-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                    <div className="relative flex items-center gap-2">
                      <svg
                        className="w-5 h-5 text-blue-300 animate-bounce"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <div>
                        <p className="text-white text-xs font-semibold opacity-80">
                          Total Requests
                        </p>
                        <p className="text-white text-2xl font-bold leading-tight">
                          {filteredSubmissions.length}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 🛠️ NEW SETTINGS / CHANGE CREDENTIALS BUTTON */}
                  <Link
                    to="/admin/change-credentials"
                    className="group relative overflow-hidden bg-white/10 backdrop-blur-md rounded-xl px-5 py-2.5 border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-lg cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-blue-600/0 via-blue-600/20 to-blue-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                    <div className="relative flex items-center gap-2">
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
                          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <span className="relative z-10 font-semibold text-white">
                        Settings
                      </span>
                    </div>
                  </Link>

                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    className="group relative overflow-hidden bg-red-600/80 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-lg hover:shadow-red-500/30 cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-400/30 to-red-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                    <svg
                      className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                    <span className="relative z-10 font-semibold">Logout</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats Row - (Optional: kept from your original code, remove if you don't want it) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="group bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-102 cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider">
                      Total
                    </p>
                    <p className="text-white text-2xl font-bold mt-1">
                      {filteredSubmissions.length}
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-all duration-300 group-hover:scale-110">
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
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="mt-2 h-1 bg-blue-500/30 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full w-full"></div>
                </div>
              </div>

              <div className="group bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-102 cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider">
                      This Month
                    </p>
                    <p className="text-white text-2xl font-bold mt-1">
                      {
                        filteredSubmissions.filter((s) => {
                          const date = s.createdAtDate || s.date;
                          const now = new Date();
                          return (
                            date && new Date(date).getMonth() === now.getMonth()
                          );
                        }).length
                      }
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-all duration-300 group-hover:scale-110">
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
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                  </div>
                </div>
                <div className="mt-2 h-1 bg-green-500/30 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full w-3/4"></div>
                </div>
              </div>

              <div className="group bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-102 cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider">
                      This Week
                    </p>
                    <p className="text-white text-2xl font-bold mt-1">
                      {
                        filteredSubmissions.filter((s) => {
                          const date = s.createdAtDate || s.date;
                          const now = new Date();
                          const weekAgo = new Date(
                            now.setDate(now.getDate() - 7),
                          );
                          return date && new Date(date) >= weekAgo;
                        }).length
                      }
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center group-hover:bg-yellow-500/30 transition-all duration-300 group-hover:scale-110">
                    <svg
                      className="w-5 h-5 text-yellow-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </div>
                </div>
                <div className="mt-2 h-1 bg-yellow-500/30 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500 rounded-full w-1/2"></div>
                </div>
              </div>
            </div>

            <div className="w-full h-0.5 bg-linear-to-r from-transparent via-blue-400 to-transparent mt-4"></div>
          </div>
          {/* ================================================ */}
          {/* ✅ END OF UPDATED HEADER SECTION */}
          {/* ================================================ */}

          {/* Filters Section */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/20 animate-fade-in-up transition-all duration-300 hover:bg-white/15 hover:border-white/30">
            <h2 className="text-xl font-bold text-white mb-4">Filters</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-white text-sm font-semibold mb-2">
                  Search by Name, Email or Phone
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
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-blue-200/70 transition-all duration-300 hover:bg-white/30"
                  />
                </div>
              </div>
              <div>
                <label className="block text-white text-sm font-semibold mb-2">
                  From Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-white text-sm font-semibold mb-2">
                  To Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white cursor-pointer"
                />
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <button
                onClick={clearFilters}
                className="cursor-pointer px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {currentItems.map((submission, index) => (
              <div
                key={submission.id}
                className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-102 hover:bg-white/15 animate-fade-in-up group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Card Header */}
                <div className="bg-linear-to-r from-blue-600/50 to-blue-800/50 px-6 py-4 border-b border-white/20 transition-all duration-300 group-hover:from-blue-600/70 group-hover:to-blue-800/70">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-blue-200">
                      {submission.name || "Unknown"}
                    </h3>
                    <div className="bg-blue-500/30 px-3 py-1 rounded-full">
                      <span className="text-blue-200 text-xs font-semibold">
                        {getTimeAgo(submission.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-3">
                  {/* Scheduled Date */}
                  <div className="flex items-start gap-3 group/schedule">
                    <svg
                      className="w-5 h-5 text-blue-300 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-white text-sm">
                      Scheduled:{" "}
                      {formatDate(submission.scheduledDate || submission.date)}
                    </span>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3 group/phone">
                    <svg
                      className="w-5 h-5 text-blue-300 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <a
                      href={`tel:${submission.phone}`}
                      className="text-white hover:text-blue-300 transition-all duration-300 hover:translate-x-1 cursor-pointer"
                    >
                      {submission.phone || "N/A"}
                    </a>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3 group/email">
                    <svg
                      className="w-5 h-5 text-blue-300 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <a
                      href={`mailto:${submission.email}`}
                      className="text-white hover:text-blue-300 transition-all duration-300 hover:translate-x-1 break-all cursor-pointer"
                    >
                      {submission.email || "N/A"}
                    </a>
                  </div>

                  {/* Message */}
                  <div className="flex items-start gap-3 group/message">
                    <svg
                      className="w-5 h-5 text-blue-300 mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                      />
                    </svg>
                    <p className="text-gray-200 text-sm leading-relaxed">
                      {truncateMessage(submission.message)}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 py-4 bg-white/5 border-t border-white/20 flex justify-end transition-all duration-300 hover:bg-white/10">
                  <button
                    onClick={() => setSelectedSubmission(submission)}
                    className="cursor-pointer text-blue-300 hover:text-white text-sm font-semibold transition-all duration-300 flex items-center gap-1 hover:gap-2"
                  >
                    View Details
                    <svg
                      className="w-4 h-4 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {filteredSubmissions.length > 0 && (
            <div className="flex justify-center items-center gap-2 mt-8 mb-4">
              <button
                onClick={goToPrevPage}
                disabled={currentPage === 1}
                className={`cursor-pointer px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${currentPage === 1 ? "bg-white/5 text-gray-400 cursor-not-allowed" : "bg-white/10 hover:bg-white/20 text-white"}`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <div className="flex gap-2">
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let pageNum =
                    totalPages <= 5
                      ? i + 1
                      : currentPage <= 3
                        ? i + 1
                        : currentPage >= totalPages - 2
                          ? totalPages - 4 + i
                          : currentPage - 2 + i;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => paginate(pageNum)}
                      className={`cursor-pointer w-10 h-10 rounded-lg transition-all duration-300 transform hover:scale-105 ${currentPage === pageNum ? "bg-blue-600 text-white" : "bg-white/10 hover:bg-white/20 text-white"}`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className={`cursor-pointer px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${currentPage === totalPages ? "bg-white/5 text-gray-400 cursor-not-allowed" : "bg-white/10 hover:bg-white/20 text-white"}`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          )}

          {/* No Results */}
          {filteredSubmissions.length === 0 && (
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 text-center border border-white/20">
              <svg
                className="w-20 h-20 mx-auto text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-xl font-bold text-white mb-2">
                No Submissions Found
              </h3>
              <p className="text-gray-300">
                Try adjusting your search or date range filters
              </p>
              <button
                onClick={clearFilters}
                className="cursor-pointer mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-2xl rounded-2xl border border-white/30 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in-up">
            <div className="sticky top-0 bg-linear-to-r from-blue-600 to-blue-800 px-6 py-4 flex justify-between items-center border-b border-white/20">
              <h3 className="text-xl font-bold text-white">Request Details</h3>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="cursor-pointer text-white hover:text-gray-200 transition-colors duration-300 hover:rotate-90"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-blue-300 text-sm font-semibold mb-1">
                  Name
                </label>
                <p className="text-white text-lg">
                  {selectedSubmission.name || "N/A"}
                </p>
              </div>
              <div>
                <label className="block text-blue-300 text-sm font-semibold mb-1">
                  Phone
                </label>
                <a
                  href={`tel:${selectedSubmission.phone}`}
                  className="text-white text-lg hover:text-blue-300"
                >
                  {selectedSubmission.phone || "N/A"}
                </a>
              </div>
              <div>
                <label className="block text-blue-300 text-sm font-semibold mb-1">
                  Email
                </label>
                <a
                  href={`mailto:${selectedSubmission.email}`}
                  className="text-white text-lg hover:text-blue-300 break-all"
                >
                  {selectedSubmission.email || "N/A"}
                </a>
              </div>
              <div>
                <label className="block text-blue-300 text-sm font-semibold mb-1">
                  Scheduled Date
                </label>
                <p className="text-white text-lg">
                  {formatDate(
                    selectedSubmission.scheduledDate || selectedSubmission.date,
                  )}
                </p>
              </div>
              <div>
                <label className="block text-blue-300 text-sm font-semibold mb-1">
                  Submitted
                </label>
                <p className="text-white text-lg">
                  {getTimeAgo(selectedSubmission.createdAt)}
                </p>
              </div>
              <div>
                <label className="block text-blue-300 text-sm font-semibold mb-1">
                  Full Message
                </label>
                <div className="bg-white/5 rounded-lg p-4 border border-white/20">
                  <p className="text-gray-200 text-base whitespace-pre-wrap">
                    {selectedSubmission.message || "No message"}
                  </p>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-white/5 border-t border-white/20 flex justify-end gap-3">
              <button
                onClick={() =>
                  (window.location.href = `mailto:${selectedSubmission.email}`)
                }
                className="cursor-pointer px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
              >
                Reply via Email
              </button>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="cursor-pointer px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Dashboard;
