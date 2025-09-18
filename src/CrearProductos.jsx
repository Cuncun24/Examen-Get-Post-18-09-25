import { useState } from 'react'

function CrearProductos() {
    const [nombre, setNombre] = useState('')
    const [descripcion, setDescripcion] = useState('')
    const [precio, setPrecio] = useState('')
    const [stock, setStock] = useState('')
    const [categoria, setCategoria] = useState('')
    const [estado, setEstado] = useState('')

    async function crearProducto(event) {
        event.preventDefault()
        alert("Se ha creado el producto")
        await fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/productos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                apikey:
                    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                Authorization:
                    'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
            },
            body: JSON.stringify({nombre: nombre , descripcion: descripcion, precio: precio, stock: stock, categoria: categoria, estado: estado,
            }),
        })
        
    }
    return (
        <div>
            <h1>Crear Producto</h1>
            <form>
                <input type="text" placeholder="Nombre" onChange={(e) => setNombre(e.target.value)} />
                <input type="text" placeholder="Descripcion" onChange={(e) => setDescripcion(e.target.value)} />
                <input type="text" placeholder="Precio" onChange={(e) => setPrecio(e.target.value)} />
                <input type="text" placeholder="Stock" onChange={(e) => setStock(e.target.value)} />
                <input type="text" placeholder="Categoria" onChange={(e) => setCategoria(e.target.value)} />
                <input type="text" placeholder="Estado" onChange={(e) => setEstado(e.target.value)} />
                <button onClick={crearProducto}>Crear</button>
            </form>
        </div>  
    )
}
export default CrearProductos