function login(){

let usuario=document.getElementById("usuario").value
let password=document.getElementById("password").value

if(usuario!=="" && password!==""){

localStorage.setItem("usuario",usuario)

window.location.href="index.html"

}else{

alert("Ingresa usuario y contraseña")

}

}

if(window.location.pathname.includes("index.html")){

let usuario=localStorage.getItem("usuario")

if(!usuario){

window.location.href="login.html"

}else{

document.getElementById("usuarioActivo").innerText="👤 "+usuario

}

}

function logout(){

localStorage.removeItem("usuario")

window.location.href="login.html"

}

let productos=[

{nombre:"Laptop Gamer",precio:15000,marca:"ASUS",modelo:"ROG",descripcion:"Laptop gamer potente.",categoria:"laptop",stock:5,img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8",oferta:true},

{nombre:"Laptop Ultrabook",precio:13000,marca:"HP",modelo:"Pavilion",descripcion:"Laptop ligera para trabajo.",categoria:"laptop",stock:6,img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853",oferta:true},

{nombre:"Tablet",precio:8000,marca:"Samsung",modelo:"Galaxy Tab",descripcion:"Tablet ideal para estudio.",categoria:"laptop",stock:7,img:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04"},

{nombre:"Smartphone",precio:12000,marca:"Apple",modelo:"iPhone 13",descripcion:"Smartphone potente.",categoria:"laptop",stock:4,img:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"},

{nombre:"Audifonos Bluetooth",precio:400,marca:"Sony",modelo:"WH-CH510",descripcion:"Audifonos inalámbricos.",categoria:"audio",stock:10,img:"https://images.unsplash.com/photo-1518444028785-8fbcd101ebb9"},

{nombre:"Bocina Bluetooth",precio:700,marca:"JBL",modelo:"Flip",descripcion:"Bocina portátil.",categoria:"audio",stock:6,img:"https://images.unsplash.com/photo-1545454675-3531b543be5d",oferta:true},

{nombre:"Headset Gamer",precio:900,marca:"HyperX",modelo:"Cloud",descripcion:"Audio gamer.",categoria:"audio",stock:8,img:"https://images.unsplash.com/photo-1585386959984-a41552231658"},

{nombre:"Mouse Gamer",precio:350,marca:"Logitech",modelo:"G203",descripcion:"Mouse gamer RGB.",categoria:"gaming",stock:12,img:"https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7"},

{nombre:"Teclado Mecánico",precio:700,marca:"Redragon",modelo:"K552",descripcion:"Teclado gamer.",categoria:"gaming",stock:9,img:"https://images.unsplash.com/photo-1618384887929-16ec33fab9ef"},

{nombre:"Control Gamer",precio:850,marca:"Xbox",modelo:"Series X",descripcion:"Control inalámbrico.",categoria:"gaming",stock:10,img:"https://images.unsplash.com/photo-1517059224940-d4af9eec41b7"},

{nombre:"Monitor 24",precio:3500,marca:"LG",modelo:"UltraGear",descripcion:"Monitor 144Hz.",categoria:"accesorios",stock:5,img:"https://images.unsplash.com/photo-1580894894513-541e068a3e2b"},

{nombre:"Cámara Web",precio:900,marca:"Logitech",modelo:"C920",descripcion:"Webcam HD.",categoria:"accesorios",stock:5,img:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45"}

]

let carrito=JSON.parse(localStorage.getItem("carrito"))||[]
let favoritos=[]

function mostrarProductos(lista){

let contenedor=document.getElementById("listaProductos")
contenedor.innerHTML=""

lista.forEach((producto,i)=>{

contenedor.innerHTML+=`

<div class="producto">

<img src="${producto.img}">

<h3>${producto.nombre}</h3>

<p>${producto.marca} - ${producto.modelo}</p>

<p>${producto.descripcion}</p>

<p>Stock: ${producto.stock}</p>

<p class="precio">$${producto.precio}</p>

<p></p>

<button onclick="agregarCarrito('${producto.nombre}',${producto.precio})">Agregar</button>

<button onclick="agregarFavorito(${i})">❤️</button>

</div>

`

})

}

function mostrarOfertas(){

let contenedor=document.getElementById("ofertas")

let ofertas=productos.filter(p=>p.oferta)

contenedor.innerHTML=""

ofertas.forEach(producto=>{

contenedor.innerHTML+=`

<div class="producto">

<img src="${producto.img}">

<h3>${producto.nombre}</h3>

<p class="precio">$${producto.precio}</p>

</div>

`

})

}

mostrarProductos(productos)
mostrarOfertas()

function buscarProducto(){

let texto=document.getElementById("buscador").value.toLowerCase()

let filtrados=productos.filter(p=>p.nombre.toLowerCase().includes(texto))

mostrarProductos(filtrados)

}

function filtrarCategoria(){

let categoria=document.getElementById("categoria").value

if(categoria==="todos"){

mostrarProductos(productos)

}else{

let filtrados=productos.filter(p=>p.categoria===categoria)

mostrarProductos(filtrados)

}

}

function agregarCarrito(nombre,precio){

carrito.push({nombre,precio})

localStorage.setItem("carrito",JSON.stringify(carrito))

mostrarCarrito()

}

function agregarFavorito(i){

favoritos.push(productos[i])

document.getElementById("contadorFavoritos").innerText=favoritos.length

}

function eliminarProducto(i){

carrito.splice(i,1)

localStorage.setItem("carrito",JSON.stringify(carrito))

mostrarCarrito()

}

function mostrarCarrito(){

let lista=document.getElementById("carrito")

if(!lista)return

lista.innerHTML=""

let total=0

carrito.forEach((p,i)=>{

lista.innerHTML+=`

<li>

${p.nombre} - $${p.precio}

<button onclick="eliminarProducto(${i})"></button>

</li>

`

total+=p.precio

})

document.getElementById("total").innerText=total

document.getElementById("contadorCarrito").innerText=carrito.length

}

mostrarCarrito()

function comprar(){

alert("Compra realizada con éxito 🛒")

carrito=[]

localStorage.removeItem("carrito")

mostrarCarrito()

}