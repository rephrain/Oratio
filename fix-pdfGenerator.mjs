// Usage: node fix-pdfGenerator.mjs path/to/pdfGenerator.js
import fs from 'fs';

const file = process.argv[2];
if (!file) throw new Error('Usage: node fix-pdfGenerator.mjs path/to/pdfGenerator.js');
const original = fs.readFileSync(file, 'utf8');
let src = original.replace(/\r\n/g, '\n');

function swap(name, regex, replacement, expected = 1) {
    const found = (src.match(regex) || []).length;
    if (found !== expected) throw new Error(`${name}: expected ${expected} match(es), found ${found}. Nothing was changed.`);
    src = src.replace(regex, () => replacement);
}

swap('placeholder', /process\.env\.PDF_PLACEHOLDER !== '0'/g, "process.env.PDF_PLACEHOLDER === '1'");
swap('font links', /^[ \t]*<link href="https:\/\/fonts\.googleapis\.com[^\n]*\n/gm, '', 4);
swap('logo fallback', /return 'https:\/\/lh3\.googleusercontent\.com[^']*';/g,
    "return 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';");
swap('launch options', /headless: "new",/g,
    'headless: "new",\n            timeout: 90000,\n            protocolTimeout: 60000,');
swap('newPage', /const page = await browser\.newPage\(\);(?=\n\s*let timer;)/g,
    'const page = await browser.newPage().catch(async (e) => {\n            await discardBrowser();\n            throw e;\n        });');
swap('render blocks', /^ {4}return withPdfPage\(async \(page\) => \{[\s\S]*?\n {4}\}\);/gm,
    '    return renderPdf(htmlBody);', 4);
swap('render helper', /\/\/ Call once at server start/g,
`function renderPdf(html) {
    return withPdfPage(async (page) => {
        await page.setRequestInterception(true);
        page.on('request', req =>
            /^(data:|about:)/.test(req.url()) ? req.continue() : req.abort());
        await page.setContent(html, { waitUntil: 'load', timeout: 30000 });
        return page.pdf(PDF_PAGE_OPTIONS);
    });
}

// Call once at server start`);

fs.writeFileSync(file + '.bak', original, { flag: 'wx' });
fs.writeFileSync(file, src);
console.log('Fixed. Backup saved to ' + file + '.bak');