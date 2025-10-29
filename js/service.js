// Definimos la URL base de tu API de Retool
const API_URL = "https://retoolapi.dev/kyo1Re/RecuOrdinariaApi";

/**
 * Obtiene la lista completa de productos.
 * @returns {Promise<Array>} Una promesa que se resuelve con un array de productos.
 */
export const getProductos = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error al obtener productos:", error);
    return []; // Devuelve un array vacío en caso de error
  }
};

/**
 * Crea un nuevo producto.
 * @param {Object} producto - El objeto del producto a crear.
 * @returns {Promise<Object>} Una promesa que se resuelve con el producto creado.
 */
export const createProducto = async (producto) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(producto),
    });
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error al crear producto:", error);
  }
};

/**
 * Actualiza un producto existente por su ID.
 * @param {string|number} id - El ID del producto a actualizar.
 * @param {Object} producto - El objeto con los datos actualizados del producto.
 * @returns {Promise<Object>} Una promesa que se resuelve con el producto actualizado.
 */
export const updateProducto = async (id, producto) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(producto),
    });
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error al actualizar producto:", error);
  }
};

/**
 * Elimina un producto por su ID.
 * @param {string|number} id - El ID del producto a eliminar.
 * @returns {Promise<Object>} Una promesa que se resuelve con los datos del producto eliminado.
 */
export const deleteProducto = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    return await response.json(); // Retool API suele devolver el objeto eliminado
  } catch (error) {
    console.error("Error al eliminar producto:", error);
  }
};