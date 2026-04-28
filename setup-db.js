#!/usr/bin/env node

/**
 * Setup Automático do Supabase
 * Execute: npm run setup:db
 * 
 * Este script:
 * 1. Abre o Supabase Dashboard
 * 2. Copia o SQL para clipboard
 * 3. Dá instruções para executar
 */

import { exec } from 'child_process';
import { platform } from 'os';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('\n🚀 SETUP AUTOMÁTICO DO SUPABASE\n');

// 1. Ler arquivo .env
const envPath = path.join(__dirname, '.env');
const envContent = fs.readFileSync(envPath, 'utf-8');
const projectIdMatch = envContent.match(/VITE_SUPABASE_PROJECT_ID="([^"]+)"/);
const projectId = projectIdMatch ? projectIdMatch[1] : 'unknown';

console.log(`📌 Projeto Detectado: ${projectId}\n`);

// 2. Ler o SQL
const sqlPath = path.join(__dirname, 'supabase', 'SETUP_SIMPLES.sql');
const sqlContent = fs.readFileSync(sqlPath, 'utf-8');

// 3. Extrair apenas os comandos SQL (remover comentários)
const sqlLines = sqlContent
  .split('\n')
  .filter(line => !line.trim().startsWith('--'))
  .filter(line => line.trim().length > 0)
  .join('\n');

// 4. Abrir Supabase Dashboard
const dashboardUrl = `https://supabase.com/dashboard/project/${projectId}/sql/new`;

console.log('📂 Abrindo Supabase Dashboard...\n');
console.log(`🔗 URL: ${dashboardUrl}\n`);

const openCommand = platform() === 'win32' 
  ? `start ${dashboardUrl}`
  : platform() === 'darwin'
  ? `open ${dashboardUrl}`
  : `xdg-open ${dashboardUrl}`;

exec(openCommand, (error) => {
  if (error && platform() !== 'win32') {
    console.log('⚠️  Não consegui abrir o navegador automaticamente.');
    console.log(`📂 Acesse manualmente: ${dashboardUrl}\n`);
  }
});

// 5. Mostrar instruções
console.log('\n📋 INSTRUÇÕES:\n');
console.log('1️⃣  Supabase Dashboard deve abrir em breve');
console.log('2️⃣  Se não abrir, acesse manualmente:');
console.log(`    ${dashboardUrl}\n`);

console.log('3️⃣  Clique em "New query" (canto superior direito)');
console.log('4️⃣  Cole o código abaixo:');
console.log('─'.repeat(60));
console.log(sqlLines);
console.log('─'.repeat(60));

console.log('\n5️⃣  Clique em "Run" ou pressione Ctrl+Enter');
console.log('6️⃣  Aguarde ver as mensagens ✅');
console.log('7️⃣  Limpe o cache: Ctrl+Shift+R');
console.log('8️⃣  Execute: npm run dev\n');

// 6. Tentar copiar para clipboard (Windows/Mac/Linux)
try {
  if (platform() === 'win32') {
    // Windows: usar clip
    const { spawn } = await import('child_process');
    const proc = spawn('clip');
    proc.stdin.write(sqlLines);
    proc.stdin.end();
    console.log('✅ SQL copiado para a área de transferência!');
    console.log('   Aperte Ctrl+V no Supabase para colar.\n');
  } else if (platform() === 'darwin') {
    // Mac: usar pbcopy
    exec(`echo "${sqlLines.replace(/"/g, '\\"')}" | pbcopy`, () => {
      console.log('✅ SQL copiado para a área de transferência!');
      console.log('   Aperte Cmd+V no Supabase para colar.\n');
    });
  }
} catch (err) {
  console.log('💡 Dica: Copie manualmente o SQL acima\n');
}

console.log('💪 Você consegue! Siga os passos acima.\n');
