import ClientCard, { Client } from "@/components/ClientCard";

const mockClients: Client[] = [
  {
    id: "1",
    name: "Ahmet Yilmaz",
    type: "Buyer",
    email: "ahmet.yilmaz@email.com",
    phone: "+90 532 123 4567",
    budget: "3,000,000 - 5,000,000 TRY",
    notes: "Looking for a sea-view apartment. Wants to buy within 3 months.",
    status: "Active",
  },
  {
    id: "2",
    name: "Ayse Demir",
    type: "Seller",
    email: "ayse.demir@email.com",
    phone: "+90 533 234 5678",
    budget: "",
    notes: "Wants to sell her apartment in Besiktas. Price is not urgent.",
    status: "Potential",
  },
  {
    id: "3",
    name: "Mehmet Kaya",
    type: "Buyer",
    email: "mehmet.kaya@email.com",
    phone: "+90 534 345 6789",
    budget: "8,000,000 - 15,000,000 TRY",
    notes:
      "Looking for a villa with garden. Prefers locations near Istanbul Anatolian side.",
    status: "Active",
  },
  {
    id: "4",
    name: "Fatma Sahin",
    type: "Tenant",
    email: "",
    phone: "+90 535 456 7890",
    budget: "15,000 - 30,000 TRY",
    notes: "Needs a furnished 2+1 apartment. Ready to move immediately.",
    status: "Active",
  },
  {
    id: "5",
    name: "Can Ozturk",
    type: "Buyer",
    email: "can.ozturk@email.com",
    phone: "+90 536 567 8901",
    budget: "2,000,000 - 4,000,000 TRY",
    notes: "Looking for commercial real estate investment in Ankara.",
    status: "Potential",
  },
  {
    id: "6",
    name: "Zeynep Arslan",
    type: "Landlord",
    email: "zeynep.arslan@email.com",
    phone: "+90 537 678 9012",
    budget: "",
    notes: "Will rent out her apartment in Bahcelievler.",
    status: "Active",
  },
];

export default function ClientsPage() {
  const clients = mockClients;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Clients</h1>
          <p className="mt-1 text-sm text-slate-500">
            {clients.length} clients listed
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-600">
          <span className="text-lg leading-none">+</span>
          New Client
        </button>
      </div>

      {/* Search & Filter */}
      <div className="mt-6 flex items-center gap-4">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            🔍
          </span>
          <input
            type="text"
            placeholder="Search clients..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]"
          />
        </div>
        <select className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)]">
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="potential">Potential</option>
        </select>
      </div>

      {/* Client cards grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {clients.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))}
      </div>
    </div>
  );
}
