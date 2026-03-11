import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  downloadTicketsPdfRequest,
  getTicketsRequest,
} from "../api/tickets.api";

type Ticket = {
  ticket_id: string;
  subject: string;
  type: string;
  impact: string;
  status: string;
  current_level: number;
  created_at: string;
};

function DashboardPage() {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("micro_soporte_user") || "null"
  );

  function getStatusBadgeStyle(status: string) {
    if (status === "OPEN") {
      return {
        background: "#fef3c7",
        color: "#92400e",
      };
    }

    if (status === "IN_PROGRESS") {
      return {
        background: "#dbeafe",
        color: "#1d4ed8",
      };
    }

    return {
      background: "#dcfce7",
      color: "#166534",
    };
  }

  function getImpactBadgeStyle(impact: string) {
    if (impact === "HIGH") {
      return {
        background: "#fee2e2",
        color: "#b91c1c",
      };
    }

    if (impact === "MEDIUM") {
      return {
        background: "#fef3c7",
        color: "#92400e",
      };
    }

    return {
      background: "#e0f2fe",
      color: "#0369a1",
    };
  }

  function getLevelBadgeStyle(level: number) {
    if (level === 2) {
      return {
        background: "#ede9fe",
        color: "#6d28d9",
      };
    }

    return {
      background: "#e0f2fe",
      color: "#075985",
    };
  }

  useEffect(() => {
    async function loadTickets() {
      try {
        const response = await getTicketsRequest();
        setTickets(response.data);
      } catch (err: any) {
        setError(
          err?.response?.data?.message || "No se pudieron cargar los tickets."
        );
      } finally {
        setLoading(false);
      }
    }

    loadTickets();
  }, []);

  function handleLogout() {
    localStorage.removeItem("micro_soporte_token");
    localStorage.removeItem("micro_soporte_user");
    navigate("/login");
  }

  async function handleDownloadPdf() {
    try {
      const blob = await downloadTicketsPdfRequest();
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");

      link.href = url;
      link.setAttribute("download", "tickets-report.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      setError(
        err?.response?.data?.message || "No se pudo descargar el PDF."
      );
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f5f7fb", padding: "24px" }}>
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: "16px",
            padding: "20px 24px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
            marginBottom: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1 style={{ margin: 0 }}>Dashboard de Tickets</h1>
            <p style={{ margin: "8px 0 0", color: "#666" }}>
              Usuario: {user?.full_name} | Rol: {user?.role}
            </p>
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              onClick={handleDownloadPdf}
              style={{
                padding: "10px 14px",
                borderRadius: "10px",
                border: "1px solid #d0d7de",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Descargar PDF
            </button>

            <button
              onClick={() => navigate("/tickets/new")}
              style={{
                padding: "10px 14px",
                borderRadius: "10px",
                border: "none",
                background: "#2563eb",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Nuevo ticket
            </button>

            <button
              onClick={handleLogout}
              style={{
                padding: "10px 14px",
                borderRadius: "10px",
                border: "1px solid #d0d7de",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Cerrar sesión
            </button>
          </div>
        </div>

        <div
          style={{
            background: "#fff",
            borderRadius: "16px",
            padding: "24px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
          }}
        >
          <h2 style={{ marginTop: 0 }}>Listado de tickets</h2>

          {loading && <p>Cargando tickets...</p>}

          {error && (
            <div
              style={{
                background: "#fde8e8",
                color: "#b42318",
                padding: "12px",
                borderRadius: "10px",
                marginBottom: "16px",
              }}
            >
              {error}
            </div>
          )}

          {!loading && !error && tickets.length === 0 && (
            <p>No hay tickets para mostrar.</p>
          )}

          {!loading && !error && tickets.length > 0 && (
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                }}
              >
                <thead>
                  <tr style={{ textAlign: "left", borderBottom: "1px solid #eee" }}>
                    <th style={{ padding: "12px" }}>Subject</th>
                    <th style={{ padding: "12px" }}>Type</th>
                    <th style={{ padding: "12px" }}>Impact</th>
                    <th style={{ padding: "12px" }}>Status</th>
                    <th style={{ padding: "12px" }}>Level</th>
                    <th style={{ padding: "12px" }}>Fecha</th>
                    <th style={{ padding: "12px" }}>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map((ticket) => (
                    <tr
                      key={ticket.ticket_id}
                      style={{ borderBottom: "1px solid #f0f0f0" }}
                    >
                      <td style={{ padding: "12px" }}>{ticket.subject}</td>
                      <td style={{ padding: "12px" }}>{ticket.type}</td>
                      <td style={{ padding: "12px" }}>
                        <span
                          style={{
                            ...getImpactBadgeStyle(ticket.impact),
                            padding: "6px 10px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: 700,
                          }}
                        >
                          {ticket.impact}
                        </span>
                      </td>
                      <td style={{ padding: "12px" }}>
                        <span
                          style={{
                            ...getStatusBadgeStyle(ticket.status),
                            padding: "6px 10px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: 700,
                          }}
                        >
                          {ticket.status}
                        </span>
                      </td>
                      <td style={{ padding: "12px" }}>
                        <span
                          style={{
                            ...getLevelBadgeStyle(ticket.current_level),
                            padding: "6px 10px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: 700,
                          }}
                        >
                          L{ticket.current_level}
                        </span>
                      </td>
                      <td style={{ padding: "12px" }}>
                        {new Date(ticket.created_at).toLocaleString()}
                      </td>
                      <td style={{ padding: "12px" }}>
                        <button
                          onClick={() => navigate(`/tickets/${ticket.ticket_id}`)}
                          style={{
                            padding: "8px 12px",
                            borderRadius: "8px",
                            border: "none",
                            background: "#111827",
                            color: "#fff",
                            cursor: "pointer",
                          }}
                        >
                          Ver detalle
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;