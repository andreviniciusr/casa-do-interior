#!/usr/bin/env node

/**
 * Script de Diagnóstico
 * Execute: node supabase/diagnose.js
 * 
 * Verifica:
 * - Arquivo .env
 * - Chaves do Supabase
 * - Arquivos SQL
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('\n🔍 DIAGNOSTICANDO PROJETO...\n');

// 1. Verificar .env
console.log('1️⃣  Verificando arquivo .env:');
const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  const hasUrl = envContent.includes('VITE_SUPABASE_URL');
  const hasKey = envContent.includes('VITE_SUPABASE_PUBLISHABLE_KEY');
  const hasProjectId = envContent.includes('VITE_SUPABASE_PROJECT_ID');
  
  console.log(`   ✅ Arquivo .env existe`);
  console.log(`   ${hasUrl ? '✅' : '❌'} VITE_SUPABASE_URL configurado`);
  console.log(`   ${hasKey ? '✅' : '❌'} VITE_SUPABASE_PUBLISHABLE_KEY configurado`);
  console.log(`   ${hasProjectId ? '✅' : '❌'} VITE_SUPABASE_PROJECT_ID configurado`);
  
  if (hasUrl && hasKey && hasProjectId) {
    console.log('\n   ✅ Variáveis de ambiente OK!');
  } else {
    console.log('\n   ❌ Faltam variáveis no .env');
  }
} else {
  console.log('   ❌ Arquivo .env não encontrado!');
}

// 2. Verificar arquivos SQL
console.log('\n2️⃣  Verificando arquivos SQL:');
const sqlDir = __dirname;
const files = [
  'SETUP_SIMPLES.sql',
  'SETUP_DATABASE.sql',
  'CLEAN_DATABASE.sql',
  'CHECK_DATABASE.sql'
];

files.forEach(file => {
  const filePath = path.join(sqlDir, file);
  const exists = fs.existsSync(filePath);
  console.log(`   ${exists ? '✅' : '❌'} ${file}`);
});

// 3. Verificar package.json
console.log('\n3️⃣  Verificando package.json:');
const pkgPath = path.join(__dirname, '..', 'package.json');
if (fs.existsSync(pkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
  console.log(`   ✅ Nome: ${pkg.name}`);
  console.log(`   ✅ Scripts: ${Object.keys(pkg.scripts).join(', ')}`);
} else {
  console.log('   ❌ package.json não encontrado!');
}

// 4. Instruções
console.log('\n📋 PRÓXIMOS PASSOS:\n');
console.log('1. Abra: PASSO_A_PASSO.md');
console.log('2. Siga os passos cuidadosamente');
console.log('3. Copie: supabase/SETUP_SIMPLES.sql');
console.log('4. Cole no: Supabase Dashboard → SQL Editor');
console.log('5. Execute e aguarde ✅ mensagens');
console.log('6. Limpe cache: Ctrl+Shift+R');
console.log('7. Teste: npm run dev\n');

console.log('📞 Se erros persistirem:');
console.log('   - Verifique o erro exato (F12 Console)');
console.log('   - Visite: Supabase → SQL Editor');
console.log('   - Execute: SELECT * FROM pg_tables WHERE schemaname=\'public\';');
console.log('   - Procure por "profiles" e "republics"\n');
