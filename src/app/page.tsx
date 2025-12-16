import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, BarChart3, Globe, Zap } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b py-4 px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-gradient-to-br from-blue-500 to-purple-600" />
          <span className="text-xl font-bold text-slate-900">MRIA</span>
        </div>
        <div className="flex gap-4">
          <Link href="/dashboard">
            <Button>Access Dashboard</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            Market Intelligence <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Autopilot for Food Brands
            </span>
          </h1>
          <p className="text-xl text-slate-600">
            Stop reacting. Start predicting. MRIA monitors competitors, tracks trends, and optimizes logistics in real-time.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Link href="/dashboard">
              <Button size="lg" className="h-12 px-8 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all">
                Launch Agent <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-5xl w-full">
          <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto text-blue-600">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Real-time Benchmarking</h3>
            <p className="text-slate-500">Track competitor pricing and velocity across major retailers instantly.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto text-purple-600">
              <Globe className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Logistics Optimization</h3>
            <p className="text-slate-500">Predict carrier capacity issues and reroute shipments before delays occur.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-shadow">
            <div className="h-12 w-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 mx-auto text-emerald-600">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Adaptive Logic</h3>
            <p className="text-slate-500">Our agent learns which data sources matter most and adjusts polling automatically.</p>
          </div>
        </div>
      </main>
    </div>
  )
}