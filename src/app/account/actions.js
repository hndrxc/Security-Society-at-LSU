'use server'

import { redirect } from 'next/navigation'
import { createClient } from '../../../utils/supabase/server'

export async function signOut() {
  const supabase = await createClient()
  const { error } = await supabase.auth.signOut()
  // A failed global sign out keeps the session, so always sign out this device.
  if (error) await supabase.auth.signOut({ scope: 'local' })
  redirect('/login')
}
