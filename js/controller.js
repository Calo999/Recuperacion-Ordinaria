// Importamos todas las funciones de nuestro servicio
import * as service from './service.js';

// --- 1. Declaración de Variables Globales del DOM ---
// Elementos HTML
let tablaBody;
let frmAgregar;
let btnAbrirModal;
let frmEditar;
let idEditar;
let productoEditar;
let categoriaEditar;
let descripcionEditar;
let precioEditar;
let stockEditar;

// Instancias del Modal de Bootstrap (¡NUEVO!)
let modalAgregarBootstrap;
let modalEditarBootstrap;


// --- 2. Funciones de Renderizado ---

/**
 * Renderiza la tabla de productos en el HTML.
 * NOTA: Asumiendo que las propiedades de tu API son: producto, categoria, etc.
 */
const renderTabla = (productos) => {
  if (!tablaBody) return; // Salir si la tabla aún no se ha inicializado
    
  tablaBody.innerHTML = ""; 

  if (productos.length === 0) {
    tablaBody.innerHTML = `<tr><td colspan="6" style="text-align: center;">No hay productos registrados.</td></tr>`;
    return;
  }

  productos.forEach(prod => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${prod.producto}</td>
      <td>${prod.categoria}</td>
      <td>${prod.descripcion}</td>
      <td>$${prod.precio}</td>
      <td>${prod.stock}</td>
      <td>
        <button class="btn btn-warning btn-sm btn-editar" data-id="${prod.id}">Editar</button>
        <button class="btn btn-danger btn-sm btn-eliminar" data-id="${prod.id}">Eliminar</button>
      </td>
    `;

    // Guardamos todos los datos del producto en el botón de editar
    const btnEditar = tr.querySelector(".btn-editar");
    Object.keys(prod).forEach(key => {
      btnEditar.dataset[key] = prod[key];
    });

    tablaBody.appendChild(tr);
  });
};

/**
 * Función principal para cargar y mostrar los productos.
 */
const cargarProductos = async () => {
  if (!tablaBody) return;
    
  tablaBody.innerHTML = `<tr><td colspan="6" style="text-align: center;">Cargando...</td></tr>`;
  const productos = await service.getProductos();
  renderTabla(productos);
};


// --- 3. Inicialización de Eventos ---

const initEventos = () => {
    // 1. ABRIR Modal de Agregar
    btnAbrirModal.addEventListener("click", () => {
        frmAgregar.reset(); // Limpia el formulario
        modalAgregarBootstrap.show(); // <-- USAMOS BOOTSTRAP .show()
    });

    // 2. ENVIAR Formulario de Agregar
    frmAgregar.addEventListener("submit", async (e) => {
        e.preventDefault(); 
        const formData = new FormData(frmAgregar);
        const nuevoProducto = Object.fromEntries(formData.entries());
        nuevoProducto.precio = parseFloat(nuevoProducto.precio);
        nuevoProducto.stock = parseInt(nuevoProducto.stock, 10);

        await service.createProducto(nuevoProducto);
        modalAgregarBootstrap.hide(); // <-- USAMOS BOOTSTRAP .hide() para cerrar tras guardar
        await cargarProductos(); 
    });
    
    // 3. ENVIAR Formulario de Editar
    frmEditar.addEventListener("submit", async (e) => {
        e.preventDefault();
        const id = idEditar.value;
        const productoActualizado = {
            producto: productoEditar.value,
            categoria: categoriaEditar.value, 
            descripcion: descripcionEditar.value,
            precio: parseFloat(precioEditar.value),
            stock: parseInt(stockEditar.value, 10),
        };
        await service.updateProducto(id, productoActualizado);
        modalEditarBootstrap.hide(); // <-- USAMOS BOOTSTRAP .hide() para cerrar tras guardar
        await cargarProductos();
        
        // Cierre manual si se usa el botón de cancelar con ID
        // const btnCancelarEditar = document.querySelector("#btnCancelarEditar");
        // btnCancelarEditar.addEventListener('click', () => modalEditarBootstrap.hide());
    });

    // 4. Manejar Clics en la Tabla (para Editar y Eliminar)
    tablaBody.addEventListener("click", async (e) => {
        const target = e.target;
        
        // --- Clic en botón EDITAR ---
        if (target.matches(".btn-editar")) {
            const data = target.dataset; 
            
            // Poblamos el formulario de edición con los datos del producto
            idEditar.value = data.id;
            productoEditar.value = data.producto;
            
            // Poblar el SELECT: Seleccionamos la opción cuyo 'value' coincide con el dato.
            categoriaEditar.value = data.categoria; 

            descripcionEditar.value = data.descripcion;
            precioEditar.value = data.precio;
            stockEditar.value = data.stock;
            
            modalEditarBootstrap.show(); // <-- USAMOS BOOTSTRAP .show() para abrir
        }

        // --- Clic en botón ELIMINAR ---
        if (target.matches(".btn-eliminar")) {
            const id = target.dataset.id;
            
            if (confirm(`¿Estás seguro de que quieres eliminar el producto con ID ${id}?`)) {
                await service.deleteProducto(id);
                await cargarProductos();
            }
        }
    });
};


// --- 4. Función de Inicialización Final (Se llama solo cuando el DOM está listo) ---
const init = () => {
    // 4.1 Asignación de elementos HTML
    tablaBody = document.querySelector("#tabla tbody");
    frmAgregar = document.querySelector("#frmAgregar");
    btnAbrirModal = document.querySelector("#btnAbrirModal");
    frmEditar = document.querySelector("#frmEditar");
    
    // Inputs del formulario de edición
    idEditar = document.querySelector("#idEditar");
    productoEditar = document.querySelector("#productoEditar");
    categoriaEditar = document.querySelector("#categoriaEditar");
    descripcionEditar = document.querySelector("#descripcionEditar");
    precioEditar = document.querySelector("#precioEditar");
    stockEditar = document.querySelector("#stockEditar");

    // 4.2 CREACIÓN DE INSTANCIAS DE BOOTSTRAP MODAL
    const modalAgregarEl = document.querySelector("#modal-agregar");
    const modalEditarEl = document.querySelector("#modal-editar");
    
    // Verificamos si Bootstrap está disponible y creamos las instancias
    if (typeof bootstrap !== 'undefined' && modalAgregarEl && modalEditarEl) {
        modalAgregarBootstrap = new bootstrap.Modal(modalAgregarEl);
        modalEditarBootstrap = new bootstrap.Modal(modalEditarEl);
    } else {
        console.error("No se pudieron inicializar los modales de Bootstrap. Asegúrate de que el script de Bootstrap se carga correctamente y los IDs #modal-agregar / #modal-editar son correctos.");
        return;
    }

    // 4.3 Iniciamos la vinculación de eventos
    initEventos();
    
    // 4.4 Iniciamos la carga de datos
    cargarProductos();
};

// Vinculación final al evento DOMContentLoaded
document.addEventListener("DOMContentLoaded", init);