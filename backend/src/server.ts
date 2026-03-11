import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { testDatabaseConnection } from "./Soporte.Infrastructure/database/db";
import { getAllCustomers } from "./Soporte.Infrastructure/repositories/customer.repository";
import { getProductsByCustomerNit } from "./Soporte.Infrastructure/repositories/product.repository";
import { PostgresUserRepository } from "./Soporte.Infrastructure/repositories/user.repository";
import { PostgresTicketRepository } from "./Soporte.Infrastructure/repositories/ticket.repository";
import { PostgresCommentRepository } from "./Soporte.Infrastructure/repositories/comment.repository";

import { RegisterUserUseCase } from "./Soporte.Application/auth/register-user.usecase";
import { LoginUserUseCase } from "./Soporte.Application/auth/login-user.usecase";
import { CreateTicketUseCase } from "./Soporte.Application/tickets/create-ticket.usecase";
import { ListTicketsUseCase } from "./Soporte.Application/tickets/list-tickets.usecase";
import { GetTicketByIdUseCase } from "./Soporte.Application/tickets/get-ticket-by-id.usecase";
import { EscalateTicketUseCase } from "./Soporte.Application/tickets/escalate-ticket.usecase";
import { UpdateTicketStatusUseCase } from "./Soporte.Application/tickets/update-ticket-status.usecase";
import { CreateCommentUseCase } from "./Soporte.Application/comments/create-comment.usecase";
import { ListCommentsByTicketUseCase } from "./Soporte.Application/comments/list-comments-by-ticket.usecase";
import { generateTicketsPdf } from "./Soporte.Infrastructure/pdf/ticket-report.pdf";

import {
  registerUserSchema,
  loginUserSchema,
} from "./Soporte.API/validators/auth.schemas";
import {
  createTicketSchema,
  updateTicketStatusSchema,
} from "./Soporte.API/validators/ticket.schemas";
import { createCommentSchema } from "./Soporte.API/validators/comment.schemas";

import {
  authMiddleware,
  AuthenticatedRequest,
} from "./Soporte.API/middlewares/auth.middleware";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const userRepository = new PostgresUserRepository();
const ticketRepository = new PostgresTicketRepository();
const commentRepository = new PostgresCommentRepository();

const registerUserUseCase = new RegisterUserUseCase(userRepository);
const loginUserUseCase = new LoginUserUseCase(userRepository);
const createTicketUseCase = new CreateTicketUseCase(ticketRepository);
const listTicketsUseCase = new ListTicketsUseCase(ticketRepository);
const getTicketByIdUseCase = new GetTicketByIdUseCase(ticketRepository);
const escalateTicketUseCase = new EscalateTicketUseCase(ticketRepository);
const updateTicketStatusUseCase = new UpdateTicketStatusUseCase(
  ticketRepository
);
const createCommentUseCase = new CreateCommentUseCase(commentRepository);
const listCommentsByTicketUseCase = new ListCommentsByTicketUseCase(
  commentRepository
);


app.get("/health", (_req, res) => {
  res.status(200).json({
    ok: true,
    message: "Backend running correctly",
  });
});

app.get("/health/db", async (_req, res) => {
  try {
    const dbResult = await testDatabaseConnection();

    res.status(200).json({
      ok: true,
      message: "Database connection successful",
      databaseTime: dbResult.now,
    });
  } catch (error) {
    console.error("Database connection error:", error);

    res.status(500).json({
      ok: false,
      message: "Database connection failed",
    });
  }
});

app.get("/customers", authMiddleware, async (_req, res) => {
  try {
    const customers = await getAllCustomers();

    res.status(200).json({
      ok: true,
      data: customers,
    });
  } catch (error) {
    console.error("Error getting customers:", error);

    res.status(500).json({
      ok: false,
      message: "Error getting customers",
    });
  }
});

