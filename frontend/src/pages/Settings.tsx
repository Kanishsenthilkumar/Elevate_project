import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Store, 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  User, 
  Lock,
  Save,
  Eye,
  EyeOff,
  Edit2
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
}

interface PasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export const Settings: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'store' | 'profile' | 'password'>('store');
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false
  });

  // User profile state
  const [profile, setProfile] = useState<UserProfile>({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });

  // Password form state
  const [passwordForm, setPasswordForm] = useState<PasswordForm>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const storeInfo = {
    name: 'LUX3',
    description: 'Where Luxury Meets Timeless Style',
    phone: '+91 98765 43210',
    email: 'hello@lux3.com',
    address: '123 Luxury Lane, Premium District, Chennai, Tamil Nadu 600001',
    instagram: '@lux3style',
    hours: 'Mon-Sat: 10:00 AM - 9:00 PM, Sun: 11:00 AM - 8:00 PM'
  };

  const handleProfileSave = () => {
    // TODO: Implement profile update API call
    console.log('Saving profile:', profile);
    setIsEditing(false);
  };

  const handlePasswordChange = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    // TODO: Implement password change API call
    console.log('Changing password');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const TabButton: React.FC<{ 
    tab: 'store' | 'profile' | 'password'; 
    children: React.ReactNode; 
    icon: React.ReactNode 
  }> = ({ tab, children, icon }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-medium transition-all duration-300 ${
        activeTab === tab
          ? 'bg-theme-accent text-white shadow-luxury-soft'
          : 'bg-theme-bg-secondary text-theme-text-secondary hover:bg-theme-bg-tertiary hover:text-theme-text-primary'
      }`}
    >
      {icon}
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-theme-bg-primary py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-theme-text-primary mb-2">
            Settings
          </h1>
          <p className="text-theme-text-secondary">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-theme-bg-secondary rounded-3xl p-6 border border-theme-border">
              <div className="space-y-3">
                <TabButton tab="store" icon={<Store className="w-5 h-5" />}>
                  About Store
                </TabButton>
                <TabButton tab="profile" icon={<User className="w-5 h-5" />}>
                  Profile
                </TabButton>
                <TabButton tab="password" icon={<Lock className="w-5 h-5" />}>
                  Password
                </TabButton>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-theme-bg-secondary rounded-3xl border border-theme-border overflow-hidden">
              
              {/* About Store Tab */}
              {activeTab === 'store' && (
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <Store className="w-6 h-6 text-theme-accent" />
                    <h2 className="text-2xl font-display font-semibold text-theme-text-primary">
                      About Store
                    </h2>
                  </div>

                  <div className="space-y-8">
                    {/* Store Overview */}
                    <div className="bg-theme-bg-primary rounded-2xl p-6 border border-theme-border">
                      <h3 className="text-4xl font-serif text-theme-accent mb-2">
                        {storeInfo.name}
                      </h3>
                      <p className="text-xl text-theme-text-secondary font-light italic mb-6">
                        {storeInfo.description}
                      </p>
                      <p className="text-theme-text-secondary leading-relaxed">
                        At LUX3, we curate moments of sophistication — timeless fashion, 
                        crafted beauty, and elevated living. Every piece tells a story of refinement, 
                        handpicked from world-renowned designers and emerging luxury brands.
                      </p>
                    </div>

                    {/* Contact Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-theme-bg-primary rounded-2xl p-6 border border-theme-border">
                        <div className="flex items-center gap-3 mb-4">
                          <Phone className="w-5 h-5 text-theme-accent" />
                          <h4 className="font-medium text-theme-text-primary">Phone</h4>
                        </div>
                        <p className="text-theme-text-secondary">{storeInfo.phone}</p>
                      </div>

                      <div className="bg-theme-bg-primary rounded-2xl p-6 border border-theme-border">
                        <div className="flex items-center gap-3 mb-4">
                          <Mail className="w-5 h-5 text-theme-accent" />
                          <h4 className="font-medium text-theme-text-primary">Email</h4>
                        </div>
                        <p className="text-theme-text-secondary">{storeInfo.email}</p>
                      </div>

                      <div className="bg-theme-bg-primary rounded-2xl p-6 border border-theme-border">
                        <div className="flex items-center gap-3 mb-4">
                          <Instagram className="w-5 h-5 text-theme-accent" />
                          <h4 className="font-medium text-theme-text-primary">Instagram</h4>
                        </div>
                        <p className="text-theme-text-secondary">{storeInfo.instagram}</p>
                      </div>

                      <div className="bg-theme-bg-primary rounded-2xl p-6 border border-theme-border">
                        <div className="flex items-center gap-3 mb-4">
                          <MapPin className="w-5 h-5 text-theme-accent" />
                          <h4 className="font-medium text-theme-text-primary">Address</h4>
                        </div>
                        <p className="text-theme-text-secondary text-sm leading-relaxed">
                          {storeInfo.address}
                        </p>
                      </div>
                    </div>

                    {/* Store Hours */}
                    <div className="bg-theme-bg-primary rounded-2xl p-6 border border-theme-border">
                      <h4 className="font-medium text-theme-text-primary mb-3">Store Hours</h4>
                      <p className="text-theme-text-secondary">{storeInfo.hours}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <User className="w-6 h-6 text-theme-accent" />
                      <h2 className="text-2xl font-display font-semibold text-theme-text-primary">
                        Profile Information
                      </h2>
                    </div>
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="flex items-center gap-2 px-4 py-2 bg-theme-accent hover:bg-theme-accent-hover text-white rounded-xl transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                      {isEditing ? 'Cancel' : 'Edit'}
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-theme-text-secondary mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          value={profile.firstName}
                          onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                          disabled={!isEditing}
                          className="w-full px-4 py-3 bg-theme-bg-primary border border-theme-border rounded-xl text-theme-text-primary focus:ring-2 focus:ring-theme-accent focus:border-transparent transition-all disabled:opacity-60"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-theme-text-secondary mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          value={profile.lastName}
                          onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                          disabled={!isEditing}
                          className="w-full px-4 py-3 bg-theme-bg-primary border border-theme-border rounded-xl text-theme-text-primary focus:ring-2 focus:ring-theme-accent focus:border-transparent transition-all disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-theme-text-secondary mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-theme-bg-primary border border-theme-border rounded-xl text-theme-text-primary focus:ring-2 focus:ring-theme-accent focus:border-transparent transition-all disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-theme-text-secondary mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-theme-bg-primary border border-theme-border rounded-xl text-theme-text-primary focus:ring-2 focus:ring-theme-accent focus:border-transparent transition-all disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-theme-text-secondary mb-2">
                        Address
                      </label>
                      <textarea
                        value={profile.address}
                        onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                        disabled={!isEditing}
                        rows={3}
                        className="w-full px-4 py-3 bg-theme-bg-primary border border-theme-border rounded-xl text-theme-text-primary focus:ring-2 focus:ring-theme-accent focus:border-transparent transition-all disabled:opacity-60 resize-none"
                      />
                    </div>

                    {isEditing && (
                      <div className="flex gap-4">
                        <button
                          onClick={handleProfileSave}
                          className="flex items-center gap-2 px-6 py-3 bg-theme-accent hover:bg-theme-accent-hover text-white rounded-xl font-medium transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          Save Changes
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Password Tab */}
              {activeTab === 'password' && (
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <Lock className="w-6 h-6 text-theme-accent" />
                    <h2 className="text-2xl font-display font-semibold text-theme-text-primary">
                      Change Password
                    </h2>
                  </div>

                  <div className="space-y-6 max-w-md">
                    <div>
                      <label className="block text-sm font-medium text-theme-text-secondary mb-2">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword.current ? 'text' : 'password'}
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                          className="w-full px-4 py-3 pr-12 bg-theme-bg-primary border border-theme-border rounded-xl text-theme-text-primary focus:ring-2 focus:ring-theme-accent focus:border-transparent transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword({ ...showPassword, current: !showPassword.current })}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-theme-text-tertiary hover:text-theme-text-secondary"
                        >
                          {showPassword.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-theme-text-secondary mb-2">
                        New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword.new ? 'text' : 'password'}
                          value={passwordForm.newPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                          className="w-full px-4 py-3 pr-12 bg-theme-bg-primary border border-theme-border rounded-xl text-theme-text-primary focus:ring-2 focus:ring-theme-accent focus:border-transparent transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword({ ...showPassword, new: !showPassword.new })}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-theme-text-tertiary hover:text-theme-text-secondary"
                        >
                          {showPassword.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-theme-text-secondary mb-2">
                        Confirm New Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword.confirm ? 'text' : 'password'}
                          value={passwordForm.confirmPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                          className="w-full px-4 py-3 pr-12 bg-theme-bg-primary border border-theme-border rounded-xl text-theme-text-primary focus:ring-2 focus:ring-theme-accent focus:border-transparent transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword({ ...showPassword, confirm: !showPassword.confirm })}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-theme-text-tertiary hover:text-theme-text-secondary"
                        >
                          {showPassword.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={handlePasswordChange}
                      disabled={!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword}
                      className="w-full bg-theme-accent hover:bg-theme-accent-hover text-white py-3 px-4 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Change Password
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};