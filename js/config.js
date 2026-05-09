// Supabase設定（anon keyは公開OKな設計のキーやで）
const SUPABASE_URL = 'https://epbvsngfubxiwcrxgawx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVwYnZzbmdmdWJ4aXdjcnhnYXd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzMDMwODcsImV4cCI6MjA5Mzg3OTA4N30.aliJUvoGNzqqok4iKBbAzpIcyeLgj4RRF_J7audM8OQ';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
