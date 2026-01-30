import { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import type { Destination, Tour, Testimonial } from '../data/cms';

export default function CMSAdmin() {
  const { data, updateDestinations, updateTours, updateTestimonials, updateCompanyInfo, resetToDefaults } = useCMS();
  const [activeTab, setActiveTab] = useState<'destinations' | 'tours' | 'testimonials' | 'settings'>('destinations');
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSave = () => {
    // Data is automatically saved to localStorage via the context
    alert('Changes saved successfully!');
  };

  const handleExport = () => {
    const exportData = {
      destinations: data.destinations,
      tours: data.tours,
      testimonials: data.testimonials,
      companyInfo: data.companyInfo,
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cms-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        if (imported.destinations) updateDestinations(imported.destinations);
        if (imported.tours) updateTours(imported.tours);
        if (imported.testimonials) updateTestimonials(imported.testimonials);
        if (imported.companyInfo) updateCompanyInfo(imported.companyInfo);
        alert('Data imported successfully!');
      } catch (error) {
        alert('Error importing data. Please check the file format.');
      }
    };
    reader.readAsText(file);
  };

  // Destination Management
  const handleDestinationChange = (id: string, field: keyof Destination, value: string | number | string[]) => {
    const updated = data.destinations.map((dest) =>
      dest.id === id ? { ...dest, [field]: value } : dest
    );
    updateDestinations(updated);
  };

  const handleAddDestination = () => {
    const newDest: Destination = {
      id: Date.now().toString(),
      name: 'New Destination',
      country: '',
      description: '',
      image: '',
      price: 0,
      duration: '',
      highlights: [],
      rating: 0,
    };
    updateDestinations([...data.destinations, newDest]);
    setEditingId(newDest.id);
  };

  const handleDeleteDestination = (id: string) => {
    if (confirm('Are you sure you want to delete this destination?')) {
      updateDestinations(data.destinations.filter((d) => d.id !== id));
    }
  };

  // Tour Management
  const handleTourChange = (id: string, field: keyof Tour, value: string | number | string[]) => {
    const updated = data.tours.map((tour) =>
      tour.id === id ? { ...tour, [field]: value } : tour
    );
    updateTours(updated);
  };

  const handleAddTour = () => {
    const newTour: Tour = {
      id: Date.now().toString(),
      title: 'New Tour',
      destination: '',
      description: '',
      image: '',
      price: 0,
      duration: '',
      groupSize: '',
      includes: [],
      rating: 0,
    };
    updateTours([...data.tours, newTour]);
    setEditingId(newTour.id);
  };

  const handleDeleteTour = (id: string) => {
    if (confirm('Are you sure you want to delete this tour?')) {
      updateTours(data.tours.filter((t) => t.id !== id));
    }
  };

  // Testimonial Management
  const handleTestimonialChange = (id: string, field: keyof Testimonial, value: string | number) => {
    const updated = data.testimonials.map((test) =>
      test.id === id ? { ...test, [field]: value } : test
    );
    updateTestimonials(updated);
  };

  const handleAddTestimonial = () => {
    const newTest: Testimonial = {
      id: Date.now().toString(),
      name: '',
      location: '',
      text: '',
      rating: 5,
    };
    updateTestimonials([...data.testimonials, newTest]);
    setEditingId(newTest.id);
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      updateTestimonials(data.testimonials.filter((t) => t.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">CMS Admin Panel</h1>
            <div className="flex gap-4">
              <label className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer">
                Import Data
                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
              </label>
              <button
                onClick={handleExport}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Export Data
              </button>
              <button
                onClick={resetToDefaults}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Reset to Defaults
              </button>
              <button
                onClick={handleSave}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="flex space-x-8">
              {(['destinations', 'tours', 'testimonials', 'settings'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setEditingId(null);
                  }}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>

          {/* Destinations Tab */}
          {activeTab === 'destinations' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Destinations ({data.destinations.length})</h2>
                <button
                  onClick={handleAddDestination}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Add New
                </button>
              </div>
              <div className="space-y-4">
                {data.destinations.map((dest) => (
                  <div key={dest.id} className="border border-gray-200 rounded-lg p-4">
                    {editingId === dest.id ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <input
                              type="text"
                              value={dest.name}
                              onChange={(e) => handleDestinationChange(dest.id, 'name', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                            <input
                              type="text"
                              value={dest.country}
                              onChange={(e) => handleDestinationChange(dest.id, 'country', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                          <textarea
                            value={dest.description}
                            onChange={(e) => handleDestinationChange(dest.id, 'description', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            rows={3}
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                            <input
                              type="number"
                              value={dest.price}
                              onChange={(e) => handleDestinationChange(dest.id, 'price', Number(e.target.value))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                            <input
                              type="text"
                              value={dest.duration}
                              onChange={(e) => handleDestinationChange(dest.id, 'duration', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                            <input
                              type="number"
                              step="0.1"
                              min="0"
                              max="5"
                              value={dest.rating}
                              onChange={(e) => handleDestinationChange(dest.id, 'rating', Number(e.target.value))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                          <input
                            type="text"
                            value={dest.image}
                            onChange={(e) => handleDestinationChange(dest.id, 'image', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Highlights (comma-separated)</label>
                          <input
                            type="text"
                            value={dest.highlights.join(', ')}
                            onChange={(e) => handleDestinationChange(dest.id, 'highlights', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            placeholder="Highlight 1, Highlight 2, Highlight 3"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingId(null)}
                            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
                          >
                            Done
                          </button>
                          <button
                            onClick={() => handleDeleteDestination(dest.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{dest.name}</h3>
                          <p className="text-gray-600">{dest.country}</p>
                          <p className="text-sm text-gray-500 mt-2">{dest.description}</p>
                          <div className="mt-2 flex gap-4 text-sm">
                            <span>Price: ${dest.price}</span>
                            <span>Duration: {dest.duration}</span>
                            <span>Rating: {dest.rating}★</span>
                          </div>
                        </div>
                        <button
                          onClick={() => setEditingId(dest.id)}
                          className="ml-4 text-blue-600 hover:text-blue-700"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tours Tab */}
          {activeTab === 'tours' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Tours ({data.tours.length})</h2>
                <button
                  onClick={handleAddTour}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Add New
                </button>
              </div>
              <div className="space-y-4">
                {data.tours.map((tour) => (
                  <div key={tour.id} className="border border-gray-200 rounded-lg p-4">
                    {editingId === tour.id ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                            <input
                              type="text"
                              value={tour.title}
                              onChange={(e) => handleTourChange(tour.id, 'title', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
                            <input
                              type="text"
                              value={tour.destination}
                              onChange={(e) => handleTourChange(tour.id, 'destination', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                          <textarea
                            value={tour.description}
                            onChange={(e) => handleTourChange(tour.id, 'description', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            rows={3}
                          />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                            <input
                              type="number"
                              value={tour.price}
                              onChange={(e) => handleTourChange(tour.id, 'price', Number(e.target.value))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                            <input
                              type="text"
                              value={tour.duration}
                              onChange={(e) => handleTourChange(tour.id, 'duration', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Group Size</label>
                            <input
                              type="text"
                              value={tour.groupSize}
                              onChange={(e) => handleTourChange(tour.id, 'groupSize', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                            <input
                              type="number"
                              step="0.1"
                              min="0"
                              max="5"
                              value={tour.rating}
                              onChange={(e) => handleTourChange(tour.id, 'rating', Number(e.target.value))}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                          <input
                            type="text"
                            value={tour.image}
                            onChange={(e) => handleTourChange(tour.id, 'image', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Includes (comma-separated)</label>
                          <input
                            type="text"
                            value={tour.includes.join(', ')}
                            onChange={(e) => handleTourChange(tour.id, 'includes', e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            placeholder="Item 1, Item 2, Item 3"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingId(null)}
                            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
                          >
                            Done
                          </button>
                          <button
                            onClick={() => handleDeleteTour(tour.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{tour.title}</h3>
                          <p className="text-blue-600">{tour.destination}</p>
                          <p className="text-sm text-gray-500 mt-2">{tour.description}</p>
                          <div className="mt-2 flex gap-4 text-sm">
                            <span>Price: ${tour.price}</span>
                            <span>Duration: {tour.duration}</span>
                            <span>Group: {tour.groupSize}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => setEditingId(tour.id)}
                          className="ml-4 text-blue-600 hover:text-blue-700"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Testimonials Tab */}
          {activeTab === 'testimonials' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Testimonials ({data.testimonials.length})</h2>
                <button
                  onClick={handleAddTestimonial}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Add New
                </button>
              </div>
              <div className="space-y-4">
                {data.testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="border border-gray-200 rounded-lg p-4">
                    {editingId === testimonial.id ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <input
                              type="text"
                              value={testimonial.name}
                              onChange={(e) => handleTestimonialChange(testimonial.id, 'name', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <input
                              type="text"
                              value={testimonial.location}
                              onChange={(e) => handleTestimonialChange(testimonial.id, 'location', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Testimonial Text</label>
                          <textarea
                            value={testimonial.text}
                            onChange={(e) => handleTestimonialChange(testimonial.id, 'text', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                            rows={4}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
                          <input
                            type="number"
                            min="1"
                            max="5"
                            value={testimonial.rating}
                            onChange={(e) => handleTestimonialChange(testimonial.id, 'rating', Number(e.target.value))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setEditingId(null)}
                            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
                          >
                            Done
                          </button>
                          <button
                            onClick={() => handleDeleteTestimonial(testimonial.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold">{testimonial.name}</h3>
                            <span className="text-gray-500 text-sm">({testimonial.location})</span>
                            <div className="flex text-yellow-500">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <span key={i}>★</span>
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-700 italic">"{testimonial.text}"</p>
                        </div>
                        <button
                          onClick={() => setEditingId(testimonial.id)}
                          className="ml-4 text-blue-600 hover:text-blue-700"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Company Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                  <input
                    type="text"
                    value={data.companyInfo.name}
                    onChange={(e) => updateCompanyInfo({ ...data.companyInfo, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tagline</label>
                  <input
                    type="text"
                    value={data.companyInfo.tagline}
                    onChange={(e) => updateCompanyInfo({ ...data.companyInfo, tagline: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={data.companyInfo.description}
                    onChange={(e) => updateCompanyInfo({ ...data.companyInfo, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    rows={4}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={data.companyInfo.email}
                    onChange={(e) => updateCompanyInfo({ ...data.companyInfo, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={data.companyInfo.phone}
                    onChange={(e) => updateCompanyInfo({ ...data.companyInfo, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    value={data.companyInfo.address}
                    onChange={(e) => updateCompanyInfo({ ...data.companyInfo, address: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Facebook URL</label>
                    <input
                      type="url"
                      value={data.companyInfo.socialMedia.facebook}
                      onChange={(e) => updateCompanyInfo({
                        ...data.companyInfo,
                        socialMedia: { ...data.companyInfo.socialMedia, facebook: e.target.value }
                      })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Instagram URL</label>
                    <input
                      type="url"
                      value={data.companyInfo.socialMedia.instagram}
                      onChange={(e) => updateCompanyInfo({
                        ...data.companyInfo,
                        socialMedia: { ...data.companyInfo.socialMedia, instagram: e.target.value }
                      })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Twitter URL</label>
                    <input
                      type="url"
                      value={data.companyInfo.socialMedia.twitter}
                      onChange={(e) => updateCompanyInfo({
                        ...data.companyInfo,
                        socialMedia: { ...data.companyInfo.socialMedia, twitter: e.target.value }
                      })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
