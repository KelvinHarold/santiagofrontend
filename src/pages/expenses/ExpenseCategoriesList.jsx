import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import axios from "axios";
import { FaEdit, FaTrash, FaPlus, FaMoneyBillWave, FaSearch, FaSave, FaTimes } from "react-icons/fa";
import { BeatLoader } from "react-spinners";
import Breadcrumbs from "../Breadcrumbs";
import API_BASE_URL from "../../config";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

export default function ExpenseCategoriesList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const token = localStorage.getItem("token");

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/expense-categories`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories:", err);
      toast.error("Failed to load expense categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [token]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    setSubmitting(true);
    try {
      const res = await axios.post(
        `${API_BASE_URL}/expense-categories`,
        { name: newCategoryName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCategories((prev) => [...prev, res.data.category].sort((a, b) => a.name.localeCompare(b.name)));
      setNewCategoryName("");
      toast.success("Aina ya matumizi imeongezwa!");
    } catch (err) {
      console.error("Error creating category:", err);
      toast.error(err.response?.data?.message || "Imefeli kuongeza aina ya matumizi.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (id) => {
    if (!editingName.trim()) return;

    try {
      const res = await axios.put(
        `${API_BASE_URL}/expense-categories/${id}`,
        { name: editingName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCategories((prev) =>
        prev
          .map((cat) => (cat.id === id ? res.data.category : cat))
          .sort((a, b) => a.name.localeCompare(b.name))
      );
      setEditingId(null);
      setEditingName("");
      toast.success("Imebadilishwa kikamilifu!");
    } catch (err) {
      console.error("Error updating category:", err);
      toast.error(err.response?.data?.message || "Imefeli kubadili aina ya matumizi.");
    }
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Je, una uhakika?",
      text: "Kitendo hiki hakiwezi kubatilishwa!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ndiyo, futa!",
      cancelButtonText: "Ghairi",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`${API_BASE_URL}/expense-categories/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setCategories(categories.filter((cat) => cat.id !== id));
          Swal.fire("Imefutwa!", "Aina ya matumizi imefutwa kikamilifu.", "success");
        } catch (err) {
          console.error("Error deleting category:", err);
          Swal.fire("Imefeli!", "Imefeli kufuta aina ya matumizi.", "error");
        }
      }
    });
  };

  const startEditing = (category) => {
    setEditingId(category.id);
    setEditingName(category.name);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingName("");
  };

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <div className="text-center">
            <BeatLoader color="#3B82F6" size={12} />
            <p className="mt-3 text-sm text-gray-600">Inapakia aina za matumizi...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen p-4 sm:p-6">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumbs - Smaller */}
          <div className="mb-4">
            <Breadcrumbs />
          </div>

          {/* Header Section - Smaller */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 mb-5 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-50">
                <FaMoneyBillWave className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Aina za Matumizi (Expenses)</h1>
                <p className="text-sm text-gray-600 mt-0.5">Sanidi na udhibiti orodha ya matumizi yanayoruhusiwa kwenye mfumo</p>
              </div>
            </div>
          </div>

          {/* Add Category Section & Search - Smaller */}
          <div className="grid sm:grid-cols-2 gap-4 mb-5">
            {/* Quick Add Form - Smaller */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-300">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Ongeza Aina Mpya</h3>
              <form onSubmit={handleCreate} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Mf. Umeme, Maji, Mafuta..."
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/60 hover:bg-white/80 text-gray-800 placeholder-gray-400 text-sm transition-all duration-200"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  required
                  disabled={submitting}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md font-semibold flex items-center justify-center disabled:opacity-50 text-sm"
                >
                  {submitting ? <BeatLoader color="#fff" size={6} /> : <FaPlus className="text-xs" />}
                </button>
              </form>
            </div>

            {/* Search - Smaller */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 p-4 flex flex-col justify-center hover:shadow-md transition-shadow duration-300">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Tafuta Matumizi</h3>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSearch className="text-blue-500 text-sm" />
                </div>
                <input
                  type="text"
                  placeholder="Tafuta kwa jina..."
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/60 hover:bg-white/80 transition-colors duration-200 text-gray-800 placeholder-gray-400 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Categories List Table - Smaller */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50/80">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Jina la Matumizi
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider w-36">
                      Vitendo
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((category) => (
                      <tr
                        key={category.id}
                        className="hover:bg-blue-50/30 transition-colors duration-150"
                      >
                        <td className="px-4 py-3 whitespace-nowrap">
                          {editingId === category.id ? (
                            <input
                              type="text"
                              value={editingName}
                              onChange={(e) => setEditingName(e.target.value)}
                              className="border border-gray-300 px-2.5 py-1.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 w-full max-w-sm bg-white text-sm"
                              autoFocus
                            />
                          ) : (
                            <div className="flex items-center gap-2.5">
                              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                              <span className="text-sm font-medium text-gray-800">{category.name}</span>
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-right">
                          {editingId === category.id ? (
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => handleUpdate(category.id)}
                                className="bg-green-50 text-green-600 px-2.5 py-1.5 rounded-lg hover:bg-green-100 transition-all duration-200 hover:text-green-800 flex items-center gap-1.5 text-xs font-medium"
                              >
                                <FaSave size={12} />
                                Hifadhi
                              </button>
                              <button
                                onClick={cancelEditing}
                                className="bg-gray-50 text-gray-600 px-2.5 py-1.5 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:text-gray-800 flex items-center gap-1.5 text-xs font-medium"
                              >
                                <FaTimes size={12} />
                                Ghairi
                              </button>
                            </div>
                          ) : (
                            <div className="flex justify-end gap-1.5">
                              <button
                                onClick={() => startEditing(category)}
                                className="bg-blue-50 text-blue-600 px-2.5 py-1.5 rounded-lg hover:bg-blue-100 transition-all duration-200 hover:text-blue-800 flex items-center gap-1.5 text-xs font-medium"
                              >
                                <FaEdit size={12} />
                                Badili
                              </button>
                              <button
                                onClick={() => handleDelete(category.id)}
                                className="bg-red-50 text-red-600 px-2.5 py-1.5 rounded-lg hover:bg-red-100 transition-all duration-200 hover:text-red-800 flex items-center gap-1.5 text-xs font-medium"
                              >
                                <FaTrash size={12} />
                                Futa
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2" className="px-4 py-10 text-center">
                        <div className="text-gray-800 text-base font-medium">
                          Hakuna aina za matumizi zilizopatikana
                        </div>
                        <p className="text-gray-600 text-sm mt-1">
                          {searchTerm ? "Jaribu kubadili utafutaji wako" : "Anza kwa kuongeza aina ya matumizi"}
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer Info - Smaller */}
          <div className="mt-4 text-center text-gray-600 text-xs">
            Jumla ya aina {filteredCategories.length} kati ya {categories.length}
          </div>
        </div>
      </div>
    </Layout>
  );
}