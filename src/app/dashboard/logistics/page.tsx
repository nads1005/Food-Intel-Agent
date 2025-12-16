import LogisticsView from '@/components/logistics/LogisticsView'

export default function LogisticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Logistics & Supply Chain</h1>
        <p className="text-slate-500">Monitor carrier capacity and optimize shipping routes.</p>
      </div>
      <LogisticsView />
    </div>
  )
}