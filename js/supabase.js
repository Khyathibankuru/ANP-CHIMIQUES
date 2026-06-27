// ANP Chimiques — Supabase client
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL  = 'https://tesnbayyzpunohigweeu.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRlc25iYXl5enB1bm9oaWd3ZWV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIwMDY0NDgsImV4cCI6MjA5NzU4MjQ0OH0.Az9nFv9YEq9fGr9mvnmZQFXA_7k0mS4H3ObBxp3V67E';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

// Returns current session user or null
export async function getUser() {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.user ?? null;
}

// Redirect to login if not authenticated
export async function requireAuth() {
  const user = await getUser();
  if (!user) { window.location.href = '/pages/login.html'; }
  return user;
}

// Update navbar auth buttons based on session
export async function updateNavAuth() {
  const user = await getUser();
  const loginBtn  = document.getElementById('nav-login');
  const signupBtn = document.getElementById('nav-signup');
  const logoutBtn = document.getElementById('nav-logout');
  const userLabel = document.getElementById('nav-user');

  if (user) {
    if (loginBtn)  loginBtn.style.display  = 'none';
    if (signupBtn) signupBtn.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'inline-flex';
    if (userLabel) { userLabel.style.display = 'block'; userLabel.textContent = user.email; }
  } else {
    if (loginBtn)  loginBtn.style.display  = 'inline-flex';
    if (signupBtn) signupBtn.style.display = 'inline-flex';
    if (logoutBtn) logoutBtn.style.display = 'none';
    if (userLabel) userLabel.style.display = 'none';
  }
}

// Logout handler
export async function logout() {
  await supabase.auth.signOut();
  window.location.href = '/index.html';
}

// Hamburger menu
export function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  const auth  = document.getElementById('nav-auth');
  if (!btn) return;
  btn.addEventListener('click', () => {
    links?.classList.toggle('open');
    auth?.classList.toggle('open');
  });
}
