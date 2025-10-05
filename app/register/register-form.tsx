"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

// Simplified schema - no discriminated union
const formSchema = z
  .object({
    userType: z.enum(["patient", "doctor", "clinic"]),
    firstName: z.string().min(2, { message: "First name must be at least 2 characters." }),
    lastName: z.string().min(2, { message: "Last name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email address." }),
    password: z.string().min(8, { message: "Password must be at least 8 characters." }),
    confirmPassword: z.string(),
    termsAccepted: z.boolean().refine((val) => val === true, {
      message: "You must accept the terms and conditions.",
    }),
    // Patient fields
    dateOfBirth: z.string().optional(),
    gender: z.string().optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    // Doctor fields
    specialization: z.string().optional(),
    licenseNumber: z.string().optional(),
    hospitalAffiliation: z.string().optional(),
    // Clinic fields
    clinicName: z.string().optional(),
    adminFirstName: z.string().optional(),
    adminLastName: z.string().optional(),
    clinicAddress: z.string().optional(),
    clinicPhone: z.string().optional(),
    clinicType: z.string().optional(),
    registrationNumber: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })
  .refine(
    (data) => {
      // Conditional validation based on userType
      if (data.userType === "patient") {
        return data.dateOfBirth && data.gender && data.phone && data.address
      }
      if (data.userType === "doctor") {
        return data.specialization && data.licenseNumber && data.phone
      }
      if (data.userType === "clinic") {
        return (
          data.clinicName &&
          data.adminFirstName &&
          data.adminLastName &&
          data.clinicAddress &&
          data.clinicPhone &&
          data.clinicType &&
          data.registrationNumber
        )
      }
      return true
    },
    {
      message: "Please fill in all required fields for your account type",
      path: ["userType"],
    },
  )

type FormData = z.infer<typeof formSchema>

const PasswordStrengthIndicator = ({ password }: { password: string }) => {
  const getStrength = (pwd: string) => {
    let strength = 0
    if (pwd.length >= 8) strength++
    if (/[A-Z]/.test(pwd)) strength++
    if (/[a-z]/.test(pwd)) strength++
    if (/[0-9]/.test(pwd)) strength++
    if (/[^A-Za-z0-9]/.test(pwd)) strength++
    return strength
  }

  const strength = getStrength(password)
  const strengthLabels = ["Very Weak", "Weak", "Fair", "Good", "Strong"]
  const strengthColors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-blue-500", "bg-green-500"]

  return (
    <div className="mt-2">
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className={`h-2 w-full rounded ${level <= strength ? strengthColors[strength - 1] : "bg-gray-200"}`}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-1">
        {password ? strengthLabels[strength - 1] || "Very Weak" : "Enter password"}
      </p>
    </div>
  )
}

