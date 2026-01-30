import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { useCMS } from '../context/CMSContext';

export default function Tours() {
  const { data } = useCMS();
  const [selectedTour, setSelectedTour] = useState<string | null>(null);

  return (
    <>
      <SEO
        title="Tour Packages - Travel Agency"
        description="Explore our carefully crafted tour packages. From adventure tours to luxury experiences, find the perfect journey for you."
        keywords="tour packages, travel tours, vacation packages, guided tours"
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tour Packages</h1>
          <p className="text-xl text-blue-100">
            Carefully crafted itineraries for unforgettable experiences
          </p>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.tours.map((tour) => (
              <div
                key={tour.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
                    ${tour.price}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-gray-900">{tour.title}</h3>
                    <div className="flex items-center text-yellow-500">
                      <span className="mr-1">★</span>
                      <span className="text-gray-700">{tour.rating}</span>
                    </div>
                  </div>
                  <p className="text-blue-600 font-semibold mb-3">{tour.destination}</p>
                  <p className="text-gray-700 mb-4">{tour.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <span>⏱️ {tour.duration}</span>
                    <span>👥 {tour.groupSize}</span>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Package Includes:</h4>
                    <ul className="space-y-1">
                      {tour.includes.map((item, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-center">
                          <span className="text-green-600 mr-2">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => setSelectedTour(
                      selectedTour === tour.id ? null : tour.id
                    )}
                    className="w-full bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-2"
                  >
                    {selectedTour === tour.id ? 'Hide Itinerary' : 'View Itinerary'}
                  </button>

                  {selectedTour === tour.id && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">Sample Itinerary:</h4>
                      <div className="space-y-2 text-sm text-gray-700">
                        <p><strong>Day 1:</strong> Arrival and welcome dinner</p>
                        <p><strong>Day 2-3:</strong> Guided city tours and cultural experiences</p>
                        <p><strong>Day 4-5:</strong> Adventure activities and local excursions</p>
                        <p><strong>Day 6+:</strong> Free time and optional activities</p>
                        <p><strong>Final Day:</strong> Departure</p>
                      </div>
                      <p className="text-xs text-gray-600 mt-3 italic">
                        * Itinerary may vary based on tour package
                      </p>
                    </div>
                  )}

                  <Link
                    to="/contact"
                    className="block w-full text-center bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors mt-2"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Tours Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Need a Custom Tour?
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Our travel experts can create a personalized itinerary tailored to your interests,
              budget, and travel style. Whether you're planning a romantic getaway, family vacation,
              or adventure trip, we'll make it perfect for you.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Request Custom Tour
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

