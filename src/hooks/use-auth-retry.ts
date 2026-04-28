import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface SignUpOptions {
  email: string;
  password: string;
  fullName: string;
}

export const useAuthRetry = () => {
  const [isRetrying, setIsRetrying] = useState(false);

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const signUpWithRetry = async (options: SignUpOptions, maxRetries = 3) => {
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        setIsRetrying(attempt > 1); // Só marca como retry se for tentativa 2+
        
        const { data, error } = await supabase.auth.signUp({
          email: options.email,
          password: options.password,
          options: {
            data: { full_name: options.fullName },
            emailRedirectTo: window.location.origin,
            shouldCreateUser: true,
          },
        });

        if (error) {
          lastError = new Error(error.message);
          
          // Se for rate limit e não foi última tentativa, espera e tenta novamente
          if (error.message.toLowerCase().includes('too many') && attempt < maxRetries) {
            const waitTime = Math.min(1000 * Math.pow(2, attempt - 1), 10000);
            await sleep(waitTime);
            continue;
          }
          
          // Se não for rate limit ou for última tentativa, lança o erro
          throw lastError;
        }

        // Sucesso!
        setIsRetrying(false);
        return { data, error: null };
      } catch (err) {
        lastError = err instanceof Error ? err : new Error('Erro desconhecido');
        
        // Se foi última tentativa, retorna o erro
        if (attempt === maxRetries) {
          setIsRetrying(false);
          return { data: null, error: lastError };
        }
      }
    }

    setIsRetrying(false);
    return { data: null, error: lastError };
  };

  return {
    signUpWithRetry,
    isRetrying,
  };
};
