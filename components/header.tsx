"use client"

export function Header() {
  return (
    <header className="bg-gradient-to-r from-green-600 to-green-700 text-white p-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/10 backdrop-blur-sm">
            <img src="/images/tribal-guard-logo.png" alt="TribalGuard Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">TribalGuard</h1>
            <p className="text-sm text-green-100">Digital Ecosystem for Land Protection</p>
          </div>
        </div>
        </div>
      </div>
    </header>
  )
}
