'use client';

import { useState, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import api from '@/lib/api';
import { FiSave } from 'react-icons/fi';

export default function SettingsPage() {
  const { settings, refreshSettings } = useTheme();
  const [formData, setFormData] = useState({
    fontFamily: 'Arial',
    fontSize: 16,
    themeColor: '#007bff',
    backgroundColor: '#ffffff',
    buttonColor: '#007bff',
    logo: '',
    logoShape: 'square',
    logoPosition: 'left',
    upiId: '',
    paymentQR: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings) {
      setFormData({
        fontFamily: settings.fontFamily || 'Arial',
        fontSize: settings.fontSize || 16,
        themeColor: settings.themeColor || '#007bff',
        backgroundColor: settings.backgroundColor || '#ffffff',
        buttonColor: settings.buttonColor || '#007bff',
        logo: settings.logo || '',
        logoShape: settings.logoShape || 'square',
        logoPosition: settings.logoPosition || 'left',
        upiId: settings.upiId || '',
        paymentQR: settings.paymentQR || '',
      });
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await api.put('/api/settings', formData);
      await refreshSettings();
      alert('Settings saved successfully!');
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="container mx-auto px-4 py-8" style={{ backgroundColor: settings?.backgroundColor || '#f5f5f5', minHeight: 'calc(100vh - 64px)' }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold" style={{ color: settings?.themeColor || '#007bff' }}>
          Settings
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Settings Form */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Theme & Appearance</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Font Family
              </label>
              <input
                type="text"
                value={formData.fontFamily}
                onChange={(e) => handleChange('fontFamily', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Font Size: {formData.fontSize}px
              </label>
              <input
                type="range"
                min="12"
                max="24"
                value={formData.fontSize}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Theme Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData.themeColor}
                  onChange={(e) => handleChange('themeColor', e.target.value)}
                  className="h-10 w-20 rounded border"
                />
                <input
                  type="text"
                  value={formData.themeColor}
                  onChange={(e) => handleChange('themeColor', e.target.value)}
                  className="flex-1 px-4 py-2 border rounded-lg"
                  placeholder="#007bff"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Background Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData.backgroundColor}
                  onChange={(e) => handleChange('backgroundColor', e.target.value)}
                  className="h-10 w-20 rounded border"
                />
                <input
                  type="text"
                  value={formData.backgroundColor}
                  onChange={(e) => handleChange('backgroundColor', e.target.value)}
                  className="flex-1 px-4 py-2 border rounded-lg"
                  placeholder="#ffffff"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Button Color
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData.buttonColor}
                  onChange={(e) => handleChange('buttonColor', e.target.value)}
                  className="h-10 w-20 rounded border"
                />
                <input
                  type="text"
                  value={formData.buttonColor}
                  onChange={(e) => handleChange('buttonColor', e.target.value)}
                  className="flex-1 px-4 py-2 border rounded-lg"
                  placeholder="#007bff"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Logo URL
              </label>
              <input
                type="url"
                value={formData.logo}
                onChange={(e) => handleChange('logo', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="https://example.com/logo.png"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Logo Shape
              </label>
              <select
                value={formData.logoShape}
                onChange={(e) => handleChange('logoShape', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="square">Square</option>
                <option value="circle">Circle</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Logo Position
              </label>
              <select
                value={formData.logoPosition}
                onChange={(e) => handleChange('logoPosition', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="left">Left</option>
                <option value="right">Right</option>
              </select>
            </div>

            <hr className="my-4" />

            <h3 className="text-lg font-semibold">Payment Settings</h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                UPI ID
              </label>
              <input
                type="text"
                value={formData.upiId}
                onChange={(e) => handleChange('upiId', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="yourname@upi"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payment QR Code URL
              </label>
              <input
                type="url"
                value={formData.paymentQR}
                onChange={(e) => handleChange('paymentQR', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="https://example.com/qr.png"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
              style={{ backgroundColor: formData.buttonColor }}
            >
              <FiSave size={20} />
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </form>
        </div>

        {/* Live Preview */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Live Preview</h2>
          <div
            className="p-6 rounded-lg border-2"
            style={{
              backgroundColor: formData.backgroundColor,
              fontFamily: formData.fontFamily,
              fontSize: `${formData.fontSize}px`,
            }}
          >
            <div className="space-y-4">
              {formData.logo && (
                <div className={`flex ${formData.logoPosition === 'right' ? 'justify-end' : 'justify-start'}`}>
                  <img
                    src={formData.logo}
                    alt="Logo Preview"
                    className={`w-16 h-16 object-contain ${
                      formData.logoShape === 'circle' ? 'rounded-full' : 'rounded-lg'
                    }`}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
              <h3
                className="text-2xl font-bold"
                style={{ color: formData.themeColor }}
              >
                Sample Heading
              </h3>
              <p className="text-gray-700">
                This is a preview of how your theme will look with the selected settings.
              </p>
              <button
                className="px-6 py-2 rounded-lg text-white font-semibold"
                style={{ backgroundColor: formData.buttonColor }}
              >
                Sample Button
              </button>
              {formData.upiId && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">UPI ID:</p>
                  <p className="font-mono font-semibold">{formData.upiId}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

