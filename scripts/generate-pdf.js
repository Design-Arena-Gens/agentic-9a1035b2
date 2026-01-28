import { createWriteStream } from 'fs';
import { resolve } from 'path';
import PDFDocument from 'pdfkit';
import ideas from '../data/ideas.js';

const outputPath = resolve('public', 'online-business-ideas.pdf');

const doc = new PDFDocument({ size: 'LETTER', margin: 50 });
const stream = createWriteStream(outputPath);

doc.pipe(stream);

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
  .text('Generated for agentic-9a1035b2', { align: 'center' });

doc.end();

stream.on('finish', () => {
  console.log(`PDF generated at ${outputPath}`);
});

stream.on('error', (error) => {
  console.error('Failed to write PDF file:', error);
  process.exit(1);
});
