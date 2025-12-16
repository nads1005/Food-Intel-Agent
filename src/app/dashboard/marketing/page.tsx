import AssetGenerator from '@/components/marketing/AssetGenerator'

export default function MarketingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Marketing Studio</h1>
        <p className="text-slate-500">Generate AI-powered assets based on real-time market trends.</p>
      </div>
      <AssetGenerator />
    </div>
  )
}