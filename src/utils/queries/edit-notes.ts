"use server"

import { createClient } from '@/utils/supabase/server'
import { UUID } from 'crypto'


export async function editNotes(formData: FormData) {
    const supabase = await createClient()
    const note_id = formData.get('note_id') as string
    const newGroups = JSON.parse(formData.get('groups') as string)
    const data = {
        name: formData.get('header') as string,
        content: formData.get('content') as string,
        publisher: formData.get('userId') as UUID,
    }
    
    console.log('note_id: ',note_id, 'newGroups: ', newGroups, 'data: '
        ,data
    )
  

  const { error: updateError} = await supabase
    .from('Notes')
    .update([data])
    .eq('id', note_id)

    if( updateError ){
        console.error(updateError)
        }

    const {data: currentGroups, error: gettingCurrentGroupError} = await supabase
        .from('GroupNotes')
        .select('group_id')
        .eq('note_id', note_id)
    
        if( gettingCurrentGroupError ){
            console.error(gettingCurrentGroupError)
        }

    const currentGroupIds = (currentGroups ?? []).map((g: {group_id: number}) => g.group_id);

    const groupsToAdd = newGroups.filter((id: number) => !currentGroupIds.includes(id))
    const groupsToDelete = currentGroupIds.filter((id: number) => !newGroups.includes(id))

    if (groupsToAdd.length > 0) {
        const groupNoteInsert = groupsToAdd.map((groupId: number) => ({
          note_id: note_id,
          group_id: groupId,
        }));
        const {error: insertNewGroupError } = await supabase.from("GroupNotes").insert(groupNoteInsert);
        if ( insertNewGroupError ){
            console.error(insertNewGroupError)
        }
      }

    if (groupsToDelete.length > 0) {
        const { error: removingOldGroupError } = await supabase
        .from('GroupNotes')
        .delete()
        .eq('note_id',note_id)
        .in('group_id', groupsToDelete)

        if(removingOldGroupError){
            console.error(removingOldGroupError)
            }
    }
}