export default function RegisterForm() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("patient")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [mounted, setMounted] = useState(false)

  // Set mounted state to true after component mounts
  useEffect(() => {
    setMounted(true)
  }, [])

  // Initialize form with all possible fields
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userType: "patient",
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      termsAccepted: false,
      // Patient fields
      dateOfBirth: "",
      gender: "",
      phone: "",
      address: "",
      // Doctor fields
      specialization: "",
      licenseNumber: "",
      hospitalAffiliation: "",
      // Clinic fields
      clinicName: "",
      adminFirstName: "",
      adminLastName: "",
      clinicAddress: "",
      clinicPhone: "",
      clinicType: "",
      registrationNumber: "",
    },
    mode: "onChange",
  })

  useEffect(() => {
    const savedData = localStorage.getItem("registration-form-data")
    if (savedData && mounted) {
      try {
        const parsedData = JSON.parse(savedData)
        Object.keys(parsedData).forEach((key) => {
          if (parsedData[key]) {
            form.setValue(key as any, parsedData[key])
          }
        })
      } catch (error) {
        console.error("Error loading saved form data:", error)
      }
    }
  }, [mounted, form])

  // Add form auto-save on value changes
  useEffect(() => {
    const subscription = form.watch((value) => {
      if (mounted) {
        localStorage.setItem("registration-form-data", JSON.stringify(value))
      }
    })
    return () => subscription.unsubscribe()
  }, [form, mounted])

  // Update the userType when tab changes
  const handleTabChange = (value: string) => {
    if (!mounted) return

    setActiveTab(value)
    form.setValue("userType", value as "patient" | "doctor" | "clinic")
    setSubmitError("")
  }

  async function onSubmit(values: FormData) {
    setIsSubmitting(true)
    setSubmitError("")

    try {
      // Simulate API call for registration
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      })

      if (!response.ok) {
        throw new Error("Registration failed")
      }

      const data = await response.json()

      // Clear saved form data
      localStorage.removeItem("registration-form-data")

      // Redirect to appropriate settings page based on user type
      if (values.userType === "patient") {
        router.push("/patient-portal/settings")
      } else if (values.userType === "doctor") {
        router.push("/doctors-portal/settings")
      } else if (values.userType === "clinic") {
        router.push("/clinics-portal/settings")
      }
    } catch (error) {
      console.error("Registration error:", error)
      setSubmitError("An error occurred during registration. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Don't render anything until component is mounted
  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="container mx-auto py-10 px-4 md:px-6">
      <div className="flex flex-col items-center space-y-6 text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Create Your MY HEALTH Account</h1>
        <p className="text-muted-foreground max-w-2xl">
          Join our healthcare platform to manage your health data, connect with healthcare providers, and access
          personalized health services.
        </p>
      </div>

      <div className="mx-auto max-w-3xl">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid grid-cols-3 mb-8">
            <TabsTrigger value="patient">Patient</TabsTrigger>
            <TabsTrigger value="doctor">Doctor</TabsTrigger>
            <TabsTrigger value="clinic">Clinic</TabsTrigger>
          </TabsList>

          <Card>
            <CardHeader>
              <CardTitle>
                {activeTab === "patient" && "Patient Registration"}
                {activeTab === "doctor" && "Healthcare Provider Registration"}
                {activeTab === "clinic" && "Clinic Registration"}
              </CardTitle>
              <CardDescription>
                {activeTab === "patient" && "Create an account to manage your personal health records"}
                {activeTab === "doctor" && "Join our network of healthcare professionals"}
                {activeTab === "clinic" && "Register your healthcare facility"}
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Common Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john.doe@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <PasswordStrengthIndicator password={field.value || ""} />
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="confirmPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Confirm Password</FormLabel>
                          <FormControl>
                            <Input type="password" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Patient-specific fields */}
                  {activeTab === "patient" && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="dateOfBirth"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Date of Birth</FormLabel>
                              <FormControl>
                                <Input type="date" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="gender"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Gender</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select gender" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="male">Male</SelectItem>
                                  <SelectItem value="female">Female</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                  <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="(123) 456-7890" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Address</FormLabel>
                            <FormControl>
                              <Input placeholder="123 Main St, City, State, ZIP" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {/* Doctor-specific fields */}
                  {activeTab === "doctor" && (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="specialization"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Specialization</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select specialization" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="cardiology">Cardiology</SelectItem>
                                  <SelectItem value="dermatology">Dermatology</SelectItem>
                                  <SelectItem value="endocrinology">Endocrinology</SelectItem>
                                  <SelectItem value="gastroenterology">Gastroenterology</SelectItem>
                                  <SelectItem value="neurology">Neurology</SelectItem>
                                  <SelectItem value="obstetrics">Obstetrics & Gynecology</SelectItem>
                                  <SelectItem value="oncology">Oncology</SelectItem>
                                  <SelectItem value="pediatrics">Pediatrics</SelectItem>
                                  <SelectItem value="psychiatry">Psychiatry</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="licenseNumber"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Medical License Number</FormLabel>
                              <FormControl>
                                <Input placeholder="ML12345678" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="(123) 456-7890" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="hospitalAffiliation"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Hospital Affiliation (Optional)</FormLabel>
                              <FormControl>
                                <Input placeholder="City General Hospital" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </>
                  )}

                  {/* Clinic-specific fields */}
                  {activeTab === "clinic" && (
                    <>
                      <FormField
                        control={form.control}
                        name="clinicName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Clinic Name</FormLabel>
                            <FormControl>
                              <Input placeholder="City Health Clinic" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="adminFirstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Administrator First Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="adminLastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Administrator Last Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="clinicAddress"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Clinic Address</FormLabel>
                            <FormControl>
                              <Input placeholder="123 Main St, City, State, ZIP" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="clinicPhone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Clinic Phone Number</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="(123) 456-7890" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="clinicType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Clinic Type</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select clinic type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="general-practice">General Practice</SelectItem>
                                  <SelectItem value="specialty-clinic">Specialty Clinic</SelectItem>
                                  <SelectItem value="urgent-care">Urgent Care</SelectItem>
                                  <SelectItem value="hospital">Hospital</SelectItem>
                                  <SelectItem value="community-health">Community Health Center</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="registrationNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Clinic Registration Number</FormLabel>
                            <FormControl>
                              <Input placeholder="CL12345678" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {/* Terms and Conditions */}
                  <FormField
                    control={form.control}
                    name="termsAccepted"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I agree to the{" "}
                            <a href="/terms" className="text-primary underline">
                              Terms of Service
                            </a>{" "}
                            and{" "}
                            <a href="/privacy" className="text-primary underline">
                              Privacy Policy
                            </a>
                          </FormLabel>
                          <FormDescription>
                            You must agree to our terms and conditions to create an account.
                          </FormDescription>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  {submitError && (
                    <Alert variant="destructive">
                      <AlertTitle>Error</AlertTitle>
                      <AlertDescription>{submitError}</AlertDescription>
                    </Alert>
                  )}

                  <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>

            <CardFooter className="flex flex-col space-y-4 border-t pt-6">
              <div className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <a href="/login" className="text-primary underline">
                  Sign in
                </a>
              </div>
            </CardFooter>
          </Card>
        </Tabs>
      </div>
    </div>
  )
}
