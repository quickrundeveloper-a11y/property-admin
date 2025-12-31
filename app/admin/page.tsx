'use client';

import Link from 'next/link';
import { Building2, Plus, BarChart3, Users } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';

interface PropertyStats {
  total: number;
  available: number;
  pending: number;
  sold: number;
}

export default function AdminDashboard() {
  const { userProfile, user } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [propertyStats, setPropertyStats] = useState<PropertyStats>({
    total: 0,
    available: 0,
    pending: 0,
    sold: 0
  });
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    setMounted(true);
    fetchPropertyStats();
  }, []);

  const fetchPropertyStats = async () => {
    try {
      console.log('📊 Fetching property stats...');
      const response = await fetch('/api/properties?limit=1000'); // Get all properties to count
      const data = await response.json();
      
      if (data.success && data.data.properties) {
        const properties = data.data.properties;
        const stats = {
          total: properties.length,
          available: properties.filter((p: any) => p.status === 'available').length,
          pending: properties.filter((p: any) => p.status === 'pending').length,
          sold: properties.filter((p: any) => p.status === 'sold').length,
        };
        
        console.log('✅ Property stats loaded:', stats);
        setPropertyStats(stats);
      }
    } catch (error) {
      console.error('❌ Error fetching property stats:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const stats = [
    { name: 'Total Properties', value: loading ? '...' : propertyStats.total.toString(), icon: Building2, color: 'bg-blue-500' },
    { name: 'Available', value: loading ? '...' : propertyStats.available.toString(), icon: Building2, color: 'bg-green-500' },
    { name: 'Total Users', value: '1', icon: Users, color: 'bg-purple-500' },
    { name: 'Active Sessions', value: '1', icon: BarChart3, color: 'bg-yellow-500' },
  ];

  const quickActions = [
    {
      name: 'Add New Property',
      description: 'Create a new property listing',
      href: '/admin/properties/new',
      icon: Plus,
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      name: 'View All Properties',
      description: 'Manage existing properties',
      href: '/admin/properties',
      icon: Building2,
      color: 'bg-green-600 hover:bg-green-700',
    },
    {
      name: 'View Users',
      description: 'Manage users and login activity',
      href: '/admin/users',
      icon: Users,
      color: 'bg-indigo-600 hover:bg-indigo-700',
    },
  ];

  const formatLastLogin = (lastLogin: any) => {
    if (!lastLogin) return 'Just now';
    
    try {
      let date;
      if (lastLogin.seconds) {
        date = new Date(lastLogin.seconds * 1000);
      } else if (lastLogin.toDate) {
        date = lastLogin.toDate();
      } else {
        date = new Date(lastLogin);
      }
      
      return date.toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return 'Just now';
    }
  };

  if (!mounted) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {userProfile?.displayName || user?.email?.split('@')[0] || 'Admin'}!
          </h1>
          <p className="mt-2 text-gray-600">
            Manage your property listings, track user activity, and grow your business.
          </p>
          {(userProfile || user) && (
            <div className="mt-4 bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center">
                  <span className="text-lg font-medium text-white">
                    {(userProfile?.email || user?.email || 'A').charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-900">
                    Email: {userProfile?.email || user?.email || 'Not available'}
                  </p>
                  <p className="text-sm text-blue-700">
                    Role: {userProfile?.role ? (userProfile.role.charAt(0).toUpperCase() + userProfile.role.slice(1)) : 'Admin'}
                  </p>
                  <p className="text-sm text-blue-700">
                    Login Count: {userProfile?.loginCount || 1}
                  </p>
                  <p className="text-sm text-blue-700">
                    Last Login: {formatLastLogin(userProfile?.lastLogin)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`${stat.color} rounded-md p-3`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.name}
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {stat.value}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickActions.map((action) => (
              <Link
                key={action.name}
                href={action.href}
                className={`${action.color} text-white rounded-lg p-6 block hover:shadow-lg transition-all duration-200`}
              >
                <div className="flex items-center">
                  <action.icon className="h-8 w-8" />
                  <div className="ml-4">
                    <h3 className="text-lg font-medium">{action.name}</h3>
                    <p className="text-sm opacity-90">{action.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h2>
          <div className="text-center py-8">
            <Building2 className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No recent activity</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by adding your first property.
            </p>
            <div className="mt-6">
              <Link
                href="/admin/properties/new"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Property
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}