import fs from 'fs';
import path from 'path';

function loadJSON(file) {
  const filePath = path.resolve(process.cwd(), file);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export const alteredMinds = loadJSON('./alteredMinds.json');
export const alteredPhoenix = loadJSON('./alteredPhoenix.json');
export const altHomes = loadJSON('./altHomes.json');
export const soulmirror = loadJSON('./soulmirror.json');
export const modelX = loadJSON('./modelX.json');

// Pick brand mode at runtime
export function getBrandConfig(brand) {
  switch (brand) {
    case 'Altered-Minds': return alteredMinds;
    case 'ALT3R3D-PHO3NIX': return alteredPhoenix;
    case 'AltHomes': return altHomes;
    default: return modelX;
  }
}
