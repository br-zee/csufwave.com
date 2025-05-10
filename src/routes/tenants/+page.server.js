import { supabase } from '$lib/supabaseClient.js';

// runs when page loads
export async function load() {

    // Fetch all hours from current term and return to display

    const {data: serviceHours, error: serviceError} = await supabase
    .from('hours')
    .select('sHours: servicehours.sum()')
    if (serviceError) { console.error(serviceError); }

    const {data: leaderHours, error: leaderError} = await supabase
    .from('hours')
    .select('lHours: leadershiphours.sum()')
    if (leaderError) { console.error(leaderError); }

    const {data: fellowHours, error: fellowError} = await supabase
    .from('hours')
    .select('fHours: fellowshiphours.sum()')
    if (fellowError) { console.error(fellowError); }

    const totalHours = [serviceHours[0], leaderHours[0], fellowHours[0]];

    return { hours: totalHours ?? [],};
}