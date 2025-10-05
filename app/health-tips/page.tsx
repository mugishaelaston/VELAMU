import type { Metadata } from "next"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, Brain, Moon, Droplets } from "lucide-react"

export const metadata: Metadata = {
  title: "Health Tips - MY HEALTH",
  description: "Expert health tips and wellness advice for a healthier lifestyle",
}

const healthTips = [
  {
    id: 1,
    title: "10 Heart-Healthy Foods to Add to Your Diet",
    category: "Nutrition",
    icon: Heart,
    image: "/images/health-tips-hero.png",
    excerpt: "Discover the best foods to keep your cardiovascular system strong and healthy.",
    readTime: "5 min read",
    tips: [
      "Salmon and fatty fish rich in omega-3s",
      "Leafy greens like spinach and kale",
      "Berries packed with antioxidants",
      "Avocados for healthy fats",
      "Nuts and seeds for protein and fiber",
    ],
  },
  {
    id: 2,
    title: "Mental Health: 7 Daily Practices for Better Wellbeing",
    category: "Mental Health",
    icon: Brain,
    image: "/images/technology-innovation.png",
    excerpt: "Simple daily habits that can significantly improve your mental health and resilience.",
    readTime: "7 min read",
    tips: [
      "Practice 10 minutes of daily meditation",
      "Keep a gratitude journal",
      "Exercise regularly to boost endorphins",
      "Maintain social connections",
      "Set healthy boundaries with technology",
    ],
  },
  {
    id: 3,
    title: "Hydration: How Much Water Do You Really Need?",
    category: "Wellness",
    icon: Droplets,
    image: "/images/ai-health-monitoring.png",
    excerpt: "Learn the science behind proper hydration and how to maintain optimal fluid balance.",
    readTime: "4 min read",
    tips: [
      "Aim for 8-10 glasses of water daily",
      "Increase intake during exercise",
      "Monitor urine color as an indicator",
      "Include water-rich foods in your diet",
      "Set reminders to drink regularly",
    ],
  },
  {
    id: 4,
    title: "Sleep Optimization: Creating the Perfect Sleep Environment",
    category: "Sleep",
    icon: Moon,
    image: "/images/wearable-devices.png",
    excerpt: "Transform your bedroom into a sleep sanctuary for better rest and recovery.",
    readTime: "6 min read",
    tips: [
      "Keep room temperature between 65-68°F",
      "Use blackout curtains or eye masks",
      "Establish a consistent bedtime routine",
      "Limit screen time before bed",
      "Invest in a comfortable mattress and pillows",
    ],
  },
]

export default function HealthTipsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Expert Health Tips</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Evidence-based wellness advice to help you live your healthiest life
            </p>
            <Button size="lg" variant="secondary">
              Get Personalized Tips
            </Button>
          </div>
        </div>
      </section>

      {/* Health Tips Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {healthTips.map((tip) => {
              const IconComponent = tip.icon
              return (
                <Card key={tip.id} className="group hover:shadow-xl transition-all duration-300">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={tip.image || "/placeholder.svg"}
                      alt={tip.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90 text-gray-800">
                        {tip.category}
                      </Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-5 w-5 text-blue-600" />
                      </div>
                      <span className="text-sm text-muted-foreground">{tip.readTime}</span>
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">{tip.title}</CardTitle>
                    <CardDescription className="text-base">{tip.excerpt}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-2 mb-6">
                      <h4 className="font-semibold text-sm text-gray-700">Key Points:</h4>
                      <ul className="space-y-1">
                        {tip.tips.slice(0, 3).map((point, index) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-center">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 flex-shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button variant="outline" className="w-full group-hover:bg-blue-50">
                      Read Full Article
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="max-w-2xl mx-auto text-center">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Get Weekly Health Tips</h3>
              <p className="text-muted-foreground mb-6">
                Subscribe to receive expert health advice and wellness tips directly in your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button>Subscribe</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
