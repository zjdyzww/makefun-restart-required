import * as fs from 'fs';

const line = "Restart Required to Install Updates\n\n47 tabs open. 3 emails to your boss unsent. 1 file named final_final_FINAL_v2.docx.\n\nWe'll be right back. Probably.";

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', line, 'utf8');
console.log(line);
