'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useAppSelector } from '@/redux/hooks';
import { usersApi, propertiesApi, appointmentsApi } from '@/lib/api';
import { User, Property, Appointment } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function AdminDashboard() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [users, setUsers] = useState<User[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'properties' | 'users' | 'appointments'>('properties');

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      router.push('/login');
      return;
    }
    fetchAllData();
  }, [isAuthenticated, user, router]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [usersRes, propertiesRes, appointmentsRes] = await Promise.all([
        usersApi.getAll(),
        propertiesApi.getAll(),
        appointmentsApi.getAll(),
      ]);
      setUsers(usersRes.data);
      setProperties(propertiesRes.data);
      setAppointments(appointmentsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching admin data:', error);
      setLoading(false);
    }
  };

  const handleVerifyProperty = async (propertyId: string, verified: boolean) => {
    try {
      await propertiesApi.update(propertyId, { verified });
      fetchAllData();
    } catch (error) {
      console.error('Error verifying property:', error);
      alert('Failed to update property.');
    }
  };

  const handleDeleteProperty = async (propertyId: string) => {
    if (confirm('Are you sure you want to delete this property?')) {
      try {
        await propertiesApi.delete(propertyId);
        fetchAllData();
      } catch (error) {
        console.error('Error deleting property:', error);
        alert('Failed to delete property.');
      }
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        await usersApi.delete(userId);
        fetchAllData();
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user.');
      }
    }
  };

  const handleDeleteAppointment = async (appointmentId: string) => {
    if (confirm('Are you sure you want to delete this appointment?')) {
      try {
        await appointmentsApi.delete(appointmentId);
        fetchAllData();
      } catch (error) {
        console.error('Error deleting appointment:', error);
        alert('Failed to delete appointment.');
      }
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-center text-gray-600">Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Manage users, properties, and appointments</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Users</h3>
          <p className="text-3xl font-bold text-primary-600">{users.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Properties</h3>
          <p className="text-3xl font-bold text-primary-600">{properties.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">Pending Verification</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {properties.filter(p => !p.verified).length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Appointments</h3>
          <p className="text-3xl font-bold text-primary-600">{appointments.length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('properties')}
            className={`flex-1 px-6 py-4 font-semibold transition ${
              activeTab === 'properties'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Properties ({properties.length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`flex-1 px-6 py-4 font-semibold transition ${
              activeTab === 'users'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Users ({users.length})
          </button>
          <button
            onClick={() => setActiveTab('appointments')}
            className={`flex-1 px-6 py-4 font-semibold transition ${
              activeTab === 'appointments'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Appointments ({appointments.length})
          </button>
        </div>

        <div className="p-6">
          {/* Properties Tab */}
          {activeTab === 'properties' && (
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
                        <p className="text-gray-600">{property.city} - {property.address}</p>
                        <p className="text-primary-600 font-bold">{formatCurrency(property.price)}/mo</p>
                        <p className="text-sm text-gray-500 mt-1">
                          Posted: {formatDate(property.datePosted)}
                        </p>
                      </div>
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
                    <div className="mt-2 flex gap-4 text-sm text-gray-600">
                      <span>🛏️ {property.bedrooms} Beds</span>
                      <span>🚿 {property.bathrooms} Baths</span>
                      <span>📐 {property.area} sqft</span>
                      <span className="capitalize">• {property.propertyType}</span>
                    </div>
                    <div className="mt-4 flex gap-2">
                      {!property.verified && (
                        <button
                          onClick={() => handleVerifyProperty(property.id, true)}
                          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition text-sm"
                        >
                          ✓ Verify
                        </button>
                      )}
                      {property.verified && (
                        <button
                          onClick={() => handleVerifyProperty(property.id, false)}
                          className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition text-sm"
                        >
                          Unverify
                        </button>
                      )}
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
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Email</th>
                    <th className="text-left py-3 px-4">Role</th>
                    <th className="text-left py-3 px-4">Phone</th>
                    <th className="text-left py-3 px-4">Joined</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-semibold">{u.name}</td>
                      <td className="py-3 px-4">{u.email}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            u.role === 'admin'
                              ? 'bg-purple-100 text-purple-700'
                              : u.role === 'owner'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4">{u.phone || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {formatDate(u.createdAt)}
                      </td>
                      <td className="py-3 px-4">
                        {u.id !== user?.id && (
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="text-red-600 hover:text-red-800 font-semibold text-sm"
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Appointments Tab */}
          {activeTab === 'appointments' && (
            <div className="space-y-4">
              {appointments.map((appointment) => {
                const property = properties.find(p => p.id === appointment.propertyId);
                const tenant = users.find(u => u.id === appointment.userId);
                const owner = users.find(u => u.id === appointment.ownerId);
                
                return (
                  <div key={appointment.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                          {property?.title || 'Property'}
                        </h3>
                        <p className="text-gray-600 mt-1">
                          <span className="font-semibold">Tenant:</span> {tenant?.name} ({tenant?.email})
                        </p>
                        <p className="text-gray-600">
                          <span className="font-semibold">Owner:</span> {owner?.name} ({owner?.email})
                        </p>
                        <p className="text-gray-600 mt-2">
                          <span className="font-semibold">Date:</span> {appointment.date} at {appointment.time}
                        </p>
                        <p className="text-gray-600">{appointment.message}</p>
                        <p className="text-sm text-gray-500 mt-2">
                          Created: {formatDate(appointment.createdAt)}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            appointment.status === 'confirmed'
                              ? 'bg-green-100 text-green-700'
                              : appointment.status === 'canceled'
                              ? 'bg-red-100 text-red-700'
                              : appointment.status === 'completed'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </span>
                        <button
                          onClick={() => handleDeleteAppointment(appointment.id)}
                          className="text-red-600 hover:text-red-800 font-semibold text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
