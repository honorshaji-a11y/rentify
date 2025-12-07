import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import PropertyCard from '@/components/properties/PropertyCard';
import { Property } from '@/types';

const mockProperty: Property = {
  id: '1',
  title: 'Test Property',
  description: 'A test property description',
  city: 'Test City',
  address: '123 Test St',
  price: 2000,
  bedrooms: 2,
  bathrooms: 2,
  area: 1000,
  propertyType: 'apartment',
  ownerId: '1',
  images: ['https://via.placeholder.com/400'],
  amenities: ['WiFi', 'Parking'],
  available: true,
  verified: true,
  highlight: false,
  datePosted: '2024-01-01',
};

describe('PropertyCard', () => {
  it('renders property title', () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.getByText('Test Property')).toBeInTheDocument();
  });

  it('renders property city', () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.getByText('Test City')).toBeInTheDocument();
  });

  it('renders property price', () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.getByText(/\$2,000/)).toBeInTheDocument();
  });

  it('renders property details', () => {
    render(<PropertyCard property={mockProperty} />);
    expect(screen.getByText(/2 Beds/)).toBeInTheDocument();
    expect(screen.getByText(/2 Baths/)).toBeInTheDocument();
    expect(screen.getByText(/1000 sqft/)).toBeInTheDocument();
  });
});
