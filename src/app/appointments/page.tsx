'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/redux/hooks';
import { appointmentsApi, propertiesApi } from '@/lib/api';
import { Appointment, Property } from '@/types';
import { formatDate } from '@/lib/utils';

export default function AppointmentsPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      const [appointmentsRes, propertiesRes] = await Promise.all([
        appointmentsApi.getByUser(user!.id),
        propertiesApi.getAll(),
      ]);
      setAppointments(appointmentsRes.data);
      setProperties(propertiesRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'tenant') {
      router.push('/login');
      return;
    }
    fetchAppointments();
  }, [isAuthenticated, user, router, fetchAppointments]);

  const handleCancelAppointment = async (appointmentId: string) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await appointmentsApi.update(appointmentId, { status: 'canceled' });
        fetchAppointments();
      } catch (error) {
        console.error('Error canceling appointment:', error);
        alert('Failed to cancel appointment.');
      }
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-center text-gray-600">Loading appointments...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">My Appointments</h1>
        <p className="text-gray-600">View and manage your property viewing appointments</p>
      </div>

      {appointments.length > 0 ? (
        <div className="space-y-4">
          {appointments.map((appointment) => {
            const property = properties.find(p => p.id === appointment.propertyId);
            return (
              <div key={appointment.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {property?.title || 'Property'}
                    </h3>
                    <p className="text-gray-600">{property?.address}, {property?.city}</p>
                    
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Appointment Date</p>
                        <p className="font-semibold text-gray-800">{appointment.date}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Time</p>
                        <p className="font-semibold text-gray-800">{appointment.time}</p>
                      </div>
                    </div>

                    {appointment.message && (
                      <div className="mt-4">
                        <p className="text-sm text-gray-500">Your Message</p>
                        <p className="text-gray-700">{appointment.message}</p>
                      </div>
                    )}

                    <p className="text-sm text-gray-500 mt-4">
                      Booked on {formatDate(appointment.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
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

                    {appointment.status === 'pending' && (
                      <button
                        onClick={() => handleCancelAppointment(appointment.id)}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm"
                      >
                        Cancel Appointment
                      </button>
                    )}

                    {property && (
                      <button
                        onClick={() => router.push(`/properties/${property.id}`)}
                        className="btn-secondary text-sm"
                      >
                        View Property
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 text-lg mb-6">You haven&apos;t booked any appointments yet.</p>
          <button
            onClick={() => router.push('/properties')}
            className="btn-primary"
          >
            Browse Properties
          </button>
        </div>
      )}
    </div>
  );
}
