import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import Productos from './Productos'
import Login from './Login'

export default function Admin() {
  const [session, setSession] = useState(null)
  const [esAdmin, setEsAdmin] = useState(null)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_evento, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) return
    supabase.rpc('is_admin').then(({ data }) => setEsAdmin(data === true))
  }, [session])

  if (!session) return <Login />
  if (esAdmin === null) return <p>Verificando...</p>

  return (
    <main>
      <h1>{esAdmin ? 'Panel de productos' : 'Sin permiso'}</h1>
      <button onClick={() => supabase.auth.signOut()}>Salir</button>
      {esAdmin && <Productos />}
    </main>
  )
}
