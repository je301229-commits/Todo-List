import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

let supabase = null;
let isConfigured = false;

if (!supabaseUrl || !supabaseKey) {
	console.warn(
		"VITE_SUPABASE_URL and VITE_SUPABASE_KEY are required. Supabase client not configured."
	);
} else {
	supabase = createClient(supabaseUrl, supabaseKey);
	isConfigured = true;
}

export { isConfigured };
export default supabase;
