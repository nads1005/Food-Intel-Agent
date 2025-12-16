'use client'

import { useState, useEffect } from 'react'
import MarketOverview from '@/components/dashboard/MarketOverview'
import { DataService, MarketTrend } from '@/lib/data-service'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react'

export default function DashboardPage() {
  const [trends, setTrends] = useState<MarketTrend[]>([])

  useEffect(() => {
    const loadData = async () => {
      const data = await DataService.fetchMarketTrends()
      setTrends(data)
    }
    loadData()
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-slate-500">Real-time market intelligence and operational insights.</p>
      </div>

      <MarketOverview />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Emerging Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trends.map((trend) => (
                <div key={trend.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border">
                  <div>
                    <div className="font-medium">{trend.keyword}</div>
                    <div className="text-xs text-muted-foreground capitalize">Source: {trend.source}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm font-bold">{trend.volume.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Vol</div>
                    </div>
                    <Badge variant={trend.sentiment === 'positive' ? 'success' : 'secondary'}>
                      {trend.growth > 0 ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                      {Math.abs(trend.growth)}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Health & Adaptive Logic</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg bg-slate-50">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-sm">Competitor Pricing Scraper</span>
                  <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Active</Badge>
                </div>
                <div className="text-xs text-muted-foreground">
                  Polling Interval: <span className="font-mono text-slate-900">30s</span> (High Volatility Detected)
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2">
                  <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div className="p-4 border rounded-lg bg-slate-50">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-sm">Social Sentiment Analysis</span>
                  <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Active</Badge>
                </div>
                <div className="text-xs text-muted-foreground">
                  Polling Interval: <span className="font-mono text-slate-900">5m</span> (Stable)
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2">
                  <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '20%' }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}