import React, { useState } from 'react';
import Product from './Product'; // Asegúrate de que el componente Product esté correctamente importado

// Array de productos
const products = [
  { id: 1, name: 'Product 1', description: 'Description 1', price: 10.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Product 2', description: 'Description 2', price: 20.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Product 3', description: 'Description 3', price: 30.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Product 4', description: 'Description 4', price: 40.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 5, name: 'Product 5', description: 'Description 5', price: 50.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 6, name: 'Product 6', description: 'Description 6', price: 60.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 7, name: 'Product 7', description: 'Description 7', price: 70.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 8, name: 'Product 8', description: 'Description 8', price: 80.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 9, name: 'Product 9', description: 'Description 9', price: 90.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 10, name: 'Product 10', description: 'Description 10', price: 100.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 11, name: 'Product 11', description: 'Description 11', price: 110.00, imageUrl: 'https://via.placeholder.com/150' },
  { id: 12, name: 'Product 12', description: 'Description 12', price: 120.00, imageUrl: 'https://via.placeholder.com/150' },
  // Agrega más productos según necesites
];

export default function ProductList() {
  // Estado para controlar la página actual
  const [currentPage, setCurrentPage] = useState(1);

  // Número de productos por página
  const productsPerPage = 10;

  // Calcular los índices de los productos que deben mostrarse en la página actual
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

  // Función para ir a la página siguiente
  const handleNextPage = () => {
    if (currentPage < Math.ceil(products.length / productsPerPage)) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Función para ir a la página anterior
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between' }}>
        {currentProducts.map(product => (
          <div key={product.id} style={{ flex: '1 1 calc(50% - 20px)', boxSizing: 'border-box' }}>
            <Product
              name={product.name}
              description={product.description}
              price={product.price}
              imageUrl={product.imageUrl}
            />
          </div>
        ))}
      </div>

      {/* Controles de paginación */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <button onClick={handlePreviousPage} disabled={currentPage === 1}>
          Anterior
        </button>
        <span style={{ margin: '0 10px' }}>Página {currentPage}</span>
        <button onClick={handleNextPage} disabled={currentPage === Math.ceil(products.length / productsPerPage)}>
          Siguiente
        </button>
      </div>
    </div>
  );
}
