import React, { useEffect, useState } from "react";
import axios from "axios";
import { BeatLoader } from "react-spinners";
import Swal from "sweetalert2";
import {
  FaChevronDown,
  FaChevronUp,
  FaUsers,
  FaMoneyBillWave,
  FaReceipt,
  FaTrash,
  FaSearch,
  FaDownload,
  FaCalendarAlt,
  FaFilePdf,
  FaUserFriends,
  FaUserTie,
  FaStar,
  FaBlackTie
} from "react-icons/fa";
import Layout from "../../components/Layout";
import API_BASE_URL from "../../config";

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchReports = async (page = 1) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `${API_BASE_URL}/daily-reports?page=${page}&per_page=5`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setReports(res.data.data);
      setFilteredReports(res.data.data);
      setCurrentPage(res.data.current_page);
      setLastPage(res.data.last_page);
    } catch (err) {
      console.error(err.response || err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // Search filter
  useEffect(() => {
    if (!searchTerm) {
      setFilteredReports(reports);
    } else {
      setFilteredReports(
        reports.filter((report) =>
          report.match_name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [searchTerm, reports]);

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= lastPage) {
      fetchReports(page);
    }
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const token = localStorage.getItem("token");
          await axios.delete(`${API_BASE_URL}/daily-reports/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });

          Swal.fire("Deleted!", "The report has been deleted.", "success");
          fetchReports(currentPage);
        } catch (err) {
          console.error(err);
          Swal.fire("Error!", "Failed to delete the report.", "error");
        }
      }
    });
  };

  const handleDownloadServer = async (id, match_name, report_date) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `${API_BASE_URL}/daily-reports/${id}/download`,
        { responseType: "blob", headers: { Authorization: `Bearer ${token}` } }
      );

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `${match_name}_${new Date(report_date).toLocaleDateString()}.pdf`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error(err);
      Swal.fire("Error!", "Failed to download the report.", "error");
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <div className="text-center">
            <BeatLoader color="#3B82F6" size={12} />
            <p className="mt-3 text-sm text-gray-600">Loading reports...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen p-4 sm:p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Section - Smaller */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 mb-5 hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-50">
                  <FaReceipt className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Daily Reports</h1>
                  <p className="text-sm text-gray-600 mt-0.5">View and manage all match reports</p>
                </div>
              </div>

              {/* Search Input - Smaller */}
              <div className="relative w-full sm:w-64">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSearch className="text-blue-500 text-sm" />
                </div>
                <input
                  type="text"
                  placeholder="Search by match name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/60 hover:bg-white/80 transition-colors duration-200 text-gray-800 placeholder-gray-400 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Stats Summary - Smaller */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
            {/* Total Reports Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-blue-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Total Reports</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">{reports.length}</p>
                </div>
                <div className="p-2 rounded-lg bg-blue-50">
                  <FaReceipt className="h-5 w-5 text-blue-500" />
                </div>
              </div>
            </div>

            {/* This Page Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-green-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">This Page</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">{filteredReports.length}</p>
                </div>
                <div className="p-2 rounded-lg bg-green-50">
                  <FaCalendarAlt className="h-5 w-5 text-green-500" />
                </div>
              </div>
            </div>

            {/* Total Pages Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-3 shadow-sm border-l-4 border-purple-500 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-xs font-medium">Total Pages</p>
                  <p className="text-xl font-bold text-gray-800 mt-0.5">{lastPage}</p>
                </div>
                <div className="p-2 rounded-lg bg-purple-50">
                  <FaFilePdf className="h-5 w-5 text-purple-500" />
                </div>
              </div>
            </div>
          </div>

          {filteredReports.length === 0 ? (
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-10 text-center hover:shadow-md transition-shadow duration-300">
              <div className="text-gray-800 text-base font-medium mb-1.5">
                No reports found
              </div>
              <p className="text-gray-600 text-sm">
                {searchTerm ? "Try adjusting your search criteria" : "No daily reports have been created yet"}
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {filteredReports.map((report) => (
                  <div
                    key={report.id}
                    className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300"
                  >
                    {/* Report Header - Smaller */}
                    <div
                      className="p-4 cursor-pointer border-b border-gray-200 hover:bg-blue-50/20 transition-colors duration-200"
                      onClick={() => toggleExpand(report.id)}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center flex-wrap gap-2 mb-1.5">
                            <h3 className="text-base font-bold text-gray-800">{report.match_name}</h3>
                            <span className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-medium border border-blue-200">
                              {new Date(report.report_date).toLocaleDateString()}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                            <div className="flex items-center gap-1.5">
                              <span className="text-gray-500">Total Income:</span>
                              <span className="font-semibold text-green-600">
                                Tsh {report.total_income.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-gray-500">Remaining Balance:</span>
                              <span className={`font-semibold ${report.remaining_balance < 0 ? "text-red-600" : "text-green-600"}`}>
                                Tsh {report.remaining_balance.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-gray-500">Report Date:</span>
                              <span className="font-medium text-gray-700">
                                {new Date(report.report_date).toLocaleString()}
                              </span>
                            </div>
                          </div>

                          {/* Uploaded by badge - Smaller */}
                          <div className="mt-2 flex items-center gap-1.5">
                            <span className="text-[10px] text-gray-400">Uploaded by:</span>
                            <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-blue-200">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-2.5 w-2.5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                              </svg>
                              {report.uploaded_by_name || "Unknown"}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {/* Download Button - Smaller */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownloadServer(
                                report.id,
                                report.match_name,
                                report.report_date
                              );
                            }}
                            className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors duration-200 flex items-center gap-1.5 text-xs font-medium"
                            title="Download PDF"
                          >
                            <FaDownload size={12} />
                            PDF
                          </button>

                          {/* Delete Button - Smaller */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(report.id);
                            }}
                            className="bg-red-50 text-red-600 p-1.5 rounded-lg hover:bg-red-100 transition-colors duration-200"
                            title="Delete report"
                          >
                            <FaTrash size={12} />
                          </button>

                          {/* Expand/Collapse */}
                          <div className="text-blue-500 transform transition-transform duration-200">
                            {expanded === report.id ? (
                              <FaChevronUp size={14} />
                            ) : (
                              <FaChevronDown size={14} />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Details - Smaller */}
                    {expanded === report.id && (
                      <div className="p-4 space-y-4 bg-gray-50/50">
                        {/* Attendance Section - Smaller */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-lg shadow-sm border-l-4 border-purple-500 p-4">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="p-1.5 rounded-lg bg-purple-50">
                              <FaUsers className="h-4 w-4 text-purple-500" />
                            </div>
                            <h4 className="text-sm font-semibold text-gray-700">Attendance Details</h4>
                          </div>
                          {report.attendances ? (
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {[
                                { label: "Main Hall People", value: report.attendances.main_hall_people || 0, icon: <FaUserFriends className="text-purple-500 text-xs" /> },
                                { label: "Main Hall Staff", value: report.attendances.main_hall_staff || 0, icon: <FaUserTie className="text-purple-500 text-xs" /> },
                                { label: "VIP Hall People", value: report.attendances.vip_hall_people || 0, icon: <FaStar className="text-purple-500 text-xs" /> },
                                { label: "VIP Hall Staff", value: report.attendances.vip_hall_staff || 0, icon: <FaBlackTie className="text-purple-500 text-xs" /> },
                              ].map((item, index) => (
                                <div key={index} className="bg-white/60 p-2.5 rounded-lg border border-gray-200 text-center">
                                  <div className="text-base mb-0.5">{item.icon}</div>
                                  <div className="text-[10px] text-gray-500 mb-0.5">{item.label}</div>
                                  <div className="text-base font-bold text-gray-800">{item.value}</div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-gray-500 text-xs text-center py-3">No attendance data available</p>
                          )}
                        </div>

                        {/* Expenses Section - Smaller */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-lg shadow-sm border-l-4 border-red-500 p-4">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="p-1.5 rounded-lg bg-red-50">
                              <FaMoneyBillWave className="h-4 w-4 text-red-500" />
                            </div>
                            <h4 className="text-sm font-semibold text-gray-700">Expenses</h4>
                          </div>
                          {report.expenses?.length > 0 ? (
                            <div className="space-y-2">
                              {report.expenses.map((exp, idx) => (
                                <div
                                  key={idx}
                                  className="flex justify-between items-center p-2.5 bg-white/60 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow duration-200"
                                >
                                  <span className="font-medium text-gray-700 text-sm">{exp.title}</span>
                                  <span className="text-red-600 font-bold text-sm">
                                    Tsh {exp.amount.toLocaleString()}
                                  </span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-gray-500 text-xs text-center py-3">No expenses recorded</p>
                          )}
                        </div>

                        {/* Revenue Share Section - Smaller */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-lg shadow-sm border-l-4 border-green-500 p-4">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="p-1.5 rounded-lg bg-green-50">
                              <FaMoneyBillWave className="h-4 w-4 text-green-500" />
                            </div>
                            <h4 className="text-sm font-semibold text-gray-700">Revenue Share Distribution</h4>
                          </div>
                          {report.revenueShares?.length > 0 ? (
                            <div className="grid sm:grid-cols-2 gap-2">
                              {report.revenueShares.map((share, idx) => (
                                <div
                                  key={idx}
                                  className="bg-white/60 p-2.5 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow duration-200"
                                >
                                  <div className="flex justify-between items-start mb-1.5">
                                    <div>
                                      <div className="font-semibold text-gray-800 text-sm">
                                        {share.user?.name || `User ${share.user_id}`}
                                      </div>
                                      <div className="text-xs text-gray-500">{share.percentage}% share</div>
                                    </div>
                                    <div className={`text-sm font-bold ${share.amount < 0 ? "text-red-600" : "text-green-600"}`}>
                                      Tsh {share.amount.toLocaleString()}
                                    </div>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                                    <div
                                      className="bg-green-500 h-1.5 rounded-full"
                                      style={{ width: `${share.percentage}%` }}
                                    ></div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-gray-500 text-xs text-center py-3">No revenue shares available</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Pagination - Smaller */}
              <div className="flex justify-center items-center gap-3 mt-6">
                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm shadow-sm hover:shadow-md"
                  disabled={currentPage === 1}
                  onClick={() => goToPage(currentPage - 1)}
                >
                  Previous
                </button>

                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-sm border border-gray-200">
                  <span className="font-medium text-gray-700 text-sm">
                    Page {currentPage} of {lastPage}
                  </span>
                </div>

                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm shadow-sm hover:shadow-md"
                  disabled={currentPage === lastPage}
                  onClick={() => goToPage(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}