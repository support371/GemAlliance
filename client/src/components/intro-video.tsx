import { Play } from "lucide-react";

export default function IntroVideo() {
  return (
    <section id="vision" className="py-20 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-dark-navy mb-6">Our Evolution Story</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From visionary concept to industry leader - discover how The Alliance Enterprise evolved to create a sustainable eco-business environment integrating security, compliance, and strategic real estate management
          </p>
        </div>

        {/* Video Wrapper */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            {/* Professional business meeting with executives discussing integration strategies */}
            <div className="bg-gradient-to-br from-dark-navy to-primary-blue h-96 flex items-center justify-center text-white">
              <div className="text-center">
                <Play className="h-16 w-16 mb-4 text-accent-gold mx-auto" />
                <h3 className="text-2xl font-semibold mb-2">Company Evolution & Eco-Business Vision</h3>
                <p className="text-gray-300">Our journey from startup to sustainable enterprise ecosystem</p>
                <p className="text-sm text-gray-400 mt-2">Featuring our story of growth, adaptation, and environmental responsibility</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-all duration-300 cursor-pointer" data-testid="video-overlay"></div>
          </div>
        </div>

        {/* Video Script */}
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-primary-blue mb-6">Company Evolution Video Script (90-120 seconds):</h3>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <div>
              <strong className="text-accent-gold">[0-20s] Origin Story & Vision:</strong><br />
              "The Alliance Enterprise began with a simple yet powerful vision: to create a sustainable business ecosystem where security, compliance, and strategic real estate coexist harmoniously. Founded on principles of environmental responsibility and operational excellence, we've evolved into an industry leader."
            </div>
            <div>
              <strong className="text-accent-gold">[20-45s] Eco-Business Evolution:</strong><br />
              "Our journey reflects a commitment to sustainable business practices. From our early days focusing on cybersecurity solutions, we expanded into compliance management and real estate investment - always with environmental stewardship at our core. Each division operates with minimal environmental impact while maximizing business value."
            </div>
            <div>
              <strong className="text-accent-gold">[45-70s] Integrated Ecosystem Approach:</strong><br />
              "Today, GEM Cybersecurity & Monitoring, Core Compliance Division, and Alliance Trust Realty work as one unified ecosystem. Our properties feature sustainable technology, our compliance frameworks include environmental standards, and our security solutions promote energy-efficient operations."
            </div>
            <div>
              <strong className="text-accent-gold">[70-95s] Community & Future Vision:</strong><br />
              "We've built more than a business - we've created a community of forward-thinking professionals who understand that profitability and sustainability go hand in hand. Our industry gallery showcases real projects where innovation meets environmental responsibility."
            </div>
            <div>
              <strong className="text-accent-gold">[95-120s] Call to Action:</strong><br />
              "Join The Alliance Enterprise ecosystem where security, compliance, and strategic real estate unite for a sustainable future. Experience how business evolution and environmental stewardship create lasting success."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