app.get("/customers/:nit/products", authMiddleware, async (req, res) => {
  try {
    const { nit } = req.params;
    const products = await getProductsByCustomerNit(nit);

    res.status(200).json({
      ok: true,
      data: products,
    });
  } catch (error) {
    console.error("Error getting products by customer:", error);

    res.status(500).json({
      ok: false,
      message: "Error getting products by customer",
    });
  }
});

app.get(
  "/tickets-report/pdf",
  authMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          ok: false,
          message: "User not authenticated",
        });
      }

      const tickets = await listTicketsUseCase.execute(req.user.role);

      generateTicketsPdf(res, tickets);
    } catch (error) {
      console.error("Error generating PDF report:", error);

      return res.status(500).json({
        ok: false,
        message: "Error generating PDF report",
      });
    }
  }
);

app.post("/auth/register", async (req, res) => {
  try {
    const parsedBody = registerUserSchema.safeParse(req.body);

    if (!parsedBody.success) {
      return res.status(400).json({
        ok: false,
        message: "Validation error",
        errors: parsedBody.error.flatten(),
      });
    }

    const createdUser = await registerUserUseCase.execute(parsedBody.data);

    return res.status(201).json({
      ok: true,
      message: "User created successfully",
      data: {
        user_id: createdUser.user_id,
        full_name: createdUser.full_name,
        email: createdUser.email,
        role: createdUser.role,
        created_at: createdUser.created_at,
      },
    });
  } catch (error) {
    console.error("Error creating user:", error);

    if (
      error instanceof Error &&
      error.message === "A user with this email already exists"
    ) {
      return res.status(409).json({
        ok: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      ok: false,
      message: "Error creating user",
    });
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    const parsedBody = loginUserSchema.safeParse(req.body);

    if (!parsedBody.success) {
      return res.status(400).json({
        ok: false,
        message: "Validation error",
        errors: parsedBody.error.flatten(),
      });
    }

    const loginResult = await loginUserUseCase.execute(parsedBody.data);

    return res.status(200).json({
      ok: true,
      message: "Login successful",
      data: loginResult,
    });
  } catch (error) {
    console.error("Error during login:", error);

    if (error instanceof Error && error.message === "Invalid credentials") {
      return res.status(401).json({
        ok: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      ok: false,
      message: "Error during login",
    });
  }
});

app.post("/tickets", authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        ok: false,
        message: "User not authenticated",
      });
    }

    const parsedBody = createTicketSchema.safeParse(req.body);

    if (!parsedBody.success) {
      return res.status(400).json({
        ok: false,
        message: "Validation error",
        errors: parsedBody.error.flatten(),
      });
    }

    const createdTicket = await createTicketUseCase.execute({
      requester_role: req.user.role,
      assigned_user_id: req.user.user_id,
      ...parsedBody.data,
    });

    return res.status(201).json({
      ok: true,
      message: "Ticket created successfully",
      data: createdTicket,
    });
  } catch (error) {
    console.error("Error creating ticket:", error);

    if (
      error instanceof Error &&
      error.message === "Only L1 users can create tickets"
    ) {
      return res.status(403).json({
        ok: false,
        message: error.message,
      });
    }

    if (error instanceof Error && error.message === "Subject is required") {
      return res.status(400).json({
        ok: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      ok: false,
      message: "Error creating ticket",
    });
  }
});

app.get("/tickets", authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        ok: false,
        message: "User not authenticated",
      });
    }

    const tickets = await listTicketsUseCase.execute(req.user.role);

    return res.status(200).json({
      ok: true,
      data: tickets,
    });
  } catch (error) {
    console.error("Error listing tickets:", error);

    return res.status(500).json({
      ok: false,
      message: "Error listing tickets",
    });
  }
});

app.get(
  "/tickets/:id",
  authMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;

      const ticket = await getTicketByIdUseCase.execute(id);

      if (!ticket) {
        return res.status(404).json({
          ok: false,
          message: "Ticket not found",
        });
      }

      return res.status(200).json({
        ok: true,
        data: ticket,
      });
    } catch (error) {
      console.error("Error getting ticket detail:", error);

      return res.status(500).json({
        ok: false,
        message: "Error getting ticket detail",
      });
    }
  }
);

