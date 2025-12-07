'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { logout } from '@/redux/slices/authSlice';

export default function Header() {
  const pathname = usePathname();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('user');
  };

  const isActive = (path: string) => {
    return pathname === path ? 'text-primary-600 font-semibold' : 'text-gray-700';
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            Rentify
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link href="/properties" className={`hover:text-primary-600 transition ${isActive('/properties')}`}>
              Properties
            </Link>

            {isAuthenticated && user?.role === 'tenant' && (
              <>
                <Link href="/appointments" className={`hover:text-primary-600 transition ${isActive('/appointments')}`}>
                  My Appointments
                </Link>
              </>
            )}

            {isAuthenticated && user?.role === 'owner' && (
              <>
                <Link href="/owners" className={`hover:text-primary-600 transition ${isActive('/owners')}`}>
                  Dashboard
                </Link>
              </>
            )}

            {isAuthenticated && user?.role === 'admin' && (
              <>
                <Link href="/admin" className={`hover:text-primary-600 transition ${isActive('/admin')}`}>
                  Admin Panel
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated && user ? (
              <>
                <span className="text-gray-700">
                  Welcome, <span className="font-semibold">{user.name}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="btn-primary"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-primary-600 transition">
                  Login
                </Link>
                <Link href="/register" className="btn-primary">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
