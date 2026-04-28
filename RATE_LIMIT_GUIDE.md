# Guia de Rate Limiting - Supabase

## Problema

Você está recebendo o erro **"Muitas tentativas. Aguarde alguns minutos e tente novamente."** (erro 429 - Too Many Requests).

Isso ocorre porque o Supabase tem **limites de taxa (rate limits)** para proteger contra abuso:
- **Desenvolvimento**: 3 tentativas por hora
- **Produção**: Limites maiores conforme plano

## Soluções

### 1. **Usar Email de Confirmação Automática (Recomendado para Dev)**

Se está em desenvolvimento, configure o Supabase para confirmar emails automaticamente:

1. Vá para [Supabase Dashboard](https://supabase.com/dashboard)
2. Selecione seu projeto: `wtmhdcntfwwdpomoznbt`
3. Acesse: **Authentication** → **Providers** → **Email**
4. Em "Email Confirmations", ative **"Confirm email"`**
5. Salve

**Resultado**: Usuários são confirmados automaticamente sem precisar clicar no link de verificação.

---

### 2. **Esperar entre Cadastros**

O sistema implementa **retry automático com backoff exponencial**:
- 1ª tentativa: imediatamente
- 2ª tentativa: 2 segundos depois
- 3ª tentativa: 4 segundos depois

**Recomendação**: Aguarde **3-5 minutos** entre cada novo cadastro durante testes.

---

### 3. **Usar Conta de Serviço (Service Role)**

Para testes automatizados, use a chave de serviço (não recomendado em produção):

1. Adicione ao `.env`:
   ```
   VITE_SUPABASE_SERVICE_ROLE_KEY="seu_service_role_key_aqui"
   ```

2. Use essa chave para criar usuários via servidor (não cliente)

---

### 4. **Desabilitar Verificação de Email (Apenas Dev)**

> ⚠️ **Nunca faça isso em produção!**

1. Dashboard Supabase → **Authentication** → **Providers** → **Email**
2. Desmarque **"Confirm email"`**
3. Usuários são criados sem confirmação

---

## Arquivo de Configuração

Foram criados para ajudar:

- **`.env`** - Variáveis de ambiente (não incluído no Git)
- **`.env.example`** - Template para referência
- **`.env.development`** - Configurações específicas de desenvolvimento
- **`.gitignore`** - Protege arquivos sensíveis

---

## Melhorias Implementadas

✅ **Sistema de Retry Automático**
- Backoff exponencial
- Até 3 tentativas automáticas
- Mensagens de erro personalizadas

✅ **Validação de Email Melhorada**
- Detecta erro de rate limit
- Detecta email inválido
- Detecta senha fraca

✅ **UX Melhorada**
- Indicador "Tentando novamente..."
- Botão desabilitado durante retry
- Mensagens amigáveis em português

---

## Próximos Passos

1. **Habilite a confirmação automática** de email no Supabase
2. **Teste o cadastro** - agora com retry automático
3. **Aguarde entre testes** se receber rate limit
4. Ou use **confirmação automática** (recomendado para dev)

---

## Contato

Se continuar com problemas, verifique:
- Status do projeto Supabase: [Dashboard](https://supabase.com/dashboard)
- Plano do Supabase (free tier tem limite mais baixo)
- Logs do servidor: `npm run dev` e verifique o console
