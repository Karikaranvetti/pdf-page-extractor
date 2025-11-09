import { PDFDocument } from "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/+esm";

const fileInput = document.getElementById('fileInput');
const fromPage = document.getElementById('fromPage');
const toPage = document.getElementById('toPage');
const extractBtn = document.getElementById('extractBtn');
const resetBtn = document.getElementById('resetBtn');
const statusEl = document.getElementById('status');

function setStatus(msg, err=false){
  statusEl.textContent = msg;
  statusEl.style.color = err ? 'crimson' : '';
}

extractBtn.addEventListener('click', async () => {
  setStatus('');
  const file = fileInput.files && fileInput.files[0];
  if(!file) return setStatus('Please choose a PDF file first.', true);
  const from = parseInt(fromPage.value, 10);
  const to = parseInt(toPage.value, 10);
  if(!from || !to || from < 1 || to < from) return setStatus('Please enter a valid page range (From ≤ To).', true);

  extractBtn.disabled = true;
  setStatus('Loading PDF...');
  try{
    const arrayBuffer = await file.arrayBuffer();
    const srcPdf = await PDFDocument.load(arrayBuffer);
    const total = srcPdf.getPageCount();
    if(from > total) return setStatus(`Source PDF has only ${total} pages.`, true);
    const end = Math.min(to, total);
    const outPdf = await PDFDocument.create();
    const indices = [];
    for(let i = from - 1; i < end; i++) indices.push(i);

    const copied = await outPdf.copyPages(srcPdf, indices);
    copied.forEach(p => outPdf.addPage(p));

    const pdfBytes = await outPdf.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const fileName = (file.name || 'extracted') .replace(/\.pdf$/i, '') + `_pages_${from}_to_${end}.pdf`;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setStatus(`Extraction complete — downloaded ${fileName}`);
  } catch (err){
    console.error(err);
    setStatus('An error occurred while processing the PDF. See console for details.', true);
  } finally {
    extractBtn.disabled = false;
  }
});

resetBtn.addEventListener('click', () => {
  fileInput.value = '';
  fromPage.value = '';
  toPage.value = '';
  setStatus('');
});
