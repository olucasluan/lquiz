import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  // TO-DO: Implementar verificação de autenticação Supabase
  // const supabase = createServerClient();
  // const { data: { user } } = await supabase.auth.getUser();
  // if (!user) redirect('/login');

  return <>{children}</>;
}
