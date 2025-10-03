import React, { useEffect, useState, useMemo } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiEdit,
  FiTrash2,
  FiChevronUp,
  FiChevronDown,
  FiX,
  FiPlus,
} from "react-icons/fi";
import debounce from "lodash/debounce";
import SideBar from "../components/layout/SideBar";


// Updated API base URL to match backend port
const API_BASE_URL = "http://localhost:5002/api/users";

const AvailableDates = () => {
  const [state, setState] = useState({
    dates: [],
    loading: true,
    error: null,
    deleteError: null,
    sortConfig: { key: "id", direction: "descending" },
    searchTerm: "",
    pagination: { rowsPerPage: 10, currentPage: 1 },
    isModalOpen: false,
    isCreateMode: false,
    currentDate: null,
    isSuccessModalOpen: false,
    isDeleteModalOpen: false,
    dateToDelete: null,
    isSubmitting: false,
    isDeleting: false,
    successMessage: "",
  });

  const validationSchema = Yup.object().shape({
    date: Yup.date()
      .required("Date is required")
      .min(new Date(new Date().setHours(0, 0, 0, 0)), "Date cannot be in the past"),
    is_available: Yup.boolean().required("Availability is required"),
  });

  const updateState = (updates) =>
    setState((prev) => ({ ...prev, ...updates }));

  useEffect(() => {
    if (state.isModalOpen || state.isDeleteModalOpen || state.isSuccessModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [state.isModalOpen, state.isDeleteModalOpen, state.isSuccessModalOpen]);



const formatDate = (dateString) => {
  if (!dateString) return "-";
  try {
    return format(new Date(dateString), "dd/MM/yyyy");
  } catch (error) {
    console.error("Error formatting date:", error);
    return "-";
  }
};

// Usage example in your component
const formattedDate = formatDate("2025-09-23T18:30:00.000Z"); // Outputs "23/09/2025"
  

  const fetchData = async () => {
    updateState({ loading: true, error: null });
    try {
      console.log(`Fetching data from ${API_BASE_URL}/available-dates`); // Debugging
      const res = await axios.get(`${API_BASE_URL}/available-dates`);
      console.log("Fetch response:", res.data); // Debugging
      const normalizedDates = Array.isArray(res.data)
        ? res.data.map((date) => ({
            id: date.id,
            date: date.date,
            formattedDate: formatDate(date.date), // Add formatted date
            is_available: date.is_available,
          }))
        : [];
      updateState({
        dates: normalizedDates,
        loading: false,
        error: null,
      });
    } catch (err) {
      console.error(
        "Fetch error:",
        err.response?.status,
        err.response?.data || err.message
      );
      updateState({
        error: err.response?.data?.error || "Failed to fetch dates",
        loading: false,
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const debouncedSearch = useMemo(
    () =>
      debounce((value) => {
        updateState({
          searchTerm: value,
          pagination: { ...state.pagination, currentPage: 1 },
        });
      }, 300),
    [state.pagination]
  );

  const handleSubmit = async (values, { resetForm }) => {
    if (state.isSubmitting) return;
    updateState({ isSubmitting: true, error: null });

    const payload = {
      date: values.date,
      is_available: values.is_available,
    };

    try {
      if (state.isCreateMode) {
        console.log(`POST ${API_BASE_URL}/available-date with payload:`, payload);
        const res = await axios.post(`${API_BASE_URL}/available-date`, payload);
        console.log("POST response:", res.data); // Debugging
        updateState({
          isModalOpen: false,
          isSuccessModalOpen: true,
          successMessage: "Date added successfully!",
          isSubmitting: false,
        });
      } else {
        console.log(
          `PUT ${API_BASE_URL}/available-date/${state.currentDate.id} with payload:`,
          payload
        );
        const res = await axios.put(
          `${API_BASE_URL}/available-date/${state.currentDate.id}`,
          payload
        );
        console.log("PUT response:", res.data); // Debugging
        updateState({
          isModalOpen: false,
          isSuccessModalOpen: true,
          successMessage: "Date updated successfully!",
          isSubmitting: false,
        });
      }
      fetchData();
      resetForm();
      updateState({ currentDate: null, isCreateMode: false });
    } catch (error) {
      console.error(
        "Submit error:",
        error.response?.status,
        error.response?.data || error.message
      );
      updateState({
        isSubmitting: false,
        error: error.response?.data?.error || "Failed to save date",
      });
    }
  };

  const handleDelete = async () => {
    if (state.isDeleting || !state.dateToDelete?.id) return;
    updateState({ isDeleting: true, deleteError: null });

    try {
      console.log(`DELETE ${API_BASE_URL}/available-date/${state.dateToDelete.id}`);
      const res = await axios.delete(
        `${API_BASE_URL}/available-date/${state.dateToDelete.id}`
      );
      console.log("DELETE response:", res.data); // Debugging
      updateState({
        isDeleteModalOpen: false,
        dateToDelete: null,
        isSuccessModalOpen: true,
        successMessage: "Date deleted successfully!",
        isDeleting: false,
      });
      fetchData();
    } catch (error) {
      console.error(
        "Delete error:",
        error.response?.status,
        error.response?.data || error.message
      );
      updateState({
        isDeleteModalOpen: false,
        dateToDelete: null,
        isDeleting: false,
        deleteError: error.response?.data?.error || "Failed to delete date",
      });
    }
  };

  const filteredData = useMemo(() => {
    if (!Array.isArray(state.dates)) return [];
    return state.dates.filter(
      (item) =>
        item &&
        Object.values(item).some(
          (val) =>
            val !== null &&
            String(val).toLowerCase().includes(state.searchTerm.toLowerCase())
        )
    );
  }, [state.dates, state.searchTerm]);

  const sortedData = useMemo(() => {
    let sortableData = [...filteredData];
    if (state.sortConfig.key) {
      sortableData.sort((a, b) => {
        const aValue = a[state.sortConfig.key] || "";
        const bValue = b[state.sortConfig.key] || "";
        return state.sortConfig.direction === "ascending"
          ? aValue.toString().localeCompare(bValue.toString())
          : bValue.toString().localeCompare(aValue.toString());
      });
    }
    return sortableData;
  }, [filteredData, state.sortConfig]);

  const paginatedData = useMemo(() => {
    const startIndex =
      (state.pagination.currentPage - 1) * state.pagination.rowsPerPage;
    return sortedData.slice(
      startIndex,
      startIndex + state.pagination.rowsPerPage
    );
  }, [sortedData, state.pagination]);

  const totalPages = Math.ceil(
    sortedData.length / state.pagination.rowsPerPage
  );

  const columns = [
    { key: "date", label: "Date", width: "w-[150px]" },
    { key: "is_available", label: "Available", width: "w-[100px]" },
  ];

  const requestSort = (key) => {
    updateState({
      sortConfig: {
        key,
        direction:
          state.sortConfig.key === key &&
          state.sortConfig.direction === "ascending"
            ? "descending"
            : "ascending",
      },
      pagination: { ...state.pagination, currentPage: 1 },
    });
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      updateState({ pagination: { ...state.pagination, currentPage: page } });
    }
  };

  const handleRowsPerPageChange = (value) => {
    updateState({
      pagination: { rowsPerPage: Number(value), currentPage: 1 },
    });
  };

  if (state.loading) {
    return (
      <SideBar>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </SideBar>
    );
  }

  return (
    <SideBar>
      <div className="bg-gray-100 min-h-screen">
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold mb-6 text-left text-gray-800">
            Available Dates
          </h1>

          {(state.error || state.deleteError) && (
            <div className="mb-6 max-w-4xl mx-auto">
              <div className="bg-red-50 border-l-4 border-red-500 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg
                      className="h-5 w-5 text-red-500"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Error</h3>
                    <div className="mt-2 text-sm text-red-700">
                      {state.error || state.deleteError}
                    </div>
                  </div>
                  <button
                    onClick={() => updateState({ error: null, deleteError: null })}
                    className="ml-auto text-gray-400 hover:text-gray-600"
                  >
                    <FiX className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 w-full">
            <div className="order-1 w-full md:w-auto flex items-center space-x-2">
              <label
                htmlFor="rowsPerPage"
                className="text-sm text-gray-600 whitespace-nowrap"
              >
                Rows per page:
              </label>
              <select
                id="rowsPerPage"
                className="shadow border rounded w-24 py-2 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={state.pagination.rowsPerPage}
                onChange={(e) => handleRowsPerPageChange(e.target.value)}
              >
                {[10, 25, 50, 100].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div className="order-3 md:order-2 relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400 h-5 w-5" />
              </div>
              <input
                type="text"
                placeholder="Search dates..."
                className="shadow border rounded w-full pl-10 pr-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => debouncedSearch(e.target.value)}
              />
            </div>

            <button
              onClick={() =>
                updateState({
                  isModalOpen: true,
                  isCreateMode: true,
                  currentDate: null,
                })
              }
              className="order-2 md:order-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 flex items-center justify-center gap-2 text-sm w-full md:w-auto min-h-[40px]"
            >
              <FiPlus className="h-5 w-5" /> Add Date
            </button>
          </div>

          <div className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Available Dates List
            </h2>
            <div className="relative w-full">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 table-fixed">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider w-[80px]">
                        ID
                      </th>
                      {columns.map((column) => (
                        <th
                          key={column.key}
                          className={`px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 ${column.width}`}
                          onClick={() => requestSort(column.key)}
                        >
                          <div className="flex items-center justify-between">
                            <span>{column.label}</span>
                            {state.sortConfig.key === column.key &&
                              (state.sortConfig.direction === "ascending" ? (
                                <FiChevronUp className="ml-1 text-gray-700 h-5 w-5" />
                              ) : (
                                <FiChevronDown className="ml-1 text-gray-700 h-5 w-5" />
                              ))}
                          </div>
                        </th>
                      ))}
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider w-[100px]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {paginatedData.length > 0 ? (
                      paginatedData.map((item) => (
                        <tr
                          key={item.id}
                          className="hover:bg-gray-50 transition-colors duration-150 h-12 align-middle"
                        >
                          <td className="px-4 py-3 text-sm text-gray-900 w-[80px] truncate">
                            {item.id || "-"}
                          </td>
                          {columns.map((column) => (
                            <td
                              key={`${item.id}-${column.key}`}
                              className={`px-4 py-3 text-sm text-gray-900 ${column.width}`}
                            >
                              <div
                               className="truncate"
      title={column.key === "date" ? item.formattedDate : item[column.key] !== undefined ? String(item[column.key]) : ""}
    >
      {column.key === "date"
        ? item.formattedDate // Use formatted date
        : column.key === "is_available"
        ? item[column.key]
          ? "Yes"
          : "No"
        : item[column.key] || "-"}
    </div>
  </td>
                          ))}
                          <td className="px-4 py-3 text-sm font-medium w-[100px]">
                            <div className="flex space-x-3">
                              <button
                                onClick={() =>
                                  updateState({
                                    isModalOpen: true,
                                    isCreateMode: false,
                                    currentDate: item,
                                  })
                                }
                                className="text-blue-600 hover:text-blue-800"
                                title="Edit"
                                disabled={!item.id}
                                aria-label={`Edit date ${item.date}`}
                              >
                                <FiEdit className="h-5 w-5" />
                              </button>
                              <button
                                onClick={() =>
                                  updateState({
                                    dateToDelete: item,
                                    isDeleteModalOpen: true,
                                  })
                                }
                                className="text-red-600 hover:text-red-800"
                                title="Delete"
                                disabled={state.isDeleting || !item.id}
                                aria-label={`Delete date ${item.date}`}
                              >
                                <FiTrash2 className="h-5 w-5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={columns.length + 2}
                          className="px-4 py-3 text-center text-sm text-gray-500 h-12"
                        >
                          {state.dates.length === 0
                            ? "No dates available"
                            : "No matching records found"}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            {sortedData.length > 0 && (
              <div className="bg-white px-4 py-3 flex flex-col sm:flex-row items-center justify-between border-t border-gray-200">
                <div className="mb-3 sm:mb-0">
                  <p className="text-sm text-gray-700">
                    Showing{" "}
                    <span className="font-medium">
                      {(state.pagination.currentPage - 1) *
                        state.pagination.rowsPerPage +
                        1}
                    </span>{" "}
                    to{" "}
                    <span className="font-medium">
                      {Math.min(
                        state.pagination.currentPage *
                          state.pagination.rowsPerPage,
                        sortedData.length
                      )}
                    </span>{" "}
                    of <span className="font-medium">{sortedData.length}</span>{" "}
                    results
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => goToPage(state.pagination.currentPage - 1)}
                    disabled={state.pagination.currentPage === 1}
                    className={`px-4 py-2 rounded-md border text-sm font-medium ${
                      state.pagination.currentPage === 1
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    Previous
                  </button>
                  <div className="flex space-x-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (state.pagination.currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (state.pagination.currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = state.pagination.currentPage - 2 + i;
                      }
                      return (
                        <button
                          key={pageNum}
                          onClick={() => goToPage(pageNum)}
                          className={`px-3 py-1 rounded-md text-sm font-medium ${
                            state.pagination.currentPage === pageNum
                              ? "bg-blue-600 text-white"
                              : "hover:bg-gray-100 text-gray-700"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => goToPage(state.pagination.currentPage + 1)}
                    disabled={
                      state.pagination.currentPage === totalPages ||
                      totalPages === 0
                    }
                    className={`px-4 py-2 rounded-md border text-sm font-medium ${
                      state.pagination.currentPage === totalPages ||
                      totalPages === 0
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>

          <AnimatePresence>
            {state.isModalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm"
                role="dialog"
                aria-labelledby="modal-title"
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8"
                >
                  <div className="flex justify-between items-center mb-6">
                    <h3
                      id="modal-title"
                      className="text-xl font-semibold text-gray-800"
                    >
                      {state.isCreateMode ? "Add New Date" : "Edit Date"}
                    </h3>
                    <button
                      onClick={() =>
                        updateState({
                          isModalOpen: false,
                          currentDate: null,
                          isCreateMode: false,
                        })
                      }
                      className="text-gray-400 hover:text-gray-600 transition"
                      aria-label="Close modal"
                    >
                      <FiX className="h-6 w-6" />
                    </button>
                  </div>
                  <Formik
                    initialValues={{
                      date: state.currentDate?.date || "",
                      is_available: state.currentDate?.is_available !== undefined ? state.currentDate.is_available : true,
                    }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                    enableReinitialize
                  >
                    {({ isSubmitting }) => (
                      <Form className="space-y-4">
                        <div>
                          <label
                            htmlFor="date"
                            className="block text-gray-700 text-sm font-bold mb-2"
                          >
                            Date *
                          </label>
                          <Field
                            type="date"
                            name="date"
                            id="date"
                            className="shadow border rounded w-full py-2 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <ErrorMessage
                            name="date"
                            component="p"
                            className="text-red-500 text-xs italic mt-1"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="is_available"
                            className="block text-gray-700 text-sm font-bold mb-2"
                          >
                            Available *
                          </label>
                          <Field
                            as="select"
                            name="is_available"
                            id="is_available"
                            className="shadow border rounded w-full py-2 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value={true}>Yes</option>
                            <option value={false}>No</option>
                          </Field>
                          <ErrorMessage
                            name="is_available"
                            component="p"
                            className="text-red-500 text-xs italic mt-1"
                          />
                        </div>
                        <div className="flex justify-end items-center space-x-4 mt-4">
                          <button
                            type="button"
                            onClick={() =>
                              updateState({
                                isModalOpen: false,
                                currentDate: null,
                                isCreateMode: false,
                              })
                            }
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition text-sm min-h-[40px]"
                            disabled={isSubmitting}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={state.isSubmitting || isSubmitting}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105 flex items-center gap-2 text-sm min-h-[40px]"
                          >
                            {state.isSubmitting || isSubmitting ? (
                              <>
                                <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></span>
                                {state.isCreateMode ? "Adding..." : "Updating..."}
                              </>
                            ) : (
                              state.isCreateMode ? "Submit" : "Save Changes"
                            )}
                          </button>
                        </div>
                      </Form>
                    )}
                  </Formik>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {state.isDeleteModalOpen && state.dateToDelete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm"
                role="dialog"
                aria-labelledby="delete-modal-title"
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6"
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-red-100 text-red-600 rounded-full p-2">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                    </div>
                    <h2
                      id="delete-modal-title"
                      className="text-xl font-semibold text-gray-800"
                    >
                      Confirm Deletion
                    </h2>
                  </div>
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                    Are you sure you want to delete the date "
                    {state.dateToDelete.date}" (ID: {state.dateToDelete.id})?
                  </p>
                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={() =>
                        updateState({
                          isDeleteModalOpen: false,
                          dateToDelete: null,
                        })
                      }
                      className="px-4 py-2 text-gray-700 bg-gray-100 rounded hover:bg-gray-200 transition-colors text-sm min-h-[40px]"
                      disabled={state.isDeleting}
                      aria-label="Cancel deletion"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDelete}
                      className={`px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors flex items-center text-sm min-h-[40px] ${
                        state.isDeleting ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                      disabled={state.isDeleting || !state.dateToDelete.id}
                      aria-label={`Confirm deletion of date ${state.dateToDelete.date}`}
                    >
                      {state.isDeleting ? (
                        <>
                          <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></span>
                          Deleting...
                        </>
                      ) : (
                        <>
                          <FiTrash2 className="mr-2 h-5 w-5" />
                          Confirm Delete
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {state.isSuccessModalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm"
                role="dialog"
                aria-labelledby="success-modal-title"
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6"
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-green-100 text-green-600 rounded-full p-2">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <h2
                      id="success-modal-title"
                      className="text-xl font-semibold text-gray-800"
                    >
                      {state.successMessage}
                    </h2>
                  </div>
                  <p className="text-gray-600 mb-6 text-sm">
                    The date has been{" "}
                    {state.successMessage.includes("added")
                      ? "added"
                      : state.successMessage.includes("updated")
                      ? "updated"
                      : "deleted"}{" "}
                    successfully.
                  </p>
                  <div className="flex justify-end">
                    <button
                      onClick={() => updateState({ isSuccessModalOpen: false })}
                      className="inline-flex items-center px-5 py-2 bg-green-600 text-white text-sm font-semibold rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 min-h-[40px]"
                      aria-label="Close success modal"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SideBar>
  );
};

export default AvailableDates;