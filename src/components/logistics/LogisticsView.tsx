'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Truck, AlertTriangle, CheckCircle, Map as MapIcon } from 'lucide-react'

interface Route {
  id: string
  origin: string
  destination: string
  status: 'optimal' | 'delayed' | 'critical'
  carrier: string
  capacity: number // percentage
  eta: string
}

const mockRoutes: Route[] = [
  { id: 'R-101', origin: 'Dallas, TX', destination: 'Seattle, WA', status: 'optimal', carrier: 'FastFreight', capacity: 85, eta: '2 days' },
  { id: 'R-102', origin: 'Miami, FL', destination: 'New York, NY', status: 'delayed', carrier: 'CoastalShip', capacity: 40, eta: '4 days' },
  { id: 'R-103', origin: 'Chicago, IL', destination: 'Denver, CO', status: 'critical', carrier: 'MidWest Log', capacity: 10, eta: 'Unknown' },
]

export default function LogisticsView() {
  const [routes, setRoutes] = useState<Route[]>(mockRoutes)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Logistics Intelligence</h2>
        <Button>
          <MapIcon className="mr-2 h-4 w-4" />
          Optimize Routes
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {routes.map((route) => (
          <Card key={route.id} className={route.status === 'critical' ? 'border-red-200 bg-red-50 dark:bg-red-900/10' : ''}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg font-medium">
                  {route.origin} <span className="text-muted-foreground">→</span> {route.destination}
                </CardTitle>
                <Badge variant={
                  route.status === 'optimal' ? 'success' : 
                  route.status === 'delayed' ? 'warning' : 'destructive'
                }>
                  {route.status}
                </Badge>
              </div>
              <CardDescription>{route.carrier}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Capacity:</span>
                  <span className={route.capacity < 30 ? 'text-red-600 font-bold' : 'text-foreground'}>
                    {route.capacity}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ETA:</span>
                  <span>{route.eta}</span>
                </div>
                
                {route.status !== 'optimal' && (
                  <div className="mt-4 p-2 bg-white/50 rounded border border-red-100 text-xs text-red-600 flex gap-2 items-center">
                    <AlertTriangle className="h-3 w-3" />
                    <span>Capacity warning. Consider rerouting via {route.origin === 'Chicago, IL' ? 'St. Louis' : 'Atlanta'}.</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}