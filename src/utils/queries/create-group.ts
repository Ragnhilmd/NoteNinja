'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createGroup(formData: FormData) {
  console.log('Starting group creation...')
  const supabase = await createClient()
  
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError) {
      console.error('Auth error:', authError)
      throw authError
    }
    if (!user) {
      console.error('No user found')
      throw new Error('Not authenticated')
    }
    console.log('Authenticated user:', user.id)

    const name = formData.get('name') as string
    const description = formData.get('description') as string
    const members = JSON.parse(formData.get('members') as string) as string[]
    console.log('Form data:', { name, description, memberCount: members.length })

    const { data: group, error: groupError } = await supabase
      .from('Groups')
      .insert({ name, description, created_by: user.id })
      .select()
      .single()

    if (groupError) {
      console.error('Group creation error:', groupError)
      throw groupError
    }
    console.log('Group created:', group)

    // Filter out creator from members array and create member records
    const filteredMembers = members.filter(memberId => memberId !== user.id)
    const memberRecords = [
      // Ensure creator is always a member
      {
        group_id: group.id,
        profile_id: user.id,
      },
      // Add other members
      ...filteredMembers.map(memberId => ({
        group_id: group.id,
        profile_id: memberId,
      }))
    ]
    console.log('Adding members:', memberRecords)

    const { error: membersError } = await supabase
      .from('Members')
      .insert(memberRecords)

    if (membersError) {
      console.error('Member addition error:', membersError)
      throw membersError
    }
    console.log('Members added successfully')

    revalidatePath('/groups')
    return { success: true }
  } catch (error) {
    console.error('Unexpected error in createGroup:', error)
    throw error
  }
}
