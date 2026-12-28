// Turns on accounts. Both values are made to be public: the database rules in setup.sql decide who can read what.
// Never put a secret key (one that starts with sb_secret_, or is called service_role) in this file.
window.PLANNER = {
  url: '', // Project URL, like https://abcdefgh.supabase.co
  key: ''  // Publishable key, like sb_publishable_...
};
