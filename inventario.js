const formulario = document.getElementById("formulario");
const tabla = document.getElementById("inventario");
const buscar = document.getElementById("buscar");

let productos = JSON.parse(localStorage.getItem("productos") || "[]");
let editando = -1;

// Guardar productos en el navegador
function guardarDatos() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

// Mostrar y buscar productos
function mostrarProductos() {
    tabla.innerHTML = "";
    const filtro = buscar.value.toLowerCase();

    productos.forEach((producto, indice) => {
        if (!producto.nombre.toLowerCase().includes(filtro)) {
            return;
        }

        const fila = tabla.insertRow();

        fila.insertCell().textContent = producto.nombre;
        fila.insertCell().textContent = producto.cantidad;
        fila.insertCell().textContent =
            "$" + producto.precio.toFixed(2);

        const acciones = fila.insertCell();

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.onclick = () => editarProducto(indice);

        const eliminar = document.createElement("button");
        eliminar.textContent = "Eliminar";
        eliminar.style.background = "#dc2626";
        eliminar.style.marginLeft = "8px";
        eliminar.onclick = () => eliminarProducto(indice);

        acciones.append(editar, eliminar);
    });
}

// Registrar o actualizar un producto
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const cantidad = Number(document.getElementById("cantidad").value);
    const precio = Number(document.getElementById("precio").value);

    if (!nombre || !Number.isInteger(cantidad) ||
        cantidad < 0 || !Number.isFinite(precio) || precio < 0) {
        alert("Ingresa datos validos.");
        return;
    }

    const producto = { nombre, cantidad, precio };

    if (editando === -1) {
        productos.push(producto);
    } else {
        productos[editando] = producto;
        editando = -1;
    }

    guardarDatos();
    mostrarProductos();
    formulario.reset();
    formulario.querySelector("button").textContent = "Guardar producto";
});

// Editar un producto existente
function editarProducto(indice) {
    const producto = productos[indice];

    document.getElementById("nombre").value = producto.nombre;
    document.getElementById("cantidad").value = producto.cantidad;
    document.getElementById("precio").value = producto.precio;

    editando = indice;
    formulario.querySelector("button").textContent = "Actualizar producto";
}

// Eliminar un producto
function eliminarProducto(indice) {
    if (confirm("Deseas eliminar este producto?")) {
        productos.splice(indice, 1);
        editando = -1;
        formulario.reset();
        formulario.querySelector("button").textContent = "Guardar producto";
        guardarDatos();
        mostrarProductos();
    }
}

// Activar el buscador
buscar.addEventListener("input", mostrarProductos);

// Cargar el inventario
mostrarProductos();