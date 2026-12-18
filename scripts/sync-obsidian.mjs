import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const sourceDir = path.join(projectRoot, 'docs', 'obsidian');
const defaultTargetDir =
  process.env.STARKER_OBSIDIAN_DIR ||
  path.join(os.homedir(), 'OneDrive', 'Documentos', 'Obsidian Vault', 'STARKER GAMES');

if (!fs.existsSync(sourceDir)) {
  console.error(`Pasta de origem não encontrada: ${sourceDir}`);
  process.exit(1);
}

fs.mkdirSync(defaultTargetDir, { recursive: true });

const sourceFiles = fs.readdirSync(sourceDir).filter((file) => file.endsWith('.md'));

for (const file of sourceFiles) {
  const srcPath = path.join(sourceDir, file);
  const destPath = path.join(defaultTargetDir, file);
  fs.copyFileSync(srcPath, destPath);
}

const existingDest = fs.readdirSync(defaultTargetDir).filter((file) => file.endsWith('.md'));
for (const file of existingDest) {
  if (!sourceFiles.includes(file)) {
    fs.unlinkSync(path.join(defaultTargetDir, file));
  }
}

console.log(
  `[Obsidian Sync] ${sourceFiles.length} nota(s) sincronizada(s) com sucesso para: ${defaultTargetDir}`
);
