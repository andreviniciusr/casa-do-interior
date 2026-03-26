
-- Create a system/seed user in auth.users for demo data
INSERT INTO auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, created_at, updated_at, confirmation_token, recovery_token)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  '00000000-0000-0000-0000-000000000000',
  'authenticated',
  'authenticated',
  'sistema@republicafacil.com',
  crypt('seedpassword123', gen_salt('bf')),
  now(),
  now(),
  now(),
  '',
  ''
);
