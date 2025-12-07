'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAppSelector } from '@/redux/hooks';
import { propertiesApi, appointmentsApi } from '@/lib/api';
import { Property, Appointment } from '@/types';
import { formatCurrency, formatDate, generateId } from '@/lib/utils';

export default function OwnerDashboard() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [properties, setProperties] = useState<Property[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    city: '',
    address: '',
    price: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    propertyType: 'apartment',
    images: '',
    amenities: '',
  });

  const fetchOwnerData = useCallback(async () => {
    try {
      setLoading(true);
      const [propertiesRes, appointmentsRes] = await Promise.all([
        propertiesApi.getByOwner(user!.id),
        appointmentsApi.getByOwner(user!.id),
      ]);
      setProperties(propertiesRes.data);
      setAppointments(appointmentsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching owner data:', error);
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'owner') {
      router.push('/login');
      return;
    }
    fetchOwnerData();
  }, [isAuthenticated, user, router, fetchOwnerData]);

  const handleAddProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newProperty = {
        id: generateId(),
        title: formData.title,
        description: formData.description,
        city: formData.city,
        address: formData.address,
        price: parseFloat(formData.price),
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms),
        area: parseFloat(formData.area),
        propertyType: formData.propertyType,
        ownerId: user!.id,
        images: formData.images.split(',').map(url => url.trim()),
        amenities: formData.amenities.split(',').map(a => a.trim()),
        available: true,
        verified: false,
        highlight: false,
        datePosted: new Date().toISOString(),
      };

      await propertiesApi.create(newProperty);
      setShowAddProperty(false);
      setFormData({
        title: '',
        description: '',
        city: '',
        address: '',
        price: '',
        bedrooms: '',
        bathrooms: '',
        area: '',
        propertyType: 'apartment',
        images: '',
        amenities: '',
      });
      fetchOwnerData();
    } catch (error) {
      console.error('Error adding property:', error);
      alert('Failed to add property. Please try again.');
    }
  };

  const handleDeleteProperty = async (propertyId: string) => {
    if (confirm('Are you sure you want to delete this property?')) {
      try {
        await propertiesApi.delete(propertyId);
        fetchOwnerData();
      } catch (error) {
        console.error('Error deleting property:', error);
        alert('Failed to delete property.');
      }
    }
  };

  const handleUpdateAppointment = async (appointmentId: string, status: string) => {
    try {
      await appointmentsApi.update(appointmentId, { status });
      fetchOwnerData();
    } catch (error) {
      console.error('Error updating appointment:', error);
      alert('Failed to update appointment.');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-center text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Owner Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.name}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Properties</h3>
          <p className="text-3xl font-bold text-primary-600">{properties.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">Verified Properties</h3>
          <p className="text-3xl font-bold text-green-600">
            {properties.filter(p => p.verified).length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">Pending Appointments</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {appointments.filter(a => a.status === 'pending').length}
          </p>
        </div>
      </div>

      {/* Properties Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">My Properties</h2>
          <button
            onClick={() => setShowAddProperty(!showAddProperty)}
            className="btn-primary"
          >
            {showAddProperty ? 'Cancel' : '+ Add Property'}
          </button>
        </div>

        {showAddProperty && (
          <form onSubmit={handleAddProperty} className="bg-gray-50 p-6 rounded-lg mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">City *</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-semibold mb-2">Address *</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-semibold mb-2">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field"
                  rows={3}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Price ($/month) *</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Property Type *</label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="penthouse">Penthouse</option>
                  <option value="studio">Studio</option>
                  <option value="loft">Loft</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Bedrooms *</label>
                <input
                  type="number"
                  value={formData.bedrooms}
                  onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Bathrooms *</label>
                <input
                  type="number"
                  value={formData.bathrooms}
                  onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Area (sqft) *</label>
                <input
                  type="number"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-semibold mb-2">
                  Image URLs (comma-separated) *
                </label>
                <input
                  type="text"
                  value={formData.images}
                  onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                  className="input-field"
                  placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 font-semibold mb-2">
                  Amenities (comma-separated) *
                </label>
                <input
                  type="text"
                  value={formData.amenities}
                  onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                  className="input-field"
                  placeholder="WiFi, Parking, Gym, Pool"
                  required
                />
              </div>
            </div>
            <div className="mt-4">
              <button type="submit" className="btn-primary">
                Add Property
              </button>
            </div>
          </form>
        )}

        {properties.length > 0 ? (
          <div className="space-y-4">
            {properties.map((property) => (
              <div key={property.id} className="border rounded-lg p-4 flex gap-4">
                <div className="relative w-32 h-32 flex-shrink-0">
                  <Image
                    src={property.images[0]}
                    alt={property.title}
                    fill
                    className="object-cover rounded"
                  />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{property.title}</h3>
                      <p className="text-gray-600">{property.city}</p>
                      <p className="text-primary-600 font-bold">{formatCurrency(property.price)}/mo</p>
                    </div>
                    <div className="flex gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          property.verified
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {property.verified ? 'Verified' : 'Pending'}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 flex gap-4 text-sm text-gray-600">
                    <span>🛏️ {property.bedrooms} Beds</span>
                    <span>🚿 {property.bathrooms} Baths</span>
                    <span>📐 {property.area} sqft</span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Link href={`/properties/${property.id}`} className="btn-secondary text-sm">
                      View
                    </Link>
                    <button
                      onClick={() => handleDeleteProperty(property.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">
            No properties yet. Click &quot;Add Property&quot; to list your first property.
          </p>
        )}
      </div>

      {/* Appointments Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Appointment Requests</h2>
        {appointments.length > 0 ? (
          <div className="space-y-4">
            {appointments.map((appointment) => {
              const property = properties.find(p => p.id === appointment.propertyId);
              return (
                <div key={appointment.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {property?.title || 'Property'}
                      </h3>
                      <p className="text-gray-600">Date: {appointment.date} at {appointment.time}</p>
                      <p className="text-gray-600 mt-2">{appointment.message}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Requested on {formatDate(appointment.createdAt)}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold text-center ${
                          appointment.status === 'confirmed'
                            ? 'bg-green-100 text-green-700'
                            : appointment.status === 'canceled'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                      </span>
                      {appointment.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleUpdateAppointment(appointment.id, 'confirmed')}
                            className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => handleUpdateAppointment(appointment.id, 'canceled')}
                            className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                          >
                            Decline
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No appointment requests yet.</p>
        )}
      </div>
    </div>
  );
}
