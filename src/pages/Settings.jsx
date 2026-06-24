import React, { useState } from "react";
import Layout from "../components/Layout";
import { useTranslation } from "react-i18next";
import { FaSlidersH, FaGlobe, FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";
import Breadcrumbs from "./Breadcrumbs";

export default function Settings() {
  const { t, i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState(i18n.language || "sw");

  const handleLanguageChange = (lang) => {
    setCurrentLang(lang);
    i18n.changeLanguage(lang);
    localStorage.setItem("language", lang);
    toast.success(t("Preferences saved"));
  };

  return (
    <Layout>
      <div className="min-h-screen p-4 sm:p-6">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumbs */}
          <div className="mb-4">
            <Breadcrumbs />
          </div>

          {/* Header Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 mb-5 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-xl">
                <FaSlidersH className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                  {t("System Settings")}
                </h1>
                <p className="text-sm text-gray-600 mt-0.5">
                  {t("Adjust preferences")}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-300">
            <h3 className="text-base font-semibold text-gray-800 mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
              <FaGlobe className="text-blue-600 text-sm" />
              {t("Language")} (Lugha)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              {/* Swahili Card */}
              <button
                type="button"
                onClick={() => handleLanguageChange("sw")}
                className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-250 cursor-pointer ${
                  currentLang === "sw"
                    ? "border-blue-600 bg-blue-50/50 shadow-sm"
                    : "border-gray-200 hover:border-blue-300 hover:bg-gray-50/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🇹🇿</span>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Kiswahili</p>
                    <p className="text-xs text-gray-500">Mswahili (Swahili)</p>
                  </div>
                </div>
                {currentLang === "sw" && (
                  <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-white">
                    <FaCheck className="w-2.5 h-2.5" />
                  </div>
                )}
              </button>

              {/* English Card */}
              <button
                type="button"
                onClick={() => handleLanguageChange("en")}
                className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-250 cursor-pointer ${
                  currentLang === "en"
                    ? "border-blue-600 bg-blue-50/50 shadow-sm"
                    : "border-gray-200 hover:border-blue-300 hover:bg-gray-50/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🇬🇧</span>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">English</p>
                    <p className="text-xs text-gray-500">Kingereza (English)</p>
                  </div>
                </div>
                {currentLang === "en" && (
                  <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-white">
                    <FaCheck className="w-2.5 h-2.5" />
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
