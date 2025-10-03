import React, { useEffect, useState, useMemo } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiEdit,
  FiTrash2,
  FiChevronUp,
  FiChevronDown,
  FiX,
} from "react-icons/fi";
import debounce from "lodash/debounce";
import SideBar from "../components/layout/SideBar";

const API_BASE_URL = "http://localhost:5002/api/users";

const Bookings = () => {
  const [state, setState] = useState({
    bookings: [],
    loading: true,
    error: null,
    deleteError: null,
    sortConfig: { key: "id", direction: "descending" },
    searchTerm: "",
    pagination: { rowsPerPage: 10, currentPage: 1 },
    isModalOpen: false,
    currentBooking: null,
    isSuccessModalOpen: false,
    isDeleteModalOpen: false,
    bookingToDelete: null,
    isSubmitting: false,
    isDeleting: false,
    successMessage: "",
  });

  // Function to format date to DD/MM/YYYY for display
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  // Function to format date to yyyy-MM-dd for form input
  const formatDateForInput = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toISOString().split("T")[0];
  };

  const validationSchema = Yup.object().shape({
    client_name: Yup.string()
      .required("Client name is required")
      .max(100, "Must be 100 characters or less"),
    client_email: Yup.string()
      .email("Invalid email format")
      .max(150, "Must be 150 characters or less")
      .nullable(),
    client_phone: Yup.string()
      .matches(/^\+?\d{0,20}$/, "Invalid phone number")
      .max(20, "Must be 20 characters or less")
      .nullable(),
    event_type: Yup.string()
      .required("Event type is required")
      .max(50, "Must be 50 characters or less"),
    booking_date: Yup.date()
      .required("Booking date is required")
      .min(new Date(new Date().setHours(0, 0, 0, 0)), "Booking date cannot be in the past"),
    status: Yup.string()
      .required("Status is required")
      .oneOf(["pending", "confirmed", "cancelled"], "Invalid status"),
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

  const fetchData = async () => {
    updateState({ loading: true, error: null });
    try {
      const res = await axios.get(`${API_BASE_URL}/bookings`);
      const normalizedBookings = Array.isArray(res.data)
        ? res.data.map((booking) => ({
            id: booking.id,
            client_name: booking.client_name,
            client_email: booking.client_email,
            client_phone: booking.client_phone,
            event_type: booking.event_type,
            booking_date: booking.booking_date,
            status: booking.status,
          }))
        : [];
      updateState({
        bookings: normalizedBookings,
        loading: false,
        error: null,
      });
    } catch (err) {
      updateState({
        error: err.response?.data?.message || "Failed to fetch bookings",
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
      client_name: values.client_name,
      client_email: values.client_email || null,
      client_phone: values.client_phone || null,
      event_type: values.event_type,
      booking_date: values.booking_date,
      status: values.status,
    };

    try {
      await axios.put(`${API_BASE_URL}/bookings/${state.currentBooking.id}`, payload);
      updateState({
        isModalOpen: false,
        isSuccessModalOpen: true,
        successMessage: "Booking updated successfully!",
        isSubmitting: false,
      });
      fetchData();
      resetForm();
      updateState({ currentBooking: null });
    } catch (error) {
      updateState({
        isSubmitting: false,
        error: error.response?.data?.message || "Failed to update booking",
      });
    }
  };

  const handleDelete = async () => {
    if (state.isDeleting || !state.bookingToDelete?.id) return;
    updateState({ isDeleting: true, deleteError: null });

    try {
      await axios.delete(`${API_BASE_URL}/bookings/${state.bookingToDelete.id}`);
      updateState({
        isDeleteModalOpen: false,
        bookingToDelete: null,
        isSuccessModalOpen: true,
        successMessage: "Booking deleted successfully!",
        isDeleting: false,
      });
      fetchData();
    } catch (error) {
      updateState({
        isDeleteModalOpen: false,
        bookingToDelete: null,
        isDeleting: false,
        deleteError: error.response?.data?.message || "Failed to delete booking",
      });
    }
  };

  const filteredData = useMemo(() => {
    if (!Array.isArray(state.bookings)) return [];
    return state.bookings.filter(
      (item) =>
        item &&
        Object.values(item).some(
          (val) =>
            val !== null &&
            String(val).toLowerCase().includes(state.searchTerm.toLowerCase())
        )
    );
  }, [state.bookings, state.searchTerm]);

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
    { key: "client_name", label: "Client Name", width: "w-[150px]" },
    { key: "client_email", label: "Email", width: "w-[200px]" },
    { key: "client_phone", label: "Phone", width: "w-[120px]" },
    { key: "event_type", label: "Event Type", width: "w-[150px]" },
    { key: "booking_date", label: "Booking Date", width: "w-[150px]" },
    { key: "status", label: "Status", width: "w-[100px]" },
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
            Bookings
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

            <div className="order-2 relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400 h-5 w-5" />
              </div>
              <input
                type="text"
                placeholder="Search bookings..."
                className="shadow border rounded w-full pl-10 pr-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => debouncedSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="bg-white shadow-md rounded-lg px-8 pt-6 pb-8">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Bookings List
            </h2>
            <div className="relative w-full">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 table-fixed">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider w-[80px] whitespace-nowrap">
                        ID
                      </th>
                      {columns.map((column) => (
                        <th
                          key={column.key}
                          className={`px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 ${column.width} whitespace-nowrap`}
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
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider w-[100px] whitespace-nowrap">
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
                                title={column.key === "booking_date" ? formatDate(item[column.key]) : item[column.key] || ""}
                              >
                                {column.key === "booking_date" ? formatDate(item[column.key]) : item[column.key] || "-"}
                              </div>
                            </td>
                          ))}
                          <td className="px-4 py-3 text-sm font-medium w-[100px]">
                            <div className="flex space-x-3">
                              <button
                                onClick={() =>
                                  updateState({
                                    isModalOpen: true,
                                    currentBooking: item,
                                  })
                                }
                                className="text-blue-600 hover:text-blue-800"
                                title="Edit"
                                disabled={!item.id}
                                aria-label={`Edit booking for ${item.client_name}`}
                              >
                                <FiEdit className="h-5 w-5" />
                              </button>
                              <button
                                onClick={() =>
                                  updateState({
                                    bookingToDelete: item,
                                    isDeleteModalOpen: true,
                                  })
                                }
                                className="text-red-600 hover:text-red-800"
                                title="Delete"
                                disabled={state.isDeleting || !item.id}
                                aria-label={`Delete booking for ${item.client_name}`}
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
                          {state.bookings.length === 0
                            ? "No bookings available"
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
                      Edit Booking
                    </h3>
                    <button
                      onClick={() =>
                        updateState({
                          isModalOpen: false,
                          currentBooking: null,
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
                      client_name: state.currentBooking?.client_name || "",
                      client_email: state.currentBooking?.client_email || "",
                      client_phone: state.currentBooking?.client_phone || "",
                      event_type: state.currentBooking?.event_type || "",
                      booking_date: state.currentBooking?.booking_date
                        ? formatDateForInput(state.currentBooking.booking_date)
                        : "",
                      status: state.currentBooking?.status || "pending",
                    }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                    enableReinitialize
                  >
                    {({ isSubmitting }) => (
                      <Form className="space-y-4">
                        <div>
                          <label
                            htmlFor="client_name"
                            className="block text-gray-700 text-sm font-bold mb-2"
                          >
                            Client Name *
                          </label>
                          <Field
                            type="text"
                            name="client_name"
                            id="client_name"
                            className="shadow border rounded w-full py-2 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <ErrorMessage
                            name="client_name"
                            component="p"
                            className="text-red-500 text-xs italic mt-1"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="client_email"
                            className="block text-gray-700 text-sm font-bold mb-2"
                          >
                            Email
                          </label>
                          <Field
                            type="email"
                            name="client_email"
                            id="client_email"
                            className="shadow border rounded w-full py-2 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <ErrorMessage
                            name="client_email"
                            component="p"
                            className="text-red-500 text-xs italic mt-1"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="client_phone"
                            className="block text-gray-700 text-sm font-bold mb-2"
                          >
                            Phone
                          </label>
                          <Field
                            type="text"
                            name="client_phone"
                            id="client_phone"
                            className="shadow border rounded w-full py-2 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <ErrorMessage
                            name="client_phone"
                            component="p"
                            className="text-red-500 text-xs italic mt-1"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="event_type"
                            className="block text-gray-700 text-sm font-bold mb-2"
                          >
                            Event Type *
                          </label>
                          <Field
                            type="text"
                            name="event_type"
                            id="event_type"
                            placeholder="e.g., Wedding, Portrait, Event"
                            className="shadow border rounded w-full py-2 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <ErrorMessage
                            name="event_type"
                            component="p"
                            className="text-red-500 text-xs italic mt-1"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="booking_date"
                            className="block text-gray-700 text-sm font-bold mb-2"
                          >
                            Booking Date *
                          </label>
                          <Field
                            type="date"
                            name="booking_date"
                            id="booking_date"
                            className="shadow border rounded w-full py-2 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <ErrorMessage
                            name="booking_date"
                            component="p"
                            className="text-red-500 text-xs italic mt-1"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="status"
                            className="block text-gray-700 text-sm font-bold mb-2"
                          >
                            Status *
                          </label>
                          <Field
                            as="select"
                            name="status"
                            id="status"
                            className="shadow border rounded w-full py-2 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="cancelled">Cancelled</option>
                          </Field>
                          <ErrorMessage
                            name="status"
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
                                currentBooking: null,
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
                                Updating...
                              </>
                            ) : (
                              "Save Changes"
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
            {state.isDeleteModalOpen && state.bookingToDelete && (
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
                    Are you sure you want to delete the booking for "
                    {state.bookingToDelete.client_name}" (ID: {state.bookingToDelete.id})?
                  </p>
                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={() =>
                        updateState({
                          isDeleteModalOpen: false,
                          bookingToDelete: null,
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
                      disabled={state.isDeleting || !state.bookingToDelete.id}
                      aria-label={`Confirm deletion of booking for ${state.bookingToDelete.client_name}`}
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
                    The booking has been{" "}
                    {state.successMessage.includes("updated")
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

export default Bookings;