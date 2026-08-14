import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://yqnettpjuwpyhfxcdcti.supabase.co";
const supabaseAnonKey = "sb_publishable_hH-EIhmnVIgStSoriwP_PA_enRvRp79";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
