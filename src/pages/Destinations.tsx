import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { useCMS } from '../context/CMSContext';

export default function Destinations() {
  const { data } = useCMS();
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);

  return (
    <>
      <SEO
        title="Destinations - Travel Agency"
        description="Explore our amazing travel destinations. From tropical paradises to cultural capitals, find your perfect vacation spot."
        keywords="travel destinations, vacation spots, holiday destinations, travel locations"
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Destinations</h1>
          <p className="text-xl text-blue-100">
            Discover amazing places around the world
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.destinations.map((destination) => (
              <div
                key={destination.id}
                id={destination.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
                    ${destination.price}
                  </div>
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {destination.country}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-gray-900">{destination.name}</h3>
                    <div className="flex items-center text-yellow-500">
                      <span className="mr-1">★</span>
                      <span className="text-gray-700">{destination.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">{destination.description}</p>
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">⏱️ Duration: {destination.duration}</p>
                    <div className="flex flex-wrap gap-2">
                      {destination.highlights.map((highlight, index) => (
                        <span
                          key={index}
                          className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedDestination(
                      selectedDestination === destination.id ? null : destination.id
                    )}
                    className="w-full bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    {selectedDestination === destination.id ? 'Hide Details' : 'View Details'}
                  </button>
                  {selectedDestination === destination.id && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">Package Includes:</h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>✓ Accommodation</li>
                        <li>✓ Breakfast</li>
                        <li>✓ Airport Transfers</li>
                        <li>✓ Local Guide</li>
                        <li>✓ Travel Insurance</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-gray-600 mb-8">
            Contact us to create a custom travel package tailored to your needs
          </p>
          <Link
            to="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}

