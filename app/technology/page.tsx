import type { Metadata } from "next"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Smartphone, Activity, Shield, Brain, Zap } from "lucide-react"

export const metadata: Metadata = {
  title: "Technology - MY HEALTH",
  description: "Discover cutting-edge health technology and innovation",
}

const technologies = [
  {
    id: 1,
    title: "AI-Powered Health Analytics",
    category: "Artificial Intelligence",
    icon: Brain,
    image: "/images/ai-health-monitoring.png",
    description:
      "Advanced machine learning algorithms analyze your health patterns to provide personalized insights and early warning systems.",
    features: [
      "Predictive health modeling",
      "Personalized recommendations",
      "Risk assessment algorithms",
      "Pattern recognition",
    ],
  },
  {
    id: 2,
    title: "Wearable Device Integration",
    category: "IoT Devices",
    icon: Activity,
    image: "/images/wearable-devices.png",
    description: "Seamlessly connect with popular wearable devices to track your health metrics in real-time.",
    features: ["Heart rate monitoring", "Sleep pattern analysis", "Activity tracking", "Stress level detection"],
  },
  {
    id: 3,
    title: "Secure Health Data Platform",
    category: "Security",
    icon: Shield,
    image: "/images/technology-innovation.png",
    description: "Bank-level security ensures your health data remains private and protected with advanced encryption.",
    features: ["End-to-end encryption", "HIPAA compliance", "Blockchain verification", "Zero-knowledge architecture"],
  },
  {
    id: 4,
    title: "Telemedicine Platform",
    category: "Digital Health",
    icon: Smartphone,
    image: "/images/health-tips-hero.png",
    description: "Connect with healthcare providers through our secure video consultation platform.",
    features: ["HD video consultations", "Secure messaging", "Digital prescriptions", "Appointment scheduling"],
  },
]

export default function TechnologyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Revolutionary Health Technology</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Discover how cutting-edge technology is transforming healthcare and empowering better health outcomes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                Explore Features
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-slate-900"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Features */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Advanced Health Technologies</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform leverages the latest innovations to provide you with comprehensive health management tools
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {technologies.map((tech) => {
              const IconComponent = tech.icon
              return (
                <Card key={tech.id} className="group hover:shadow-xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden rounded-t-lg">
                    <Image
                      src={tech.image || "/placeholder.svg"}
                      alt={tech.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90 text-gray-800">
                        {tech.category}
                      </Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">{tech.title}</CardTitle>
                    <CardDescription className="text-base">{tech.description}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3 mb-6">
                      <h4 className="font-semibold text-sm text-gray-700">Key Features:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {tech.features.map((feature, index) => (
                          <div key={index} className="flex items-center text-sm text-muted-foreground">
                            <Zap className="h-3 w-3 text-blue-500 mr-2 flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                    <Button variant="outline" className="w-full group-hover:bg-blue-50">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime Guarantee</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">256-bit</div>
              <div className="text-sm text-muted-foreground">Encryption</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Monitoring</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">HIPAA</div>
              <div className="text-sm text-muted-foreground">Compliant</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Experience the Future of Healthcare?</h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of users who are already benefiting from our advanced health technology platform.
          </p>
          <Button size="lg" variant="secondary">
            Start Your Health Journey
          </Button>
        </div>
      </section>
    </div>
  )
}
