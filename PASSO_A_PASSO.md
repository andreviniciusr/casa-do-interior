# 🎯 PASSO A PASSO SUPER DETALHADO

## PASSO 1: Abrir Supabase Dashboard
```
1. Acesse: https://supabase.com/dashboard
2. Clique no seu projeto: wtmhdcntfwwdpomoznbt
```

---

## PASSO 2: Ir para SQL Editor
```
Menu ESQUERDO:
├─ SQL Editor  ← CLIQUE AQUI
├─ Tables
├─ Functions
└─ ...
```

---

## PASSO 3: Selecionar "Blank query"
```
Canto SUPERIOR DIREITO:
[+ New query] ← CLIQUE AQUI
```

---

## PASSO 4: Copiar Script Simples
```
No VS Code:
1. Abra: supabase/SETUP_SIMPLES.sql
2. Selecione TUDO (Ctrl+A)
3. Copie (Ctrl+C)
```

---

## PASSO 5: Colar no Supabase
```
No Supabase Dashboard:
1. Clique na área branca de edição (SQL Editor)
2. Cole o código (Ctrl+V)
```

---

## PASSO 6: Executar
```
Botão AZUL no canto superior DIREITO:
[▶ Run] ← CLIQUE AQUI
(ou pressione Ctrl+Enter)
```

---

## PASSO 7: Verificar Resultado
```
Você deve ver:
✅ CREATE TABLE (para profiles)
✅ CREATE TABLE (para republics)
✅ ALTER TABLE (RLS habilitado)
✅ CREATE POLICY (x6 políticas)

Sem mensagens de erro!
```

---

## PASSO 8: Limpar Cache do Navegador
```
Pressione:
Windows/Linux: Ctrl+Shift+R
Mac: Cmd+Shift+R

Aguarde a página recarregar completamente.
```

---

## PASSO 9: Testar
```bash
npm run dev
```

Acesse: `http://localhost:8081`
Teste: Cadastro com novo email

---

## ✅ Se funcionou:
- Viu "Conta criada!" 
- Sem erro de "profiles"

---

## ❌ Se ainda der erro:

### Opção A: Verificar se Tabelas Existem
```sql
-- Cole isto no SQL Editor e execute:
SELECT tablename FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('profiles', 'republics');
```

**Deve retornar:**
```
profiles
republics
```

### Opção B: Ver o Erro Exato
1. Abra DevTools (F12)
2. Vá para Console
3. Procure por erro em vermelho
4. Copie a mensagem completa

### Opção C: Limpeza Total
1. Execute: `CLEAN_DATABASE.sql` (no SQL Editor)
2. Aguarde sucesso
3. Execute: `SETUP_SIMPLES.sql`
4. Aguarde sucesso
5. Limpe cache (Ctrl+Shift+R)
6. Teste novamente

---

## 🆘 Checklist de Verificação

Marque conforme avança:

- [ ] Acessei Supabase Dashboard
- [ ] Fui para SQL Editor
- [ ] Copiei SETUP_SIMPLES.sql
- [ ] Colei no editor
- [ ] Cliquei em "Run"
- [ ] Vi mensagens ✅ de sucesso
- [ ] Limpei cache (Ctrl+Shift+R)
- [ ] Executei `npm run dev`
- [ ] Testei cadastro

---

## 💡 Dica Extra

Se tudo foi executado mas ainda dá erro:
1. Abra: Supabase Dashboard
2. Vá para: Tables (menu esquerdo)
3. Procure por: "profiles"

Se "profiles" não aparecer na lista de tabelas, algo deu errado ao executar o SQL.

---

**Você consegue! Siga cada passo com cuidado! 💪**
