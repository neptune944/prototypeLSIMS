'use server';

import { cookies } from 'next/headers';

export async function setRoleAction(role: 'Officer' | 'Member') {
  const cookieStore = await cookies();
  
  // Set the cookie properly with Secure and SameSite flags.
  // This is critical for authentication layers running inside iframes (like AI Studio).
  cookieStore.set('lsims-role', role, { 
    path: '/',
    maxAge: 86400,
    sameSite: 'none',
    secure: true
  });
  
  return true;
}

export async function clearRoleAction() {
  const cookieStore = await cookies();
  cookieStore.delete('lsims-role');
}
