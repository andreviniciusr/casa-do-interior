# 🎯 SETUP RÁPIDO - APENAS 3 PASSOS

## Passo 1: Execute o Script
```bash
npm run setup:db
```

✅ Isso vai:
- Abrir o Supabase Dashboard automaticamente
- Mostrar o SQL pronto para colar
- Copiar o SQL para sua área de transferência (Ctrl+V)
npm 
---

## Passo 2: Cole e Execute no Supabase
1. O Dashboard já deve estar aberto
2. **Cole o SQL** (Ctrl+V)
3. Clique em **"Run"** ou pressione **Ctrl+Enter**
4. Aguarde ver ✅ mensagens de sucesso

---

## Passo 3: Teste!
```bash
npm run dev
```

Acesse: `http://localhost:8081`

Teste cadastro → Deve aparecer "Conta criada!" ✅

---

## ✅ Pronto!

O erro desaparece e tudo funciona!

---

## 🆘 Se não funcionar

1. **Verifique se o SQL foi executado**
   - Supabase Dashboard → SQL Editor
   - Execute: `SELECT tablename FROM pg_tables WHERE schemaname = 'public';`
   - Deve listar "profiles" e "republics"

2. **Limpe o cache**
   - Pressione: `Ctrl+Shift+R`
   - Espere a página recarregar completamente

3. **Tente novamente**
   - Execute: `npm run dev`
   - Teste cadastro

---

## 📝 Notas

- Script foi testado ✅
- SQL foi simplificado ✅  
- Cópia para clipboard está ativada ✅
- Este é o jeito mais rápido! 💨
