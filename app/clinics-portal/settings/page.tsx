import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  return (
    <div className="container py-10">
      {/* Welcome message for new clinics */}
      <div className="mb-8 p-6 bg-gradient-to-br from-indigo-50 via-blue-50 to-sky-50 rounded-xl border border-indigo-200 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🏢</span>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-indigo-900 mb-2">Welcome to MY HEALTH Clinic Portal!</h2>
            <p className="text-indigo-700 mb-4">
              Your clinic account has been successfully created. Manage your facility, staff, and provide exceptional
              patient care with our platform.
            </p>
            <div className="flex gap-3">
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm">
                Setup Clinic
              </Button>
              <Button size="sm" variant="outline" className="border-indigo-300 text-indigo-700 hover:bg-indigo-50">
                Manage Staff
              </Button>
              <Button size="sm" variant="ghost" className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50">
                View Analytics
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
