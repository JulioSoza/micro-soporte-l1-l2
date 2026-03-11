import PDFDocument from "pdfkit";
import { Response } from "express";

type TicketReportItem = {
  ticket_id: string;
  subject: string;
  type: string;
  impact: string;
  status: string;
  current_level: number;
  created_at: string;
};

export function generateTicketsPdf(
  res: Response,
  tickets: TicketReportItem[]
): void {
  const doc = new PDFDocument({ margin: 40, size: "A4" });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "attachment; filename=tickets-report.pdf");

  doc.pipe(res);

  doc.fontSize(20).text("Reporte de Tickets", { align: "center" });
  doc.moveDown(0.5);
  doc
    .fontSize(10)
    .text(`Generado: ${new Date().toLocaleString()}`, { align: "center" });

  doc.moveDown(1.5);

  doc.fontSize(12).text(`Total de tickets: ${tickets.length}`);
  doc.moveDown(1);

  let y = doc.y;

  doc.fontSize(10).text("Subject", 40, y);
  doc.text("Type", 220, y);
  doc.text("Impact", 290, y);
  doc.text("Status", 360, y);
  doc.text("Level", 440, y);
  doc.text("Fecha", 490, y);

  y += 20;
  doc.moveTo(40, y - 5).lineTo(555, y - 5).stroke();

  tickets.forEach((ticket) => {
    if (y > 740) {
      doc.addPage();
      y = 50;
    }

    doc.fontSize(9).text(ticket.subject.slice(0, 28), 40, y, { width: 160 });
    doc.text(ticket.type, 220, y, { width: 60 });
    doc.text(ticket.impact, 290, y, { width: 60 });
    doc.text(ticket.status, 360, y, { width: 70 });
    doc.text(String(ticket.current_level), 440, y, { width: 40 });
    doc.text(new Date(ticket.created_at).toLocaleDateString(), 490, y, {
      width: 70,
    });

    y += 22;
  });

  doc.end();
}