'use client'

import { Activity, MapPin, TrendingUp, Truck, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import MonitoringChart from './MonitoringChart'
import Map from './Map'
import { Badge } from '@/components/ui/badge'

export default function MarketOverview() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      
      {/* 1. Global Logistics Map */}
      <Card className="col-span-1 md:col-span-2 lg:col-span-2 overflow-hidden relative bg-slate-900 text-white border-slate-800">
        <div className="absolute top-4 left-4 z-10">
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-1">
            <MapPin className="w-4 h-4" />
            Global Supply Chain
          </div>
          <h3 className="text-xl font-medium text-white">
            Active Routes & Hubs
          </h3>
        </div>
        
        <div className="absolute top-4 right-4 z-10">
           <Badge variant="warning" className="flex gap-1 items-center">
             <AlertTriangle className="w-3 h-3" />
             2 Delays Detected
           </Badge>
        </div>

        <div className="h-[300px] w-full mt-8">
          <Map />
        </div>
      </Card>

      {/* 2. Real-time Monitoring Chart */}
      <MonitoringChart />

      {/* 3. Quick Stats */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Competitor Price Shifts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-emerald-600 flex items-center gap-2">
            -4.2%
            <TrendingUp className="w-4 h-4 rotate-180" />
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Average drop in "Organic Oats" category over last 24h.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Carrier Capacity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-amber-500 flex items-center gap-2">
            Low
            <Truck className="w-4 h-4" />
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            West Coast routes are experiencing high congestion.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Trend Velocity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            High
            <Activity className="w-4 h-4" />
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            "Spicy Honey" mentions up 24% on social media.
          </p>
        </CardContent>
      </Card>

    </section>
  )
}