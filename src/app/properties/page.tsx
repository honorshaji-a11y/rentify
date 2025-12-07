'use client';

import { useEffect, useState } from 'react';
import PropertyCard from '@/components/properties/PropertyCard';
import { propertiesApi } from '@/lib/api';
import { Property } from '@/types';

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: '',
    propertyType: '',
    minPrice: '',
    maxPrice: '',
  });

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await propertiesApi.getAll();
      setProperties(response.data.filter((p: Property) => p.verified));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (filters.city) params.city = filters.city;
      if (filters.propertyType) params.propertyType = filters.propertyType;
      
      const response = await propertiesApi.getAll(params);
      let filtered = response.data.filter((p: Property) => p.verified);
      
      if (filters.minPrice) {
        filtered = filtered.filter((p: Property) => p.price >= parseInt(filters.minPrice));
      }
      if (filters.maxPrice) {
        filtered = filtered.filter((p: Property) => p.price <= parseInt(filters.maxPrice));
      }
      
      setProperties(filtered);
      setLoading(false);
    } catch (error) {
      console.error('Error searching properties:', error);
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Browse Properties</h1>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">City</label>
            <input
              type="text"
              value={filters.city}
              onChange={(e) => setFilters({ ...filters, city: e.target.value })}
              placeholder="e.g., New York"
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Property Type</label>
            <select
              value={filters.propertyType}
              onChange={(e) => setFilters({ ...filters, propertyType: e.target.value })}
              className="input-field"
            >
              <option value="">All Types</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="penthouse">Penthouse</option>
              <option value="studio">Studio</option>
              <option value="loft">Loft</option>
            </select>
          </div>
          
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Min Price</label>
            <input
              type="number"
              value={filters.minPrice}
              onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              placeholder="$1000"
              className="input-field"
            />
          </div>
          
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Max Price</label>
            <input
              type="number"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              placeholder="$5000"
              className="input-field"
            />
          </div>
        </div>
        
        <div className="mt-4 flex gap-4">
          <button onClick={handleSearch} className="btn-primary">
            Search
          </button>
          <button
            onClick={() => {
              setFilters({ city: '', propertyType: '', minPrice: '', maxPrice: '' });
              fetchProperties();
            }}
            className="btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Properties Grid */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">Loading properties...</p>
        </div>
      ) : properties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No properties found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
