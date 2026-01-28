import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import AeruxLogo from "../../assets/logo/logo.png";
import { getUserProfile } from "../../Api/authApi";
import "../../css/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(4);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [unauthorized, setUnauthorized] = useState(false);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setUnauthorized(false);
      const res = await getUserProfile(page, limit);

      setUsers(res.data.users || res.data.user); // safety
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch (error) {
      // Check for 401 or Invalid token
      if (
        error.response?.status === 401 ||
        error.response?.data?.message === "Invalid token" ||
        error.response?.data?.message?.toLowerCase().includes("invalid token")
      ) {
        setUnauthorized(true);
        // Clear storage
        localStorage.clear();
        // Clear cookies
        document.cookie.split(";").forEach((c) => {
          document.cookie = c
            .replace(/^ +/, "")
            .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
        });
        // Redirect after showing message
        setTimeout(() => {
          navigate("/signin", { replace: true });
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
  }, [page, limit, navigate]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleLogout = () => {
    navigate("/logout");
  };

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)",
      color: "#f8fafc",
      padding: "24px",
      position: "relative",
    },

    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px 24px",
      marginBottom: "24px",
      background: "linear-gradient(145deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%)",
      borderRadius: "16px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
      backdropFilter: "blur(10px)",
    },

    logo: {
      height: "30px",
      width: "auto",
      cursor: "pointer",
      transition: "transform 0.3s ease",
    },

    card: {
      background: "linear-gradient(145deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%)",
      borderRadius: "20px",
      padding: "32px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      maxWidth: "100%",
      boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)",
      backdropFilter: "blur(10px)",
    },

    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "24px",
      paddingBottom: "16px",
      borderBottom: "2px solid rgba(59, 130, 246, 0.3)",
    },

    heading: {
      fontSize: "28px",
      fontWeight: "700",
      background: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      margin: 0,
    },

    logoutButton: {
      background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
      color: "#fff",
      border: "none",
      padding: "10px 20px",
      borderRadius: "10px",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "600",
      boxShadow: "0 4px 15px rgba(239, 68, 68, 0.3)",
      transition: "all 0.3s ease",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },

    loading: {
      textAlign: "center",
      padding: "40px",
      color: "#cbd5f5",
      fontSize: "18px",
    },

    tableWrapper: {
      width: "100%",
      overflowX: "auto",
      borderRadius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
    },

    table: {
      width: "100%",
      minWidth: "900px",
      borderCollapse: "collapse",
      backgroundColor: "rgba(15, 23, 42, 0.5)",
    },

    th: {
      background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
      color: "#e5e7eb",
      fontWeight: "600",
      padding: "16px",
      textAlign: "left",
      fontSize: "14px",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      borderBottom: "2px solid rgba(59, 130, 246, 0.3)",
    },

    td: {
      color: "#f1f5f9",
      padding: "16px",
      borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
      fontSize: "14px",
    },

    tr: {
      transition: "all 0.2s ease",
    },

    noData: {
      textAlign: "center",
      padding: "40px",
      color: "#94a3b8",
      fontSize: "16px",
    },

    unauthorized: {
      textAlign: "center",
      padding: "40px",
      color: "#ef4444",
      fontSize: "18px",
      fontWeight: "600",
      background: "rgba(239, 68, 68, 0.1)",
      borderRadius: "12px",
      border: "1px solid rgba(239, 68, 68, 0.3)",
    },

    pagination: {
      marginTop: "24px",
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      justifyContent: "space-between",
      alignItems: "center",
    },

    button: {
      background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
      color: "#fff",
      border: "none",
      padding: "10px 20px",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "600",
      boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3)",
      transition: "all 0.3s ease",
    },

    buttonDisabled: {
      background: "rgba(59, 130, 246, 0.2)",
      color: "#94a3b8",
      cursor: "not-allowed",
      boxShadow: "none",
    },

    pageInfo: {
      fontSize: "15px",
      color: "#e5e7eb",
      fontWeight: "500",
      padding: "8px 16px",
      background: "rgba(59, 130, 246, 0.1)",
      borderRadius: "8px",
      border: "1px solid rgba(59, 130, 246, 0.2)",
    },
  };

  return (
    <div style={styles.page}>
      {/* Custom Navbar */}
      <div style={styles.navbar}>
        <img
          src={AeruxLogo}
          alt="Aerux Logo"
          style={styles.logo}
          onMouseEnter={(e) => {
            e.target.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)";
          }}
        />
        <button
          style={styles.logoutButton}
          onClick={handleLogout}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 6px 20px rgba(239, 68, 68, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 15px rgba(239, 68, 68, 0.3)";
          }}
        >
          🚪 Logout
        </button>
      </div>

      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.heading}>👥 User Dashboard</h1>
        </div>

        {unauthorized ? (
          <div style={styles.unauthorized}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔒</div>
            <div>Unauthorized User</div>
            <div style={{ fontSize: "14px", color: "#94a3b8", marginTop: "8px", fontWeight: "400" }}>
              Redirecting to sign in page...
            </div>
          </div>
        ) : loading ? (
          <div style={styles.loading}>
            <div style={{ fontSize: "24px", marginBottom: "10px" }}>⏳</div>
            Loading data...
          </div>
        ) : (
          <>
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>#</th>
                    <th style={styles.th}>Sponsor ID</th>
                    <th style={styles.th}>User ID</th>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Email</th>
                    <th style={styles.th}>Mobile</th>
                    <th style={styles.th}>Country</th>
                    <th style={styles.th}>Position</th>
                    <th style={styles.th}>Payment Status</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length > 0 ? (
                    users.map((user, index) => (
                      <tr
                        key={user._id}
                        style={{
                          ...styles.tr,
                          backgroundColor: index % 2 === 0 ? "rgba(15, 23, 42, 0.3)" : "rgba(30, 41, 59, 0.3)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "rgba(59, 130, 246, 0.15)";
                          e.currentTarget.style.transform = "scale(1.01)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = index % 2 === 0 ? "rgba(15, 23, 42, 0.3)" : "rgba(30, 41, 59, 0.3)";
                          e.currentTarget.style.transform = "scale(1)";
                        }}
                      >
                        <td style={styles.td}>{(page - 1) * limit + index + 1}</td>
                        <td style={styles.td}>{user.sponsor_id || "-"}</td>
                        <td style={styles.td}>{user.user_id}</td>
                        <td style={styles.td}>{user.first_name} {user.last_name}</td>
                        <td style={styles.td}>{user.email}</td>
                        <td style={styles.td}>{user.mobile}</td>
                        <td style={styles.td}>{user.country}</td>
                        <td style={styles.td}>{user.position || "-"}</td>
                        <td style={styles.td}>{user.paymentType || "-"}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" style={styles.noData}>
                        📭 No data found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div style={styles.pagination}>
              <button
                disabled={page === 1}
                style={page === 1 ? { ...styles.button, ...styles.buttonDisabled } : styles.button}
                onClick={() => setPage(page - 1)}
                onMouseEnter={(e) => {
                  if (page !== 1) {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 6px 20px rgba(59, 130, 246, 0.4)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (page !== 1) {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 4px 15px rgba(59, 130, 246, 0.3)";
                  }
                }}
              >
                ⬅ Prev
              </button>

              <span style={styles.pageInfo}>
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                style={page === totalPages ? { ...styles.button, ...styles.buttonDisabled } : styles.button}
                onClick={() => setPage(page + 1)}
                onMouseEnter={(e) => {
                  if (page !== totalPages) {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 6px 20px rgba(59, 130, 246, 0.4)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (page !== totalPages) {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 4px 15px rgba(59, 130, 246, 0.3)";
                  }
                }}
              >
                Next ➡
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
