import { X, MapPin } from 'lucide-react';
import { useState } from 'react';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLocation: { city: string; pincode: string };
  onLocationUpdate: (city: string, pincode: string) => void;
}

export function LocationModal({ isOpen, onClose, currentLocation, onLocationUpdate }: LocationModalProps) {
  const [city, setCity] = useState(currentLocation.city);
  const [pincode, setPincode] = useState(currentLocation.pincode);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLocationUpdate(city, pincode);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative animate-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-gray-900" />
          </div>
          <div>
            <h2 className="text-xl font-medium text-gray-900">Update Delivery Location</h2>
            <p className="text-sm text-gray-500">Set your delivery area</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
              City
            </label>
            <input
              id="city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g., Chennai"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label htmlFor="pincode" className="block text-sm font-medium text-gray-700 mb-1">
              PIN Code
            </label>
            <input
              id="pincode"
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              placeholder="e.g., 600009"
              required
              maxLength={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-all"
          >
            Update Location
          </button>
        </form>

        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-xs text-blue-800">
            💡 Your location helps us show available products and accurate delivery estimates.
          </p>
        </div>
      </div>
    </div>
  );
}
