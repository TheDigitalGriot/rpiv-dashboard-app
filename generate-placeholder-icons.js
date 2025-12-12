#!/usr/bin/env node
/**
 * Generate placeholder icons for development
 * 
 * For production, replace these with proper icons:
 *   npm run tauri icon path/to/your-1024x1024-icon.png
 */

import fs from 'fs';
import path from 'path';

// Simple 1x1 pixel transparent PNG (base64)
// In production, use real icons!
const placeholderPng = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

const iconsDir = path.join(__dirname, 'src-tauri', 'icons');

// Ensure directory exists
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Create placeholder files
const files = [
  '32x32.png',
  '128x128.png',
  '128x128@2x.png',
  'icon.ico',
  'icon.icns'
];

files.forEach(file => {
  const filePath = path.join(iconsDir, file);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, placeholderPng);
    console.log(`Created placeholder: ${file}`);
  }
});

console.log('\n⚠️  These are placeholder icons!');
console.log('For production, generate proper icons with:');
console.log('  npm run tauri icon path/to/your-1024x1024-icon.png\n');
