'use server'

import { createClient } from '@/utils/supabase/server'  
import { UUID, randomBytes } from 'crypto'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

function generateRandomSlug(length = 10) {
  return randomBytes(length).toString('hex')
}

export async function createNote(formData: FormData) {
  console.log('Creating note with data:', Object.fromEntries(formData.entries()))

  const supabase = await createClient()  

  const name = formData.get('header') as string
  const content = formData.get('content') as string
  const publisher = formData.get('userId') as UUID
  const groupId = formData.get('groupId') as string

  if (!name || !content || !publisher) {
    console.error('Missing required fields:', { name, content, publisher })
    return redirect('/error?reason=missing_fields')
  }

  
  const { data: insertedNote, error: insertError } = await supabase
    .from('Notes')
    .insert([{ name, content, publisher, slug: generateRandomSlug() }])
    .select('id')
    .single()

  if (insertError) {
    console.error('Error inserting note:', insertError)
    return redirect(`/error?reason=insert_note`)
  }

  if (!insertedNote) {
    console.error('Failed to retrieve inserted note ID.')
    return redirect('/error?reason=missing_note_id')
  }

  const noteId = insertedNote.id
  console.log('Note created successfully, ID:', noteId)

  if (groupId) {
    const { error: groupNoteError } = await supabase
      .from('GroupNotes')
      .insert({ note_id: noteId, group_id: groupId })

    if (groupNoteError) {
      console.error('Error inserting group note:', groupNoteError)
      return redirect('/error?reason=insert_group_note')
    }
  }

  revalidatePath('/', 'layout')
}
