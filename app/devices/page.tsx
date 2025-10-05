import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  Activity,
  Heart,
  Smartphone,
  Wifi,
  Bluetooth,
  Usb,
  Download,
  CheckCircle2,
  Info,
  Battery,
  Shield,
  Clock,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function DevicesPage() {
  return (
    <div className="container py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">Life Suit Device</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          The revolutionary Life Suit wearable health monitoring system that seamlessly connects to your mobile device
          for comprehensive health tracking.
        </p>
      </div>

      {/* Hero Section */}
      <div className="mb-12 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
              Revolutionary Technology
            </div>
            <h2 className="text-3xl font-bold mb-4">Life Suit Prototype</h2>
            <p className="text-lg mb-6">
              Experience the future of health monitoring with our advanced Life Suit prototype. This cutting-edge
              wearable technology provides continuous, comprehensive health data directly to your mobile device.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center">
                <Heart className="h-5 w-5 text-red-500 mr-2" />
                <span className="text-sm">Heart Rate Monitoring</span>
              </div>
              <div className="flex items-center">
                <Activity className="h-5 w-5 text-blue-500 mr-2" />
                <span className="text-sm">Biometric Tracking</span>
              </div>
              <div className="flex items-center">
                <Battery className="h-5 w-5 text-green-500 mr-2" />
                <span className="text-sm">All-Day Battery</span>
              </div>
              <div className="flex items-center">
                <Shield className="h-5 w-5 text-purple-500 mr-2" />
                <span className="text-sm">Medical Grade</span>
              </div>
            </div>
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/connections/life-suit">Connect Your Life Suit</Link>
            </Button>
          </div>
          <div className="relative h-[400px]">
            <Image src="/images/life-suit-tshirt.png" alt="Life Suit Prototype" fill className="object-contain" />
          </div>
        </div>
      </div>

      {/* Connection Methods */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">Connect Life Suit to Your Mobile Device</h2>

        <Tabs defaultValue="bluetooth" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
            <TabsTrigger value="bluetooth">
              <Bluetooth className="mr-2 h-4 w-4" />
              Bluetooth
            </TabsTrigger>
            <TabsTrigger value="wifi">
              <Wifi className="mr-2 h-4 w-4" />
              Wi-Fi
            </TabsTrigger>
            <TabsTrigger value="usb">
              <Usb className="mr-2 h-4 w-4" />
              USB-C
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bluetooth" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bluetooth className="mr-2 h-5 w-5 text-blue-600" />
                  Bluetooth 5.0 Connection
                </CardTitle>
                <CardDescription>
                  Wireless connection with low energy consumption for continuous monitoring
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative h-[250px] bg-gray-100 rounded-lg overflow-hidden">
                    <Image
                      src="/images/life-suit-business.png"
                      alt="Bluetooth Connection"
                      fill
                      className="object-contain p-4"
                    />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">How to Connect via Bluetooth:</h3>
                    <ol className="space-y-3 text-sm">
                      <li className="flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          1
                        </span>
                        <span>Power on your Life Suit by pressing the power button for 3 seconds</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          2
                        </span>
                        <span>Open the MY HEALTH app on your mobile device</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          3
                        </span>
                        <span>Navigate to "Devices" and tap "Add New Device"</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          4
                        </span>
                        <span>Select "Life Suit" from the device list</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          5
                        </span>
                        <span>Follow the pairing instructions on your phone</span>
                      </li>
                    </ol>

                    <Alert className="bg-blue-50 border-blue-200">
                      <Info className="h-4 w-4 text-blue-600" />
                      <AlertDescription>
                        <strong>Range:</strong> Up to 30 feet (10 meters) from your mobile device
                        <br />
                        <strong>Battery Impact:</strong> Minimal - designed for all-day use
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="wifi" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wifi className="mr-2 h-5 w-5 text-blue-600" />
                  Wi-Fi Direct Connection
                </CardTitle>
                <CardDescription>
                  Direct wireless connection for faster data transfer and extended range
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative h-[250px] bg-gray-100 rounded-lg overflow-hidden">
                    <Image
                      src="/images/life-suit-office.png"
                      alt="Wi-Fi Connection"
                      fill
                      className="object-contain p-4"
                    />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">How to Connect via Wi-Fi:</h3>
                    <ol className="space-y-3 text-sm">
                      <li className="flex items-start">
                        <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          1
                        </span>
                        <span>Ensure your Life Suit is powered on and updated to latest firmware</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          2
                        </span>
                        <span>Open MY HEALTH app and go to "Device Settings"</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          3
                        </span>
                        <span>Select "Wi-Fi Setup" and choose your network</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          4
                        </span>
                        <span>Enter your Wi-Fi password when prompted</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          5
                        </span>
                        <span>Wait for connection confirmation</span>
                      </li>
                    </ol>

                    <Alert className="bg-green-50 border-green-200">
                      <Info className="h-4 w-4 text-green-600" />
                      <AlertDescription>
                        <strong>Advantages:</strong> Faster data sync, works anywhere with Wi-Fi
                        <br />
                        <strong>Data Usage:</strong> Minimal - only health data transmission
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="usb" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Usb className="mr-2 h-5 w-5 text-blue-600" />
                  USB-C Direct Connection
                </CardTitle>
                <CardDescription>Wired connection for charging and data transfer simultaneously</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative h-[250px] bg-gray-100 rounded-lg overflow-hidden">
                    <Image src="/images/life-suit-group.png" alt="USB Connection" fill className="object-contain p-4" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">How to Connect via USB-C:</h3>
                    <ol className="space-y-3 text-sm">
                      <li className="flex items-start">
                        <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          1
                        </span>
                        <span>Use the included USB-C cable</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          2
                        </span>
                        <span>Connect Life Suit to your mobile device or USB-C adapter</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          3
                        </span>
                        <span>Open MY HEALTH app - it will auto-detect the connection</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          4
                        </span>
                        <span>Allow data access when prompted</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-0.5">
                          5
                        </span>
                        <span>Data will sync automatically while connected</span>
                      </li>
                    </ol>

                    <Alert className="bg-purple-50 border-purple-200">
                      <Info className="h-4 w-4 text-purple-600" />
                      <AlertDescription>
                        <strong>Benefits:</strong> Fastest data transfer, charges device simultaneously
                        <br />
                        <strong>Use Case:</strong> Ideal for firmware updates and bulk data sync
                      </AlertDescription>
                    </Alert>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Mobile App Download */}
      <div className="mb-12">
        <Card className="bg-gradient-to-r from-gray-50 to-blue-50">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl flex items-center justify-center">
              <Smartphone className="mr-2 h-6 w-6 text-blue-600" />
              MY HEALTH Mobile App
            </CardTitle>
            <CardDescription className="text-lg">
              Download the official MY HEALTH app to connect and monitor your Life Suit
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="relative h-[300px]">
                <Image
                  src="/placeholder.svg?height=300&width=200"
                  alt="MY HEALTH Mobile App"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold">Real-time Health Monitoring</h3>
                      <p className="text-sm text-muted-foreground">View live data from your Life Suit</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold">AI-Powered Insights</h3>
                      <p className="text-sm text-muted-foreground">Get personalized health recommendations</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold">Secure Data Storage</h3>
                      <p className="text-sm text-muted-foreground">Your health data is encrypted and protected</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold">Healthcare Provider Sharing</h3>
                      <p className="text-sm text-muted-foreground">Share data with your doctors securely</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="flex-1 bg-black hover:bg-gray-800">
                    <Download className="mr-2 h-4 w-4" />
                    Download for iOS
                  </Button>
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">
                    <Download className="mr-2 h-4 w-4" />
                    Download for Android
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Technical Specifications */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">Life Suit Technical Specifications</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="text-center">
              <Battery className="h-12 w-12 text-green-600 mx-auto mb-2" />
              <CardTitle>Battery Life</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-2xl font-bold text-green-600">7 Days</p>
              <p className="text-sm text-muted-foreground">Continuous monitoring</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Wifi className="h-12 w-12 text-blue-600 mx-auto mb-2" />
              <CardTitle>Connectivity</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-1">
                <Badge variant="outline">Bluetooth 5.0</Badge>
                <Badge variant="outline">Wi-Fi 6</Badge>
                <Badge variant="outline">USB-C</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Shield className="h-12 w-12 text-purple-600 mx-auto mb-2" />
              <CardTitle>Durability</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg font-semibold">IP68 Rated</p>
              <p className="text-sm text-muted-foreground">Water & dust resistant</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Clock className="h-12 w-12 text-orange-600 mx-auto mb-2" />
              <CardTitle>Data Sync</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg font-semibold">Real-time</p>
              <p className="text-sm text-muted-foreground">Instant data transmission</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-blue-600 text-white p-8 rounded-xl">
        <h2 className="text-2xl font-bold mb-4">Ready to Experience the Future of Health Monitoring?</h2>
        <p className="text-lg mb-6 opacity-90">
          Connect your Life Suit today and start your journey to better health insights.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" variant="secondary">
            <Link href="/connections/life-suit">Connect Life Suit</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-blue-600 border-white hover:bg-white">
            <Link href="/contact">Contact Support</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
