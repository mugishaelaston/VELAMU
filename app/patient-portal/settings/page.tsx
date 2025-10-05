import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      {/* Welcome message for new patients */}
      <div className="mb-8 p-6 bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 rounded-xl border border-purple-200 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🏥</span>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-purple-900 mb-2">Welcome to MY HEALTH Patient Portal!</h2>
            <p className="text-purple-700 mb-4">
              Your patient account has been successfully created. Manage your health data, connect with doctors, and
              track your wellness journey.
            </p>
            <div className="flex gap-3">
              <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white shadow-sm">
                Complete Profile
              </Button>
              <Button size="sm" variant="outline" className="border-purple-300 text-purple-700 hover:bg-purple-50">
                View Dashboard
              </Button>
              <Button size="sm" variant="ghost" className="text-purple-600 hover:text-purple-700 hover:bg-purple-50">
                Connect Devices
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Add more settings sections here */}
    </div>
  )
}
