import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { TOOLS } from "../js/registry.js";

const ROOT = new URL("../", import.meta.url);
const SITEMAP_OUT = fileURLToPath(new URL("sitemap.xml", ROOT));
const BASE = "https://patrampdf.karanchauhan.me";

const SLUGS = {
  merge: "merge-pdf",
  split: "split-pdf",
  delete: "delete-pdf-pages",
  organize: "organize-pdf",
  stamp: "stamp-pdf",
  imgOnPdf: "add-image-to-pdf",
  compress: "compress-pdf",
  linearize: "linearize-pdf",
  protect: "protect-pdf",
  unlock: "unlock-pdf",
  repair: "repair-pdf",
  metaStrip: "strip-pdf-metadata",
  pdfText: "pdf-to-text",
  ocr: "ocr-pdf",
  pdfImg: "pdf-to-images",
  imgPdf: "images-to-pdf",
  txtPdf: "text-to-pdf",
  wordPdf: "word-to-pdf",
  xlsxPdf: "excel-to-pdf",
  pptPdf: "powerpoint-to-pdf",
  pdfWord: "pdf-to-word",
  pdfXlsx: "pdf-to-excel",
  pdfPpt: "pdf-to-powerpoint",
};

const today = new Date().toISOString().slice(0, 10);

