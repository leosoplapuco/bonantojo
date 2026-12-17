import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import './catalogo.css';

const WHATSAPP = '51932966372' // cambia por el número real, con 51

export default function Catalogo() {
  const [productos, setProductos] = useState([])
  const [categoria, setCategoria] = useState('Todo')
  const [pedido, setPedido] = useState({})
  const [estado, setEstado] = useState('Cargando...')

  useEffect(() => {
    supabase.from('products').select('*').eq('visible', true).order('name')
      .then(({ data, error }) => {
        if (error) return setEstado('No pudimos cargar los productos.')
        setProductos(data)
        setEstado(data.length ? '' : 'Pronto habrá novedades.')
      })
  }, [])

  const categorias = ['Todo', ...new Set(productos.map(p => p.category))]
  const lista = productos.filter(p => categoria === 'Todo' || p.category === categoria)
  const elegidos = productos.filter(p => pedido[p.id] && p.status !== 'agotado')
  const total = elegidos.reduce((s, p) => s + p.price * pedido[p.id], 0)

  const cambiar = (id, n) =>
    setPedido(a => ({ ...a, [id]: Math.max(0, (a[id] || 0) + n) }))

  const mensaje = 'Hola, quiero pedir:\n' +
    elegidos.map(p => `${pedido[p.id]} x ${p.name}`).join('\n') +
    `\nTotal referencial: S/ ${total.toFixed(2)}`

  return (
    <div className="tienda">
      <header>
        <img src="/logo.svg" alt="bon antojo" />
        <h1>¿Qué se te antoja hoy?</h1>
      </header>

      <nav>
        {categorias.map(c => (
          <button key={c} className={c === categoria ? 'activo' : ''}
            onClick={() => setCategoria(c)}>{c}</button>
        ))}
      </nav>

      {estado && <p>{estado}</p>}

      <main>
        {lista.map(p => (
          <article key={p.id}>
            {p.image_url
              ? <img src={p.image_url} alt={p.name} />
              : <div className="sin-foto" />}
            <h2>{p.name}</h2>
            <p>S/ {Number(p.price).toFixed(2)}</p>
            {p.status === 'agotado' ? <span>Agotado</span> : (
              <>
                {p.status === 'por_encargo' && <span>Por encargo</span>}
                <div className="cantidad">
                  <button aria-label={`Quitar ${p.name}`} onClick={() => cambiar(p.id, -1)}>−</button>
                  <b>{pedido[p.id] || 0}</b>
                  <button aria-label={`Agregar ${p.name}`} onClick={() => cambiar(p.id, 1)}>+</button>
                </div>
              </>
            )}
          </article>
        ))}
      </main>

      {elegidos.length > 0 && (
        <a className="whatsapp"
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`}
          target="_blank" rel="noreferrer">
          Pedir por WhatsApp · S/ {total.toFixed(2)}
        </a>
      )}
    </div>
  )
}