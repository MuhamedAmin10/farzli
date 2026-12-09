// Accès sécurisé au LocalStorage (clés préfixées « farzli: »). Ne plante jamais si le stockage est bloqué.
const PREFIX = 'farzli:';
export function load(key) { try { return localStorage.getItem(PREFIX + key); } catch { return null; } }
export function save(key, value) { try { localStorage.setItem(PREFIX + key, value); return true; } catch { return false; } }
