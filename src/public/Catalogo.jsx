import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

import './Catalogo.css';

const WHATSAPP = '51932966372'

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
    const cambiar = (id, n) => setPedido(a => ({ ...a, [id]: Math.max(0, (a[id] || 0) + n) }))
    const mensaje = 'Hola, quiero pedir:\n' + elegidos.map(p => `${pedido[p.id]} x ${p.name}`).join('\n') + `\nTotal referencial: S/ ${total.toFixed(2)}`

    return (
        <main className='main'>
            <div className="main-hero-container">
                <div className="main-hero">
                    <img className="main-hero-logo" src="/public/logo.svg" alt="" />
                    <img className='prod' src="https://static.wixstatic.com/media/84770f_bdcc40e3b5ce45f4b672692e83f4917b~mv1.png/v1/fill/w_293,h_574,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/84770f_bdcc40e3b5ce45f4b672692e83f4917b~mv1.png" alt="" />
                </div>
            </div>

            {/* <nav>
                {categorias.map(c => (
                    <button key={c} className={c === categoria ? 'activo' : ''}
                        onClick={() => setCategoria(c)}>{c}</button>
                ))}
            </nav> */}

            {/* {estado && <p>{estado}</p>} */}

            <div className="block-container">
                <section className="block-content">
                    <div className="block-title-container">
                        <p className="block-title">Entrega inmediata</p>
                    </div>

                    <ul className="products">
                        {lista.map(p => (
                            <li key={p.id}>
                                <a href='' className='product-item'>
                                    {p.image_url ? <img src={p.image_url} alt={p.name} /> : <div className="sin-foto" />}
                                    <p className='product-item-name'>{p.name}</p>
                                    <p className='product-item-pryce'>s/{Number(p.price).toFixed(2)}</p>
                                    {p.status === 'agotado' ? <span>Agotado</span> : (
                                        <div className='d-flex-column'>
                                            {/* {p.status === 'por_encargo' && <span>Por encargo</span>} */}
                                            <div className="cantidad">
                                                <button aria-label={`Quitar ${p.name}`} onClick={() => cambiar(p.id, -1)}>−</button>
                                                <b>{pedido[p.id] || 0}</b>
                                                <button aria-label={`Agregar ${p.name}`} onClick={() => cambiar(p.id, 1)}>+</button>
                                            </div>
                                        </div>
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            {elegidos.length > 0 && (
                <a className="whatsapp" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`} target="_blank" rel="noreferrer">
                    Pedir por WhatsApp · S/ {total.toFixed(2)}
                </a>
            )}
        </main>
    )
}