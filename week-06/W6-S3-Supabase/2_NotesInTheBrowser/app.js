import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config.js";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const $ = (id) => document.getElementById(id);
const status = (text) => { $("status").textContent = text; };

// Sign up or sign in, depending on which button was pressed
$("auth-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = $("email").value.trim();
  const password = $("password").value;
  const action = event.submitter.value;

  // TODO 1: call supabase.auth.signUp or supabase.auth.signInWithPassword with { email, password }
  //         show error.message in the status if there's an error
});

$("sign-out").addEventListener("click", () => supabase.auth.signOut());

$("note-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  // TODO 2: insert { title, body } into "notes". Don't send user_id: the database fills it in
  //         from auth.uid(), so a user can't pretend to be someone else.
  //         Then clear the form and call loadNotes()
});

async function loadNotes() {
  // TODO 3: select id, title, body, created_at from "notes", newest first.
  //         RLS means you only get your own notes, with no WHERE clause needed.
  //         Render each one with createElement and textContent.
}

// Show the right section whenever the user signs in or out
supabase.auth.onAuthStateChange((_event, session) => {
  const user = session?.user;
  $("signed-out").hidden = Boolean(user);
  $("signed-in").hidden = !user;
  $("who").textContent = user?.email ?? "";
  if (user) loadNotes();
});
