'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Wand2, Download, Share2, Loader2 } from 'lucide-react'
import { PubSub } from '@/lib/pubsub'

export default function AssetGenerator() {
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState(false)
  const [trend, setTrend] = useState('Spicy Honey')

  const handleGenerate = async () => {
    setGenerating(true)
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000))
    setGenerating(false)
    setGenerated(true)
    
    // Publish event
    PubSub.publish('market.trends', {
      action: 'asset_generated',
      trend: trend,
      timestamp: new Date().toISOString()
    })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Generate Marketing Assets</CardTitle>
          <CardDescription>Create localized content based on current trends.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Selected Trend</label>
            <select 
              className="w-full p-2 border rounded-md bg-background"
              value={trend}
              onChange={(e) => setTrend(e.target.value)}
            >
              <option>Spicy Honey</option>
              <option>Plant-based Protein</option>
              <option>Sustainable Packaging</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Target Region</label>
            <select className="w-full p-2 border rounded-md bg-background">
              <option>North America (English)</option>
              <option>Texas (Spanish/English)</option>
              <option>Europe (French)</option>
            </select>
          </div>

          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm text-blue-700 dark:text-blue-300">
            <strong>AI Insight:</strong> "Spicy Honey" is trending +24% in Texas. We recommend emphasizing "Heat & Sweet" in the copy.
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
            onClick={handleGenerate}
            disabled={generating}
          >
            {generating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Generate Assets
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {/* Preview Area */}
      <Card className="flex flex-col justify-center items-center min-h-[400px] bg-slate-50 dark:bg-slate-900/50 border-dashed">
        {generated ? (
          <div className="w-full h-full p-4 flex flex-col items-center animate-in fade-in zoom-in duration-500">
            <div className="relative w-full aspect-video bg-slate-200 rounded-lg overflow-hidden mb-4 shadow-lg group">
              <img 
                src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800" 
                alt="Generated Asset" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="secondary" size="sm">Preview Full Size</Button>
              </div>
            </div>
            <div className="w-full space-y-2">
              <h4 className="font-semibold">Generated Copy (Texas Region):</h4>
              <p className="text-sm text-muted-foreground italic border-l-4 border-purple-500 pl-3">
                "Dale un toque picante a tu vida! 🔥 Our new Spicy Honey glaze brings the perfect balance of heat and sweet. ¡Pruébalo hoy!"
              </p>
            </div>
            <div className="flex gap-2 mt-6 w-full">
              <Button variant="outline" className="flex-1">
                <Download className="mr-2 h-4 w-4" /> Download
              </Button>
              <Button variant="outline" className="flex-1">
                <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center text-muted-foreground">
            <Wand2 className="mx-auto h-12 w-12 mb-4 opacity-20" />
            <p>Select a trend and region to generate assets.</p>
          </div>
        )}
      </Card>
    </div>
  )
}