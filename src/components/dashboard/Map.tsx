'use client'

import DottedMap from 'dotted-map'

const map = new DottedMap({ height: 60, grid: 'diagonal' })

// Add some points (simulating logistics hubs)
map.addPin({ lat: 40.7128, lng: -74.0060, svgOptions: { color: '#3b82f6', radius: 0.4 } }) // NY
map.addPin({ lat: 34.0522, lng: -118.2437, svgOptions: { color: '#3b82f6', radius: 0.4 } }) // LA
map.addPin({ lat: 51.5074, lng: -0.1278, svgOptions: { color: '#3b82f6', radius: 0.4 } }) // London
map.addPin({ lat: 35.6762, lng: 139.6503, svgOptions: { color: '#3b82f6', radius: 0.4 } }) // Tokyo

const svgMap = map.getSVG({
  radius: 0.22,
  color: '#94a3b8', // Slate-400
  shape: 'circle',
  backgroundColor: 'transparent',
})

export default function Map() {
  return (
    <div 
      className="w-full h-full flex items-center justify-center opacity-60"
      dangerouslySetInnerHTML={{ __html: svgMap }}
    />
  )
}