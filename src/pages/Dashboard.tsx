import { useQuery } from "@apollo/client";
import { gql } from "@apollo/client";

const DASHBOARD_QUERY = gql`
  query DashboardStats {
    workflows(limit: 5) {
      items {
        id
        name
        status
        createdAt
      }
    }
  }
`;

export function Dashboard() {
  const { loading, error, data } = useQuery(DASHBOARD_QUERY);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Dashboard</h2>
      <section>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Recent workflows</h3>
        {loading && <p className="text-gray-500">Loading…</p>}
        {error && <p className="text-red-600">Failed to load: {error.message}</p>}
        {data?.workflows?.items?.length === 0 && <p className="text-gray-500">No workflows yet.</p>}
        <ul className="space-y-1">
          {data?.workflows?.items?.map((w: { id: string; name: string; status: string }) => (
            <li key={w.id} className="text-sm">
              <span className="font-mono text-xs text-gray-500">{w.id}</span>{" "}
              <span>{w.name}</span>{" "}
              <span className="text-xs uppercase text-gray-400">{w.status}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
