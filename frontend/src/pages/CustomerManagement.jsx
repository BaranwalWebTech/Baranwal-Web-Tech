
import React, { useCallback, useEffect, useMemo, useState } from "react";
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

export default function CustomerManagement() {
  const {
    isLoading,
    isAuthenticated,
    getAccessTokenSilently,
  } = useAuth0();

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [success, setSuccess] = useState("");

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
    if (isAuthenticated) {
      fetchCustomers();
    }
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
    setForm(emptyForm);
    setEditingId(null);
    setSuccess("");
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
      setSuccess(
        editingId
          ? "Customer updated successfully!"
          : "Customer added successfully!"
      );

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
          ? customer.phoneNumbers
          : [""],
      notes: customer.notes || "",
    });

    setSuccess("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteCustomer = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this customer? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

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
      }

      setSuccess("Customer deleted successfully!");
    } catch (err) {
      setError(err.message || "Unable to delete customer.");
    } finally {
      setDeletingId(null);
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

  if (isLoading) {
    return (
      <div style={styles.loadingPage}>
        <div style={styles.spinner}></div>
        <p>Checking administrator access...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <main style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <div>
            <p style={styles.brand}>BARANWAL WEB & TECH</p>
            <h1 style={styles.heading}>Customer Management</h1>
            <p style={styles.muted}>
              Manage your customers and their contact information.
            </p>
          </div>

          <Link to="/admin" style={styles.backButton}>
            ← Admin Dashboard
          </Link>
        </header>

        <section style={styles.statsGrid}>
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
            <h2 style={styles.statNumber}>
              {customers.reduce(
                (total, customer) =>
                  total + (customer.phoneNumbers?.length || 0),
                0
              )}
            </h2>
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
          </div>
        )}

        <section style={styles.panel}>
          <div style={styles.panelHeader}>
            <div>
              <h2 style={styles.panelTitle}>
                {editingId ? "Edit Customer" : "Add New Customer"}
              </h2>
              <p style={styles.muted}>
                Enter customer information below.
              </p>
            </div>

            {editingId && (
              <button style={styles.cancelButton} onClick={resetForm}>
                Cancel Editing
              </button>
            )}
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
                style={{
                  ...styles.primaryButton,
                  opacity: saving ? 0.6 : 1,
                }}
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
                onClick={resetForm}
              >
                Clear Form
              </button>
            </div>
          </form>
        </section>

        <section style={styles.panel}>
          <div style={styles.panelHeader}>
            <div>
              <h2 style={styles.panelTitle}>All Customers</h2>
              <p style={styles.muted}>
                View, search, edit and delete saved customers.
              </p>
            </div>

            <button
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
            placeholder="Search by name, email, company or phone..."
          />

          {loading ? (
            <div style={styles.stateBox}>
              <div style={styles.spinner}></div>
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
                  ? "Add your first customer using the form above."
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
                          <a
                            href={`mailto:${customer.email}`}
                            style={styles.link}
                          >
                            {customer.email}
                          </a>
                        ) : "-"}
                      </td>

                      <td style={styles.td}>
                        <div style={styles.phoneList}>
                          {(customer.phoneNumbers || []).map(
                            (phone, index) => (
                              <a
                                key={index}
                                href={`tel:${phone}`}
                                style={styles.link}
                              >
                                {phone}
                              </a>
                            )
                          )}
                        </div>
                      </td>

                      <td style={styles.td}>
                        {customer.createdAt
                          ? new Date(customer.createdAt).toLocaleDateString(
                              "en-IN"
                            )
                          : "-"}
                      </td>

                      <td style={styles.td}>
                        <div style={styles.actions}>
                          <button
                            style={styles.editButton}
                            onClick={() => editCustomer(customer)}
                          >
                            Edit
                          </button>

                          <button
                            style={styles.deleteButton}
                            disabled={deletingId === customer._id}
                            onClick={() => deleteCustomer(customer._id)}
                          >
                            {deletingId === customer._id
                              ? "Deleting..."
                              : "Delete"}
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
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px 22px",
    boxSizing: "border-box",
    background: "#030b18",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
  },
  container: {
    maxWidth: "1450px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    marginBottom: "35px",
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
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "18px",
    marginBottom: "25px",
  },
  statCard: {
    padding: "22px",
    border: "1px solid #233b57",
    borderRadius: "14px",
    background: "#0f1e33",
  },
  statLabel: {
    color: "#94a3b8",
    fontSize: "13px",
  },
  statNumber: {
    color: "#38bdf8",
    fontSize: "32px",
    margin: "10px 0 0",
  },
  panel: {
    padding: "25px",
    marginBottom: "25px",
    border: "1px solid #233b57",
    borderRadius: "16px",
    background: "#0f1e33",
    boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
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
    padding: "14px 18px",
    marginBottom: "20px",
    border: "1px solid #166534",
    borderRadius: "9px",
    background: "#102c25",
    color: "#86efac",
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
};
