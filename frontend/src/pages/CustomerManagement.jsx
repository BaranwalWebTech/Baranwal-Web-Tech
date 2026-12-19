
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Navigate, Link } from "react-router-dom";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://psychic-zebra-p7qj9g66x6vq29w7w-5000.app.github.dev";

const emptyForm = {
  name: "",
  email: "",
  company: "",
  phoneNumbers: [""],
  notes: "",
};

const activityLabels = {
  created: "Customer Created",
  updated: "Customer Updated",
  note_added: "Note Added",
  converted: "Enquiry Converted",
};

const activityIcons = {
  created: "👤",
  updated: "✏️",
  note_added: "📝",
  converted: "🔄",
};

export default function CustomerManagement() {
  const { isLoading, isAuthenticated, getAccessTokenSilently } =
    useAuth0();

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [activityNote, setActivityNote] = useState("");
  const [savingActivity, setSavingActivity] = useState(false);

  const getToken = useCallback(async () => {
    return getAccessTokenSilently({
      authorizationParams: {
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      },
    });
  }, [getAccessTokenSilently]);

  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/customers`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load customers.");
      }

      setCustomers(data.customers || []);
    } catch (err) {
      console.error("Customer loading error:", err);
      setError(err.message || "Unable to load customers.");
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    if (!isAuthenticated) return;

    let cancelled = false;

    Promise.resolve().then(() => {
      if (!cancelled) {
        fetchCustomers();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, fetchCustomers]);

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updatePhone = (index, value) => {
    setForm((previous) => ({
      ...previous,
      phoneNumbers: previous.phoneNumbers.map((phone, i) =>
        i === index ? value : phone
      ),
    }));
  };

  const addPhone = () => {
    if (form.phoneNumbers.length >= 20) {
      alert("Maximum 20 phone numbers are allowed.");
      return;
    }

    setForm((previous) => ({
      ...previous,
      phoneNumbers: [...previous.phoneNumbers, ""],
    }));
  };

  const removePhone = (index) => {
    setForm((previous) => ({
      ...previous,
      phoneNumbers:
        previous.phoneNumbers.length === 1
          ? [""]
          : previous.phoneNumbers.filter((_, i) => i !== index),
    }));
  };

  const resetForm = () => {
    setForm({
      ...emptyForm,
      phoneNumbers: [""],
    });
    setEditingId(null);
  };

  const openAddForm = () => {
    if (showForm && !editingId) {
      resetForm();
      setShowForm(false);
      return;
    }

    resetForm();
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const closeForm = () => {
    resetForm();
    setShowForm(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      alert("Customer name is required.");
      return;
    }

    const phoneNumbers = form.phoneNumbers
      .map((phone) => phone.trim())
      .filter(Boolean);

    if (phoneNumbers.length > 20) {
      alert("Maximum 20 phone numbers are allowed.");
      return;
    }

    if (phoneNumbers.some((phone) => phone.length > 30)) {
      alert("Each phone number must be 30 characters or fewer.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const token = await getToken();

      const customerData = {
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        phoneNumbers,
        notes: form.notes.trim(),
      };

      const url = editingId
        ? `${API_URL}/api/admin/customers/${editingId}`
        : `${API_URL}/api/admin/customers`;

      const response = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(customerData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save customer.");
      }

      setSuccess(
        editingId
          ? "Customer updated successfully!"
          : "Customer added successfully!"
      );

      resetForm();
      setShowForm(false);
      await fetchCustomers();
    } catch (err) {
      console.error("Customer save error:", err);
      setError(err.message || "Unable to save customer.");
    } finally {
      setSaving(false);
    }
  };

  const editCustomer = (customer) => {
    setEditingId(customer._id);

    setForm({
      name: customer.name || "",
      email: customer.email || "",
      company: customer.company || "",
      phoneNumbers:
        customer.phoneNumbers?.length > 0
          ? [...customer.phoneNumbers]
          : [""],
      notes: customer.notes || "",
    });

    setShowForm(true);
    setSuccess("");
    setError("");
    setSelectedCustomer(null);
    setActivityNote("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteCustomer = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this customer? This action cannot be undone."
      )
    ) return;

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/customers/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete customer.");
      }

      setCustomers((previous) =>
        previous.filter((customer) => customer._id !== id)
      );

      if (editingId === id) {
        resetForm();
        setShowForm(false);
      }

      if (selectedCustomer?._id === id) {
        setSelectedCustomer(null);
      }

      setSuccess("Customer deleted successfully!");
    } catch (err) {
      console.error("Customer delete error:", err);
      setError(err.message || "Unable to delete customer.");
    } finally {
      setDeletingId(null);
    }
  };

  const addCustomerActivity = async (event) => {
    event.preventDefault();

    if (!activityNote.trim() || !selectedCustomer) return;

    try {
      setSavingActivity(true);
      setError("");
      setSuccess("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/customers/${selectedCustomer._id}/activities`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            description: activityNote.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add activity.");
      }

      setSelectedCustomer(data.customer);

      setCustomers((previous) =>
        previous.map((customer) =>
          customer._id === data.customer._id
            ? data.customer
            : customer
        )
      );

      setActivityNote("");
      setSuccess("Customer activity added successfully!");
    } catch (err) {
      console.error("Add activity error:", err);
      setError(err.message || "Unable to add activity.");
    } finally {
      setSavingActivity(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateTime = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const copyCustomerDetails = async (customer) => {
    const details = [
      `Customer Name: ${customer.name || "-"}`,
      `Email: ${customer.email || "-"}`,
      `Company: ${customer.company || "-"}`,
      `Phone Numbers: ${(customer.phoneNumbers || []).join(", ") || "-"}`,
      `Date Added: ${formatDate(customer.createdAt)}`,
      `Last Updated: ${formatDate(customer.updatedAt)}`,
      `Notes: ${customer.notes || "-"}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(details);
      setSuccess("Customer details copied successfully!");
    } catch (err) {
      console.error("Copy error:", err);
      setError("Unable to copy customer details.");
    }
  };

  const filteredCustomers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return customers;

    return customers.filter((customer) =>
      [
        customer.name,
        customer.email,
        customer.company,
        customer.notes,
        ...(customer.phoneNumbers || []),
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        )
    );
  }, [customers, search]);

  const totalPhoneNumbers = customers.reduce(
    (total, customer) =>
      total + (customer.phoneNumbers?.length || 0),
    0
  );

  const totalActivities = customers.reduce(
    (total, customer) =>
      total + (customer.activities?.length || 0),
    0
  );

  if (isLoading) {
    return (
      <div style={styles.loadingPage}>
        <div style={styles.spinner} />
        <p>Checking administrator access...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <main style={styles.page}>
      <style>{`
        html, body, #root {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }

        html::-webkit-scrollbar,
        body::-webkit-scrollbar,
        #root::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }

        .customer-profile-modal {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
          overflow-y: auto !important;
          overflow-x: hidden !important;
          -webkit-overflow-scrolling: touch;
        }

        .customer-profile-modal::-webkit-scrollbar {
          display: none !important;
        }

        .customer-profile-overlay {
          overflow: hidden !important;
        }

        @keyframes customerSpin {
          to { transform: rotate(360deg); }
        }

        .customer-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 25px;
        }

        @media (max-width: 900px) {
          .customer-stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 500px) {
          .customer-stats-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 700px) {
          .customer-page-header {
            align-items: flex-start !important;
          }

          .customer-heading {
            font-size: 28px !important;
          }

          .customer-panel {
            padding: 17px !important;
          }

          .customer-profile-modal {
            max-height: 94vh !important;
            padding: 20px !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        <header className="customer-page-header" style={styles.header}>
          <div>
            <p style={styles.brand}>BARANWAL WEB & TECH</p>
            <h1 className="customer-heading" style={styles.heading}>
              Customer Management
            </h1>
            <p style={styles.muted}>
              Manage customers, activities and contact information.
            </p>
          </div>

          <Link to="/admin" style={styles.backButton}>
            ← Admin Dashboard
          </Link>
        </header>

        {/* ONLY FOUR STATISTIC CARDS */}
        <section className="customer-stats-grid">
          <div style={styles.statCard}>
            <p style={styles.statLabel}>Total Customers</p>
            <h2 style={styles.statNumber}>{customers.length}</h2>
          </div>

          <div style={styles.statCard}>
            <p style={styles.statLabel}>Search Results</p>
            <h2 style={styles.statNumber}>
              {filteredCustomers.length}
            </h2>
          </div>

          <div style={styles.statCard}>
            <p style={styles.statLabel}>Phone Numbers</p>
            <h2 style={styles.statNumber}>{totalPhoneNumbers}</h2>
          </div>

          <div style={styles.statCard}>
            <p style={styles.statLabel}>Total Activities</p>
            <h2 style={styles.statNumber}>{totalActivities}</h2>
          </div>
        </section>

        {error && (
          <div style={styles.error}>
            <strong>Something went wrong</strong>
            <p>{error}</p>
          </div>
        )}

        {success && (
          <div style={styles.success}>
            {success}
            <button
              type="button"
              onClick={() => setSuccess("")}
              style={styles.messageClose}
            >
              ×
            </button>
          </div>
        )}

        <section style={styles.addCustomerBar}>
          <div>
            <h2 style={styles.panelTitle}>Customers</h2>
            <p style={styles.muted}>
              Add a new customer or manage existing customers.
            </p>
          </div>

          <button
            type="button"
            style={styles.addCustomerButton}
            onClick={openAddForm}
          >
            <span style={styles.plusIcon}>
              {showForm && !editingId ? "−" : "+"}
            </span>
            {showForm && !editingId ? "Close Form" : "Add Customer"}
          </button>
        </section>

        {showForm && (
          <section className="customer-panel" style={styles.panel}>
            <div style={styles.panelHeader}>
              <div>
                <h2 style={styles.panelTitle}>
                  {editingId ? "Edit Customer" : "Add New Customer"}
                </h2>
                <p style={styles.muted}>
                  Enter customer information below.
                </p>
              </div>

              <button
                type="button"
                style={styles.cancelButton}
                onClick={closeForm}
              >
                × Close
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={styles.formGrid}>
                <div style={styles.field}>
                  <label style={styles.label}>Customer Name *</label>
                  <input
                    style={styles.input}
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Enter customer name"
                    maxLength={100}
                    required
                  />
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Email Address</label>
                  <input
                    style={styles.input}
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="customer@example.com"
                    maxLength={254}
                  />
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Company Name</label>
                  <input
                    style={styles.input}
                    value={form.company}
                    onChange={(e) => updateField("company", e.target.value)}
                    placeholder="Enter company name"
                    maxLength={150}
                  />
                </div>
              </div>

              <div style={styles.phoneSection}>
                <div style={styles.phoneHeader}>
                  <label style={styles.label}>Phone Numbers</label>
                  <button
                    type="button"
                    style={styles.addPhoneButton}
                    onClick={addPhone}
                  >
                    + Add Number
                  </button>
                </div>

                {form.phoneNumbers.map((phone, index) => (
                  <div style={styles.phoneRow} key={index}>
                    <input
                      style={styles.input}
                      type="tel"
                      value={phone}
                      onChange={(e) => updatePhone(index, e.target.value)}
                      placeholder={`Phone number ${index + 1}`}
                      maxLength={30}
                    />

                    <button
                      type="button"
                      style={styles.removePhoneButton}
                      onClick={() => removePhone(index)}
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <p style={styles.hint}>
                  You can add up to 20 phone numbers per customer.
                </p>
              </div>

              <div style={styles.field}>
                <label style={styles.label}>Customer Notes</label>
                <textarea
                  style={styles.textarea}
                  value={form.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  placeholder="Add customer details, requirements or notes..."
                  maxLength={3000}
                  rows={4}
                />
              </div>

              <div style={styles.formActions}>
                <button
                  type="submit"
                  style={styles.primaryButton}
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Customer"
                      : "Save Customer"}
                </button>

                <button
                  type="button"
                  style={styles.cancelButton}
                  onClick={closeForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="customer-panel" style={styles.panel}>
          <div style={styles.panelHeader}>
            <div>
              <h2 style={styles.panelTitle}>All Customers</h2>
              <p style={styles.muted}>
                View, search, edit and delete saved customers.
              </p>
            </div>

            <button
              type="button"
              style={styles.refreshButton}
              onClick={fetchCustomers}
              disabled={loading}
            >
              {loading ? "Loading..." : "↻ Refresh"}
            </button>
          </div>

          <input
            style={styles.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, company, phone or notes..."
          />

          {loading ? (
            <div style={styles.stateBox}>
              <div style={styles.spinner} />
              <p style={styles.muted}>Loading customers...</p>
            </div>
          ) : filteredCustomers.length === 0 ? (
            <div style={styles.stateBox}>
              <h3 style={styles.emptyHeading}>
                {customers.length === 0
                  ? "No customers added yet"
                  : "No matching customers"}
              </h3>
              <p style={styles.muted}>
                {customers.length === 0
                  ? "Click Add Customer to add your first customer."
                  : "Try another search term."}
              </p>
            </div>
          ) : (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Customer</th>
                    <th style={styles.th}>Company</th>
                    <th style={styles.th}>Email</th>
                    <th style={styles.th}>Phone Numbers</th>
                    <th style={styles.th}>Added</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr key={customer._id}>
                      <td style={styles.td}>
                        <strong style={styles.customerName}>
                          {customer.name}
                        </strong>
                      </td>

                      <td style={styles.td}>
                        {customer.company || "-"}
                      </td>

                      <td style={styles.td}>
                        {customer.email ? (
                          <a href={`mailto:${customer.email}`} style={styles.link}>
                            {customer.email}
                          </a>
                        ) : "-"}
                      </td>

                      <td style={styles.td}>
                        <div style={styles.phoneList}>
                          {(customer.phoneNumbers || []).map((phone, index) => (
                            <a
                              key={index}
                              href={`tel:${phone}`}
                              style={styles.link}
                            >
                              {phone}
                            </a>
                          ))}
                        </div>
                      </td>

                      <td style={styles.td}>
                        {formatDate(customer.createdAt)}
                      </td>

                      <td style={styles.td}>
                        <div style={styles.actions}>
                          <button
                            type="button"
                            style={styles.viewButton}
                            onClick={() => {
                              setSelectedCustomer(customer);
                              setActivityNote("");
                            }}
                          >
                            View
                          </button>

                          <button
                            type="button"
                            style={styles.editButton}
                            onClick={() => editCustomer(customer)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            style={styles.deleteButton}
                            disabled={deletingId === customer._id}
                            onClick={() => deleteCustomer(customer._id)}
                          >
                            {deletingId === customer._id ? "Deleting..." : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p style={styles.footerText}>
            Showing {filteredCustomers.length} of {customers.length} customers
          </p>
        </section>

        <footer style={styles.footer}>
          © {new Date().getFullYear()} Baranwal Web & Tech. Admin Portal.
        </footer>
      </div>

      {selectedCustomer && (
        <div
          className="customer-profile-overlay"
          style={styles.modalOverlay}
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            className="customer-profile-modal"
            style={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={styles.modalHeader}>
              <div>
                <p style={styles.brand}>CUSTOMER PROFILE</p>
                <h2 style={styles.modalTitle}>
                  {selectedCustomer.name}
                </h2>
              </div>

              <button
                type="button"
                style={styles.closeButton}
                onClick={() => setSelectedCustomer(null)}
              >
                ×
              </button>
            </div>

            <div style={styles.detailGrid}>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Customer Name</span>
                <strong style={styles.detailValue}>
                  {selectedCustomer.name || "-"}
                </strong>
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Email Address</span>
                {selectedCustomer.email ? (
                  <a
                    href={`mailto:${selectedCustomer.email}`}
                    style={styles.detailLink}
                  >
                    {selectedCustomer.email}
                  </a>
                ) : (
                  <strong style={styles.detailValue}>-</strong>
                )}
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Company</span>
                <strong style={styles.detailValue}>
                  {selectedCustomer.company || "-"}
                </strong>
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Date Added</span>
                <strong style={styles.detailValue}>
                  {formatDate(selectedCustomer.createdAt)}
                </strong>
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Last Updated</span>
                <strong style={styles.detailValue}>
                  {formatDate(selectedCustomer.updatedAt)}
                </strong>
              </div>
            </div>

            <div style={styles.detailSection}>
              <h3 style={styles.detailHeading}>Phone Numbers</h3>

              {(selectedCustomer.phoneNumbers || []).length > 0 ? (
                <div style={styles.modalPhoneList}>
                  {selectedCustomer.phoneNumbers.map((phone, index) => (
                    <div style={styles.modalPhoneRow} key={index}>
                      <a href={`tel:${phone}`} style={styles.modalPhone}>
                        {phone}
                      </a>

                      <a
                        href={`https://wa.me/${phone.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.whatsappSmall}
                      >
                        WhatsApp ↗
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={styles.muted}>No phone numbers added.</p>
              )}
            </div>

            <div style={styles.detailSection}>
              <h3 style={styles.detailHeading}>Customer Notes</h3>
              <div style={styles.notesBox}>
                {selectedCustomer.notes || "No notes available."}
              </div>
            </div>

            <div style={styles.detailSection}>
              <h3 style={styles.detailHeading}>
                Customer Activity History
              </h3>

              <form onSubmit={addCustomerActivity} style={styles.activityForm}>
                <textarea
                  style={styles.activityInput}
                  value={activityNote}
                  onChange={(e) => setActivityNote(e.target.value)}
                  placeholder="Record a call, meeting, follow-up or customer conversation..."
                  maxLength={500}
                  rows={3}
                />

                <button
                  type="submit"
                  style={styles.primaryButton}
                  disabled={savingActivity || !activityNote.trim()}
                >
                  {savingActivity ? "Adding..." : "+ Add Activity"}
                </button>
              </form>

              <div style={styles.timeline}>
                {selectedCustomer.activities?.length > 0 ? (
                  [...selectedCustomer.activities]
                    .sort(
                      (a, b) =>
                        new Date(b.createdAt) - new Date(a.createdAt)
                    )
                    .map((activity, index) => (
                      <div
                        key={activity._id || index}
                        style={styles.timelineItem}
                      >
                        <div style={styles.timelineIcon}>
                          {activityIcons[activity.type] || "📌"}
                        </div>

                        <div style={styles.timelineContent}>
                          <strong style={styles.timelineTitle}>
                            {activityLabels[activity.type] || "Activity"}
                          </strong>

                          <p style={styles.timelineDescription}>
                            {activity.description}
                          </p>

                          <span style={styles.timelineDate}>
                            {formatDateTime(activity.createdAt)}
                          </span>
                        </div>
                      </div>
                    ))
                ) : (
                  <p style={styles.muted}>
                    No activity history available yet.
                  </p>
                )}
              </div>
            </div>

            <div style={styles.modalFooter}>
              <button
                type="button"
                style={styles.editButton}
                onClick={() => editCustomer(selectedCustomer)}
              >
                Edit Customer
              </button>

              <button
                type="button"
                style={styles.copyButton}
                onClick={() => copyCustomerDetails(selectedCustomer)}
              >
                Copy Details
              </button>

              <button
                type="button"
                style={styles.cancelButton}
                onClick={() => setSelectedCustomer(null)}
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

const styles = {
  page: {
    minHeight: "100vh",
    padding: "35px 22px",
    boxSizing: "border-box",
    background: "#030b18",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
    overflowX: "hidden",
  },
  container: {
    maxWidth: "1450px",
    width: "100%",
    margin: "0 auto",
    minWidth: 0,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "30px",
  },
  brand: {
    color: "#38bdf8",
    fontSize: "12px",
    fontWeight: "bold",
    letterSpacing: "3px",
  },
  heading: {
    fontSize: "34px",
    margin: "12px 0",
  },
  muted: {
    color: "#94a3b8",
    fontSize: "13px",
    lineHeight: 1.7,
  },
  backButton: {
    padding: "12px 18px",
    background: "#132943",
    border: "1px solid #29425e",
    borderRadius: "9px",
    color: "#38bdf8",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: "bold",
  },
  statCard: {
    minWidth: 0,
    padding: "22px",
    border: "1px solid #233b57",
    borderRadius: "14px",
    background: "#0f1e33",
  },
  statLabel: {
    color: "#94a3b8",
    fontSize: "13px",
    margin: 0,
  },
  statNumber: {
    color: "#38bdf8",
    fontSize: "32px",
    margin: "10px 0 0",
  },
  addCustomerBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "18px",
    padding: "22px 25px",
    marginBottom: "25px",
    border: "1px solid #233b57",
    borderRadius: "14px",
    background: "#0f1e33",
  },
  addCustomerButton: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "11px 17px",
    border: "1px solid #0284c7",
    borderRadius: "9px",
    background: "#075985",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  plusIcon: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "25px",
    height: "25px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.15)",
    fontSize: "21px",
  },
  panel: {
    padding: "25px",
    marginBottom: "25px",
    border: "1px solid #233b57",
    borderRadius: "16px",
    background: "#0f1e33",
    boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
    minWidth: 0,
  },
  panelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "23px",
  },
  panelTitle: {
    fontSize: "21px",
    margin: "0 0 8px",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "18px",
    marginBottom: "20px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "9px",
    marginBottom: "20px",
    minWidth: 0,
  },
  label: {
    color: "#cbd5e1",
    fontSize: "13px",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box",
    padding: "13px 14px",
    border: "1px solid #29425e",
    borderRadius: "8px",
    outline: "none",
    background: "#08172a",
    color: "#ffffff",
    fontSize: "13px",
  },
  textarea: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 14px",
    border: "1px solid #29425e",
    borderRadius: "8px",
    outline: "none",
    background: "#08172a",
    color: "#ffffff",
    fontSize: "13px",
    resize: "vertical",
    fontFamily: "Arial, sans-serif",
  },
  phoneSection: {
    marginBottom: "22px",
  },
  phoneHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    marginBottom: "12px",
  },
  phoneRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "10px",
  },
  addPhoneButton: {
    padding: "9px 13px",
    border: "1px solid #2563eb",
    borderRadius: "7px",
    background: "#1d4ed8",
    color: "#ffffff",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "12px",
  },
  removePhoneButton: {
    padding: "9px 12px",
    border: "1px solid #713344",
    borderRadius: "7px",
    background: "#351b28",
    color: "#ff9a9a",
    cursor: "pointer",
    fontSize: "12px",
  },
  hint: {
    color: "#64748b",
    fontSize: "11px",
  },
  formActions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
  },
  primaryButton: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: "bold",
    cursor: "pointer",
  },
  cancelButton: {
    padding: "12px 18px",
    border: "1px solid #29425e",
    borderRadius: "8px",
    background: "#132943",
    color: "#cbd5e1",
    cursor: "pointer",
  },
  refreshButton: {
    padding: "10px 15px",
    border: "1px solid #2563eb",
    borderRadius: "8px",
    background: "#1d4ed8",
    color: "#ffffff",
    cursor: "pointer",
  },
  searchInput: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    marginBottom: "22px",
    border: "1px solid #29425e",
    borderRadius: "8px",
    outline: "none",
    background: "#08172a",
    color: "#ffffff",
    fontSize: "13px",
  },
  tableWrapper: {
    width: "100%",
    maxWidth: "100%",
    minWidth: 0,
    overflowX: "auto",
  },
  table: {
    width: "100%",
    minWidth: "950px",
    borderCollapse: "collapse",
    textAlign: "left",
  },
  th: {
    padding: "15px 12px",
    background: "#132943",
    color: "#38bdf8",
    fontSize: "12px",
    borderBottom: "1px solid #29425e",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "15px 12px",
    color: "#cbd5e1",
    fontSize: "13px",
    borderBottom: "1px solid #203650",
    verticalAlign: "top",
    overflowWrap: "anywhere",
  },
  customerName: {
    color: "#ffffff",
  },
  link: {
    display: "block",
    color: "#38bdf8",
    textDecoration: "none",
    marginBottom: "5px",
  },
  detailLink: {
    color: "#38bdf8",
    fontSize: "14px",
    overflowWrap: "anywhere",
    textDecoration: "none",
  },
  phoneList: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  actions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "7px",
  },
  viewButton: {
    padding: "8px 11px",
    border: "1px solid #0e7490",
    borderRadius: "6px",
    background: "#164e63",
    color: "#a5f3fc",
    cursor: "pointer",
  },
  editButton: {
    padding: "8px 11px",
    border: "none",
    borderRadius: "6px",
    background: "#1d4ed8",
    color: "#ffffff",
    cursor: "pointer",
  },
  deleteButton: {
    padding: "8px 11px",
    border: "none",
    borderRadius: "6px",
    background: "#dc3545",
    color: "#ffffff",
    cursor: "pointer",
  },
  stateBox: {
    minHeight: "170px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    textAlign: "center",
  },
  emptyHeading: {
    color: "#ffffff",
    fontSize: "18px",
  },
  error: {
    padding: "15px 18px",
    marginBottom: "20px",
    border: "1px solid #713344",
    borderRadius: "9px",
    background: "#351b28",
    color: "#ff9a9a",
  },
  success: {
    position: "relative",
    padding: "14px 45px 14px 18px",
    marginBottom: "20px",
    border: "1px solid #166534",
    borderRadius: "9px",
    background: "#102c25",
    color: "#86efac",
  },
  messageClose: {
    position: "absolute",
    right: "12px",
    top: "8px",
    border: "none",
    background: "transparent",
    color: "#86efac",
    fontSize: "22px",
    cursor: "pointer",
  },
  spinner: {
    width: "35px",
    height: "35px",
    border: "4px solid #1e3a5f",
    borderTopColor: "#38bdf8",
    borderRadius: "50%",
    animation: "customerSpin 0.8s linear infinite",
  },
  loadingPage: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
    background: "#030b18",
    color: "#ffffff",
  },
  footerText: {
    paddingTop: "18px",
    color: "#64748b",
    fontSize: "12px",
  },
  footer: {
    padding: "25px 10px 5px",
    textAlign: "center",
    color: "#64748b",
    fontSize: "12px",
  },
  modalOverlay: {
    position: "fixed",
    inset: 0,
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "12px",
    boxSizing: "border-box",
    background: "rgba(0,0,0,0.8)",
    overflow: "hidden",
  },
  modal: {
    width: "100%",
    maxWidth: "850px",
    maxHeight: "90vh",
    overflowY: "auto",
    overflowX: "hidden",
    WebkitOverflowScrolling: "touch",
    boxSizing: "border-box",
    padding: "28px",
    border: "1px solid #29425e",
    borderRadius: "16px",
    background: "#0f1e33",
    color: "#ffffff",
    boxShadow: "0 25px 80px rgba(0,0,0,0.5)",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "15px",
    paddingBottom: "20px",
    borderBottom: "1px solid #29425e",
    marginBottom: "22px",
  },
  modalTitle: {
    fontSize: "25px",
    margin: "8px 0 0",
    overflowWrap: "anywhere",
  },
  closeButton: {
    width: "45px",
    height: "45px",
    flexShrink: 0,
    border: "1px solid #29425e",
    borderRadius: "8px",
    background: "#132943",
    color: "#ffffff",
    fontSize: "25px",
    cursor: "pointer",
  },
  detailGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "18px",
  },
  detailItem: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    padding: "15px",
    border: "1px solid #29425e",
    borderRadius: "9px",
    background: "#08172a",
    minWidth: 0,
  },
  detailLabel: {
    color: "#94a3b8",
    fontSize: "11px",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },
  detailValue: {
    color: "#ffffff",
    fontSize: "14px",
    overflowWrap: "anywhere",
  },
  detailSection: {
    marginTop: "25px",
  },
  detailHeading: {
    color: "#38bdf8",
    fontSize: "15px",
    marginBottom: "12px",
  },
  modalPhoneList: {
    display: "flex",
    flexDirection: "column",
    gap: "9px",
  },
  modalPhoneRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
    padding: "12px 14px",
    border: "1px solid #29425e",
    borderRadius: "8px",
    background: "#08172a",
  },
  modalPhone: {
    color: "#38bdf8",
    textDecoration: "none",
    fontSize: "13px",
  },
  whatsappSmall: {
    color: "#86efac",
    textDecoration: "none",
    fontSize: "12px",
    fontWeight: "bold",
  },
  copyButton: {
    padding: "8px 14px",
    border: "1px solid #0284c7",
    borderRadius: "6px",
    background: "#164e63",
    color: "#ffffff",
    cursor: "pointer",
    fontSize: "13px",
  },
  modalFooter: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "25px",
    paddingTop: "20px",
    borderTop: "1px solid #29425e",
  },
  notesBox: {
    padding: "15px",
    border: "1px solid #29425e",
    borderRadius: "9px",
    background: "#08172a",
    color: "#cbd5e1",
    fontSize: "13px",
    lineHeight: 1.8,
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
    minHeight: "65px",
  },
  activityForm: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "25px",
  },
  activityInput: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 14px",
    border: "1px solid #29425e",
    borderRadius: "8px",
    outline: "none",
    background: "#08172a",
    color: "#ffffff",
    fontSize: "13px",
    resize: "vertical",
    fontFamily: "Arial, sans-serif",
  },
  timeline: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    marginTop: "15px",
  },
  timelineItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "14px",
    position: "relative",
    paddingBottom: "15px",
    borderBottom: "1px solid #203650",
  },
  timelineIcon: {
    width: "38px",
    height: "38px",
    minWidth: "38px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    background: "#132943",
    fontSize: "17px",
  },
  timelineContent: {
    flex: 1,
    minWidth: 0,
  },
  timelineTitle: {
    color: "#38bdf8",
    fontSize: "13px",
  },
  timelineDescription: {
    color: "#cbd5e1",
    fontSize: "13px",
    lineHeight: 1.6,
    margin: "7px 0",
    overflowWrap: "anywhere",
  },
  timelineDate: {
    color: "#64748b",
    fontSize: "11px",
  },
};
