import fs from 'node:fs';
import path from 'node:path';
import { classifyCropPhoto } from '../services/cropClassifier.js';

async function test() {
  const target = process.argv[2] || '../public/assets/mln_leaf_hero.png';
  const imgPath = path.resolve(process.cwd(), target);
  const buffer = fs.readFileSync(imgPath);
  console.log(`Loaded test photo: ${imgPath} (${buffer.length} bytes)`);
  
  const res = await classifyCropPhoto(buffer);
  console.log('\n--- TOP PREDICTION ---');
  console.log(JSON.stringify(res.top, null, 2));

  console.log('\n--- RUNNER UP ---');
  console.log(JSON.stringify(res.runnerUp, null, 2));

  console.log('\n--- TOP 5 RANKED ---');
  res.ranked.forEach((r, idx) => {
    console.log(`${idx + 1}. ${r.label} -> ${(r.prob * 100).toFixed(2)}% (crop: ${r.crop}, condition: ${r.condition})`);
  });
}

test().catch(console.error);
