import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="w-full px-4 py-4 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="text-xl font-semibold text-gray-900">Plausible</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">
            Why Plausible
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">
            Community
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm">
            Pricing
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
            Login
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">Start free trial</Button>
        </div>
      </div>
    </header>
  )
}
