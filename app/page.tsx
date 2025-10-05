import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Heart, Activity, Shield, Stethoscope, Pill, Calendar } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Your Health, Connected</h1>
              <p className="text-xl mb-8">
                MY HEALTH connects patients, doctors, clinics, and pharmacies in one integrated platform for better
                healthcare management.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-white text-blue-600 hover:bg-blue-50">
                  <Link href="/register">Get Started</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-blue-700">
                  <Link href="/learn-more">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-[300px] md:h-[400px]">
              <Image
                src="/images/healthcare-hero.png"
                alt="Healthcare professionals"
                fill
                className="object-cover rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-white"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%, 0% 100%)" }}
        ></div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Comprehensive Healthcare Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Heart className="text-blue-600 h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Patient Portal</h3>
              <p className="text-gray-600">
                Access your medical records, schedule appointments, and communicate with your healthcare providers all
                in one place.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Stethoscope className="text-blue-600 h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Doctor Portal</h3>
              <p className="text-gray-600">
                Manage your patients, view real-time health data, and provide remote consultations efficiently.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Calendar className="text-blue-600 h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Clinic Portal</h3>
              <p className="text-gray-600">
                Streamline clinic operations, manage appointments, and coordinate care across your healthcare team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Life Suit Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold mb-4">Life Suit Wearable Technology</h2>
              <p className="text-lg mb-6">
                Our revolutionary Life Suit wearable device continuously monitors your vital signs and provides
                real-time health data to you and your healthcare providers.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <Activity className="h-5 w-5 text-blue-600 mr-2" />
                  <span>Real-time heart rate and blood pressure monitoring</span>
                </li>
                <li className="flex items-center">
                  <Shield className="h-5 w-5 text-blue-600 mr-2" />
                  <span>Early detection of potential health issues</span>
                </li>
                <li className="flex items-center">
                  <Heart className="h-5 w-5 text-blue-600 mr-2" />
                  <span>Seamless integration with MY HEALTH platform</span>
                </li>
              </ul>
              <Button asChild>
                <Link href="/devices">Learn About Life Suit</Link>
              </Button>
            </div>
            <div className="order-1 md:order-2 relative h-[300px] md:h-[400px]">
              <Image
                src="/images/life-suit-wearable.png"
                alt="Life Suit Wearable"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pharmacy Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative h-[300px] md:h-[400px]">
              <Image
                src="/images/medical-dashboard.png"
                alt="Pharmacy Dashboard"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Integrated Pharmacy Services</h2>
              <p className="text-lg mb-6">
                Connect with local pharmacies, order prescriptions online, and have medications delivered to your
                doorstep.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <Pill className="h-5 w-5 text-blue-600 mr-2" />
                  <span>Seamless prescription management</span>
                </li>
                <li className="flex items-center">
                  <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                  <span>Medication reminders and refill alerts</span>
                </li>
                <li className="flex items-center">
                  <Shield className="h-5 w-5 text-blue-600 mr-2" />
                  <span>Secure and private medication delivery</span>
                </li>
              </ul>
              <Button asChild>
                <Link href="/patient-portal/pharmacy">Explore Pharmacy Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Healthcare Experience?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join MY HEALTH today and experience the future of connected healthcare management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-white text-blue-600 hover:bg-blue-50">
              <Link href="/register">Sign Up Now</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-blue-700">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
