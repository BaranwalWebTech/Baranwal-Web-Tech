import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Navigate, Link } from "react-router-dom";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://psychic-zebra-p7qj9g66x6vq29w7w-5000.app.github.dev"
).replace(/\/+$/, "");

export default function AdminDashboard() {
  const {
    isLoading: authLoading,
    isAuthenticated,
    getAccessTokenSilently,
    logout,
  } = useAuth0();

  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [convertingId, setConvertingId] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);

  const getToken = useCallback(async () => {
    return getAccessTokenSilently({
      authorizationParams: {
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      },
    });
  }, [getAccessTokenSilently]);

  // Read API response safely
  const readResponse = async (response) => {
    const responseText = await response.text();

    if (!responseText) return {};

    try {
      return JSON.parse(responseText);
    } catch {
      throw new Error(
        "The server returned an invalid response. Please check your backend."
      );
    }
  };

  // Fetch enquiries
  const fetchContacts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/contacts`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          data.message ||
          (response.status === 401
            ? "Your login session has expired. Please log in again."
            : response.status === 403
              ? "You do not have permission to view enquiries."
              : "Unable to load enquiries.")
        );
      }

      const enquiryList = Array.isArray(data.contacts)
        ? data.contacts
        : [];

      setContacts(enquiryList);

      setSelectedContact((previous) => {
        if (!previous) return null;

        return (
          enquiryList.find(
            (contact) => contact._id === previous._id
          ) || null
        );
      });
    } catch (err) {
      console.error("Enquiry loading error:", err);
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    if (!isAuthenticated) return;

    let cancelled = false;

    Promise.resolve().then(() => {
      if (!cancelled) {
        fetchContacts();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, fetchContacts]);

  // IMPORTANT: Prevent the page behind the modal from scrolling.
  // Restore the original body style when the modal closes.
  useEffect(() => {
    if (!selectedContact) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [selectedContact]);

  // Search
  const filteredContacts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return contacts;

    return contacts.filter((contact) => {
      const values = [
        contact.name,
        contact.email,
        contact.phone,
        contact.subject,
        contact.message,
        contact.status,
      ];

      return values
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        );
    });
  }, [contacts, search]);

  // Statistics
  const todayCount = useMemo(() => {
    const today = new Date().toDateString();

    return contacts.filter(
      (contact) =>
        contact.createdAt &&
        new Date(contact.createdAt).toDateString() === today
    ).length;
  }, [contacts]);

  const convertedCount = useMemo(
    () =>
      contacts.filter(
        (contact) => contact.status === "converted"
      ).length,
    [contacts]
  );

  const awaitingCount = contacts.length - convertedCount;

  // Date formatting
  const formatDate = (date) => {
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

  // Status styles
  const getStatusStyle = (status) => {
    switch (status) {
      case "converted":
        return styles.convertedBadge;
      case "contacted":
        return styles.contactedBadge;
      case "in-progress":
        return styles.progressBadge;
      case "rejected":
        return styles.rejectedBadge;
      default:
        return styles.newBadge;
    }
  };

  // Convert enquiry into customer
  const convertContact = async (contact) => {
    if (!contact?._id) return;

    if (
      contact.status === "converted" ||
      convertingId === contact._id
    ) {
      return;
    }

    const confirmed = window.confirm(
      `Convert ${contact.name}'s enquiry into a customer?`
    );

    if (!confirmed) return;

    try {
      setConvertingId(contact._id);
      setError("");
      setSuccess("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/customers/convert/${contact._id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          data.message ||
          (response.status === 403
            ? "You do not have permission to convert enquiries. Check create:customers in Auth0."
            : "Unable to convert this enquiry.")
        );
      }

      const updatedContact = {
        ...contact,
        ...(data.contact || {}),
        status: "converted",
        convertedCustomer:
          data.customer?._id ||
          data.contact?.convertedCustomer ||
          contact.convertedCustomer ||
          null,
        convertedAt:
          data.contact?.convertedAt ||
          contact.convertedAt ||
          new Date().toISOString(),
      };

      setContacts((previous) =>
        previous.map((item) =>
          item._id === contact._id
            ? { ...item, ...updatedContact }
            : item
        )
      );

      setSelectedContact((previous) =>
        previous?._id === contact._id
          ? { ...previous, ...updatedContact }
          : previous
      );

      setSuccess(
        data.alreadyConverted
          ? "This enquiry was already linked to a customer."
          : "Enquiry successfully converted into a customer!"
      );
    } catch (err) {
      console.error("Customer conversion error:", err);
      setError(err.message || "Unable to convert enquiry.");
    } finally {
      setConvertingId(null);
    }
  };

  // Delete enquiry
  const deleteContact = async (id) => {
    if (!id || deletingId === id) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/contacts/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      const data = await readResponse(response);

      if (!response.ok) {
        throw new Error(
          data.message ||
          (response.status === 403
            ? "You do not have permission to delete enquiries."
            : "Unable to delete enquiry.")
        );
      }

      setContacts((previous) =>
        previous.filter((contact) => contact._id !== id)
      );

      setSelectedContact((previous) =>
        previous?._id === id ? null : previous
      );

      setSuccess("Enquiry deleted successfully!");
    } catch (err) {
      console.error("Enquiry delete error:", err);
      setError(err.message || "Unable to delete enquiry.");
    } finally {
      setDeletingId(null);
    }
  };

  // WhatsApp link
  const getWhatsAppLink = (contact) => {
    const phone = (contact.phone || "").replace(/\D/g, "");

    if (!phone) return null;

    const message = encodeURIComponent(
      `Hello ${contact.name}, thank you for contacting Baranwal Web & Tech. We are following up regarding your enquiry.`
    );

    return `https://wa.me/${phone}?text=${message}`;
  };

  if (authLoading) {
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
    <main style={styles.page} className="admin-page">
      <style>
        {`
          /* Hide scrollbars everywhere, without disabling scrolling */
          html,
          body,
          #root,
          .admin-page,
          .admin-modal,
          .admin-modal-overlay {
            scrollbar-width: none !important;
            -ms-overflow-style: none !important;
          }

          html::-webkit-scrollbar,
          body::-webkit-scrollbar,
          #root::-webkit-scrollbar,
          .admin-page::-webkit-scrollbar,
          .admin-modal::-webkit-scrollbar,
          .admin-modal-overlay::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
            background: transparent !important;
          }

          @keyframes adminSpin {
            to {
              transform: rotate(360deg);
            }
          }

          * {
            box-sizing: border-box;
          }

          .admin-table-row:hover {
            background: rgba(56, 189, 248, 0.045);
          }

          .admin-action-button:disabled {
            opacity: 0.55;
            cursor: not-allowed;
          }

          .admin-modal {
            scrollbar-width: none !important;
            -ms-overflow-style: none !important;
          }

          .admin-modal::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
          }

          @media (max-width: 700px) {
            .admin-page {
              padding: 22px 12px !important;
            }

            .admin-panel {
              padding: 16px !important;
            }

            .admin-heading {
              font-size: 27px !important;
            }

            .admin-modal {
              padding: 18px !important;
            }
          }
        `}
      </style>

      <div style={styles.container}>
        {/* HEADER */}
        <header style={styles.header}>
          <div>
            <p style={styles.brand}>BARANWAL WEB & TECH</p>

            <h1 style={styles.heading} className="admin-heading">
              Admin Dashboard
            </h1>

            <p style={styles.muted}>
              Manage customer enquiries and conversions.
            </p>
          </div>

          <div style={styles.headerActions}>
            <Link to="/admin/customers" style={styles.customerLink}>
              Customer Management →
            </Link>

            <button
              type="button"
              style={styles.logoutButton}
              onClick={() =>
                logout({
                  logoutParams: {
                    returnTo: window.location.origin,
                  },
                })
              }
            >
              Logout
            </button>
          </div>
        </header>

        {/* STATISTICS */}
        <section style={styles.statsGrid}>
          <div style={styles.statCard}>
            <p style={styles.statLabel}>Total Enquiries</p>
            <h2 style={styles.statNumber}>{contacts.length}</h2>
            <p style={styles.statDescription}>
              All customer enquiries
            </p>
          </div>

          <div style={styles.statCard}>
            <p style={styles.statLabel}>Received Today</p>
            <h2 style={styles.statNumber}>{todayCount}</h2>
            <p style={styles.statDescription}>
              Enquiries received today
            </p>
          </div>

          <div style={styles.statCard}>
            <p style={styles.statLabel}>Awaiting Conversion</p>
            <h2 style={styles.statNumber}>{awaitingCount}</h2>
            <p style={styles.statDescription}>
              Enquiries not converted
            </p>
          </div>

          <div style={styles.statCard}>
            <p style={styles.statLabel}>Converted Customers</p>
            <h2 style={styles.statNumber}>{convertedCount}</h2>
            <p style={styles.statDescription}>
              Enquiries converted into customers
            </p>
          </div>
        </section>

        {/* ERROR */}
        {error && (
          <div style={styles.error}>
            <strong>Something went wrong</strong>
            <p style={{ margin: "7px 0 0" }}>{error}</p>
            <button
              type="button"
              style={styles.dismissButton}
              onClick={() => setError("")}
            >
              Dismiss
            </button>
          </div>
        )}

        {/* SUCCESS */}
        {success && (
          <div style={styles.success}>
            <span>{success}</span>
            <button
              type="button"
              style={styles.dismissButton}
              onClick={() => setSuccess("")}
            >
              ×
            </button>
          </div>
        )}

        {/* ENQUIRIES */}
        <section style={styles.panel} className="admin-panel">
          <div style={styles.panelHeader}>
            <div>
              <h2 style={styles.panelTitle}>Customer Enquiries</h2>
              <p style={styles.muted}>
                View and manage messages submitted through your website.
              </p>
            </div>

            <span style={styles.recordBadge}>
              {filteredContacts.length} Records
            </span>
          </div>

          <input
            type="search"
            style={styles.searchInput}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, email, phone, subject or message..."
            aria-label="Search enquiries"
          />

          <div style={styles.tableTopActions}>
            <span style={styles.tableHint}>
              {loading
                ? "Loading enquiries..."
                : `Showing ${filteredContacts.length} of ${contacts.length} enquiries`}
            </span>

            <button
              type="button"
              style={styles.refreshButton}
              onClick={fetchContacts}
              disabled={loading}
              className="admin-action-button"
            >
              {loading ? "Loading..." : "↻ Refresh"}
            </button>
          </div>

          {loading ? (
            <div style={styles.stateBox}>
              <div style={styles.spinner} />
              <p style={styles.muted}>
                Loading customer enquiries...
              </p>
            </div>
          ) : filteredContacts.length === 0 ? (
            <div style={styles.stateBox}>
              <div style={styles.emptyIcon}>⌕</div>
              <h3 style={styles.emptyHeading}>
                {contacts.length === 0
                  ? "No enquiries received yet"
                  : "No matching enquiries"}
              </h3>
              <p style={styles.muted}>
                {contacts.length === 0
                  ? "Website contact form submissions will appear here."
                  : "Try another search term."}
              </p>
            </div>
          ) : (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Customer</th>
                    <th style={styles.th}>Contact Details</th>
                    <th style={styles.th}>Subject</th>
                    <th style={styles.th}>Message</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Date</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredContacts.map((contact) => {
                    const isConverted =
                      contact.status === "converted";

                    const whatsappLink =
                      getWhatsAppLink(contact);

                    return (
                      <tr
                        key={contact._id}
                        className="admin-table-row"
                      >
                        <td style={styles.td}>
                          <strong style={styles.customerName}>
                            {contact.name || "-"}
                          </strong>
                        </td>

                        <td style={styles.td}>
                          {contact.email && (
                            <a
                              href={`mailto:${contact.email}`}
                              style={styles.link}
                            >
                              {contact.email}
                            </a>
                          )}

                          {contact.phone && (
                            <a
                              href={`tel:${contact.phone}`}
                              style={styles.phoneLink}
                            >
                              {contact.phone}
                            </a>
                          )}

                          {!contact.email && !contact.phone && "-"}
                        </td>

                        <td style={styles.td}>
                          {contact.subject || "-"}
                        </td>

                        <td style={styles.messageCell}>
                          {contact.message || "-"}
                        </td>

                        <td style={styles.td}>
                          <span style={getStatusStyle(contact.status)}>
                            {contact.status || "new"}
                          </span>
                        </td>

                        <td style={styles.td}>
                          {formatDate(contact.createdAt)}
                        </td>

                        <td style={styles.td}>
                          <div style={styles.actionGroup}>
                            <button
                              type="button"
                              style={styles.viewButton}
                              onClick={() => setSelectedContact(contact)}
                            >
                              View Details
                            </button>

                            {isConverted ? (
                              <button
                                type="button"
                                style={styles.convertedButton}
                                disabled
                              >
                                ✓ Converted
                              </button>
                            ) : (
                              <button
                                type="button"
                                style={styles.convertButton}
                                disabled={convertingId === contact._id}
                                onClick={() => convertContact(contact)}
                                className="admin-action-button"
                              >
                                {convertingId === contact._id
                                  ? "Converting..."
                                  : "Convert to Customer"}
                              </button>
                            )}

                            {whatsappLink && (
                              <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={styles.whatsappButton}
                              >
                                WhatsApp
                              </a>
                            )}

                            <button
                              type="button"
                              style={styles.deleteButton}
                              disabled={deletingId === contact._id}
                              onClick={() => deleteContact(contact._id)}
                              className="admin-action-button"
                            >
                              {deletingId === contact._id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <p style={styles.footerText}>
            Showing {filteredContacts.length} of {contacts.length} enquiries
          </p>
        </section>

        <footer style={styles.footer}>
          © {new Date().getFullYear()} Baranwal Web & Tech. Admin Portal.
        </footer>
      </div>

      {/* DETAILS MODAL */}
      {selectedContact && (
        <div
          className="admin-modal-overlay"
          style={styles.modalOverlay}
          onClick={() => setSelectedContact(null)}
        >
          <div
            style={styles.modal}
            className="admin-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div style={styles.modalHeader}>
              <div>
                <p style={styles.brand}>CUSTOMER ENQUIRY</p>
                <h2 style={styles.modalTitle}>
                  {selectedContact.name}
                </h2>
                <p style={styles.muted}>
                  Complete enquiry information
                </p>
              </div>

              <button
                type="button"
                style={styles.closeButton}
                onClick={() => setSelectedContact(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <div style={styles.detailGrid}>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Customer Name</span>
                <strong style={styles.detailValue}>
                  {selectedContact.name || "-"}
                </strong>
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Email Address</span>
                {selectedContact.email ? (
                  <a
                    href={`mailto:${selectedContact.email}`}
                    style={styles.detailLink}
                  >
                    {selectedContact.email}
                  </a>
                ) : (
                  <strong style={styles.detailValue}>-</strong>
                )}
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Phone Number</span>
                {selectedContact.phone ? (
                  <a
                    href={`tel:${selectedContact.phone}`}
                    style={styles.detailLink}
                  >
                    {selectedContact.phone}
                  </a>
                ) : (
                  <strong style={styles.detailValue}>-</strong>
                )}
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Subject</span>
                <strong style={styles.detailValue}>
                  {selectedContact.subject || "-"}
                </strong>
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Enquiry Date</span>
                <strong style={styles.detailValue}>
                  {formatDate(selectedContact.createdAt)}
                </strong>
              </div>

              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Status</span>
                <strong style={getStatusStyle(selectedContact.status)}>
                  {selectedContact.status || "new"}
                </strong>
              </div>
            </div>

            <div style={styles.detailSection}>
              <h3 style={styles.detailHeading}>Customer Message</h3>
              <div style={styles.notesBox}>
                {selectedContact.message || "No message available."}
              </div>
            </div>

            {selectedContact.status === "converted" && (
              <div style={styles.convertedInfo}>
                <strong>✓ Customer Converted</strong>

                <p>
                  This enquiry has been converted into a customer and is
                  available in Customer Management.
                </p>

                {selectedContact.convertedAt && (
                  <span>
                    Converted on: {formatDate(selectedContact.convertedAt)}
                  </span>
                )}

                <div style={{ marginTop: "12px" }}>
                  <Link
                    to="/admin/customers"
                    style={styles.customerLink}
                  >
                    Open Customer Management →
                  </Link>
                </div>
              </div>
            )}

            <div style={styles.modalFooter}>
              {selectedContact.status !== "converted" && (
                <button
                  type="button"
                  style={styles.convertButton}
                  disabled={convertingId === selectedContact._id}
                  onClick={() => convertContact(selectedContact)}
                >
                  {convertingId === selectedContact._id
                    ? "Converting..."
                    : "Convert to Customer"}
                </button>
              )}

              <button
                type="button"
                style={styles.cancelButton}
                onClick={() => setSelectedContact(null)}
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
    width: "100%",
    padding: "40px 22px",
    boxSizing: "border-box",
    background: "#030b18",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
    overflowX: "hidden",
  },

  container: {
    width: "100%",
    maxWidth: "1450px",
    margin: "0 auto",
    minWidth: 0,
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
    margin: "0 0 10px",
  },

  heading: {
    fontSize: "34px",
    margin: "12px 0",
  },

  muted: {
    color: "#94a3b8",
    fontSize: "13px",
    lineHeight: 1.7,
    margin: 0,
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  },

  customerLink: {
    display: "inline-block",
    padding: "12px 18px",
    background: "#132943",
    border: "1px solid #29425e",
    borderRadius: "9px",
    color: "#38bdf8",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: "bold",
  },

  logoutButton: {
    padding: "12px 18px",
    background: "#351b28",
    border: "1px solid #713344",
    borderRadius: "9px",
    color: "#ff9a9a",
    fontSize: "13px",
    fontWeight: "bold",
    cursor: "pointer",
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
    minWidth: 0,
  },

  statLabel: {
    color: "#94a3b8",
    fontSize: "13px",
    margin: 0,
  },

  statNumber: {
    color: "#38bdf8",
    fontSize: "32px",
    margin: "10px 0",
  },

  statDescription: {
    color: "#94a3b8",
    fontSize: "12px",
    margin: 0,
  },

  panel: {
    width: "100%",
    boxSizing: "border-box",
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

  recordBadge: {
    padding: "10px 16px",
    border: "1px solid #29425e",
    borderRadius: "25px",
    color: "#38bdf8",
    fontSize: "13px",
    fontWeight: "bold",
    whiteSpace: "nowrap",
  },

  searchInput: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    marginBottom: "18px",
    border: "1px solid #29425e",
    borderRadius: "9px",
    outline: "none",
    background: "#08172a",
    color: "#ffffff",
    fontSize: "13px",
  },

  tableTopActions: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
    marginBottom: "15px",
  },

  tableHint: {
    color: "#94a3b8",
    fontSize: "12px",
  },

  refreshButton: {
    padding: "10px 15px",
    border: "1px solid #2563eb",
    borderRadius: "8px",
    background: "#1d4ed8",
    color: "#ffffff",
    cursor: "pointer",
    fontSize: "12px",
  },

  tableWrapper: {
    width: "100%",
    maxWidth: "100%",
    overflowX: "auto",
    overflowY: "hidden",
    borderRadius: "9px",
    border: "1px solid #203650",
  },

  table: {
    width: "100%",
    minWidth: "1050px",
    tableLayout: "fixed",
    borderCollapse: "collapse",
    textAlign: "left",
  },

  th: {
    padding: "15px 10px",
    background: "#132943",
    color: "#38bdf8",
    fontSize: "12px",
    borderBottom: "1px solid #29425e",
    overflowWrap: "anywhere",
    verticalAlign: "top",
  },

  td: {
    padding: "15px 10px",
    color: "#cbd5e1",
    fontSize: "12px",
    borderBottom: "1px solid #203650",
    verticalAlign: "top",
    overflowWrap: "anywhere",
    wordBreak: "break-word",
  },

  customerName: {
    color: "#ffffff",
    fontSize: "13px",
  },

  link: {
    display: "block",
    color: "#38bdf8",
    textDecoration: "none",
    marginBottom: "7px",
    overflowWrap: "anywhere",
  },

  phoneLink: {
    display: "block",
    color: "#94a3b8",
    textDecoration: "none",
    overflowWrap: "anywhere",
  },

  messageCell: {
    padding: "15px 10px",
    color: "#cbd5e1",
    fontSize: "12px",
    borderBottom: "1px solid #203650",
    verticalAlign: "top",
    overflowWrap: "anywhere",
    wordBreak: "break-word",
    whiteSpace: "pre-wrap",
  },

  newBadge: {
    display: "inline-block",
    padding: "7px 11px",
    borderRadius: "20px",
    background: "#42351c",
    color: "#facc15",
    fontSize: "11px",
    fontWeight: "bold",
  },

  convertedBadge: {
    display: "inline-block",
    padding: "7px 11px",
    borderRadius: "20px",
    background: "#123b2b",
    color: "#86efac",
    fontSize: "11px",
    fontWeight: "bold",
  },

  contactedBadge: {
    display: "inline-block",
    padding: "7px 11px",
    borderRadius: "20px",
    background: "#172f50",
    color: "#93c5fd",
    fontSize: "11px",
    fontWeight: "bold",
  },

  progressBadge: {
    display: "inline-block",
    padding: "7px 11px",
    borderRadius: "20px",
    background: "#3b2850",
    color: "#d8b4fe",
    fontSize: "11px",
    fontWeight: "bold",
  },

  rejectedBadge: {
    display: "inline-block",
    padding: "7px 11px",
    borderRadius: "20px",
    background: "#421f29",
    color: "#fca5a5",
    fontSize: "11px",
    fontWeight: "bold",
  },

  actionGroup: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "7px",
    minWidth: 0,
  },

  viewButton: {
    padding: "9px 11px",
    border: "1px solid #2563eb",
    borderRadius: "7px",
    background: "#1d4ed8",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  convertButton: {
    padding: "9px 11px",
    border: "1px solid #0e7490",
    borderRadius: "7px",
    background: "#0e7490",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "bold",
    cursor: "pointer",
    maxWidth: "100%",
  },

  convertedButton: {
    padding: "9px 11px",
    border: "1px solid #166534",
    borderRadius: "7px",
    background: "#123b2b",
    color: "#86efac",
    fontSize: "11px",
    cursor: "default",
  },

  whatsappButton: {
    display: "inline-block",
    padding: "9px 11px",
    borderRadius: "7px",
    background: "#047857",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "bold",
    textDecoration: "none",
    textAlign: "center",
  },

  deleteButton: {
    padding: "9px 11px",
    border: "none",
    borderRadius: "7px",
    background: "#dc3545",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  stateBox: {
    minHeight: "190px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    textAlign: "center",
  },

  emptyIcon: {
    color: "#38bdf8",
    fontSize: "42px",
  },

  emptyHeading: {
    color: "#ffffff",
    fontSize: "18px",
    margin: 0,
  },

  error: {
    padding: "15px 18px",
    marginBottom: "20px",
    border: "1px solid #713344",
    borderRadius: "9px",
    background: "#351b28",
    color: "#ff9a9a",
    fontSize: "13px",
  },

  success: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    padding: "14px 18px",
    marginBottom: "20px",
    border: "1px solid #166534",
    borderRadius: "9px",
    background: "#102c25",
    color: "#86efac",
    fontSize: "13px",
  },

  dismissButton: {
    marginTop: "8px",
    padding: "5px 9px",
    border: "1px solid currentColor",
    borderRadius: "6px",
    background: "transparent",
    color: "inherit",
    cursor: "pointer",
    fontSize: "11px",
  },

  spinner: {
    width: "35px",
    height: "35px",
    border: "4px solid #1e3a5f",
    borderTopColor: "#38bdf8",
    borderRadius: "50%",
    animation: "adminSpin 0.8s linear infinite",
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

  // MODAL OVERLAY
  modalOverlay: {
    position: "fixed",
    inset: 0,
    zIndex: 10000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    background: "rgba(0,0,0,0.8)",
    overflow: "hidden",
  },

  // MODAL: scroll remains enabled but scrollbar is hidden
  modal: {
    width: "100%",
    maxWidth: "850px",
    maxHeight: "calc(100dvh - 40px)",
    overflowY: "auto",
    overflowX: "hidden",
    padding: "28px",
    boxSizing: "border-box",
    border: "1px solid #29425e",
    borderRadius: "16px",
    background: "#0f1e33",
    color: "#ffffff",
    boxShadow: "0 25px 80px rgba(0,0,0,0.5)",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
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
    margin: "8px 0",
    overflowWrap: "anywhere",
  },

  closeButton: {
    width: "42px",
    height: "42px",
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
    gap: "15px",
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

  detailLink: {
    color: "#38bdf8",
    fontSize: "14px",
    overflowWrap: "anywhere",
    textDecoration: "none",
  },

  detailSection: {
    marginTop: "25px",
  },

  detailHeading: {
    color: "#38bdf8",
    fontSize: "15px",
    marginBottom: "12px",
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

  convertedInfo: {
    marginTop: "22px",
    padding: "15px",
    border: "1px solid #166534",
    borderRadius: "9px",
    background: "#102c25",
    color: "#86efac",
    fontSize: "13px",
    lineHeight: 1.7,
  },

  modalFooter: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "25px",
    paddingTop: "20px",
    borderTop: "1px solid #29425e",
  },

  cancelButton: {
    padding: "10px 18px",
    border: "1px solid #29425e",
    borderRadius: "8px",
    background: "#132943",
    color: "#cbd5e1",
    cursor: "pointer",
  },
};