app.patch(
  "/tickets/:id/escalate",
  authMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          ok: false,
          message: "User not authenticated",
        });
      }

      const { id } = req.params;

      const updatedTicket = await escalateTicketUseCase.execute({
        requester_role: req.user.role,
        ticket_id: id,
      });

      return res.status(200).json({
        ok: true,
        message: "Ticket escalated successfully",
        data: updatedTicket,
      });
    } catch (error) {
      console.error("Error escalating ticket:", error);

      if (
        error instanceof Error &&
        error.message === "Only L1 users can escalate tickets"
      ) {
        return res.status(403).json({
          ok: false,
          message: error.message,
        });
      }

      if (error instanceof Error && error.message === "Ticket not found") {
        return res.status(404).json({
          ok: false,
          message: error.message,
        });
      }

      if (
        error instanceof Error &&
        error.message === "Ticket is already escalated to L2"
      ) {
        return res.status(400).json({
          ok: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        ok: false,
        message: "Error escalating ticket",
      });
    }
  }
);

app.patch(
  "/tickets/:id/status",
  authMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          ok: false,
          message: "User not authenticated",
        });
      }

      const { id } = req.params;
      const parsedBody = updateTicketStatusSchema.safeParse(req.body);

      if (!parsedBody.success) {
        return res.status(400).json({
          ok: false,
          message: "Validation error",
          errors: parsedBody.error.flatten(),
        });
      }

      const updatedTicket = await updateTicketStatusUseCase.execute({
        requester_role: req.user.role,
        ticket_id: id,
        status: parsedBody.data.status,
      });

      return res.status(200).json({
        ok: true,
        message: "Ticket status updated successfully",
        data: updatedTicket,
      });
    } catch (error) {
      console.error("Error updating ticket status:", error);

      if (error instanceof Error && error.message === "Ticket not found") {
        return res.status(404).json({
          ok: false,
          message: error.message,
        });
      }

      if (
        error instanceof Error &&
        error.message === "L2 users can only update level 2 tickets"
      ) {
        return res.status(403).json({
          ok: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        ok: false,
        message: "Error updating ticket status",
      });
    }
  }
);

app.post(
  "/tickets/:id/comments",
  authMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          ok: false,
          message: "User not authenticated",
        });
      }

      const { id } = req.params;

      const ticket = await getTicketByIdUseCase.execute(id);

      if (!ticket) {
        return res.status(404).json({
          ok: false,
          message: "Ticket not found",
        });
      }

      const parsedBody = createCommentSchema.safeParse(req.body);

      if (!parsedBody.success) {
        return res.status(400).json({
          ok: false,
          message: "Validation error",
          errors: parsedBody.error.flatten(),
        });
      }

      const createdComment = await createCommentUseCase.execute({
        ticket_id: id,
        user_id: req.user.user_id,
        content: parsedBody.data.content,
      });

      return res.status(201).json({
        ok: true,
        message: "Comment created successfully",
        data: createdComment,
      });
    } catch (error) {
      console.error("Error creating comment:", error);

      if (
        error instanceof Error &&
        error.message === "Comment content is required"
      ) {
        return res.status(400).json({
          ok: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        ok: false,
        message: "Error creating comment",
      });
    }
  }
);

app.get(
  "/tickets/:id/comments",
  authMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;

      const ticket = await getTicketByIdUseCase.execute(id);

      if (!ticket) {
        return res.status(404).json({
          ok: false,
          message: "Ticket not found",
        });
      }

      const comments = await listCommentsByTicketUseCase.execute(id);

      return res.status(200).json({
        ok: true,
        data: comments,
      });
    } catch (error) {
      console.error("Error listing comments:", error);

      return res.status(500).json({
        ok: false,
        message: "Error listing comments",
      });
    }
  }
);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});