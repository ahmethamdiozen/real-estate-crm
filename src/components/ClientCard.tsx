export type ClientType = "Buyer" | "Seller" | "Tenant" | "Landlord";
export type ClientStatus = "Active" | "Potential";

export interface Client {
  id: string;
  name: string;
  type: ClientType;
  email: string;
  phone: string;
  budget: string;
  notes: string;
  status: ClientStatus;
}

const statusStyles: Record<ClientStatus, string> = {
  Active: "bg-green-100 text-green-700",
  Potential: "bg-purple-100 text-purple-700",
};

const typeStyles: Record<ClientType, string> = {
  Buyer: "bg-blue-100 text-blue-700",
  Seller: "bg-orange-100 text-orange-700",
  Tenant: "bg-teal-100 text-teal-700",
  Landlord: "bg-amber-100 text-amber-700",
};

export default function ClientCard({ client }: { client: Client }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      {/* Header: name + status */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
            {client.name
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">{client.name}</h3>
            <span
              className={`inline-block mt-0.5 rounded-full px-2 py-0.5 text-xs font-medium ${typeStyles[client.type]}`}
            >
              {client.type}
            </span>
          </div>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[client.status]}`}
        >
          {client.status}
        </span>
      </div>

      {/* Contact info */}
      <div className="mt-4 space-y-1.5 text-sm text-slate-600">
        <p>✉️ {client.email}</p>
        <p>📞 {client.phone}</p>
      </div>

      {/* Budget */}
      <div className="mt-3">
        <p className="text-xs font-medium text-slate-400">Budget</p>
        <p className="text-sm font-semibold text-slate-700">{client.budget}</p>
      </div>

      {/* Notes */}
      {client.notes && (
        <p className="mt-3 text-sm text-slate-500 line-clamp-2">
          {client.notes}
        </p>
      )}

      {/* Actions */}
      <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-3">
        <button className="text-sm font-medium text-[var(--primary)] hover:underline">
          Edit
        </button>
      </div>
    </div>
  );
}
