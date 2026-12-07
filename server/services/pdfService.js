import { createRequire } from 'module';

export const extractTextFromPDF = async (buffer) => {
    // Polyfill browser globals required by pdf-parse v2 / pdfjs-dist in Node serverless
    if (typeof globalThis.DOMMatrix === 'undefined') {
        globalThis.DOMMatrix = class DOMMatrix { };
    }
    if (typeof globalThis.Path2D === 'undefined') {
        globalThis.Path2D = class Path2D { };
    }

    const require = createRequire(import.meta.url);
    const pdfModule = require('pdf-parse');

    let rawText = '';

    if (typeof pdfModule === 'function') {
        const data = await pdfModule(buffer);
        rawText = data.text;
    } else if (pdfModule.PDFParse) {
        const parser = new pdfModule.PDFParse({ data: buffer });
        const result = await parser.getText();
        rawText = result.text;
    } else if (typeof pdfModule.default === 'function') {
        const data = await pdfModule.default(buffer);
        rawText = data.text;
    } else {
        throw new Error('Unsupported pdf-parse export structure.');
    }

    const cleanedText = rawText.trim();
    if (!cleanedText || cleanedText.length < 40) {
        throw new Error('Could not extract readable text. Ensure the PDF is not a scanned image.');
    }
    return cleanedText;
};
