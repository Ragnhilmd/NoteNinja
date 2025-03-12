'use server'

import { createClient } from '@/utils/supabase/server'
import { UUID, randomBytes  } from 'crypto'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

function generateRandomSlug(length = 10) {
  return randomBytes(length).toString('hex');
}

export async function createNote(formData: FormData) {
    console.log('Creating note:', formData)

      const supabase = await createClient()

  const data = {
    name: formData.get('header') as string,
    content: formData.get('content') as string,
    publisher: formData.get('userId') as UUID,
    slug: generateRandomSlug(),
  }
  const connections = {
    groups: JSON.parse(formData.get('groups') as string),
    classId: formData.get('classId') as string,
  }

  console.log('grupper som er sendt fra form:', connections.groups)
  
  const { data: insertedNote, error: insertError } = await supabase
    .from('Notes')
    .insert([data])
    .select('id')

  if (insertError) {
    redirect('/error')
  }
  if (!insertedNote || insertedNote.length == 0) {
    console.error('Failed to retrieve inserted note ID.')
    //redirect('/error')
  }

  const noteId = insertedNote[0].id

  console.log(noteId)

  const classNoteInsert = {
    class_id: connections.classId,
    note_id: noteId,
  }

  const { error: classNoteError } = await supabase
  .from('ClassNotes')
  .insert(classNoteInsert)

  if (classNoteError) {
    console.error(classNoteError)
    redirect('/error')
  }

  const groupNoteInsert = connections.groups.map((e: number) => ({
    note_id: noteId,
    group_id: e,
  }))


  //if(!groupNoteInsert.group_id || groupNoteInsert.group_id == 0){
  if(groupNoteInsert.length == 0){
    return
  }else{
    const { error: groupNoteError } = await supabase
  .from('GroupNotes')
  .insert(groupNoteInsert)
  
  if (groupNoteError) {
    //redirect('/error')
    console.error(groupNoteError)
  }
  }

  

  revalidatePath('/', 'layout')
  //redirect('/')
}