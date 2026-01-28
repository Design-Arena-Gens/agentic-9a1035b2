import { NextResponse } from 'next/server';
import { PassThrough } from 'stream';
import PDFDocument from 'pdfkit';
import ideas from '@/data/ideas';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const buildDocument = () => {
  const doc = new PDFDocument({ size: 'LETTER', margin: 50 });

  doc.font('Helvetica-Bold').fontSize(22).text('100 Online Business Ideas', {
    align: 'center',
  });
  doc.moveDown(0.5);
  doc
    .font('Helvetica')
    .fontSize(11.5)
    .fillColor('#374151')
    .text(
      'A curated catalog of online-first ventures spanning digital products, services, and community-driven platforms.',
      { align: 'center' }
    );

  doc.moveDown(1.2);
  doc.fillColor('#111827');

  ideas.forEach((idea, index) => {
    doc
      .font('Helvetica-Bold')
      .fontSize(11.5)
      .fillColor('#2563eb')
      .text(`${String(index + 1).padStart(2, '0')}.`, { continued: true });
    doc
      .font('Helvetica')
      .fontSize(11.5)
      .fillColor('#111827')
      .text(` ${idea}`);
    doc.moveDown(0.3);
  });

  doc.moveDown(1.5);
  doc
    .font('Helvetica-Oblique')
    .fontSize(10)
    .fillColor('#6b7280')
    .text('Generated at agentic-9a1035b2.vercel.app', { align: 'center' });

  return doc;
};

export async function GET() {
  const stream = new PassThrough();
  const doc = buildDocument();

  doc.pipe(stream);
  doc.end();

  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="online-business-ideas.pdf"',
      'Cache-Control': 'no-store',
    },
  });
}
