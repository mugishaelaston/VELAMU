"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Calendar,
  Clock,
  Heart,
  Activity,
  Thermometer,
  Droplets,
  MessageSquare,
  Bell,
  Pill,
  ChevronRight,
  BarChart3,
  Settings,
  Plus,
  FileText,
  Upload,
  Loader2,
  Video,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function PatientPortalPage() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isLoading, setIsLoading] = useState(true)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isMessagesOpen, setIsMessagesOpen] = useState(false)
  const [isNewMessageOpen, setIsNewMessageOpen] = useState(false)
  const [isAppointmentDialogOpen, setIsAppointmentDialogOpen] = useState(false)
  const [isUploadRecordDialogOpen, setIsUploadRecordDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // State for actual data
  const [user, setUser] = useState(null)
  const [vitalSigns, setVitalSigns] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [medications, setMedications] = useState([])
  const [notifications, setNotifications] = useState([])
  const [messages, setMessages] = useState([])
  const [medicalRecords, setMedicalRecords] = useState([])
  const [doctors, setDoctors] = useState([])
  const [healthGoals, setHealthGoals] = useState(null)

  const [newMessage, setNewMessage] = useState({
    recipient: "",
    subject: "",
    content: "",
  })

  const [newAppointment, setNewAppointment] = useState({
    doctor: "",
    date: "",
    time: "",
    reason: "",
  })

  // Simulate API calls with comprehensive mock data
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1500))

        // Set comprehensive mock user data
        setUser({
          id: "patient-1",
          name: "John Doe",
          age: 35,
          email: "john.doe@email.com",
          phone: "(555) 123-4567",
          avatar: "/placeholder.svg?height=128&width=128",
        })

        // Set realistic vital signs
        setVitalSigns({
          heartRate: 72,
          bloodPressure: "120/80",
          temperature: 98.6,
          oxygenLevel: 98,
        })

        // Set mock appointments
        setAppointments([
          {
            id: "apt-1",
            doctor: "Dr. Sarah Johnson",
            specialty: "Cardiology",
            date: "2025-01-25",
            time: "10:00 AM",
            type: "Video Consultation",
            status: "confirmed",
            avatar: "/placeholder.svg?height=40&width=40",
          },
          {
            id: "apt-2",
            doctor: "Dr. Michael Chen",
            specialty: "Internal Medicine",
            date: "2025-02-02",
            time: "2:30 PM",
            type: "In-person",
            status: "confirmed",
            avatar: "/placeholder.svg?height=40&width=40",
          },
          {
            id: "apt-3",
            doctor: "Dr. Emily Rodriguez",
            specialty: "Dermatology",
            date: "2025-02-10",
            time: "11:15 AM",
            type: "Video Consultation",
            status: "pending",
            avatar: "/placeholder.svg?height=40&width=40",
          },
        ])

        // Set mock medications
        setMedications([
          {
            id: "med-1",
            name: "Lisinopril",
            dosage: "10mg",
            frequency: "Once daily",
            time: "8:00 AM",
            refill: "3 refills left",
            prescribedBy: "Dr. Sarah Johnson",
            startDate: "2024-12-01",
          },
          {
            id: "med-2",
            name: "Metformin",
            dosage: "500mg",
            frequency: "Twice daily",
            time: "8:00 AM, 8:00 PM",
            refill: "2 refills left",
            prescribedBy: "Dr. Michael Chen",
            startDate: "2024-11-15",
          },
          {
            id: "med-3",
            name: "Vitamin D3",
            dosage: "1000 IU",
            frequency: "Once daily",
            time: "8:00 AM",
            refill: "5 refills left",
            prescribedBy: "Dr. Sarah Johnson",
            startDate: "2024-10-01",
          },
        ])

        // Set mock notifications
        setNotifications([
          {
            id: "notif-1",
            title: "Appointment Reminder",
            message: "You have an appointment with Dr. Sarah Johnson tomorrow at 10:00 AM",
            time: "2 hours ago",
            read: false,
            type: "appointment",
          },
          {
            id: "notif-2",
            title: "Medication Reminder",
            message: "Time to take your Lisinopril (10mg)",
            time: "8 hours ago",
            read: false,
            type: "medication",
          },
          {
            id: "notif-3",
            title: "Lab Results Available",
            message: "Your recent blood work results are now available",
            time: "1 day ago",
            read: true,
            type: "results",
          },
        ])

        // Set mock messages
        setMessages([
          {
            id: "msg-1",
            from: "Dr. Sarah Johnson",
            message: "Your recent test results look good. Please continue with your current medication regimen.",
            time: "2 hours ago",
            read: false,
            avatar: "/placeholder.svg?height=32&width=32",
          },
          {
            id: "msg-2",
            from: "Nurse Jennifer",
            message: "Please remember to fast for 12 hours before your blood work appointment tomorrow.",
            time: "1 day ago",
            read: true,
            avatar: "/placeholder.svg?height=32&width=32",
          },
          {
            id: "msg-3",
            from: "Dr. Michael Chen",
            message: "I've updated your prescription. You can pick it up at the pharmacy after 2 PM today.",
            time: "3 days ago",
            read: true,
            avatar: "/placeholder.svg?height=32&width=32",
          },
        ])

        // Set mock medical records
        setMedicalRecords([
          {
            id: "rec-1",
            title: "Blood Work Results",
            doctor: "Dr. Sarah Johnson",
            date: "2025-01-15",
            type: "Lab Results",
            fileUrl: "#",
          },
          {
            id: "rec-2",
            title: "Chest X-Ray",
            doctor: "Dr. Michael Chen",
            date: "2025-01-10",
            type: "Imaging",
            fileUrl: "#",
          },
          {
            id: "rec-3",
            title: "Annual Physical Exam",
            doctor: "Dr. Sarah Johnson",
            date: "2024-12-20",
            type: "Clinical Notes",
            fileUrl: "#",
          },
        ])

        // Set mock doctors for dropdowns
        setDoctors([
          { id: "doc1", name: "Dr. Sarah Johnson", specialty: "Cardiology" },
          { id: "doc2", name: "Dr. Michael Chen", specialty: "Internal Medicine" },
          { id: "doc3", name: "Dr. Emily Rodriguez", specialty: "Dermatology" },
          { id: "doc4", name: "Dr. Robert Wilson", specialty: "Orthopedics" },
          { id: "doc5", name: "Dr. Lisa Thompson", specialty: "Endocrinology" },
        ])

        // Set realistic health goals
        setHealthGoals({
          steps: { current: 7500, target: 10000 },
          weight: { current: 165, target: 160 },
          sleep: { current: 7, target: 8 },
        })
      } catch (error) {
        console.error("Error fetching data:", error)
        // Set fallback data on error
        setUser({
          id: "patient-1",
          name: "Patient User",
          age: 35,
          avatar: "/placeholder.svg?height=128&width=128",
        })
        setDoctors([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleSendMessage = async () => {
    if (!newMessage.recipient || newMessage.recipient === "no-doctors") {
      alert("Please select a valid recipient")
      return
    }

    if (!newMessage.content.trim()) {
      alert("Please enter a message")
      return
    }

    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Sending message:", newMessage)

      // Add message to messages list
      const selectedDoctor = doctors.find((d) => d.id === newMessage.recipient)
      if (selectedDoctor) {
        const newMsg = {
          id: `msg-${Date.now()}`,
          from: "You",
          to: selectedDoctor.name,
          message: newMessage.content,
          subject: newMessage.subject,
          time: "Just now",
          read: true,
          avatar: user?.avatar || "/placeholder.svg?height=32&width=32",
        }
        setMessages((prev) => [newMsg, ...prev])
      }

      setIsNewMessageOpen(false)
      setNewMessage({
        recipient: "",
        subject: "",
        content: "",
      })
    } catch (error) {
      console.error("Error sending message:", error)
      alert("Failed to send message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleScheduleAppointment = async () => {
    if (!newAppointment.doctor || newAppointment.doctor === "no-doctors") {
      alert("Please select a valid doctor")
      return
    }

    if (!newAppointment.date || !newAppointment.time) {
      alert("Please select a date and time")
      return
    }

    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Scheduling appointment:", newAppointment)

      // Add appointment to appointments list
      const selectedDoctor = doctors.find((d) => d.id === newAppointment.doctor)
      if (selectedDoctor) {
        const newApt = {
          id: `apt-${Date.now()}`,
          doctor: selectedDoctor.name,
          specialty: selectedDoctor.specialty,
          date: newAppointment.date,
          time: newAppointment.time,
          type: "In-person",
          status: "pending",
          reason: newAppointment.reason,
          avatar: "/placeholder.svg?height=40&width=40",
        }
        setAppointments((prev) => [...prev, newApt])
      }

      setIsAppointmentDialogOpen(false)
      setNewAppointment({
        doctor: "",
        date: "",
        time: "",
        reason: "",
      })
    } catch (error) {
      console.error("Error scheduling appointment:", error)
      alert("Failed to schedule appointment. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUploadRecord = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const formData = new FormData(e.target as HTMLFormElement)
      const title = formData.get("title") as string
      const type = formData.get("type") as string

      // Add record to medical records list
      const newRecord = {
        id: `rec-${Date.now()}`,
        title: title,
        doctor: "Self-uploaded",
        date: new Date().toISOString().split("T")[0],
        type: type,
        fileUrl: "#",
      }
      setMedicalRecords((prev) => [newRecord, ...prev])

      setIsUploadRecordDialogOpen(false)
    } catch (error) {
      console.error("Error uploading record:", error)
      alert("Failed to upload record. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === notificationId ? { ...notif, read: true } : notif)))
  }

  const markMessageAsRead = (messageId: string) => {
    setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, read: true } : msg)))
  }

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading your health dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="container py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Welcome to Patient Portal</h1>
          <p className="text-muted-foreground mb-6">Please log in to access your health dashboard.</p>
          <Button asChild>
            <Link href="/login">Log In</Link>
          </Button>
        </div>
      </div>
    )
  }

  const unreadNotifications = notifications.filter((n) => !n.read).length
  const unreadMessages = messages.filter((m) => !m.read).length

  return (
    <div className="container py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div className="flex items-center">
          <Avatar className="h-12 w-12 mr-4">
            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
            <p className="text-muted-foreground">Your personal health dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Popover open={isNotificationsOpen} onOpenChange={setIsNotificationsOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="relative bg-transparent">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                    {unreadNotifications}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
              <div className="p-4 border-b">
                <h4 className="font-medium">Notifications</h4>
              </div>
              <ScrollArea className="h-80">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-muted-foreground">No notifications</div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${notification.read ? "" : "bg-blue-50"}`}
                      onClick={() => markNotificationAsRead(notification.id)}
                    >
                      <div className="flex items-start gap-2">
                        <Bell className="h-5 w-5 text-blue-500 shrink-0" />
                        <div className="flex-1">
                          <h5 className="font-medium">{notification.title}</h5>
                          <p className="text-sm text-muted-foreground">{notification.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                        </div>
                        {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                      </div>
                    </div>
                  ))
                )}
              </ScrollArea>
            </PopoverContent>
          </Popover>

          <Popover open={isMessagesOpen} onOpenChange={setIsMessagesOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm" className="relative bg-transparent">
                <MessageSquare className="h-4 w-4 mr-2" />
                Messages
                {unreadMessages > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                    {unreadMessages}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
              <div className="p-4 border-b flex justify-between items-center">
                <h4 className="font-medium">Messages</h4>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setIsMessagesOpen(false)
                    setIsNewMessageOpen(true)
                  }}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <ScrollArea className="h-80">
                {messages.length === 0 ? (
                  <div className="p-4 text-center text-muted-foreground">No messages</div>
                ) : (
                  messages.map((message) => (
                    <div
                      key={message.id}
                      className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${message.read ? "" : "bg-blue-50"}`}
                      onClick={() => markMessageAsRead(message.id)}
                    >
                      <div className="flex items-start gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={message.avatar || "/placeholder.svg"} alt={message.from} />
                          <AvatarFallback>{message.from[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h5 className="font-medium">{message.from}</h5>
                            <span className="text-xs text-muted-foreground">{message.time}</span>
                          </div>
                          <p className="text-sm">{message.message}</p>
                        </div>
                        {!message.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                      </div>
                    </div>
                  ))
                )}
              </ScrollArea>
            </PopoverContent>
          </Popover>

          <Button variant="outline" size="sm" asChild>
            <Link href="/patient-portal/settings">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Link>
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700" size="sm" onClick={() => setIsNewMessageOpen(true)}>
            <MessageSquare className="h-4 w-4 mr-2" />
            Contact Doctor
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center">
              <Heart className="h-4 w-4 mr-2 text-red-500" />
              Heart Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {vitalSigns?.heartRate || "--"} {vitalSigns?.heartRate ? "BPM" : ""}
            </div>
            <p className="text-xs text-muted-foreground">
              {vitalSigns?.heartRate ? "Normal range" : "No data available"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center">
              <Activity className="h-4 w-4 mr-2 text-blue-500" />
              Blood Pressure
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vitalSigns?.bloodPressure || "--/--"}</div>
            <p className="text-xs text-muted-foreground">
              {vitalSigns?.bloodPressure !== "--/--" ? "Normal range" : "No data available"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center">
              <Thermometer className="h-4 w-4 mr-2 text-yellow-500" />
              Temperature
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {vitalSigns?.temperature || "--"} {vitalSigns?.temperature ? "°F" : ""}
            </div>
            <p className="text-xs text-muted-foreground">
              {vitalSigns?.temperature ? "Normal range" : "No data available"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center">
              <Droplets className="h-4 w-4 mr-2 text-green-500" />
              Oxygen Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {vitalSigns?.oxygenLevel || "--"} {vitalSigns?.oxygenLevel ? "%" : ""}
            </div>
            <p className="text-xs text-muted-foreground">
              {vitalSigns?.oxygenLevel ? "Normal range" : "No data available"}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-8">
        <div className="relative h-[300px] rounded-lg overflow-hidden">
          <Image src="/images/doctor-patient.png" alt="Doctor and Patient" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-transparent flex items-center">
            <div className="p-8 text-white max-w-lg">
              <h2 className="text-2xl font-bold mb-2">Connect Your Life Suit</h2>
              <p className="mb-4">
                Connect your wearable health monitor to start tracking your vital signs and sending real-time data to
                your healthcare team.
              </p>
              <Button className="bg-white text-blue-600 hover:bg-blue-50" asChild>
                <Link href="/connections/life-suit">Connect Device</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} className="space-y-8" onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="medications">Medications</TabsTrigger>
          <TabsTrigger value="records">Medical Records</TabsTrigger>
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="life-suit">Life Suit Data</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Health Trends</CardTitle>
                <CardDescription>Your vital signs over time</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px] flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4" />
                  <p>Connect your Life Suit to view health trends</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Health Goals</CardTitle>
                <CardDescription>Your progress towards daily targets</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {healthGoals ? (
                  <>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Steps</span>
                        <span className="text-sm font-medium">
                          {healthGoals.steps.current} / {healthGoals.steps.target}
                        </span>
                      </div>
                      <Progress value={(healthGoals.steps.current / healthGoals.steps.target) * 100} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Weight (lbs)</span>
                        <span className="text-sm font-medium">
                          {healthGoals.weight.current || "--"} / {healthGoals.weight.target || "--"}
                        </span>
                      </div>
                      <Progress
                        value={
                          healthGoals.weight.current && healthGoals.weight.target
                            ? Math.max(
                                0,
                                100 -
                                  Math.abs(
                                    (healthGoals.weight.current - healthGoals.weight.target) /
                                      healthGoals.weight.target,
                                  ) *
                                    100,
                              )
                            : 0
                        }
                        className="h-2"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Sleep (hours)</span>
                        <span className="text-sm font-medium">
                          {healthGoals.sleep.current} / {healthGoals.sleep.target}
                        </span>
                      </div>
                      <Progress value={(healthGoals.sleep.current / healthGoals.sleep.target) * 100} className="h-2" />
                    </div>
                  </>
                ) : (
                  <div className="text-center text-muted-foreground py-8">
                    <p>Set up your health goals to track progress</p>
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/patient-portal/settings">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Set Goals
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Upcoming Appointments</CardTitle>
                  <CardDescription>Your scheduled doctor visits</CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setActiveTab("appointments")}>
                  View All
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                {appointments.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No upcoming appointments</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {appointments.slice(0, 3).map((appointment) => (
                      <div key={appointment.id} className="flex items-start space-x-4 rounded-md border p-3">
                        <Avatar>
                          <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.doctor} />
                          <AvatarFallback>
                            {appointment.doctor
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium leading-none">{appointment.doctor}</p>
                          <p className="text-xs text-muted-foreground">{appointment.specialty}</p>
                          <div className="flex items-center pt-2">
                            <Calendar className="mr-1 h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              {new Date(appointment.date).toLocaleDateString()}
                            </span>
                            <Clock className="ml-3 mr-1 h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{appointment.time}</span>
                            {appointment.type === "Video Consultation" && (
                              <>
                                <Video className="ml-3 mr-1 h-3 w-3 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">Video</span>
                              </>
                            )}
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          {appointment.type === "Video Consultation" ? "Join" : "Details"}
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  onClick={() => setIsAppointmentDialogOpen(true)}
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Appointment
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Medications</CardTitle>
                  <CardDescription>Your current prescriptions</CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setActiveTab("medications")}>
                  View All
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                {medications.length === 0 ? (
                  <div className="text-center py-8">
                    <Pill className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No current medications</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {medications.slice(0, 3).map((medication) => (
                      <div key={medication.id} className="flex items-start space-x-4 rounded-md border p-3">
                        <div className="bg-blue-100 p-2 rounded-full">
                          <Pill className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium leading-none">{medication.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {medication.dosage}, {medication.frequency}
                          </p>
                          <div className="flex items-center pt-2">
                            <Clock className="mr-1 h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{medication.time}</span>
                          </div>
                        </div>
                        <Badge variant="outline" className="ml-auto">
                          {medication.refill}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/patient-portal/pharmacy">
                    <Pill className="h-4 w-4 mr-2" />
                    Browse Pharmacy
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="appointments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Appointments</CardTitle>
              <CardDescription>Your scheduled doctor visits</CardDescription>
            </CardHeader>
            <CardContent>
              {appointments.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">No appointments scheduled</h3>
                  <p className="text-muted-foreground mb-6">
                    Schedule your first appointment with a healthcare provider
                  </p>
                  <Button onClick={() => setIsAppointmentDialogOpen(true)}>
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Appointment
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-start space-x-4 rounded-md border p-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={appointment.avatar || "/placeholder.svg"} alt={appointment.doctor} />
                        <AvatarFallback>
                          {appointment.doctor
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <div>
                            <h4 className="font-medium">{appointment.doctor}</h4>
                            <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                          </div>
                          <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"}>
                            {appointment.status}
                          </Badge>
                        </div>
                        <div className="mt-2 flex items-center">
                          <Calendar className="mr-1 h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{new Date(appointment.date).toLocaleDateString()}</span>
                          <Clock className="ml-4 mr-1 h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{appointment.time}</span>
                          {appointment.type === "Video Consultation" && (
                            <>
                              <Video className="ml-4 mr-1 h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">Video Call</span>
                            </>
                          )}
                        </div>
                        {appointment.reason && (
                          <p className="text-sm text-muted-foreground mt-2">
                            <span className="font-medium">Reason:</span> {appointment.reason}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Reschedule
                        </Button>
                        <Button variant="destructive" size="sm">
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => setIsAppointmentDialogOpen(true)}>
                <Calendar className="h-4 w-4 mr-2" />
                Schedule New Appointment
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="medications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Current Medications</CardTitle>
              <CardDescription>Your prescribed medications and refill status</CardDescription>
            </CardHeader>
            <CardContent>
              {medications.length === 0 ? (
                <div className="text-center py-12">
                  <Pill className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">No medications found</h3>
                  <p className="text-muted-foreground mb-6">Your prescribed medications will appear here</p>
                  <Button asChild>
                    <Link href="/patient-portal/pharmacy">
                      <Pill className="h-4 w-4 mr-2" />
                      Browse Pharmacy
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {medications.map((medication) => (
                    <div key={medication.id} className="flex items-start space-x-4 rounded-md border p-4">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <Pill className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <div>
                            <h4 className="font-medium">{medication.name}</h4>
                            <p className="text-sm text-muted-foreground">{medication.dosage}</p>
                          </div>
                          <Badge variant="outline">{medication.refill}</Badge>
                        </div>
                        <div className="mt-2 space-y-1">
                          <p className="text-sm">
                            <span className="font-medium">Frequency:</span> {medication.frequency}
                          </p>
                          <p className="text-sm">
                            <span className="font-medium">Time:</span> {medication.time}
                          </p>
                          <p className="text-sm">
                            <span className="font-medium">Prescribed by:</span> {medication.prescribedBy}
                          </p>
                          <p className="text-sm">
                            <span className="font-medium">Start date:</span>{" "}
                            {new Date(medication.startDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Request Refill
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full bg-transparent">
                <FileText className="h-4 w-4 mr-2" />
                View Medication History
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="records" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Medical Records</CardTitle>
                <CardDescription>Your health documents and test results</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={() => setIsUploadRecordDialogOpen(true)}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Record
              </Button>
            </CardHeader>
            <CardContent>
              {medicalRecords.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">No medical records found</h3>
                  <p className="text-muted-foreground mb-6">
                    Upload or request medical records from your healthcare providers
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button onClick={() => setIsUploadRecordDialogOpen(true)}>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Record
                    </Button>
                    <Button variant="outline">
                      <FileText className="h-4 w-4 mr-2" />
                      Request from Doctor
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {medicalRecords.map((record) => (
                    <div key={record.id} className="flex items-start space-x-4 rounded-md border p-4">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <div>
                            <h4 className="font-medium">{record.title}</h4>
                            <p className="text-sm text-muted-foreground">By {record.doctor}</p>
                          </div>
                          <Badge>{record.type}</Badge>
                        </div>
                        <div className="mt-2 flex items-center">
                          <Calendar className="mr-1 h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{new Date(record.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <a href={record.fileUrl} target="_blank" rel="noopener noreferrer">
                          View
                        </a>
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full bg-transparent">
                <FileText className="h-4 w-4 mr-2" />
                Request Records from Doctor
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="messages" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Messages</CardTitle>
                <CardDescription>Communication with your healthcare team</CardDescription>
              </div>
              <Button size="sm" onClick={() => setIsNewMessageOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                New Message
              </Button>
            </CardHeader>
            <CardContent>
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">No messages found</h3>
                  <p className="text-muted-foreground mb-6">Start a conversation with your healthcare providers</p>
                  <Button onClick={() => setIsNewMessageOpen(true)}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Send New Message
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`rounded-md border p-4 ${message.read ? "" : "bg-blue-50"}`}>
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarImage src={message.avatar || "/placeholder.svg"} alt={message.from} />
                          <AvatarFallback>{message.from[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex justify-between">
                            <h4 className="font-medium">{message.from}</h4>
                            <span className="text-xs text-muted-foreground">{message.time}</span>
                          </div>
                          {message.subject && (
                            <p className="text-sm font-medium text-muted-foreground mt-1">Subject: {message.subject}</p>
                          )}
                          <p className="mt-1">{message.message}</p>
                        </div>
                        {!message.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                      </div>
                      <div className="mt-4 flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => markMessageAsRead(message.id)}>
                          Mark as {message.read ? "Unread" : "Read"}
                        </Button>
                        <Button size="sm">Reply</Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => setIsNewMessageOpen(true)}>
                <MessageSquare className="h-4 w-4 mr-2" />
                Compose New Message
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="life-suit" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Life Suit Data</CardTitle>
              <CardDescription>Real-time health monitoring from your wearable device</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No Life Suit Connected</h3>
                <p className="text-muted-foreground mb-6">
                  Connect your Life Suit device to start monitoring your health in real-time
                </p>
                <Button asChild>
                  <Link href="/connections/life-suit">
                    <Heart className="h-4 w-4 mr-2" />
                    Connect Life Suit
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* New Message Dialog */}
      <Dialog open={isNewMessageOpen} onOpenChange={setIsNewMessageOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>New Message</DialogTitle>
            <DialogDescription>Send a message to your healthcare provider.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="recipient">Recipient</Label>
              <Select
                value={newMessage.recipient}
                onValueChange={(value) => setNewMessage({ ...newMessage, recipient: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a recipient" />
                </SelectTrigger>
                <SelectContent>
                  {doctors.length === 0 ? (
                    <SelectItem value="no-doctors" disabled>
                      No doctors available
                    </SelectItem>
                  ) : (
                    doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.name} ({doctor.specialty})
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={newMessage.subject}
                onChange={(e) => setNewMessage({ ...newMessage, subject: e.target.value })}
                placeholder="Enter message subject"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                rows={5}
                value={newMessage.content}
                onChange={(e) => setNewMessage({ ...newMessage, content: e.target.value })}
                placeholder="Type your message here..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNewMessageOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleSendMessage} disabled={!newMessage.recipient || !newMessage.content || isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule Appointment Dialog */}
      <Dialog open={isAppointmentDialogOpen} onOpenChange={setIsAppointmentDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Schedule Appointment</DialogTitle>
            <DialogDescription>Book an appointment with your healthcare provider.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="doctor">Doctor</Label>
              <Select
                value={newAppointment.doctor}
                onValueChange={(value) => setNewAppointment({ ...newAppointment, doctor: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a doctor" />
                </SelectTrigger>
                <SelectContent>
                  {doctors.length === 0 ? (
                    <SelectItem value="no-doctors" disabled>
                      No doctors available
                    </SelectItem>
                  ) : (
                    doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.name} ({doctor.specialty})
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={newAppointment.date}
                onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={newAppointment.time}
                onChange={(e) => setNewAppointment({ ...newAppointment, time: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reason">Reason for Visit</Label>
              <Textarea
                id="reason"
                rows={3}
                value={newAppointment.reason}
                onChange={(e) => setNewAppointment({ ...newAppointment, reason: e.target.value })}
                placeholder="Describe the reason for your appointment..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAppointmentDialogOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              onClick={handleScheduleAppointment}
              disabled={!newAppointment.doctor || !newAppointment.date || !newAppointment.time || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Scheduling...
                </>
              ) : (
                "Schedule"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Medical Record Dialog */}
      <Dialog open={isUploadRecordDialogOpen} onOpenChange={setIsUploadRecordDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Upload Medical Record</DialogTitle>
            <DialogDescription>Upload a medical document or test result to your records.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUploadRecord}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Document Title</Label>
                <Input id="title" name="title" required placeholder="e.g., Blood Test Results" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Document Type</Label>
                <Select name="type" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select document type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lab-results">Lab Results</SelectItem>
                    <SelectItem value="imaging">Imaging</SelectItem>
                    <SelectItem value="clinical-notes">Clinical Notes</SelectItem>
                    <SelectItem value="prescription">Prescription</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="file">File</Label>
                <Input id="file" name="file" type="file" required accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  placeholder="Add any additional notes about this document..."
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                type="button"
                onClick={() => setIsUploadRecordDialogOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  "Upload"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
