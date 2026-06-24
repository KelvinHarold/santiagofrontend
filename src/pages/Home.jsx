import React, { useMemo } from "react";
import Layout from "../components/Layout";
import { FaUsers, FaMoneyBillWave, FaBuilding, FaArrowUp, FaChartLine } from "react-icons/fa";
import { BeatLoader } from "react-spinners";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import api from "../api";
import "chart.js/auto";
import { Line } from "react-chartjs-2";

export default function Home() {
  const { t } = useTranslation();

  const { data: usersData, isLoading: loadingUsers } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await api.get('/users');
      return res.data;
    }
  });

  const { data: reportsRes, isLoading: loadingReports } = useQuery({
    queryKey: ['daily-reports-summary'],
    queryFn: async () => {
      const res = await api.get('/daily-reports?per_page=10');
      return res.data;
    }
  });

  const isLoading = loadingUsers || loadingReports;

  const totalUsers = usersData ? usersData.length : 0;
  const reports = reportsRes ? reportsRes.data : [];

  const totalIncome = reports.reduce((sum, r) => sum + Number(r.total_income || 0), 0);
  const totalExpenses = reports.reduce((sum, r) => {
    const reportExp = r.expenses?.reduce((s, e) => s + Number(e.amount || 0), 0) || 0;
    return sum + reportExp;
  }, 0);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen bg-white">
          <BeatLoader color="#3B82F6" size={12} />
        </div>
      </Layout>
    );
  }

  const sortedReports = [...reports].sort((a, b) => new Date(a.report_date) - new Date(b.report_date));

  const chartData = sortedReports.map(r => ({
    label: new Date(r.report_date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    income: Number(r.total_income || 0),
    expenses: r.expenses?.reduce((sum, e) => sum + Number(e.amount || 0), 0) || 0
  }));

  const data = {
    labels: chartData.map((d) => d.label),
    datasets: [
      {
        label: t("Income"),
        data: chartData.map((d) => d.income),
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59, 130, 246, 0.08)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 5,
        borderWidth: 2,
      },
      {
        label: t("Outcome"),
        data: chartData.map((d) => d.expenses),
        borderColor: "#1E3A8A",
        backgroundColor: "rgba(30, 58, 138, 0.04)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 5,
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 800,
      easing: 'easeInOutQuart'
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `Tsh ${context.raw.toLocaleString()}`,
        },
      },
    },
    scales: {
      y: {
        ticks: {
          callback: (value) => `Tsh ${value.toLocaleString()}`,
          color: "#000000",
          font: { size: 10 },
        },
        grid: { color: "#e5e7eb" },
      },
      x: {
        ticks: { 
          color: "#000000",
          font: { size: 10 },
        },
        grid: { display: false },
      },
    },
  };

  return (
    <Layout>
      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 min-h-screen">
        {/* Header Section - Reduced size */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">{t("Business Summary")}</h1>
            <p className="text-sm text-gray-600 mt-1">{t("Welcome Business Summary")}</p>
          </div>
          <div className="flex items-center space-x-2 mt-3 sm:mt-0 bg-white px-3 py-1.5 rounded-lg shadow-sm">
            <FaChartLine className="h-4 w-4 text-blue-600" />
            <span className="text-xs font-medium text-gray-700">{t("Real-time Info")}</span>
          </div>
        </div>

        {/* Cards Section - Smaller and smoother */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Blue Card */}
          <div className="bg-blue-50/80 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-800 font-semibold text-xs uppercase tracking-wider mb-1">{t("Total Users")}</p>
                <h3 className="text-2xl font-bold text-blue-900">{totalUsers}</h3>
                <p className="text-blue-700 text-xs mt-1.5 flex items-center">
                  <FaArrowUp className="mr-1 text-blue-600 text-xs" /> {t("Active Users")}
                </p>
              </div>
              <div className="p-3 bg-blue-200/50 rounded-full">
                <FaUsers className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          {/* Green Card */}
          <div className="bg-green-50/80 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-800 font-semibold text-xs uppercase tracking-wider mb-1">{t("Total Expenses")}</p>
                <h3 className="text-2xl font-bold text-green-900">
                  Tsh {totalExpenses.toLocaleString()}
                </h3>
                <p className="text-green-700 text-xs mt-1.5 flex items-center">
                  <FaArrowUp className="mr-1 text-green-600 text-xs" /> {t("Operating Expenses")}
                </p>
              </div>
              <div className="p-3 bg-green-200/50 rounded-full">
                <FaMoneyBillWave className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          {/* Yellow Card */}
          <div className="bg-yellow-50/80 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-800 font-semibold text-xs uppercase tracking-wider mb-1">{t("Office Revenue")}</p>
                <h3 className="text-2xl font-bold text-yellow-900">
                  Tsh {totalIncome.toLocaleString()}
                </h3>
                <p className="text-yellow-700 text-xs mt-1.5 flex items-center">
                  <FaArrowUp className="mr-1 text-yellow-600 text-xs" /> {t("Total Income")}
                </p>
              </div>
              <div className="p-3 bg-yellow-200/50 rounded-full">
                <FaBuilding className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Chart Section - Smaller and smoother */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mt-6 hover:shadow-md transition-shadow duration-300">
          <div className="p-4 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {t("Daily Financial Overview")}
                </h2>
                <p className="text-xs text-gray-600 mt-0.5">
                  {t("Expenses vs Revenue")}
                </p>
              </div>

              {/* Legend - Smaller */}
              <div className="flex flex-wrap gap-3 mt-3 sm:mt-0">
                <div className="flex items-center bg-blue-50 px-2.5 py-1.5 rounded-lg">
                  <div className="w-2.5 h-2.5 bg-blue-500 rounded-full mr-1.5"></div>
                  <span className="text-xs font-medium text-gray-700">{t("Income")}</span>
                </div>
                <div className="flex items-center bg-indigo-50 px-2.5 py-1.5 rounded-lg">
                  <div className="w-2.5 h-2.5 bg-indigo-900 rounded-full mr-1.5"></div>
                  <span className="text-xs font-medium text-gray-700">{t("Outcome")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Responsive Chart Container - Smaller */}
          <div className="p-4">
            <div className="relative w-full" style={{ minHeight: "320px" }}>
              <Line data={data} options={options} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}