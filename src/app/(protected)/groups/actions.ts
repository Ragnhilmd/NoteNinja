'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createGroup(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const members = JSON.parse(formData.get('members') as string) as string[]

  const { data: group, error: groupError } = await supabase
    .from('groups')
    .insert({ name, description, created_by: user.id })
    .select()
    .single()

  if (groupError) throw groupError

  if (members.length > 0) {
    const memberRecords = members.map(memberId => ({
      group_id: group.id,
      user_id: memberId,
    }))

    memberRecords.push({
      group_id: group.id,
      user_id: user.id,
    })

    const { error: membersError } = await supabase
      .from('group_members')
      .insert(memberRecords)

    if (membersError) throw membersError
  }

  revalidatePath('/groups')
  return { success: true }
}
