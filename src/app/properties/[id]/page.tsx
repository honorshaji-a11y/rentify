'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { propertiesApi, appointmentsApi } from '@/lib/api';
import { useAppSelector } from '@/redux/hooks';
import { Property } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [message, setMessage] = useState('');
  const [showBooking, setShowBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    fetchProperty();
  }, [params.id]);

  const fetchProperty = async () => {
    try {
      const response = await propertiesApi.getById(params.id as string);
      setProperty(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching property:', error);
      setLoading(false);
    }
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    try {
      const appointmentData = {
        propertyId: property!.id,
        userId: user!.id,
        ownerId: property!.ownerId,
        date: bookingDate,
        time: bookingTime,
        message,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      await appointmentsApi.create(appointmentData);
      setBookingSuccess(true);
      setShowBooking(false);
      
      setTimeout(() => {
        router.push('/appointments');
      }, 2000);
    } catch (error) {
      console.error('Error booking appointment:', error);
      alert('Failed to book appointment. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-center text-gray-600">Loading property...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-12">
        <p className="text-center text-gray-600">Property not found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {bookingSuccess && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          Appointment booked successfully! Redirecting to your appointments...
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Image Gallery */}
        <div className="relative h-96 w-full">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover"
            priority
          />
          {property.highlight && (
            <span className="absolute top-4 right-4 bg-primary-600 text-white px-4 py-2 rounded-full font-semibold">
              Featured
            </span>
          )}
        </div>

        <div className="p-8">
          {/* Title and Price */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">{property.title}</h1>
              <p className="text-gray-600 text-lg">{property.address}</p>
              <p className="text-gray-500">{property.city}</p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-primary-600">
                {formatCurrency(property.price)}<span className="text-lg">/mo</span>
              </p>
              <p className="text-gray-500 capitalize">{property.propertyType}</p>
            </div>
          </div>

          {/* Property Details */}
          <div className="grid grid-cols-3 gap-4 mb-8 p-6 bg-gray-50 rounded-lg">
            <div className="text-center">
              <p className="text-gray-600">Bedrooms</p>
              <p className="text-2xl font-semibold text-gray-800">🛏️ {property.bedrooms}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600">Bathrooms</p>
              <p className="text-2xl font-semibold text-gray-800">🚿 {property.bathrooms}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600">Area</p>
              <p className="text-2xl font-semibold text-gray-800">📐 {property.area} sqft</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Description</h2>
            <p className="text-gray-600 leading-relaxed">{property.description}</p>
          </div>

          {/* Amenities */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Amenities</h2>
            <div className="flex flex-wrap gap-3">
              {property.amenities.map((amenity, index) => (
                <span
                  key={index}
                  className="bg-primary-100 text-primary-700 px-4 py-2 rounded-lg font-medium"
                >
                  ✓ {amenity}
                </span>
              ))}
            </div>
          </div>

          {/* Booking Section */}
          {isAuthenticated && user?.role === 'tenant' && (
            <div className="border-t pt-8">
              {!showBooking ? (
                <button
                  onClick={() => setShowBooking(true)}
                  className="w-full btn-primary text-lg py-4"
                >
                  Book Appointment to View Property
                </button>
              ) : (
                <form onSubmit={handleBooking} className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4">Book a Viewing</h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Date</label>
                      <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Time</label>
                      <input
                        type="time"
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="input-field"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2">Message (Optional)</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="input-field"
                      rows={4}
                      placeholder="Any specific questions or requirements..."
                    />
                  </div>

                  <div className="flex gap-4">
                    <button type="submit" className="flex-1 btn-primary">
                      Confirm Booking
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowBooking(false)}
                      className="flex-1 btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {!isAuthenticated && (
            <div className="border-t pt-8 text-center">
              <p className="text-gray-600 mb-4">Please login to book an appointment</p>
              <button
                onClick={() => router.push('/login')}
                className="btn-primary"
              >
                Login to Book
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
