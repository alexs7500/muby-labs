import { CrmClientRow, CrmOpportunityRow } from '@/lib/crm';
import { CrmQuoteRow } from '@/lib/quotesSales';

export async function downloadQuotePdf(
  quote: CrmQuoteRow,
  client?: CrmClientRow | null,
  opportunity?: CrmOpportunityRow | null
): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;

  // Header Banner (Navy #101827 + Blue accent strip #2563EB)
  doc.setFillColor(16, 24, 39);
  doc.rect(0, 0, pageWidth, 96, 'F');
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 96, pageWidth, 5, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('MUBY LABS', margin, 44);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(203, 213, 225);
  doc.text('International Web Development & Custom Software Studio', margin, 62);
  doc.text('WhatsApp: +51 921 751 075  |  https://mubylabs.com', margin, 76);

  // Right Quote Badge
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('COTIZACIÓN COMERCIAL', pageWidth - margin, 42, { align: 'right' });
  doc.setFontSize(11);
  doc.setTextColor(147, 197, 253);
  doc.text(quote.quote_number, pageWidth - margin, 60, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(226, 232, 240);
  doc.text(`Estado: ${quote.status}`, pageWidth - margin, 76, { align: 'right' });

  // Client & Quote Metadata Card
  let y = 128;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 86, 6, 6, 'FD');

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('CLIENTE / PROSPECTO', margin + 14, y + 18);
  doc.text('DETALLES DE COTIZACIÓN', margin + contentWidth / 2 + 10, y + 18);

  doc.setTextColor(16, 24, 39);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(client?.full_name || 'Cliente por confirmar', margin + 14, y + 36);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(client?.business_name || 'Empresa no especificada', margin + 14, y + 50);
  doc.text(
    [client?.email, client?.phone, client?.country].filter(Boolean).join(' · ') || '—',
    margin + 14,
    y + 64
  );

  doc.setTextColor(16, 24, 39);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  const clippedTitle =
    quote.title.length > 42 ? `${quote.title.slice(0, 40)}...` : quote.title;
  doc.text(clippedTitle, margin + contentWidth / 2 + 10, y + 36);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Emisión: ${quote.created_at.slice(0, 10)}   |   Moneda: ${quote.currency}`,
    margin + contentWidth / 2 + 10,
    y + 50
  );
  doc.text(
    `Vigencia: ${quote.valid_until || '15 días'}   |   Oportunidad: ${
      opportunity ? opportunity.title.slice(0, 24) : 'Directa'
    }`,
    margin + contentWidth / 2 + 10,
    y + 64
  );

  // Items Table Header
  y += 108;
  doc.setFillColor(16, 24, 39);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('SERVICIO / CONCEPTO', margin + 10, y + 15);
  doc.text('CANT.', margin + 315, y + 15, { align: 'right' });
  doc.text('P. UNIT.', margin + 405, y + 15, { align: 'right' });
  doc.text('SUBTOTAL', pageWidth - margin - 10, y + 15, { align: 'right' });

  y += 24;
  doc.setFont('helvetica', 'normal');

  for (const item of quote.items) {
    const descLines = item.description
      ? doc.splitTextToSize(item.description, 255)
      : [];
    const rowHeight = Math.max(28, 20 + descLines.length * 11);

    if (y + rowHeight > 740) {
      doc.addPage();
      y = 48;
    }

    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y + rowHeight, pageWidth - margin, y + rowHeight);

    doc.setTextColor(16, 24, 39);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(item.service_name.slice(0, 48), margin + 10, y + 15);

    if (descLines.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(descLines, margin + 10, y + 27);
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(16, 24, 39);
    doc.text(String(item.quantity), margin + 315, y + 15, { align: 'right' });
    doc.text(
      `${quote.currency} ${Number(item.unit_price).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      margin + 405,
      y + 15,
      { align: 'right' }
    );
    doc.setFont('helvetica', 'bold');
    doc.text(
      `${quote.currency} ${Number(item.line_total).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      pageWidth - margin - 10,
      y + 15,
      { align: 'right' }
    );

    y += rowHeight;
  }

  // Totals Summary Box
  y += 18;
  if (y + 130 > 780) {
    doc.addPage();
    y = 48;
  }

  const boxX = pageWidth - margin - 210;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(boxX, y, 210, 96, 6, 6, 'FD');

  const fmt = (n: number) =>
    `${quote.currency} ${Number(n || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('Subtotal:', boxX + 12, y + 20);
  doc.text(fmt(quote.subtotal), boxX + 198, y + 20, { align: 'right' });

  doc.text(
    `Descuento (${quote.discount_type === 'percent' ? `${quote.discount_value}%` : quote.currency}):`,
    boxX + 12,
    y + 38
  );
  doc.text(`- ${fmt(quote.discount_amount)}`, boxX + 198, y + 38, { align: 'right' });

  doc.text(`Impuestos (${quote.tax_rate}%):`, boxX + 12, y + 56);
  doc.text(fmt(quote.tax_amount), boxX + 198, y + 56, { align: 'right' });

  doc.setDrawColor(203, 213, 225);
  doc.line(boxX + 12, y + 66, boxX + 198, y + 66);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(37, 99, 235);
  doc.text('TOTAL:', boxX + 12, y + 84);
  doc.text(fmt(quote.total), boxX + 198, y + 84, { align: 'right' });

  // Commercial Terms & Notes
  let termsY = y;
  const leftWidth = contentWidth - 228;
  if (quote.commercial_terms || quote.notes) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(16, 24, 39);
    doc.text('CONDICIONES COMERCIALES', margin, termsY + 12);
    termsY += 24;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    if (quote.commercial_terms) {
      const lines = doc.splitTextToSize(quote.commercial_terms, leftWidth);
      doc.text(lines, margin, termsY);
      termsY += lines.length * 11 + 8;
    }
    if (quote.notes) {
      const noteLines = doc.splitTextToSize(`Notas: ${quote.notes}`, leftWidth);
      doc.text(noteLines, margin, termsY);
    }
  }

  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    'MUBY LABS — Technology that transforms businesses. Documento generado para uso comercial.',
    pageWidth / 2,
    pageHeight - 24,
    { align: 'center' }
  );

  doc.save(`${quote.quote_number}.pdf`);
}
