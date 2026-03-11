import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createCommentRequest,
  escalateTicketRequest,
  getCommentsByTicketRequest,
  getTicketByIdRequest,
  updateTicketStatusRequest,
} from "../api/tickets.api";

type Ticket = {
  ticket_id: string;
  product_id: string;
  assigned_user_id: string;
  subject: string;
  description: string | null;
  type: string;
  impact: string;
  status: "OPEN" | "IN_PROGRESS" | "CLOSED";
  current_level: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

type CommentItem = {
  comment_id: string;
  ticket_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  user_full_name?: string | null;
};

function TicketDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("micro_soporte_user") || "null"
  );

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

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

  async function loadTicketData() {
    if (!id) return;

    try {
      setError("");
      const [ticketResponse, commentsResponse] = await Promise.all([
        getTicketByIdRequest(id),
        getCommentsByTicketRequest(id),
      ]);

      setTicket(ticketResponse.data);
      setComments(commentsResponse.data);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "No se pudo cargar el detalle del ticket."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTicketData();
  }, [id]);

  async function handleCreateComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!id || !commentText.trim()) return;

    try {
      setCommentLoading(true);
      setError("");
      setSuccessMessage("");

      await createCommentRequest(id, commentText);
      setCommentText("");
      setSuccessMessage("Comentario agregado correctamente.");
      await loadTicketData();
    } catch (err: any) {
      setError(
        err?.response?.data?.message || "No se pudo crear el comentario."
      );
    } finally {
      setCommentLoading(false);
    }
  }

  async function handleEscalate() {
    if (!id) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccessMessage("");

      await escalateTicketRequest(id);
      setSuccessMessage("Ticket escalado correctamente a L2.");
      await loadTicketData();
    } catch (err: any) {
      setError(
        err?.response?.data?.message || "No se pudo escalar el ticket."
      );
    } finally {
      setActionLoading(false);
    }
  }

  async function handleUpdateStatus(status: "IN_PROGRESS" | "CLOSED") {
    if (!id) return;

    try {
      setActionLoading(true);
      setError("");
      setSuccessMessage("");

      await updateTicketStatusRequest(id, status);
      setSuccessMessage(`Estado actualizado a ${status}.`);
      await loadTicketData();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "No se pudo actualizar el estado del ticket."
      );
    } finally {
      setActionLoading(false);
    }
  }

  const canEscalate =
    user?.role === "L1" && ticket?.current_level === 1 && !actionLoading;

  const canSetInProgress =
    !!ticket &&
    !actionLoading &&
    (user?.role === "L1" ||
      (user?.role === "L2" && ticket.current_level === 2));

  const canSetClosed =
    !!ticket &&
    !actionLoading &&
    (user?.role === "L1" ||
      (user?.role === "L2" && ticket.current_level === 2));

  return (
    <div style={{ minHeight: "100vh", background: "#f5f7fb", padding: "24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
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
            <h1 style={{ margin: 0 }}>Detalle del Ticket</h1>
            <p style={{ margin: "8px 0 0", color: "#666" }}>
              Usuario: {user?.full_name} | Rol: {user?.role}
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            style={{
              padding: "10px 14px",
              borderRadius: "10px",
              border: "1px solid #d0d7de",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Volver al dashboard
          </button>
        </div>

        {loading && (
          <div
            style={{
              background: "#fff",
              borderRadius: "16px",
              padding: "24px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
            }}
          >
            Cargando detalle del ticket...
          </div>
        )}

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

        {successMessage && (
          <div
            style={{
              background: "#e7f6ec",
              color: "#067647",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "16px",
            }}
          >
            {successMessage}
          </div>
        )}

        {!loading && ticket && (
          <>
            <div
              style={{
                background: "#fff",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                marginBottom: "24px",
              }}
            >
              <h2 style={{ marginTop: 0, marginBottom: "16px" }}>
                {ticket.subject}
              </h2>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                  marginBottom: "20px",
                }}
              >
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

                <span
                  style={{
                    ...getImpactBadgeStyle(ticket.impact),
                    padding: "6px 10px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                >
                  Impact: {ticket.impact}
                </span>

                <span
                  style={{
                    ...getLevelBadgeStyle(ticket.current_level),
                    padding: "6px 10px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                >
                  Nivel {ticket.current_level}
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "16px",
                  marginBottom: "20px",
                }}
              >
                <div>
                  <strong>Tipo:</strong>
                  <div>{ticket.type}</div>
                </div>

                <div>
                  <strong>Producto ID:</strong>
                  <div style={{ wordBreak: "break-all" }}>{ticket.product_id}</div>
                </div>

                <div>
                  <strong>Creado:</strong>
                  <div>{new Date(ticket.created_at).toLocaleString()}</div>
                </div>

                <div>
                  <strong>Actualizado:</strong>
                  <div>{new Date(ticket.updated_at).toLocaleString()}</div>
                </div>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <strong>Descripción:</strong>
                <p style={{ marginBottom: 0 }}>
                  {ticket.description || "Sin descripción"}
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                {canEscalate && (
                  <button
                    onClick={handleEscalate}
                    style={{
                      padding: "10px 14px",
                      borderRadius: "10px",
                      border: "none",
                      background: "#7c3aed",
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Escalar a L2
                  </button>
                )}

                {canSetInProgress && ticket.status !== "IN_PROGRESS" && (
                  <button
                    onClick={() => handleUpdateStatus("IN_PROGRESS")}
                    style={{
                      padding: "10px 14px",
                      borderRadius: "10px",
                      border: "none",
                      background: "#2563eb",
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Pasar a IN_PROGRESS
                  </button>
                )}

                {canSetClosed && ticket.status !== "CLOSED" && (
                  <button
                    onClick={() => handleUpdateStatus("CLOSED")}
                    style={{
                      padding: "10px 14px",
                      borderRadius: "10px",
                      border: "none",
                      background: "#111827",
                      color: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    Cerrar ticket
                  </button>
                )}
              </div>
            </div>

            <div
              style={{
                background: "#fff",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                marginBottom: "24px",
              }}
            >
              <h2 style={{ marginTop: 0 }}>Agregar comentario</h2>

              <form onSubmit={handleCreateComment}>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Escribe un comentario para el ticket..."
                  rows={4}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid #d0d7de",
                    fontSize: "14px",
                    boxSizing: "border-box",
                    resize: "vertical",
                    marginBottom: "12px",
                  }}
                />

                <button
                  type="submit"
                  disabled={commentLoading}
                  style={{
                    padding: "10px 14px",
                    borderRadius: "10px",
                    border: "none",
                    background: "#111827",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  {commentLoading ? "Guardando..." : "Guardar comentario"}
                </button>
              </form>
            </div>

            <div
              style={{
                background: "#fff",
                borderRadius: "16px",
                padding: "24px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
              }}
            >
              <h2 style={{ marginTop: 0 }}>Bitácora de comentarios</h2>

              {comments.length === 0 ? (
                <p>No hay comentarios todavía.</p>
              ) : (
                <div style={{ display: "grid", gap: "16px" }}>
                  {comments.map((comment) => (
                    <div
                      key={comment.comment_id}
                      style={{
                        border: "1px solid #e5e7eb",
                        borderRadius: "12px",
                        padding: "16px",
                        background: "#fafafa",
                      }}
                    >
                      <p style={{ marginTop: 0, marginBottom: "10px" }}>
                        {comment.content}
                      </p>

                      <small style={{ color: "#666" }}>
                        {comment.user_full_name || comment.user_id} | Fecha:{" "}
                        {new Date(comment.created_at).toLocaleString()}
                      </small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default TicketDetailPage;