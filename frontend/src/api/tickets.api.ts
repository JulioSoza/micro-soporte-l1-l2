import api from "./axios";

export async function getTicketsRequest() {
  const response = await api.get("/tickets");
  return response.data;
}

export async function getTicketByIdRequest(ticketId: string) {
  const response = await api.get(`/tickets/${ticketId}`);
  return response.data;
}

export async function getCommentsByTicketRequest(ticketId: string) {
  const response = await api.get(`/tickets/${ticketId}/comments`);
  return response.data;
}

export async function createCommentRequest(ticketId: string, content: string) {
  const response = await api.post(`/tickets/${ticketId}/comments`, {
    content,
  });

  return response.data;
}

export async function createTicketRequest(data: {
  product_id: string;
  subject: string;
  description?: string;
  type: "INCIDENT" | "REQUEST";
  impact: "LOW" | "MEDIUM" | "HIGH";
}) {
  const response = await api.post("/tickets", data);
  return response.data;
}

export async function escalateTicketRequest(ticketId: string) {
  const response = await api.patch(`/tickets/${ticketId}/escalate`);
  return response.data;
}

export async function updateTicketStatusRequest(
  ticketId: string,
  status: "OPEN" | "IN_PROGRESS" | "CLOSED"
) {
  const response = await api.patch(`/tickets/${ticketId}/status`, {
    status,
  });

  return response.data;
}

export async function downloadTicketsPdfRequest() {
  const response = await api.get("/tickets-report/pdf", {
    responseType: "blob",
  });

  return response.data;
}