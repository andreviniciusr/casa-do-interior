# 🚨 Erro: Tabela 'public.profiles' não encontrada

## Problema

O erro **"não foi possível encontrar a tabela 'public.profiles' no cache do esquema"** significa que as tabelas do banco de dados ainda não foram criadas no Supabase.

---

## ✅ Solução em 3 passos

### **Passo 1: Abrir o SQL Editor do Supabase**

1. Acesse: https://supabase.com/dashboard
2. Selecione seu projeto: **wtmhdcntfwwdpomoznbt**
3. No menu esquerdo, clique em: **SQL Editor**

![screenshot: SQL Editor location]

---

### **Passo 2: Executar o Script de Setup**

1. Abra o arquivo: `supabase/SETUP_DATABASE.sql` (neste projeto)
2. **Copie TODO o conteúdo**
3. Cole no SQL Editor do Supabase
4. Clique em: **Executar** (ou pressione `Ctrl+Enter`)

**Resultado esperado**: 
```
✅ CREATE FUNCTION
✅ CREATE TABLE
✅ CREATE POLICY
✅ CREATE TRIGGER
✅ CREATE INDEX
```

---

### **Passo 3: Validar no Seu Projeto**

Volte ao VS Code e execute:
```bash
npm run dev
```

Agora você pode:
- ✅ Fazer cadastro sem erros
- ✅ Criar repúblicas
- ✅ Atualizar perfil

---

## 📋 Tabelas Criadas

| Tabela | Descrição |
|--------|-----------|
| `public.profiles` | Dados do perfil do usuário |
| `public.republics` | Anúncios de repúblicas |

---

## 🔒 Segurança (RLS)

Todas as tabelas têm **Row Level Security** ativado:
- ✅ Usuários só veem dados públicos
- ✅ Usuários só editar seus próprios dados
- ✅ Triggers automáticos atualizam timestamps

---

## 🆘 Se Ainda Tiver Erro

### Opção 1: Limpar e Recriado
```sql
-- No SQL Editor do Supabase:
DROP TABLE IF EXISTS public.republics CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.update_updated_at_column() CASCADE;
```

Depois, execute `SETUP_DATABASE.sql` novamente.

### Opção 2: Verificar se Tabelas Existem
```sql
SELECT tablename FROM pg_tables WHERE schemaname = 'public';
```

Procure por `profiles` e `republics`.

---

## 📞 Dúvidas?

1. Verifique se está no projeto correto: **wtmhdcntfwwdpomoznbt**
2. Confirme que executou o SQL no **SQL Editor** (não em outro lugar)
3. Recarregue a página após executar

---

## ✨ Pronto!

Após executar `SETUP_DATABASE.sql`, o aplicativo estará 100% funcional! 🎉
