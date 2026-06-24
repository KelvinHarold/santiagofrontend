import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import axios from "axios";
import { FaPlus, FaTrash, FaUsers, FaMoneyBillWave, FaClipboardList, FaFutbol, FaDollarSign, FaCalculator, FaUserFriends, FaUserTie, FaStar, FaBlackTie } from "react-icons/fa";
import Swal from "sweetalert2";
import API_BASE_URL from "../../config";

export default function DailyReportForm() {
  const [matchName, setMatchName] = useState("");
  const [totalIncome, setTotalIncome] = useState("");
  const [attendances, setAttendances] = useState({
    main_hall_people: "",
    main_hall_staff: "",
    vip_hall_people: "",
    vip_hall_staff: "",
  });
  const [expenses, setExpenses] = useState([{ title: "", amount: "" }]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [remainingBalance, setRemainingBalance] = useState(0);
  const [loading, setLoading] = useState(false);

  // Fetch revenue members and expense categories
  useEffect(() => {
    const token = localStorage.getItem("token");
    const fetchRevenueMembers = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/revenue-members`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data);
      } catch (err) {
        console.error(err.response || err);
      }
    };
    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/expense-categories`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCategories(res.data);
      } catch (err) {
        console.error(err.response || err);
      }
    };
    fetchRevenueMembers();
    fetchCategories();
  }, []);

  // Calculate remaining balance
  useEffect(() => {
    const totalExp = expenses.reduce(
      (sum, exp) => sum + Number(exp.amount || 0),
      0
    );
    setRemainingBalance(Number(totalIncome || 0) - totalExp);
  }, [totalIncome, expenses]);

  // Handlers
  const handleAttendanceChange = (e) => {
    const { name, value } = e.target;
    if (/^\d*$/.test(value)) {
      setAttendances((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleExpenseChange = (index, field, value) => {
    if (field === "amount" && !/^\d*$/.test(value)) return;
    const newExpenses = [...expenses];
    newExpenses[index][field] = value;
    setExpenses(newExpenses);
  };

  const addExpense = () => setExpenses([...expenses, { title: "", amount: "" }]);
  const removeExpense = (index) => setExpenses(expenses.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${API_BASE_URL}/daily-reports`,
        {
          match_name: matchName,
          total_income: Number(totalIncome),
          attendances: {
            main_hall_people: Number(attendances.main_hall_people),
            main_hall_staff: Number(attendances.main_hall_staff),
            vip_hall_people: Number(attendances.vip_hall_people),
            vip_hall_staff: Number(attendances.vip_hall_staff),
          },
          expenses: expenses.map((e) => ({
            title: e.title,
            amount: Number(e.amount),
          })),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      Swal.fire({
        icon: "success",
        title: "Saved!",
        text: "Daily report recorded successfully!",
        confirmButtonColor: "#2563EB",
      });

      // Reset form
      setMatchName("");
      setTotalIncome("");
      setAttendances({
        main_hall_people: "",
        main_hall_staff: "",
        vip_hall_people: "",
        vip_hall_staff: "",
      });
      setExpenses([{ title: "", amount: "" }]);
    } catch (err) {
      console.error(err.response || err);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to save daily report",
        confirmButtonColor: "#DC2626",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen p-4 sm:p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Section - Smaller */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 mb-5 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-50">
                <FaClipboardList className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Daily Match Report</h1>
                <p className="text-sm text-gray-600 mt-0.5">Record daily match income, expenses, and attendance</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Match Name & Income - Smaller */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Match Information Card */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border-l-4 border-blue-500 p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <FaFutbol className="h-4 w-4 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Match Information</h3>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Match Name</label>
                  <input
                    type="text"
                    value={matchName}
                    onChange={(e) => setMatchName(e.target.value)}
                    className="w-full border border-gray-200 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/60 hover:bg-white/80 transition-colors duration-200 text-gray-800 placeholder-gray-400 text-sm"
                    placeholder="Enter match name"
                    required
                  />
                </div>
              </div>

              {/* Income Details Card */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border-l-4 border-green-500 p-4 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-green-50">
                    <FaDollarSign className="h-4 w-4 text-green-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-700">Income Details</h3>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Total Income</label>
                  <input
                    type="text"
                    value={totalIncome}
                    onChange={(e) => {
                      if (/^\d*$/.test(e.target.value)) setTotalIncome(e.target.value);
                    }}
                    className="w-full border border-gray-200 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white/60 hover:bg-white/80 transition-colors duration-200 text-gray-800 placeholder-gray-400 text-sm"
                    placeholder="Enter total income"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Attendance Card - Smaller */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border-l-4 border-purple-500 p-4 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-lg bg-purple-50">
                  <FaUsers className="h-4 w-4 text-purple-500" />
                </div>
                <h3 className="text-sm font-semibold text-gray-700">Attendance Count</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { label: "Main Hall People", name: "main_hall_people", icon: <FaUserFriends className="text-purple-500 text-xs" /> },
                  { label: "Main Hall Staff", name: "main_hall_staff", icon: <FaUserTie className="text-purple-500 text-xs" /> },
                  { label: "VIP Hall People", name: "vip_hall_people", icon: <FaStar className="text-purple-500 text-xs" /> },
                  { label: "VIP Hall Staff", name: "vip_hall_staff", icon: <FaBlackTie className="text-purple-500 text-xs" /> },
                ].map((field) => (
                  <div key={field.name} className="space-y-1.5">
                    <label className="block text-xs font-medium text-gray-600 flex items-center gap-1.5">
                      {field.icon}
                      {field.label}
                    </label>
                    <input
                      type="text"
                      name={field.name}
                      value={attendances[field.name]}
                      onChange={handleAttendanceChange}
                      className="w-full border border-gray-200 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/60 hover:bg-white/80 transition-colors duration-200 text-gray-800 placeholder-gray-400 text-sm"
                      placeholder="Enter number"
                      required
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Expenses Card - Smaller */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border-l-4 border-red-500 p-4 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-lg bg-red-50">
                  <FaMoneyBillWave className="h-4 w-4 text-red-500" />
                </div>
                <h3 className="text-sm font-semibold text-gray-700">Expenses</h3>
              </div>
              <div className="space-y-3">
                {expenses.map((exp, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3 bg-white/60 rounded-lg border border-gray-200"
                  >
                    <div className="flex-1 w-full">
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Expense Title</label>
                      <select
                        value={exp.title}
                        onChange={(e) => handleExpenseChange(index, "title", e.target.value)}
                        className="w-full border border-gray-200 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white/60 text-gray-800 text-sm"
                        required
                      >
                        <option value="">-- Chagua Matumizi --</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.name}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="w-full sm:w-28">
                      <label className="block text-xs font-medium text-gray-600 mb-1.5">Amount</label>
                      <input
                        type="text"
                        placeholder="Amount"
                        value={exp.amount}
                        onChange={(e) => handleExpenseChange(index, "amount", e.target.value)}
                        className="w-full border border-gray-200 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white/60 text-gray-800 placeholder-gray-400 text-sm"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeExpense(index)}
                      className="bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors duration-200 flex items-center gap-1.5 text-sm sm:mt-0 mt-1.5"
                    >
                      <FaTrash size={12} />
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addExpense}
                  className="bg-green-50 text-green-600 px-4 py-2 rounded-lg hover:bg-green-100 transition-colors duration-200 flex items-center gap-2 text-sm hover:shadow-sm"
                >
                  <FaPlus size={12} />
                  Add Expense Item
                </button>
              </div>
            </div>

            {/* Revenue Share Preview Card - Smaller */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border-l-4 border-indigo-500 p-4 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-lg bg-indigo-50">
                  <FaCalculator className="h-4 w-4 text-indigo-500" />
                </div>
                <h3 className="text-sm font-semibold text-gray-700">Revenue Share Preview</h3>
              </div>
              
              {/* Balance Summary - Smaller */}
              <div className={`mb-4 p-3 rounded-lg border ${
                remainingBalance >= 0 
                  ? "bg-green-50 border-green-200 text-green-700" 
                  : "bg-red-50 border-red-200 text-red-700"
              }`}>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-gray-700">Remaining Balance:</span>
                  <span className="text-base font-bold text-gray-800">Tsh {remainingBalance.toLocaleString()}</span>
                </div>
              </div>

              {/* User Shares - Smaller */}
              <div className="grid sm:grid-cols-2 gap-2">
                {users.filter(u => u.revenue_percentage > 0).map((user) => {
                  const amount = ((user.revenue_percentage / 100) * remainingBalance).toFixed(2);
                  return (
                    <div
                      key={user.id}
                      className="bg-white/60 p-2.5 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow duration-200"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium text-gray-800 text-sm">{user.name}</div>
                          <div className="text-xs text-gray-500">{user.revenue_percentage}% share</div>
                        </div>
                        <div className={`text-sm font-bold ${
                          amount < 0 ? "text-red-600" : "text-green-600"
                        }`}>
                          Tsh {Number(amount).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Submit Button - Smaller */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none font-semibold text-sm flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    Saving Report...
                  </>
                ) : (
                  <>
                    <FaClipboardList className="text-sm" />
                    Submit Daily Report
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}