'use client';

import { Property } from '@/types/property';
import { Edit, Trash2, Eye } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface PropertyCardProps {
  property: Property;
  onDelete: (id: string) => void;
}

export default function PropertyCard({ property, onDelete }: PropertyCardProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = () => {
    onDelete(property.id);
    setShowDeleteModal(false);
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        {/* Property Name and ID */}
        <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">
            {property.title}
          </h3>
          <div className="flex items-center">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">ID:</span>
            <span className="ml-2 text-sm font-mono text-gray-700 bg-white px-2 py-1 rounded-md border">
              {property.id}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-gray-50">
          <div className="grid grid-cols-3 gap-2">
            <Link
              href={`/admin/properties/${property.id}`}
              className="bg-blue-600 text-white text-center py-3 px-3 rounded-lg hover:bg-blue-700 transition-all duration-200 flex items-center justify-center font-medium shadow-md hover:shadow-lg"
            >
              <Eye className="h-4 w-4 mr-1" />
              View
            </Link>
            <Link
              href={`/admin/properties/${property.id}/edit`}
              className="bg-green-600 text-white text-center py-3 px-3 rounded-lg hover:bg-green-700 transition-all duration-200 flex items-center justify-center font-medium shadow-md hover:shadow-lg"
            >
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </Link>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="bg-red-600 text-white py-3 px-3 rounded-lg hover:bg-red-700 transition-all duration-200 flex items-center justify-center font-medium shadow-md hover:shadow-lg"
            >
              <Trash2 className="h-4 w-4 mr-1" />
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                <Trash2 className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mt-4">Delete Property</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Are you sure you want to delete "{property.title}"? This action cannot be undone.
                </p>
              </div>
              <div className="flex justify-center space-x-3 mt-4">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 text-base font-medium rounded-md shadow-sm hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-md shadow-sm hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}