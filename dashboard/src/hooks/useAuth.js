import { useState } from 'react';

const KEY = 'iot_auth';

export function useAuth() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(KEY) === '1');

  function login(username, password) {
    // UI guard only — not a real security control.
    // Replace with a POST /api/login call + Flask session when deploying beyond localhost.
    if (username.trim() && password.length >= 4) {
      sessionStorage.setItem(KEY, '1');
      setAuthed(true);
      return true;
    }
    return false;
  }

  function logout() {
    sessionStorage.removeItem(KEY);
    setAuthed(false);
  }

  return { authed, login, logout };
}
