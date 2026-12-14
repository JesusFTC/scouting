// Configuración de la base de datos (Supabase).
// Copia estos dos valores de tu proyecto en Supabase: Project Settings → API.
// La "anon public key" está hecha para ir en el navegador; NO pongas aquí la "service_role key".
// Si los dejas vacíos, la app funciona igual pero guarda todo solo en cada dispositivo.
window.SCOUT_CONFIG = {
  supabaseUrl: '',   // ej. 'https://abcdefgh.supabase.co'
  supabaseKey: ''    // ej. 'eyJhbGciOi...'
};
