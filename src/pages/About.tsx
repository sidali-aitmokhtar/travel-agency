import SEO from '../components/SEO';
import { useCMS } from '../context/CMSContext';

export default function About() {
  const { data } = useCMS();
  return (
    <>
      <SEO
        title={`About Us - ${data.companyInfo.name}`}
        description={data.companyInfo.description}
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-blue-100">
            {data.companyInfo.tagline}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 text-lg mb-4">
                {data.companyInfo.description}
              </p>
              <p className="text-gray-700 text-lg mb-4">
                Founded with a passion for exploration and a commitment to excellence, we've been helping travelers
                discover the world's most beautiful destinations for over a decade. Our team of experienced travel
                experts works tirelessly to curate unique experiences that go beyond the ordinary.
              </p>
              <p className="text-gray-700 text-lg">
                We believe that travel is more than just visiting places—it's about creating memories, experiencing
                new cultures, and expanding your horizons. Every journey we plan is tailored to your preferences,
                ensuring that your vacation is exactly what you've dreamed of.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
                <p className="text-gray-700">
                  To make world-class travel accessible and create unforgettable experiences for every traveler.
                </p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h3>
                <p className="text-gray-700">
                  To be the most trusted and innovative travel agency, inspiring wanderlust worldwide.
                </p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4">💎</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Our Values</h3>
                <p className="text-gray-700">
                  Integrity, excellence, and personalized service in everything we do.
                </p>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Us?</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="text-2xl mr-4">✓</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Expert Planning</h3>
                    <p className="text-gray-700">
                      Our team of travel experts has years of experience and insider knowledge of destinations worldwide.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="text-2xl mr-4">✓</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Personalized Service</h3>
                    <p className="text-gray-700">
                      Every trip is customized to your preferences, budget, and travel style.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="text-2xl mr-4">✓</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Best Prices</h3>
                    <p className="text-gray-700">
                      We negotiate the best rates with hotels, airlines, and tour operators to give you value for money.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="text-2xl mr-4">✓</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">24/7 Support</h3>
                    <p className="text-gray-700">
                      Our support team is available around the clock to assist you before, during, and after your trip.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-blue-50 p-8 rounded-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Get in Touch</h2>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> {data.companyInfo.email}</p>
                <p><strong>Phone:</strong> {data.companyInfo.phone}</p>
                <p><strong>Address:</strong> {data.companyInfo.address}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