const KEYWORDS = {
  merge: {
    kw: "merge pdf",
    h1: "Merge PDF online, free and private",
    faqs: [
      { q: "How do I merge PDF files into one?", a: "Open Merge PDFs in Patram PDF, add the PDF files you want to combine, and arrange them in the order you need. Click to merge and download the single combined PDF to your device." },
      { q: "Can I reorder files before merging?", a: "Yes. You can drag files or use the arrows to set the order before merging, so pages end up in the sequence you want." },
      { q: "Is it safe to merge PDFs here?", a: "Yes. Merging happens locally in your browser using on-device processing. Your PDF files are never uploaded to Patram PDF's servers." },
      { q: "Do I need to install software or create an account?", a: "No. Patram PDF runs in your browser with no account or signup. After the required engine loads, it can also work offline." },
      { q: "Can I merge PDFs on my phone or Mac?", a: "Yes. It works in a modern browser on desktop and mobile devices. Performance depends on your device's available memory because processing happens on-device." },
    ],
  },
  split: {
    kw: "split pdf",
    h1: "Split PDF online, free and private",
    faqs: [
      { q: "How do I split a PDF into pages?", a: "Open Split PDF in Patram PDF, choose your PDF, and set the page range you want to keep. The tool creates a new PDF from that range on your device." },
      { q: "Can I extract a specific range of pages?", a: "Yes. You can keep a single range of pages as a new document, which is useful when you only need part of a larger PDF." },
      { q: "Are my files uploaded when I split a PDF?", a: "No. The split runs locally in your browser. Your document stays on your device and is never uploaded to Patram PDF's servers." },
      { q: "Is the PDF splitter free to use?", a: "Yes. Split PDF is free to use in Patram PDF with no account required." },
      { q: "Will splitting affect the original PDF?", a: "No. The tool produces a new PDF from the pages you select. Your original file remains unchanged on your device." },
    ],
  },
  delete: {
    kw: "delete pdf pages",
    h1: "Delete PDF pages online, free and private",
    faqs: [
      { q: "How do I delete pages from a PDF?", a: "Open Delete pages in Patram PDF, load your PDF, and enter the page numbers or ranges you want to remove. The tool builds a new PDF without those pages." },
      { q: "Can I delete specific pages or ranges?", a: "Yes. You can remove pages by number or range, for example 2, 5-8, then save the updated PDF." },
      { q: "Are my documents uploaded when removing pages?", a: "No. Page removal happens on your device in the browser. Your files are never uploaded to Patram PDF's servers." },
      { q: "Does deleting pages change the rest of the document?", a: "The selected pages are removed and the remaining pages are kept in order in a new PDF. Your original file is not overwritten unless you save over it yourself." },
    ],
  },
  organize: {
    kw: "organize pdf pages",
    h1: "Organize PDF pages online, free and private",
    faqs: [
      { q: "How do I rearrange PDF pages?", a: "Open Organize & rotate in Patram PDF, load your document, then reorder, rotate, or drop pages as needed. When you are ready, rebuild and download the new PDF." },
      { q: "Can I reorder and rotate pages in the same PDF?", a: "Yes. You can reorder, rotate, or remove pages in one pass, then save the rebuilt PDF to your device." },
      { q: "Is organizing PDFs private?", a: "Yes. The tool runs locally in your browser using on-device processing. Your files never leave your device and are not uploaded." },
      { q: "Do I need an account to organize PDF pages?", a: "No. Patram PDF is free to use without signup. Open the tool in your browser and work directly with your file." },
    ],
  },
  stamp: {
    kw: "add page numbers to pdf",
    h1: "Add page numbers to PDF online, free and private",
    faqs: [
      { q: "How do I add page numbers to a PDF?", a: "Open Stamp & page numbers in Patram PDF, load your PDF, and choose the page number or text stamp options you want. The updated PDF is generated on your device." },
      { q: "Can I add watermarks or page numbers?", a: "Yes. You can add a watermark, header/footer text, or page numbers to your PDF before saving it." },
      { q: "Are stamped PDFs uploaded to a server?", a: "No. Stamping happens in your browser on your device. Your document is never uploaded to Patram PDF's servers." },
      { q: "Can I customize the stamp text?", a: "Yes. You can enter the text you want to use for a watermark or header/footer and apply it before downloading the result." },
    ],
  },
  imgOnPdf: {
    kw: "add image to pdf",
    h1: "Add image to PDF online, free and private",
    faqs: [
      { q: "How do I add an image to a PDF?", a: "Open Add image to PDF in Patram PDF, select your PDF, then place an image such as a logo, signature, or photo on the page. Save the updated PDF to your device." },
      { q: "Can I place an image anywhere on a page?", a: "Yes. You can drop a logo, signature, or photo anywhere on a page, then save the finished PDF." },
      { q: "Is it safe to add a signature image to a PDF here?", a: "Yes. The image and PDF are processed locally in your browser. Patram PDF does not upload your files to its servers." },
      { q: "What image files can I use?", a: "You can place common image files such as JPG and PNG onto a PDF page in Patram PDF. The exact formats you can load depend on what your browser supports, so standard web image files work best. The image is added on your device and saved into the PDF you download." },
    ],
  },
  compress: {
    kw: "compress pdf",
    h1: "Compress PDF online, free and private",
    faqs: [
      { q: "How do I compress a PDF without losing important quality?", a: "Open Compress PDF in Patram PDF, choose a compression option, and run it on your device. You can pick lighter cleanup or stronger image downsampling depending on the result you need." },
      { q: "What compression options are available?", a: "You can shrink file size with options ranging from lossless cleanup to full image downsampling. The right choice depends on whether you want smaller size or higher visual fidelity." },
      { q: "Are my files uploaded when compressing a PDF?", a: "No. Compression runs locally in your browser. Your PDF is never uploaded to Patram PDF's servers." },
      { q: "Is the PDF compressor free?", a: "Yes. Compress PDF is free to use in Patram PDF with no account or signup." },
      { q: "Why didn't my PDF get much smaller?", a: "Some PDFs are already optimized or contain mostly text and vector content. In those cases, image downsampling may help less, while cleanup can still remove unnecessary data." },
    ],
  },
  linearize: {
    kw: "linearize pdf",
    h1: "Linearize PDF online, free and private",
    faqs: [
      { q: "What does linearizing a PDF do?", a: "Linearizing (also called fast web view optimization) restructures a PDF so compatible viewers can display the first pages sooner while the rest loads. It does not change the visible content." },
      { q: "When should I linearize a PDF?", a: "Use it when a PDF will be viewed online and you want faster page-by-page loading. It is most useful for larger documents served over the web." },
      { q: "Is linearizing a PDF private?", a: "Yes. The optimization runs on your device using WebAssembly (qpdf). Your file is never uploaded to Patram PDF's servers." },
      { q: "Does linearization reduce PDF file size?", a: "Not necessarily. Linearization is mainly about faster web viewing. If you need a smaller file, use the Compress PDF tool instead." },
    ],
  },
  protect: {
    kw: "password protect pdf",
    h1: "Password protect PDF online, free and private",
    faqs: [
      { q: "How do I password protect a PDF?", a: "Open Protect PDF in Patram PDF, select your file, and set a password. The encrypted PDF is created on your device and you can download it immediately." },
      { q: "How is the PDF protected?", a: "Patram PDF encrypts the PDF with the password you provide using AES-256 encryption. The protection is applied on your device through the qpdf WebAssembly engine, not on a remote server. Keep the password safe, because it is needed to open or remove the protection later." },
      { q: "Are my PDF and password uploaded?", a: "No. Encryption happens locally in your browser. Your file and password are not uploaded to Patram PDF's servers." },
      { q: "What if I forget the password?", a: "Keep the password somewhere safe. If you lose it, Patram PDF cannot recover it because the file is encrypted on your device and never sent to a server." },
    ],
  },
  unlock: {
    kw: "remove pdf password",
    h1: "Remove PDF password online, free and private",
    faqs: [
      { q: "How do I remove a password from a PDF?", a: "Open Unlock PDF in Patram PDF, load the protected file, and enter the password you already know. The tool creates an unlocked copy on your device." },
      { q: "Can I remove a PDF password if I don't know it?", a: "No. You must know the existing password to unlock the PDF. Patram PDF does not bypass or crack document passwords." },
      { q: "Is it safe to unlock a PDF here?", a: "Yes. Unlocking runs locally in your browser using WebAssembly. Your PDF and password are never uploaded to Patram PDF's servers." },
      { q: "Will unlocking change the PDF content?", a: "The goal is to remove password protection while keeping the document content intact. You should review the unlocked copy after saving it." },
    ],
  },
  repair: {
    kw: "repair pdf",
    h1: "Repair PDF online, free and private",
    faqs: [
      { q: "How do I repair a damaged PDF?", a: "Open Repair PDF in Patram PDF and select the damaged file. The tool attempts to rebuild the file structure on your device and lets you download the repaired copy." },
      { q: "What does repairing a PDF do?", a: "Repair attempts to rebuild a damaged PDF's internal structure, including cross-reference recovery, so the file can be opened more reliably. It can help with some structural problems that prevent a PDF from loading correctly. It cannot recover content that is missing or severely corrupted in the original file." },
      { q: "Can every broken PDF be fixed?", a: "Not always. Repair can help with structural issues, but it cannot recover content that is missing or severely corrupted in the original file." },
      { q: "Are damaged PDFs uploaded for repair?", a: "No. Repair runs locally in your browser using WebAssembly. Your file is never uploaded to Patram PDF's servers." },
    ],
  },
  metaStrip: {
    kw: "remove pdf metadata",
    h1: "Remove PDF metadata online, free and private",
    faqs: [
      { q: "How do I remove metadata from a PDF?", a: "Open Strip metadata in Patram PDF, select your PDF, and run the tool. It creates a cleaned copy with selected metadata removed on your device." },
      { q: "What metadata can be removed?", a: "You can remove author, title, software traces, and XMP data from a PDF. This helps reduce hidden document information before sharing." },
      { q: "Does removing metadata change the visible PDF pages?", a: "Metadata removal targets hidden document properties, not the visible page content. You should still review the cleaned file before sharing it." },
      { q: "Are my files uploaded during metadata removal?", a: "No. The cleanup runs locally in your browser. Your PDF is never uploaded to Patram PDF's servers." },
    ],
  },
  pdfText: {
    kw: "pdf to text",
    h1: "PDF to text online, free and private",
    faqs: [
      { q: "How do I extract text from a PDF?", a: "Open PDF to Text in Patram PDF, load your document, and run the extraction. The tool pulls out the selectable text layer so you can copy or save it." },
      { q: "Does this work on scanned PDFs?", a: "This tool extracts existing selectable text. For scanned or image-only PDFs, use the OCR scanned PDF tool instead." },
      { q: "Is PDF to text conversion private?", a: "Yes. Text extraction runs on your device in the browser. Your PDF is never uploaded to Patram PDF's servers." },
      { q: "Is PDF to text free?", a: "Yes. Patram PDF's PDF to Text tool is free to use with no account required." },
    ],
  },
  ocr: {
    kw: "ocr pdf",
    h1: "OCR PDF online, free and private",
    faqs: [
      { q: "How do I OCR a scanned PDF?", a: "Open OCR scanned PDF in Patram PDF, select your scanned document, and start recognition. The tool reads text from image-based pages using on-device OCR." },
      { q: "Can it read scanned PDFs?", a: "Yes. It can read text from scanned or image PDFs using on-device OCR. Results depend on scan quality, language, and page clarity." },
      { q: "Does OCR upload my scanned document?", a: "No. OCR processing runs in your browser. OCR may download language data when needed, but your document content is not uploaded to Patram PDF's servers." },
      { q: "Do I need an internet connection for OCR?", a: "An internet connection may be needed the first time to download OCR assets or language data. After required assets are cached, reuse can be faster and more offline-friendly." },
    ],
  },
  pdfImg: {
    kw: "pdf to jpg",
    h1: "PDF to JPG online, free and private",
    faqs: [
      { q: "How do I convert a PDF to JPG?", a: "Open PDF to Images in Patram PDF, load your PDF, and render the pages. You can save one page, all pages, or download them as a zip." },
      { q: "Can I save pages as images?", a: "Yes. Each page is rendered to a JPG, and you can save one, all of them, or a zip depending on what you need." },
      { q: "Are my PDF pages uploaded during conversion?", a: "No. Rendering happens locally in your browser. Your PDF is never uploaded to Patram PDF's servers." },
      { q: "Does this convert every page of the PDF?", a: "You can render the pages you need. The tool supports saving individual images or exporting all rendered pages together." },
    ],
  },
  imgPdf: {
    kw: "jpg to pdf",
    h1: "JPG to PDF online, free and private",
    faqs: [
      { q: "How do I convert JPG to PDF?", a: "Open Images to PDF in Patram PDF, add your JPG or PNG images, arrange them if needed, and create the PDF. The finished file is downloaded to your device." },
      { q: "Which image formats can I convert?", a: "You can place JPG or PNG images onto pages, one per image. This covers the most common photo and scan formats." },
      { q: "Can I combine multiple images into one PDF?", a: "Yes. You can add multiple images and place them into a single PDF, with one image per page." },
      { q: "Are my images uploaded when making a PDF?", a: "No. The conversion runs locally in your browser. Your images are never uploaded to Patram PDF's servers." },
      { q: "Is JPG to PDF free to use?", a: "Yes. Patram PDF's image-to-PDF tool is free and does not require an account." },
    ],
  },
  txtPdf: {
    kw: "text to pdf",
    h1: "Text to PDF online, free and private",
    faqs: [
      { q: "How do I convert text to a PDF?", a: "Open Text to PDF in Patram PDF, type or paste your text (or load a .txt file), then export it as a PDF. The file is created on your device." },
      { q: "Can I create a PDF from typed text?", a: "Yes. You can type or paste text, or load a .txt file, and export a PDF without using another app." },
      { q: "Is my text uploaded when creating the PDF?", a: "No. The PDF is generated locally in your browser. Your text is not uploaded to Patram PDF's servers." },
      { q: "Do I need to sign up to make a text PDF?", a: "No. The tool is free to use in your browser with no account or signup." },
    ],
  },
  wordPdf: {
    kw: "word to pdf",
    h1: "Word to PDF online, free and private",
    faqs: [
      { q: "How do I convert Word to PDF?", a: "Open Word to PDF in Patram PDF, select your .docx file, and choose the conversion option that fits your document. The PDF is created on your device." },
      { q: "Does it support .docx files?", a: "Yes. It converts .docx files to PDF, with a quick re-typeset option or full formatting via your browser's print engine." },
      { q: "Are Word files uploaded during conversion?", a: "No. Conversion runs locally in your browser. Your document is never uploaded to Patram PDF's servers." },
      { q: "Is Word to PDF conversion free?", a: "Yes. Patram PDF converts Word documents to PDF for free with no account required." },
    ],
  },
  xlsxPdf: {
    kw: "excel to pdf",
    h1: "Excel to PDF online, free and private",
    faqs: [
      { q: "How do I convert Excel to PDF?", a: "Open Excel / CSV to PDF in Patram PDF, select your spreadsheet, and generate the PDF. The spreadsheet is rendered as a formatted table on your device." },
      { q: "Can I convert spreadsheets to PDF?", a: "Yes. It renders a spreadsheet as a formatted table PDF. You can use it for common spreadsheet-to-PDF needs without uploading the file." },
      { q: "Are spreadsheet files uploaded?", a: "No. The conversion happens locally in your browser. Your spreadsheet data is never uploaded to Patram PDF's servers." },
      { q: "Does this support CSV files too?", a: "Yes. The tool is designed for Excel/CSV style spreadsheet input and renders it as a PDF table." },
    ],
  },
  pptPdf: {
    kw: "powerpoint to pdf",
    h1: "PowerPoint to PDF online, free and private",
    faqs: [
      { q: "How do I convert PowerPoint to PDF?", a: "Open PowerPoint to PDF in Patram PDF, choose your .pptx file, and run the conversion. The tool lays out slide text onto a landscape PDF on your device." },
      { q: "How are slides converted?", a: "Each slide's text is laid out on a landscape PDF. This is useful for quick, private slide-to-PDF conversion in the browser." },
      { q: "Are PowerPoint files uploaded?", a: "No. The conversion runs locally in your browser. Your presentation is never uploaded to Patram PDF's servers." },
      { q: "Is PowerPoint to PDF free?", a: "Yes. Patram PDF converts PowerPoint files to PDF for free with no account required." },
    ],
  },
  pdfWord: {
    kw: "pdf to word",
    h1: "PDF to Word online, free and private",
    faqs: [
      { q: "How do I convert PDF to Word?", a: "Open PDF to Word in Patram PDF, select your PDF, and start the conversion. The tool rebuilds an editable .docx on your device that you can download." },
      { q: "What can be extracted to Word?", a: "It rebuilds an editable .docx with flowing text, tables, and images. The result depends on how the original PDF was created." },
      { q: "Are my PDFs uploaded during conversion?", a: "No. Conversion runs on your device in the browser. Your PDF is never uploaded to Patram PDF's servers." },
      { q: "Why is there a one-time download?", a: "This tool uses a high-fidelity engine (pdf2docx, about 33 MB) that is downloaded once on first use. After that, it is cached on your device for faster, offline-friendly use." },
      { q: "Is PDF to Word conversion free?", a: "Yes. Patram PDF's PDF to Word tool is free to use with no account required." },
    ],
  },
  pdfXlsx: {
    kw: "pdf to excel",
    h1: "PDF to Excel online, free and private",
    faqs: [
      { q: "How do I convert PDF to Excel?", a: "Open PDF to Excel in Patram PDF, select your PDF, and run the conversion. The tool detects tables and exports them to an .xlsx workbook on your device." },
      { q: "How are tables extracted?", a: "It detects real tables into an .xlsx workbook, with a sheet per page. Results are best when the PDF contains clear, structured tables." },
      { q: "Are PDFs uploaded when converting to Excel?", a: "No. The conversion runs locally in your browser. Your PDF is never uploaded to Patram PDF's servers." },
      { q: "Why does PDF to Excel need a download the first time?", a: "It uses a table-detection engine (pdfplumber, about 8 MB) that is downloaded once on first use. After that, it is cached on your device for faster, offline-friendly use." },
      { q: "Will scanned tables convert to Excel?", a: "This tool is designed for PDFs with detectable table structure. For scanned image-only documents, OCR may be needed first and results can vary." },
    ],
  },
  pdfPpt: {
    kw: "pdf to powerpoint",
    h1: "PDF to PowerPoint online, free and private",
    faqs: [
      { q: "How do I convert PDF to PowerPoint?", a: "Open PDF to PowerPoint in Patram PDF, choose your PDF, and select the mode you need. The tool creates a slide deck on your device." },
      { q: "How are pages converted to slides?", a: "Each PDF page becomes a slide in the output deck, using a pixel-faithful rendering so the layout stays close to the original page. If you need to edit the content, you can choose the option that extracts editable text instead. The conversion runs locally on your device and produces a downloadable PowerPoint file." },
      { q: "Are my PDFs uploaded during conversion?", a: "No. The conversion runs locally in your browser. Your PDF is never uploaded to Patram PDF's servers." },
      { q: "Is PDF to PowerPoint free?", a: "Yes. Patram PDF's PDF to PowerPoint tool is free to use with no account required." },
    ],
  },
};

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const KW_ACRONYMS = { pdf: "PDF", jpg: "JPG", ocr: "OCR", powerpoint: "PowerPoint" };
function capKw(kw) {
  return kw
    .split(" ")
    .map((w, i) => KW_ACRONYMS[w] ?? (w === "to" && i > 0 ? "to" : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
}
function dispKw(kw) {
  return kw.replace(/\b(pdf|jpg|ocr|powerpoint)\b/g, (m) => KW_ACRONYMS[m]);
}

function urlEntry(loc, priority) {
  return [
    "  <url>",
    `    <loc>${loc}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    "    <changefreq>monthly</changefreq>",
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
}

const toolList = TOOLS.filter((t) => !t.group).map((t) => {
  const slug = SLUGS[t.id];
  if (!slug) throw new Error(`No slug mapping for tool id "${t.id}"`);
  return { ...t, slug, url: `${BASE}/${slug}` };
});

// map tool id -> category for related tools
const catById = (() => {
  let cat = null;
  const m = new Map();
  for (const t of TOOLS) {
    if (t.group) { cat = t.group; continue; }
    m.set(t.id, cat);
  }
  return m;
})();

function techNote(tool) {
  if (tool.heavy) {
    return `The first time you use this tool, Patram PDF downloads its ${tool.heavy.label} (about ${tool.heavy.mb} MB) from a CDN; after that, the engine is cached for offline use.`;
  }
  if (tool.badge === "IN-BROWSER") {
    return "This tool runs with in-browser engines loaded on demand; after the first load, required assets can be reused from cache for faster, offline-friendly use.";
  }
  if (tool.badge === "QPDF") {
    return "This tool runs on your device using WebAssembly (qpdf). The engine is loaded when needed and cached after the first download so future use is faster and can work offline.";
  }
  return "This tool runs on your device using Python compiled to WebAssembly (Pyodide). The engine loads on demand and is cached after the first download so it can work offline on later visits.";
}

function pageCopy(tool) {
  const heavySentence = tool.heavy
    ? ` Because this conversion uses the ${tool.heavy.label}, expect a one-time engine download of about ${tool.heavy.mb} MB on first use before processing begins.`
    : "";
  const privacy = `Everything happens locally in your browser: your files are processed on-device via WebAssembly and are never uploaded to Patram PDF’s servers. No account or signup is required, and your documents stay private on your own machine.${heavySentence}`;
  const p1 = `${tool.desc} Patram PDF’s ${tool.name} tool helps you handle this task directly in your browser without sending documents anywhere else. It is designed for quick, private document work where you keep full control over your files from start to finish.`;
  const p2 = `${privacy} ${techNote(tool)} Open the tool when you are ready, choose your files or input, review the options, and save the finished result back to your device.`;
  return { p1, p2 };
}

function howToSteps(tool) {
  return [
    `Open <a href="/#/${tool.id}">${esc(tool.name)}</a> in Patram PDF and add the file or content you want to work with.`,
    `Adjust the available options for ${esc(tool.name.toLowerCase())}, then start processing on your device.`,
    `Review the result and download the finished output — your files never leave this device.`,
  ];
}

function footerNav(currentSlug) {
  const items = toolList.map((t) => {
    const cls = t.slug === currentSlug ? ' class="current"' : "";
    return `<a${cls} href="/${t.slug}">${esc(t.name)}</a>`;
  });
  const privacyCls = currentSlug === "privacy" ? ' class="current"' : "";
  items.push(`<a${privacyCls} href="/privacy">Privacy</a>`);
  const altCls = currentSlug === "ilovepdf-alternative" ? ' class="current"' : "";
  items.push(`<a${altCls} href="/ilovepdf-alternative">iLovePDF alternative</a>`);
  return `<nav class="tool-nav" aria-label="All Patram PDF tools">\n      ${items.join("\n      ")}\n    </nav>`;
}

function relatedTools(tool) {
  const cat = catById.get(tool.id);
  const group = toolList.filter((t) => t.id !== tool.id && catById.get(t.id) === cat);
  if (group.length === 0) return "";
  const picks = group.slice(0, Math.min(4, group.length));
  const links = picks.map((t) => `<li><a href="/${t.slug}">${esc(t.name)}</a></li>`).join("\n      ");
  return `\n    <h2>Related tools</h2>\n    <ul>\n      ${links}\n    </ul>`;
}

function toolPageHtml(tool) {
  const meta = KEYWORDS[tool.id];
  if (!meta) throw new Error(`No KEYWORDS entry for tool id "${tool.id}"`);
  const kwCap = capKw(meta.kw);
  const title = `${kwCap} Online Free - No Upload | Patram PDF`;
  const metaDesc = `${kwCap}: ${tool.desc} Free, no upload, runs on your device.`;
  const canonical = `${BASE}/${tool.slug}`;
  const { p2 } = pageCopy(tool);
  const p1 = `${tool.desc} Use Patram PDF to ${meta.kw} online for free in your browser — no upload and no account — so you can handle this task privately on your own device.`;
  const steps = howToSteps(tool).map((s) => `        <li>${s}</li>`).join("\n");
  const nav = footerNav(tool.slug);

  const toolFaqs = [...meta.faqs];
  const defaultFaqs = [
    { q: `Is ${dispKw(meta.kw)} free?`, a: `Yes. ${kwCap} with Patram PDF is completely free to use. No account, signup, or payment is required to use this tool.` },
    { q: "Do my files get uploaded?", a: "No. Your files are processed on your device in your browser and are never uploaded to Patram PDF's servers. Your documents stay private on your own machine." },
  ];

  const hasFreeEquivalent = toolFaqs.some((f) => /\bfree\b/i.test(f.q));
  const hasUploadEquivalent = toolFaqs.some((f) =>
    /\bupload(?:ed|s)?\b/i.test(f.q) ||
    /\bprivate\b/i.test(f.q) ||
    /\bsafe\b/i.test(f.q) ||
    /\bfiles? (?:leave|sent|stored)\b/i.test(f.q)
  );

  // Keep the one-time download note for heavy tools if not already covered by a tool-specific FAQ.
  if (tool.heavy && !toolFaqs.some((f) => /one-time download|download the first time/i.test(f.q))) {
    toolFaqs.push({
      q: "Why is there a one-time download?",
      a: `This tool uses the ${tool.heavy.label} (about ${tool.heavy.mb} MB), which is downloaded once on first use. After that, it is cached on your device for faster, offline-friendly use.`,
    });
  }

  // Add defaults only when no tool-specific equivalent exists and there is room.
  // Never cut tool-specific FAQs.
  const finalFaqs = [...toolFaqs];
  for (const def of defaultFaqs) {
    if (finalFaqs.length >= 6) break;
    const isFree = /\bfree\b/i.test(def.q);
    const isUpload = /\bupload/i.test(def.q);
    if (isFree && hasFreeEquivalent) continue;
    if (isUpload && hasUploadEquivalent) continue;
    finalFaqs.push(def);
  }

  // Dedupe by normalized question (defensive), preserving order.
  const seenQ = new Set();
  const uniqueFaqs = finalFaqs.filter((f) => {
    const k = f.q.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (seenQ.has(k)) return false;
    seenQ.add(k);
    return true;
  });
  const cappedFaqs = uniqueFaqs.slice(0, 6);
  // If dedupe/cap somehow produced fewer than 4 (shouldn't happen), that's a generator bug.
  if (cappedFaqs.length < 4) throw new Error(`Too few FAQs for ${tool.id}: ${cappedFaqs.length}`);

  const faqSection = cappedFaqs.map((f) => `      <h3>${esc(f.q)}</h3>\n      <p>${esc(f.a)}</p>`).join("\n");

  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: metaDesc,
    url: canonical,
    isPartOf: {
      "@type": "WebApplication",
      name: "Patram PDF",
      url: `${BASE}/`,
    },
  };
  const softwareLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${tool.name} - Patram PDF`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (Web browser)",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    url: canonical,
    description: `${tool.desc} Runs locally in your browser; files are never uploaded.`,
    isAccessibleForFree: true,
    featureList: [
      tool.desc,
      "On-device processing (files never uploaded)",
      "No account required",
      "Free to use",
    ],
    publisher: {
      "@type": "Organization",
      name: "Patram PDF",
      url: `${BASE}/`,
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cappedFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(metaDesc)}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Patram PDF" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(metaDesc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${BASE}/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Patram PDF — free PDF tools that run in your browser. No upload, ever." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(metaDesc)}" />
  <meta name="twitter:image" content="${BASE}/og.png" />
  <meta name="theme-color" content="#14532d" />
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <link rel="manifest" href="./manifest.webmanifest" />
  <link rel="stylesheet" href="./styles.css" />
  <script type="application/ld+json">${JSON.stringify(webPageLd)}</script>
  <script type="application/ld+json">${JSON.stringify(softwareLd)}</script>
  <script type="application/ld+json">${JSON.stringify(faqLd)}</script>
</head>
<body>
  <main class="tool-page" id="main">
    <p><a href="/">← Back to all tools</a></p>
    <h1>${esc(meta.h1)}</h1>
    <p>${esc(p1)}</p>
    <p>${esc(p2)}</p>

    <h2>How to use ${esc(tool.name)}</h2>
    <ol>
${steps}
    </ol>

    <h2>Frequently asked questions</h2>
${faqSection}
${relatedTools(tool)}

    <p><a class="open-tool" href="/#/${tool.id}">Open ${esc(tool.name)}</a></p>
  </main>

  <footer class="tool-page-footer">
    <p><a href="/">All Patram PDF tools</a></p>
    <p class="foot-note">Patram PDF · <span lang="sa">Patram (पत्र):</span> Sanskrit for leaf, page, document.</p>
${nav}
  </footer>
</body>
</html>
`;
}

function privacyPageHtml() {
  const title = "Privacy - what Patram PDF does with your files | Patram PDF";
  const metaDesc = "What Patram PDF does with your files: on-device WebAssembly processing, when network access is needed, and how you can verify privacy claims yourself.";
  const canonical = `${BASE}/privacy`;
  const nav = footerNav("privacy");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: metaDesc,
    url: canonical,
    isPartOf: {
      "@type": "WebApplication",
      name: "Patram PDF",
      url: `${BASE}/`,
    },
  };

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(metaDesc)}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Patram PDF" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(metaDesc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${BASE}/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Patram PDF — free PDF tools that run in your browser. No upload, ever." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(metaDesc)}" />
  <meta name="twitter:image" content="${BASE}/og.png" />
  <meta name="theme-color" content="#14532d" />
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <link rel="manifest" href="./manifest.webmanifest" />
  <link rel="stylesheet" href="./styles.css" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <main class="tool-page" id="main">
    <p><a href="/">← Back to all tools</a></p>
    <h1>Privacy</h1>

    <section>
      <h2>The short version</h2>
      <p>Your files are processed on your own device by WebAssembly engines; they are never uploaded; there is no account.</p>
    </section>

    <section>
      <h2>What needs the network, and when</h2>
      <p>The site itself and its engines (Pyodide, qpdf, pdf.js, tesseract.js) load from cdn.jsdelivr.net on first use. OCR additionally downloads language data and needs a connection while recognizing. Heavy engines (pdf2docx, pdfplumber, PyMuPDF) download once, on demand, with the size shown first. After download, engines are cached and tools work offline.</p>
    </section>

    <section>
      <h2>What to check yourself</h2>
      <p>DevTools network tab shows engine downloads on first use and no file uploads ever. DevTools &gt; Application &gt; Cache Storage shows what the service worker stored. The full source is at <a href="https://github.com/kckckc23/patram">github.com/kckckc23/patram</a> (AGPL-3.0).</p>
    </section>

    <section>
      <h2>Hosting</h2>
      <p>The site is served by Vercel, which processes standard web server logs (IP address, browser) as any host does, and loads Vercel Web Analytics (anonymous page-view counts, no cookies). No ads, no third-party trackers, no file content leaves the device.</p>
    </section>

    <section>
      <h2>Contact</h2>
      <p>Contact: the GitHub repo's issue tracker at <a href="https://github.com/kckckc23/patram/issues">github.com/kckckc23/patram/issues</a>.</p>
    </section>
  </main>

  <footer class="tool-page-footer">
    <p><a href="/">All Patram PDF tools</a></p>
    <p class="foot-note">Patram PDF · <span lang="sa">Patram (पत्र):</span> Sanskrit for leaf, page, document.</p>
${nav}
  </footer>
</body>
</html>
`;
}

function alternativePageHtml() {
  const title = "iLovePDF Alternative: Free PDF Tools, No Upload | Patram PDF";
  const metaDesc = "Patram PDF is a free iLovePDF alternative where files never leave your device - merge, split, compress, convert and OCR in your browser. No account, no upload.";
  const canonical = `${BASE}/ilovepdf-alternative`;
  const nav = footerNav("ilovepdf-alternative");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: metaDesc,
    url: canonical,
    isPartOf: {
      "@type": "WebApplication",
      name: "Patram PDF",
      url: `${BASE}/`,
    },
  };

  const toolLinks = [
    ["Merge PDFs", "/merge-pdf"],
    ["Split PDF", "/split-pdf"],
    ["Compress PDF", "/compress-pdf"],
    ["Convert to PDF", "/word-to-pdf"],
    ["Convert from PDF", "/pdf-to-word"],
    ["OCR scanned PDF", "/ocr-pdf"],
  ].map(([name, href]) => `<a href="${href}">${esc(name)}</a>`).join(", ");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(metaDesc)}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Patram PDF" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(metaDesc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${BASE}/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Patram PDF — free PDF tools that run in your browser. No upload, ever." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(metaDesc)}" />
  <meta name="twitter:image" content="${BASE}/og.png" />
  <meta name="theme-color" content="#14532d" />
  <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
  <link rel="manifest" href="./manifest.webmanifest" />
  <link rel="stylesheet" href="./styles.css" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <main class="tool-page" id="main">
    <p><a href="/">← Back to all tools</a></p>
    <h1>A free iLovePDF alternative that never uploads your files</h1>
    <p>Patram PDF offers the same kinds of everyday PDF tools — merge, split, compress, convert and OCR — with one key difference: where your files go. With Patram PDF, documents are processed on your device in your browser instead of being sent to a server for processing.</p>

    <h2>Comparison</h2>
    <table>
      <thead>
        <tr>
          <th scope="col">Feature</th>
          <th scope="col">iLovePDF</th>
          <th scope="col">Patram PDF</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Where files are processed</th>
          <td>Files are uploaded to iLovePDF's servers for processing</td>
          <td>On your device, in your browser (WebAssembly)</td>
        </tr>
        <tr>
          <th scope="row">Account needed</th>
          <td>Not required for basic use</td>
          <td>No</td>
        </tr>
        <tr>
          <th scope="row">Price</th>
          <td>Free to use, with paid plans available</td>
          <td>Free</td>
        </tr>
        <tr>
          <th scope="row">File-size limits</th>
          <td>Plan-based limits</td>
          <td>Limited by your device’s available memory</td>
        </tr>
        <tr>
          <th scope="row">Works offline</th>
          <td>No</td>
          <td>Yes, after the first load and engine downloads</td>
        </tr>
        <tr>
          <th scope="row">Open source</th>
          <td>No</td>
          <td>Yes (AGPL-3.0)</td>
        </tr>
      </tbody>
    </table>

    <h2>When Patram PDF is a better fit</h2>
    <ul>
      <li><strong>Sensitive documents:</strong> useful for contracts, IDs, financial records, or anything you prefer to keep on your own device.</li>
      <li><strong>Slow or metered connections:</strong> once the app and required engines are cached, you can work without sending files over the network.</li>
      <li><strong>Offline work:</strong> after the first load, tools can run without an internet connection.</li>
    </ul>

    <h2>When iLovePDF might fit better</h2>
    <ul>
      <li>You want dedicated mobile apps.</li>
      <li>You want an integrated e-signing workflow.</li>
    </ul>

    <h2>Try Patram PDF</h2>
    <p>Open the <a href="/">Patram PDF home page</a> to browse all tools, or jump straight to common tasks like ${toolLinks}.</p>
    <p><a class="open-tool" href="/">Open all tools</a></p>
  </main>

  <footer class="tool-page-footer">
    <p><a href="/">All Patram PDF tools</a></p>
    <p class="foot-note">Patram PDF · <span lang="sa">Patram (पत्र):</span> Sanskrit for leaf, page, document.</p>
${nav}
  </footer>
</body>
</html>
`;
}

const sitemapEntries = [urlEntry(`${BASE}/`, "1.0")];
for (const tool of toolList) {
  sitemapEntries.push(urlEntry(tool.url, "0.8"));
  const html = toolPageHtml(tool);
  writeFileSync(fileURLToPath(new URL(`${tool.slug}.html`, ROOT)), html);
}
sitemapEntries.push(urlEntry(`${BASE}/privacy`, "0.5"));
writeFileSync(fileURLToPath(new URL("privacy.html", ROOT)), privacyPageHtml());
sitemapEntries.push(urlEntry(`${BASE}/ilovepdf-alternative`, "0.7"));
writeFileSync(fileURLToPath(new URL("ilovepdf-alternative.html", ROOT)), alternativePageHtml());

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries,
  "</urlset>",
  "",
].join("\n");

writeFileSync(SITEMAP_OUT, sitemapXml);
console.log(`sitemap.xml written — ${sitemapEntries.length} URL(s), lastmod ${today}`);
console.log(`Generated ${toolList.length} tool page(s), privacy.html, and ilovepdf-alternative.html at repo root`);
