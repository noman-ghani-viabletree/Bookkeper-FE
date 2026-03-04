import { CsvBuilder } from 'filefy';
import { jsPDF } from 'jspdf';
import dayjs from 'dayjs';
import 'jspdf-autotable';

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
const exportCSV = (columns, data) => {
  const fileName = dayjs(Date.now()).format('DD-MMM-YYYY');
  const builder = new CsvBuilder(`${fileName}.csv`);
  builder.setColumns(columns).addRows(data).exportFile();
};

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
const exportPDF = (columns, data) => {
  const fileName = dayjs(Date.now()).format('DD-MMM-YYYY');
  const unit = 'pt';
  const size = 'A4';
  const orientation = 'landscape';
  const content = {
    startY: 50,
    head: [columns],
    body: data,
  };
  // eslint-disable-next-line new-cap
  const doc = new jsPDF(orientation, unit, size);
  doc.setFontSize(15);
  doc.text(fileName, 40, 40);
  doc.autoTable(content);
  doc.save(`${fileName}.pdf`);
};

export { exportCSV, exportPDF };
