"use client"

import Link from "next/link"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { HeartbeatThrobber } from "@/components/heartbeat-throbber"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Pill,
  Search,
  Package,
  ShoppingBag,
  Plus,
  Clock,
  AlertCircle,
  Users,
  DollarSign,
  FileText,
  Loader2,
  Activity,
} from "lucide-react"

export default function PharmacyPortalPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedMedication, setSelectedMedication] = useState<any>(null)
  const [isAddMedicationDialogOpen, setIsAddMedicationDialogOpen] = useState(false)
  const [isOrderDetailsDialogOpen, setIsOrderDetailsDialogOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // State for actual data (to be fetched from API)
  const [pharmacy, setPharmacy] = useState(null)
  const [inventory, setInventory] = useState([])
  const [orders, setOrders] = useState([])
  const [prescriptions, setPrescriptions] = useState([])

  // Simulate API calls
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        // TODO: Replace with actual API calls
        // const pharmacyData = await fetch('/api/pharmacy/profile').then(res => res.json())
        // const inventoryData = await fetch('/api/pharmacy/inventory').then(res => res.json())
        // const ordersData = await fetch('/api/pharmacy/orders').then(res => res.json())
        // const prescriptionsData = await fetch('/api/pharmacy/prescriptions').then(res => res.json())

        // For now, set empty data
        setPharmacy({
          id: "pharm-1",
          name: "My Pharmacy",
          address: "123 Main Street, Anytown, USA",
          phone: "(555) 123-4567",
          email: "info@mypharmacy.com",
          license: "PHR-12345",
          operatingHours: "Mon-Fri: 8am-8pm, Sat: 9am-5pm, Sun: Closed",
          logo: "/placeholder.svg?height=100&width=100",
        })
        setInventory([])
        setOrders([])
        setPrescriptions([])
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  // Filter inventory based on search query
  const filteredInventory = inventory.filter(
    (med) =>
      med.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.category?.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddMedication = async () => {
    setIsSubmitting(true)
    try {
      // TODO: Replace with actual API call
      // await fetch('/api/pharmacy/inventory', {
      //   method: 'POST',
      //   body: JSON.stringify(medicationData)
      // })

      setIsAddMedicationDialogOpen(false)
      // Show success message or update UI
    } catch (error) {
      console.error("Error adding medication:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    setIsSubmitting(true)
    try {
      // TODO: Replace with actual API call
      // await fetch(`/api/pharmacy/orders/${orderId}`, {
      //   method: 'PATCH',
      //   body: JSON.stringify({ status: newStatus })
      // })
      // Show success message or update UI
    } catch (error) {
      console.error("Error updating order:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading pharmacy portal...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!pharmacy) {
    return (
      <div className="container py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Welcome to Pharmacy Portal</h1>
          <p className="text-muted-foreground mb-6">Please log in to access your pharmacy dashboard.</p>
          <Button asChild>
            <Link href="/login">Log In</Link>
          </Button>
        </div>
      </div>
    )
  }

  // Dashboard stats
  const dashboardStats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === "Pending").length,
    lowStockItems: inventory.filter((i) => i.stock <= i.reorderLevel).length,
    revenue: orders.reduce((sum, order) => sum + order.total, 0),
  }

  return (
    <div className="container py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div className="flex items-center">
          <Avatar className="h-12 w-12 mr-4">
            <AvatarImage src={pharmacy.logo || "/placeholder.svg"} alt={pharmacy.name} />
            <AvatarFallback>{pharmacy.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">{pharmacy.name}</h1>
            <p className="text-muted-foreground">Pharmacy Management Portal</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Users className="h-4 w-4 mr-2" />
            Staff
          </Button>
          <Button variant="outline" size="sm">
            <FileText className="h-4 w-4 mr-2" />
            Reports
          </Button>
          <Button
            className="bg-blue-600 hover:bg-blue-700"
            size="sm"
            onClick={() => setIsAddMedicationDialogOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Medication
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
        <TabsList className="grid grid-cols-5 w-full md:w-auto">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center">
                  <Package className="h-4 w-4 mr-2 text-blue-500" />
                  Total Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboardStats.totalOrders}</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-yellow-500" />
                  Pending Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboardStats.pendingOrders}</div>
                <p className="text-xs text-muted-foreground">Awaiting processing</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center">
                  <AlertCircle className="h-4 w-4 mr-2 text-red-500" />
                  Low Stock Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboardStats.lowStockItems}</div>
                <p className="text-xs text-muted-foreground">Below reorder level</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center">
                  <DollarSign className="h-4 w-4 mr-2 text-green-500" />
                  Revenue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${dashboardStats.revenue.toFixed(2)}</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest updates and notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Activity className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No recent activity</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Popular Medications</CardTitle>
                <CardDescription>Most frequently ordered medications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Pill className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No order data available</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Pending Orders</CardTitle>
              <CardDescription>Orders awaiting processing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No pending orders</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          <div className="flex items-center justify-between mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search inventory..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={() => setIsAddMedicationDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Medication
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Medication Inventory</CardTitle>
              <CardDescription>Manage your pharmacy's medication stock</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No medications in inventory</h3>
                <p className="text-muted-foreground mb-6">Add medications to your inventory to get started</p>
                <Button onClick={() => setIsAddMedicationDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add First Medication
                </Button>
              </div>
            </CardContent>
            <CardFooter>
              <div className="flex justify-between w-full">
                <Button variant="outline">Export Inventory</Button>
                <Button variant="outline">Reorder Low Stock</Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <div className="flex items-center justify-between mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input placeholder="Search orders..." className="pl-10" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Orders</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Customer Orders</CardTitle>
              <CardDescription>Manage and process medication orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No orders found</h3>
                <p className="text-muted-foreground">Customer orders will appear here</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Export Orders
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-6">
          <div className="flex items-center justify-between mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input placeholder="Search prescriptions..." className="pl-10" />
            </div>
            <Select defaultValue="active">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prescriptions</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
                <SelectItem value="filled">Filled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Patient Prescriptions</CardTitle>
              <CardDescription>Manage and process medication prescriptions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No prescriptions found</h3>
                <p className="text-muted-foreground">Patient prescriptions will appear here</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Export Prescriptions
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="marketplace" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Medication Marketplace</CardTitle>
              <CardDescription>Manage your medications available to MY HEALTH patients</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No medications in marketplace</h3>
                <p className="text-muted-foreground mb-6">
                  Add medications to your inventory to publish them to the marketplace
                </p>
                <Button onClick={() => setIsAddMedicationDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Medication
                </Button>
              </div>
            </CardContent>
            <CardFooter>
              <div className="flex justify-between w-full">
                <Button variant="outline">View Analytics</Button>
                <Button onClick={() => setIsAddMedicationDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Medication
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Medication Dialog */}
      <Dialog open={isAddMedicationDialogOpen} onOpenChange={setIsAddMedicationDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add New Medication</DialogTitle>
            <DialogDescription>Add a new medication to your pharmacy inventory</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Medication Name</Label>
                <Input id="name" placeholder="e.g., Atorvastatin" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="brand">Brand Name</Label>
                <Input id="brand" placeholder="e.g., Lipitor" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cholesterol">Cholesterol</SelectItem>
                    <SelectItem value="diabetes">Diabetes</SelectItem>
                    <SelectItem value="pain-relief">Pain Relief</SelectItem>
                    <SelectItem value="antibiotic">Antibiotic</SelectItem>
                    <SelectItem value="allergy">Allergy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prescription">Prescription Required</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No (OTC)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="dosage">Dosage</Label>
                <Input id="dosage" placeholder="e.g., 20mg" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="form">Form</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select form" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tablet">Tablet</SelectItem>
                    <SelectItem value="capsule">Capsule</SelectItem>
                    <SelectItem value="liquid">Liquid</SelectItem>
                    <SelectItem value="injection">Injection</SelectItem>
                    <SelectItem value="cream">Cream</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input id="price" type="number" step="0.01" placeholder="0.00" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="stock">Initial Stock</Label>
                <Input id="stock" type="number" placeholder="0" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="reorderLevel">Reorder Level</Label>
                <Input id="reorderLevel" type="number" placeholder="0" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="expiryDate">Expiry Date</Label>
                <Input id="expiryDate" type="date" />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Enter medication description and usage information" rows={3} />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="image">Image</Label>
              <Input id="image" type="file" />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="publishToMarketplace" />
                <Label htmlFor="publishToMarketplace">Publish to Medication Marketplace</Label>
              </div>
              <p className="text-sm text-muted-foreground">
                Make this medication visible to patients in the MY HEALTH marketplace
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddMedicationDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddMedication} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <HeartbeatThrobber className="mr-2" />
                  Adding...
                </>
              ) : (
                "Add Medication"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Order Details Dialog */}
      <Dialog open={isOrderDetailsDialogOpen} onOpenChange={setIsOrderDetailsDialogOpen}>
        {selectedOrder && (
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Order Details: {selectedOrder.id}</DialogTitle>
              <DialogDescription>Review and process customer order</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="flex items-center gap-4 pb-4 border-b">
                <Avatar className="h-12 w-12">
                  <AvatarImage
                    src={selectedOrder.patient.avatar || "/placeholder.svg"}
                    alt={selectedOrder.patient.name}
                  />
                  <AvatarFallback>{selectedOrder.patient.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">{selectedOrder.patient.name}</h3>
                  <p className="text-sm text-muted-foreground">Order Date: {selectedOrder.date}</p>
                </div>
                <Badge
                  className="ml-auto"
                  variant={
                    selectedOrder.status === "Delivered"
                      ? "outline"
                      : selectedOrder.status === "Shipped"
                        ? "default"
                        : selectedOrder.status === "Processing"
                          ? "secondary"
                          : "destructive"
                  }
                >
                  {selectedOrder.status}
                </Badge>
              </div>

              <div>
                <h4 className="font-medium mb-2">Order Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center border-b pb-2">
                      <div>
                        <p>{item.name}</p>
                        <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-medium">${item.price.toFixed(2)}</p>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 font-bold">
                    <p>Total</p>
                    <p>${selectedOrder.total.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Delivery Information</h4>
                  <p className="text-sm">{selectedOrder.deliveryAddress}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Payment Method</h4>
                  <p className="text-sm">{selectedOrder.paymentMethod}</p>
                </div>
              </div>

              {selectedOrder.prescription && (
                <div>
                  <h4 className="font-medium mb-2">Prescription Information</h4>
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm">
                      <span className="font-medium">Prescription ID:</span> {selectedOrder.prescription.id}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Doctor:</span> {selectedOrder.prescription.doctor}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Date:</span> {selectedOrder.prescription.date}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-medium mb-2">Update Order Status</h4>
                <Select defaultValue={selectedOrder.status.toLowerCase()}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Add notes about this order" rows={2} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsOrderDetailsDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  handleUpdateOrderStatus(selectedOrder.id, "processing")
                  setIsOrderDetailsDialogOpen(false)
                }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <HeartbeatThrobber className="mr-2" />
                    Updating...
                  </>
                ) : selectedOrder.status === "Pending" ? (
                  "Process Order"
                ) : (
                  "Update Order"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}
