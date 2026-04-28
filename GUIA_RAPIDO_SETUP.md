# 🚨 SOLUÇÃO DO ERRO: Tabela 'public.profiles' não encontrada

## ⚡ Solução Rápida (5 minutos)

### Passo 1️⃣: Acesse o Supabase Dashboard
```
URL: https://supabase.com/dashboard
Projeto: wtmhdcntfwwdpomoznbt
```

### Passo 2️⃣: Vá para SQL Editor
```
Menu esquerdo → "SQL Editor"
```

### Passo 3️⃣: Limpe o banco (se necessário)
Se já tentou antes e ainda dá erro, **copie e execute isto primeiro**:

```sql
-- LIMPAR TUDO (apaga dados!)
DROP TABLE IF EXISTS public.republics CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.update_updated_at_column() CASCADE;
```

Pressione: `Ctrl+Enter`

Aguarde a mensagem de sucesso ✅

---

### Passo 4️⃣: Crie as tabelas
Copie **TODO o conteúdo** deste arquivo:
```
Arquivo: supabase/SETUP_DATABASE.sql
Localização: Casa-do-Interior → supabase → SETUP_DATABASE.sql
```

Cole no SQL Editor e execute: `Ctrl+Enter`

Aguarde até ver:
```
✅ CREATE FUNCTION
✅ CREATE TABLE  
✅ CREATE POLICY
✅ CREATE TRIGGER
✅ CREATE INDEX
```

---

### Passo 5️⃣: Limpe o cache do navegador
Pressione:
- **Windows/Linux**: `Ctrl+Shift+R`
- **Mac**: `Cmd+Shift+R`

---

### Passo 6️⃣: Teste a aplicação
```bash
npm run dev
```

Se aparecer "Conta criada!" → ✅ **FUNCIONANDO!**

---

## ❌ Se ainda der erro

### Opção A: Verificar se as tabelas foram criadas
Execute no SQL Editor:
```sql
SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename IN ('profiles', 'republics');
```

**Esperado**: Deve listar "profiles" e "republics"

### Opção B: Ver o erro completo
No navegador (F12 → Console), copie a mensagem de erro completa e compartilhe

### Opção C: Recomeçar do zero
1. Execute: `CLEAN_DATABASE.sql`
2. Depois: `SETUP_DATABASE.sql`
3. Limpe cache: `Ctrl+Shift+R`

---

## 📋 Checklist Final

- [ ] Acessei https://supabase.com/dashboard
- [ ] Selecionei projeto wtmhdcntfwwdpomoznbt
- [ ] Fui para SQL Editor
- [ ] Copiei e executei SETUP_DATABASE.sql
- [ ] Vi mensagens de ✅ sucesso
- [ ] Limpei cache (Ctrl+Shift+R)
- [ ] Executei npm run dev
- [ ] Testei cadastro com novo email

---

## 🆘 Problemas?

1. **"Permission denied"** → Use usuário com permissão admin
2. **"Table already exists"** → Execute CLEAN_DATABASE.sql primeiro
3. **"Function not found"** → Certifique-se que copiou TODO o SETUP_DATABASE.sql
4. **Erro no navegador** → Limpe cache (Ctrl+Shift+R)

---

## 📞 Precisa de ajuda?

Compartilhe:
1. Screenshot do erro no navegador
2. Mensagem completa do console (F12)
3. Resultado de: `SELECT tablename FROM pg_tables WHERE schemaname = 'public';`

**Pronto! Você consegue! 💪**
