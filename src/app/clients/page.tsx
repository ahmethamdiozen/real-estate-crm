export default function ClientsPage() {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Clients</h1>
          <p className="mt-1 text-sm text-slate-500">0 clients listed</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-600">
          <span className="text-lg leading-none">+</span>
          New Client
        </button>
      </div>
    </div>
  );
}
