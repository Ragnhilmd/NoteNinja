import { createClient } from '@/utils/supabase/client';

export async function toggleSubject(classId : number, currentStatus: boolean) {
    const supabase = createClient()

    const {data, error} = await supabase
    .from("Classes")
    .update({active: !currentStatus})
    .eq("id", classId)

    if(error) {
        console.error("Error toggeling active status for subjects", error);
        return null
    }

    return data
}
