import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import logo from "../img/gsc.jpeg";
import statement from "../img/statement.png";
import { BlobReader, BlobWriter, ZipWriter } from '@zip.js/zip.js';

const generateStatementPDF = (): Blob => {
  const doc = new jsPDF();
  const imgWidth = 30;
  const imgHeight = 30;
  const pageWidth = doc.internal.pageSize.getWidth();
  doc.addImage(logo, 'PNG', 14, 10, imgWidth, imgHeight);

  const rightImageX = pageWidth - imgWidth - 45;
  const statementWidth = 60;
  const statementHeight = 30;
  doc.addImage(statement, 'PNG', rightImageX, 10, statementWidth, statementHeight);

  let y = 10 + imgHeight + 10;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  const title = 'GSAP SUMMARY OF TOTAL HOLDINGS AS OF May-21';
  doc.text(title, pageWidth / 2, y, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  const leftX = 14;
  const rightX = pageWidth - 14;

  y += 5;

  doc.text('Name: Chit Hnin Phyu', leftX, y += 7);
  doc.text('Reference: 202503160566', rightX, y, { align: 'right' });

  doc.text('Client Code: 111111', leftX, y += 7);
  doc.text('Currency: SGD', rightX, y, { align: 'right' });

  y += 10;
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');

  const startX = 90;
  const colWidth = 30;

  const colGoldX = startX;
  const colSilverX = colGoldX + colWidth;
  const colPlatinumX = colSilverX + colWidth;

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');

  doc.text('GOLD', colGoldX + colWidth / 2, y, { align: 'center' });
  doc.text('SILVER', colSilverX + colWidth / 2, y, { align: 'center' });
  doc.text('PLATINUM', colPlatinumX + colWidth / 2, y, { align: 'center' });

  y += 7;
  const text = 'Total Nett Accumulated Holdings as at Mar-25';
  const x = pageWidth / 1.55;
  const yPos = y;

  doc.text(text, x, yPos, { align: 'center' });

  const textWidth = doc.getTextWidth(text);

  const underlineY = yPos + 1;

  doc.setLineWidth(0.5);
  doc.line(x - textWidth / 2, underlineY, x + textWidth / 2, underlineY);

  doc.setFont('helvetica', 'normal');
  const labelRightX = colGoldX - 10;
  const valueColXs = [
    colGoldX + colWidth - 5,
    colSilverX + colWidth - 5,
    colPlatinumX + colWidth - 5,
  ];

  const drawRightAligned = (text: string, x: number, y: number) => {
    const textWidth = doc.getTextWidth(text);
    doc.text(text, x - textWidth, y);
  };

  y += 7;
  doc.setFont('helvetica', 'bold');
  drawRightAligned('Troy Ounces (Oz)', labelRightX, y);
  doc.setFont('helvetica', 'normal');
  drawRightAligned('6.5892', valueColXs[0], y);
  drawRightAligned('414.1180', valueColXs[1], y);
  drawRightAligned('15.4880', valueColXs[2], y);

  y += 7;
  doc.setFont('helvetica', 'bold');
  drawRightAligned('Gram (g)', labelRightX, y);
  doc.setFont('helvetica', 'normal');
  drawRightAligned('204.9432', valueColXs[0], y);
  drawRightAligned('12,880.5076', valueColXs[1], y);
  drawRightAligned('481.7306', valueColXs[2], y);

  y += 7;
  doc.setFont('helvetica', 'bold');
  drawRightAligned('Average Purchase Price per Oz', labelRightX, y);
  doc.setFont('helvetica', 'normal');
  drawRightAligned('$ 2,071.60', valueColXs[0], y);
  drawRightAligned('$ 26.07', valueColXs[1], y);
  drawRightAligned('$ 1,392.33', valueColXs[2], y);

  const drawRightAlignedWithBg = (
    text: string,
    x: number,
    y: number,
    bgColor: [number, number, number],
    padding: number = 1
  ) => {
    const textWidth = doc.getTextWidth(text);
    const textHeight = 5;

    doc.setFillColor(...bgColor);
    doc.rect(x - textWidth - padding, y - textHeight + 1.5, textWidth + padding * 2, textHeight, 'F');

    doc.setTextColor(0, 0, 0);
    doc.text(text, x - textWidth, y);
  };

  y += 7;
  doc.setFont('helvetica', 'bold');
  drawRightAligned('^Mark-to-Market Value', labelRightX, y);
  doc.setFont('helvetica', 'normal');
  drawRightAlignedWithBg('$ 27,815.78', valueColXs[0], y, [200, 255, 200]); // Light green
  drawRightAlignedWithBg('$ 18,971.45', valueColXs[1], y, [200, 255, 200]); // Light green
  drawRightAlignedWithBg('$ 20,883.25', valueColXs[2], y, [255, 200, 200]); // Light pink

  y += 10;

  const yPos2 = y;

  const part1 = '(If any) # ';
  const part2 = 'Total Holdings Converted or Sold as at Mar-25';

  const xCenter = pageWidth / 1.7;

  doc.setFont('helvetica', 'italic');
  const part1Width = doc.getTextWidth(part1);

  doc.setFont('helvetica', 'bold');
  const part2Width = doc.getTextWidth(part2);

  const totalWidth = part1Width + part2Width;
  const startX2 = xCenter - totalWidth / 2;

  doc.setFont('helvetica', 'italic');
  doc.text(part1, startX2, yPos2);

  doc.setFont('helvetica', 'bold');
  const part2X = startX2 + part1Width;
  doc.text(part2, part2X, yPos2);

  const underlineY2 = yPos2 + 1.5;
  doc.setLineWidth(0.5);
  doc.line(part2X, underlineY2, part2X + part2Width, underlineY2);

  doc.setFont('helvetica', 'normal');

  y += 7;
  drawRightAligned('Troy Ounces (Oz)', labelRightX, y);
  drawRightAligned('4.0000', valueColXs[0], y);
  drawRightAligned('-', valueColXs[1], y);
  drawRightAligned('-', valueColXs[2], y);

  y += 7;
  drawRightAligned('Gram (g)', labelRightX, y);
  drawRightAligned('124.4140', valueColXs[0], y);
  drawRightAligned('-', valueColXs[1], y);
  drawRightAligned('-', valueColXs[2], y);

  y += 10;

  const yPos3 = y;

  const part3 = '';
  const part4 = 'Nett Accumulated Holdings for the Month Mar-25';

  const xCenter2 = pageWidth / 1.7;

  doc.setFont('helvetica', 'italic');
  const part3Width = doc.getTextWidth(part1);

  doc.setFont('helvetica', 'bold');
  const part4Width = doc.getTextWidth(part2);

  const totalWidth3 = part3Width + part4Width;
  const startX3 = xCenter2 - totalWidth3 / 2;

  doc.setFont('helvetica', 'italic');
  doc.text(part3, startX3, yPos3);

  const part3X = startX3 + part3Width;
  doc.setFont('helvetica', 'bold');

  const textToHighlight = part4;
  const textWidth4 = doc.getTextWidth(textToHighlight);
  const textHeight = 5;
  const padding = 1;
  const rectX = part3X - padding;
  const rectY = yPos3 - textHeight + 1;

  doc.setFillColor(200, 230, 255);
  doc.rect(rectX, rectY, textWidth4 + padding * 2, textHeight, 'F');

  doc.setTextColor(0, 0, 0);
  doc.text(textToHighlight, part3X, yPos3);

  const underlineY3 = yPos3 + 1.5;
  doc.setLineWidth(0.5);
  doc.line(part3X, underlineY3, part3X + part4Width, underlineY3);

  y += 7;
  doc.setFont('helvetica', 'bold');
  drawRightAligned('Troy Ounces (Oz)', labelRightX, y);
  doc.setFont('helvetica', 'normal');
  drawRightAligned('-', valueColXs[0], y);
  drawRightAligned('-', valueColXs[1], y);
  drawRightAligned('-', valueColXs[2], y);

  y += 7;
  doc.setFont('helvetica', 'bold');
  drawRightAligned('Gram (g)', labelRightX, y);
  doc.setFont('helvetica', 'normal');
  drawRightAligned('-', valueColXs[0], y);
  drawRightAligned('-', valueColXs[1], y);
  drawRightAligned('-', valueColXs[2], y);

  y += 10;

  const yPos4 = y;

  const part5 = '(If any) # ';
  const part6 = 'Total Holdings Converted or Sold for the Month Mar-25';

  const xCenter3 = pageWidth / 1.7;

  doc.setFont('helvetica', 'italic');
  const part5Width = doc.getTextWidth(part1);

  doc.setFont('helvetica', 'bold');
  const part6Width = doc.getTextWidth(part2);

  const totalWidth4 = part5Width + part6Width;
  const startX4 = xCenter3 - totalWidth4 / 2;

  doc.setFont('helvetica', 'italic');
  doc.text(part5, startX4, yPos4);

  doc.setFont('helvetica', 'bold');
  const part4X = startX4 + part5Width;
  doc.text(part6, part4X, yPos4);

  const underlineY4 = yPos4 + 1.5;
  doc.setLineWidth(0.5);
  doc.line(part4X, underlineY4, part4X + part6Width, underlineY4);

  y += 7;
  doc.setFont('helvetica', 'bold');
  drawRightAligned('Troy Ounces (Oz)', labelRightX, y);
  doc.setFont('helvetica', 'normal');
  drawRightAligned('-', valueColXs[0], y);
  drawRightAligned('-', valueColXs[1], y);
  drawRightAligned('-', valueColXs[2], y);

  y += 7;
  doc.setFont('helvetica', 'bold');
  drawRightAligned('Gram (g)', labelRightX, y);
  doc.setFont('helvetica', 'normal');
  drawRightAligned('-', valueColXs[0], y);
  drawRightAligned('-', valueColXs[1], y);
  drawRightAligned('-', valueColXs[2], y);

  y += 10;

  drawRightAligned('*Monthly Storage Cost (Incl GST):', labelRightX, y);
  drawRightAligned('$ 60.99', valueColXs[0], y);
  drawRightAligned('$ 43.21', valueColXs[1], y);
  drawRightAligned('$ 47.83', valueColXs[2], y);

  y += 7;
  drawRightAligned('*GST for Storage Cost:', labelRightX, y);
  drawRightAligned('$ 5.04', valueColXs[0], y);
  drawRightAligned('$ 3.57', valueColXs[1], y);
  drawRightAligned('$ 3.95', valueColXs[2], y);

  y += 7;
  drawRightAligned('Starting Cash Balance', labelRightX, y);
  drawRightAligned('-', valueColXs[0], y);
  drawRightAligned('-', valueColXs[1], y);
  drawRightAligned('-', valueColXs[2], y);

  y += 7;
  drawRightAligned('Ending Cash Balance', labelRightX, y);
  drawRightAligned('-', valueColXs[0], y);
  drawRightAligned('-', valueColXs[1], y);
  drawRightAligned('-', valueColXs[2], y);

  y += 10;
  drawRightAligned('Total Accumulated Amount as at Mar-25', labelRightX, y);
  drawRightAligned('$ 21,600.00', valueColXs[0], y);
  drawRightAligned('$ 10,800.00', valueColXs[1], y);
  drawRightAligned('$ 21,600.00', valueColXs[2], y);

  y += 7;
  drawRightAligned('Total No. of Months Accumulated', labelRightX, y);
  drawRightAligned('31', valueColXs[0], y);
  drawRightAligned('31', valueColXs[1], y);
  drawRightAligned('31', valueColXs[2], y);

  y += 10;

  const text1 = '^Values are based on GSC Reference (Bid) Price:';
  const date = '1/4/2025';
  const datePosX = doc.getTextWidth(text1) + leftX + 10;
  const textY = y;

  doc.text(text1, leftX, textY);
  doc.text(date, datePosX, textY);

  const dateWidth = doc.getTextWidth(date);
  const underlineY5 = textY + 1.5;
  doc.setDrawColor(0, 0, 0);
  doc.line(datePosX, underlineY5, datePosX + dateWidth, underlineY5);

  y += 7;
  drawRightAligned('Reference Price (Bid)', labelRightX, y);
  drawRightAligned('$ 4,221.42', valueColXs[0], y);
  drawRightAligned('$ 45.81', valueColXs[1], y);
  drawRightAligned('$ 1,348.35', valueColXs[2], y);

  y += 10;

  doc.setFont('helvetica', 'bold');
  doc.text("REMARKS", leftX, y);
  doc.setFontSize(8);
  doc.text("^ Mark-to-Market Value shown is calculated based on GSC Reference Bid Price multiplied by your accumulated holdings.", leftX, y += 5);
  doc.text("*Accumulation on the GoldSilver Central Savings Accumulation Program (GSAP) incurs a storage cost.", leftX, y += 5);
  doc.text("*Storage cost (including GST) has been automatically offset from your accumulated holdings.", leftX, y += 5);
  doc.text("# Indicates the weight that are converted to Physical Delivery or Sold (if any)", leftX, y += 5);

  // doc.save('GSAP_Statement_Mar_2025.pdf');

  return doc.output("blob");
};

const createZipWithPassword = async (fileBlob: Blob, password: string): Promise<Blob> => {
  const zipBlobWriter = new BlobWriter("application/zip");
  const zipWriter = new ZipWriter(zipBlobWriter, {
    password,
    encryptionStrength: 3, // AES-256 encryption
  });

  await zipWriter.add("file.pdf", new BlobReader(fileBlob));
  await zipWriter.close();

  return zipBlobWriter.getData();
};

export const downloadZipwithPassword = async () => {
  try {
    const pdfBlob = generateStatementPDF();

    const password = "1234";

    const zipBlob = await createZipWithPassword(pdfBlob, password);

    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "protected.zip";
    a.click();
    URL.revokeObjectURL(url);
  } catch (err) {
    console.error("Error:", err);
  }
};