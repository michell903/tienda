const url = "http://localhost:8080/productos"

let editandoId = null

function cargarProductos(){

fetch(url)
.then(res => res.json())
.then(data => {

let tabla = document.querySelector("#tabla tbody")
tabla.innerHTML = ""

data.forEach(p => {

tabla.innerHTML += `
<tr>
<td>${p.id}</td>
<td>${p.nombre}</td>
<td>${p.precio}</td>
<td>${p.cantidad}</td>
<td>
<button onclick="editarProducto(${p.id},'${p.nombre}',${p.precio},${p.cantidad})">Editar</button>
<button onclick="eliminarProducto(${p.id})">Eliminar</button>
</td>
</tr>
`

})

})

}

function agregarProducto(){

let producto = {

nombre: document.getElementById("nombre").value,
precio: parseInt(document.getElementById("precio").value),
cantidad: parseInt(document.getElementById("cantidad").value)

}

fetch(url,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify(producto)
})
.then(()=>{
limpiarFormulario()
cargarProductos()
})

}

function editarProducto(id,nombre,precio,cantidad){

document.getElementById("nombre").value = nombre
document.getElementById("precio").value = precio
document.getElementById("cantidad").value = cantidad

editandoId = id

}

function actualizarProducto(){

let producto = {

nombre: document.getElementById("nombre").value,
precio: parseInt(document.getElementById("precio").value),
cantidad: parseInt(document.getElementById("cantidad").value)

}

fetch(url+"/"+editandoId,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify(producto)
})
.then(()=>{

editandoId = null
limpiarFormulario()
cargarProductos()

})

}

function eliminarProducto(id){

fetch(url+"/"+id,{
method:"DELETE"
})
.then(()=>{

cargarProductos()

})

}

function limpiarFormulario(){

document.getElementById("nombre").value=""
document.getElementById("precio").value=""
document.getElementById("cantidad").value=""

}

cargarProductos()