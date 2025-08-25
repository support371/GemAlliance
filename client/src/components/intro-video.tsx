import { Play } from "lucide-react";

export default function IntroVideo() {
  return (
    <section id="vision" className="py-20 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-dark-navy mb-6">Our Integrated Vision</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how we're revolutionizing business security, compliance, and real estate management through strategic integration
          </p>
        </div>

        {/* Video Wrapper */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            {/* Professional business meeting with executives discussing integration strategies */}
            <div className="bg-gradient-to-br from-dark-navy to-primary-blue h-96 flex items-center justify-center text-white">
              <div className="text-center">
                <Play className="h-16 w-16 mb-4 text-accent-gold mx-auto" />
                <h3 className="text-2xl font-semibold mb-2">Professional Enterprise Presentation</h3>
                <p className="text-gray-300">Featuring executive team discussing integrated solutions</p>
                <p className="text-sm text-gray-400 mt-2">Professional presentation style with executive overview</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-all duration-300 cursor-pointer" data-testid="video-overlay"></div>
          </div>
        </div>

        {/* Video Script */}
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-primary-blue mb-6">Video Script (60-90 seconds):</h3>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <div>
              <strong className="text-accent-gold">[0-15s] Opening Hook - Executive Overview:</strong><br />
              "In today's interconnected business landscape, security isn't optional—it's essential. At The Alliance Enterprise, we integrate three mission-critical services that modern businesses require to thrive."
            </div>
            <div>
              <strong className="text-accent-gold">[15-35s] Three-Division Integration:</strong><br />
              "GEM Cybersecurity & Monitoring provides advanced threat detection and 24/7 security operations. Our Core Compliance Division ensures regulatory excellence across all industries. Alliance Trust Realty maximizes real estate investments through strategic portfolio management."
            </div>
            <div>
              <strong className="text-accent-gold">[35-55s] Partnership & Membership Model:</strong><br />
              "What sets us apart is our collaborative approach. We don't just provide services—we build partnerships. Our professional network connects cybersecurity experts, compliance specialists, and real estate professionals in a community of shared success."
            </div>
            <div>
              <strong className="text-accent-gold">[55-75s] Results & Call to Action:</strong><br />
              "Join The Alliance Enterprise where security, compliance, and profitability converge. Experience the power of integrated excellence."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
