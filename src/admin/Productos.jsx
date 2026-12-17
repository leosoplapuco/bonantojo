import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const traer = () => supabase.from('products').select('*').order('name')

export default function Productos() {
  const [productos, setProductos] = useState([])
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    traer().then(({ data, error }) => {
      if (error) setError(error.message)
      else setProductos(data)
    })
  }, [])

  async function recargar() {
    const { data, error } = await traer()
    if (error) setError(error.message)
    else setProductos(data)
  }

  async function crear(e) {
    e.preventDefault()
    const form = e.currentTarget
    const datos = new FormData(form)
    setGuardando(true)
    setError('')

    let image_url = null
    const foto = datos.get('foto')
    if (foto.size > 0) {
      const ruta = `${Date.now()}.${foto.name.split('.').pop()}`
      const { error } = await supabase.storage.from('productos').upload(ruta, foto)
      if (error) {
        setError(error.message)
        setGuardando(false)
        return
      }
      image_url = supabase.storage.from('productos').getPublicUrl(ruta).data.publicUrl
    }

    const { error } = await supabase.from('products').insert({
      name: datos.get('name'),
      category: datos.get('category'),
      price: Number(datos.get('price')),
      image_url,
    })
    setGuardando(false)
    if (error) return setError(error.message)
    form.reset()
    recargar()
  }

  async function actualizar(id, cambios) {
    setError('')
    const { error } = await supabase.from('products')
      .update({ ...cambios, updated_at: new Date().toISOString() })
      .eq('id', id)
    if (error) setError(error.message)
    recargar()
  }

  return (
    <>
      <form onSubmit={crear}>
        <input name="name" placeholder="Nombre" required />
        <select name="category">
          <option>Helados</option>
          <option>Postres</option>
          <option>Tortas</option>
          <option>Kekes</option>
          <option>Dulces</option>
          <option>Salados</option>
        </select>
        <input name="price" type="number" step="0.10" min="0" placeholder="Precio S/" required />
        <input name="foto" type="file" accept="image/*" />
        <button disabled={guardando}>{guardando ? 'Guardando...' : 'Agregar'}</button>
      </form>

      {error && <p>{error}</p>}

      <ul>
        {productos.map(p => (
          <li key={p.id}>
            {p.image_url && <img src={p.image_url} alt={p.name} width="80" />}
            <strong>{p.name}</strong> · {p.category} · S/
            <input type="number" step="0.10" min="0" defaultValue={p.price}
              onBlur={e => {
                const precio = Number(e.target.value)
                if (e.target.value !== '' && precio !== Number(p.price))
                  actualizar(p.id, { price: precio })
              }} />
            <select value={p.status}
              onChange={e => actualizar(p.id, { status: e.target.value })}>
              <option value="disponible">Disponible</option>
              <option value="agotado">Agotado</option>
              <option value="por_encargo">Por encargo</option>
            </select>
            <button onClick={() => actualizar(p.id, { visible: !p.visible })}>
              {p.visible ? 'Ocultar' : 'Mostrar'}
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
