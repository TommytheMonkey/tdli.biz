// Usage: npm run new -- "My post title" [project]
import { writeFileSync, existsSync } from 'node:fs';
const [title = 'Untitled', project] = process.argv.slice(2);
const date = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const file = `src/content/posts/${date}-${slug}.md`;
if (existsSync(file)) { console.error(`${file} already exists`); process.exit(1); }
writeFileSync(file, `---
title: "${title.replace(/"/g, '\\"')}"
date: ${date}
summary: ""
${project ? `project: ${project}\n` : ''}tags: []
draft: true
---

Write here.
`);
console.log(`Created ${file}`);
