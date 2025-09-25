import React, { useState, useEffect } from 'react';
import './App.css';
import SearchAndFilter from './components/SearchAndFilter';
import ProductList from './components/ProductList';
import AddProduct from './components/AddProduct';
import { productsAPI, categoriesAPI } from './services/api';

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [filters]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.category) params.category = filters.category;
      if (filters.sortBy) params.sortBy = filters.sortBy;
      if (filters.sortOrder) params.sortOrder = filters.sortOrder;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;

      const response = await productsAPI.getProducts(params);
      setProducts(response.data.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getCategories();
      setCategories(response.data.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleSearch = (searchTerm) => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
  };

  const handleSort = (sortBy, sortOrder) => {
    setFilters(prev => ({ ...prev, sortBy, sortOrder }));
  };

  const handleCategoryFilter = (category) => {
    setFilters(prev => ({ ...prev, category }));
  };

  const handlePriceFilter = (minPrice, maxPrice) => {
    setFilters(prev => ({ ...prev, minPrice, maxPrice }));
  };

  const handleAddProduct = () => {
    setEditProduct(null);
    setShowAddForm(true);
  };

  const handleEditProduct = (product) => {
    setEditProduct(product);
    setShowAddForm(true);
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productsAPI.deleteProduct(productId);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Error deleting product');
      }
    }
  };

  const handleSaveProduct = () => {
    setShowAddForm(false);
    setEditProduct(null);
    fetchProducts();
  };

  const handleCancelForm = () => {
    setShowAddForm(false);
    setEditProduct(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>E-commerce Product Management</h1>
        <button onClick={handleAddProduct} className="add-product-btn">
          Add New Product
        </button>
      </header>

      {showAddForm ? (
        <AddProduct
          editProduct={editProduct}
          onSave={handleSaveProduct}
          onCancel={handleCancelForm}
        />
      ) : (
        <>
          <SearchAndFilter
            onSearch={handleSearch}
            onSort={handleSort}
            onCategoryFilter={handleCategoryFilter}
            onPriceFilter={handlePriceFilter}
            categories={categories}
          />
          
          <ProductList
            products={products}
            loading={loading}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
          />
        </>
      )}
    </div>
  );
}

export default App;
