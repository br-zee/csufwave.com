import { supabase } from '$lib/supabaseClient.js';

// runs when page loads
export async function load() {

    // Fetch all hours from current term and return to display
    const { data: totalHours, error: totalHoursError } = await supabase.rpc('gettotalhours');
    return { totalHours: totalHours ?? [],};
}