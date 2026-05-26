import { useQuery } from "@apollo/client";
import { gql } from "@apollo/client";

const WORKFLOWS_QUERY = gql`
  query Workflows {
    workflows(limit: 100) {
      items {
        id
        name
        ownerId
        status
        schedule
        createdAt
        updatedAt
      }
      nextCursor
    }
  }
`;

export function Workflows() {
  const { loading, error, data } = useQuery(WORKFLOWS_QUERY);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Workflows</h2>
      {loading && <p className="text-gray-500">Loading…</p>}
      {error && <p className="text-red-600">Failed to load: {error.message}</p>}
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b">
            <th className="py-2">Name</th>
            <th>Owner</th>
            <th>Status</th>
            <th>Schedule</th>
            <th>Updated</th>
          </tr>
        </thead>
        <tbody>
          {data?.workflows?.items?.map((w: WorkflowRow) => (
            <tr key={w.id} className="border-b">
              <td className="py-2 font-medium">{w.name}</td>
              <td className="text-gray-600">{w.ownerId}</td>
              <td>{w.status}</td>
              <td className="font-mono text-xs">{w.schedule ?? "-"}</td>
              <td className="text-gray-500">{new Date(w.updatedAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface WorkflowRow {
  id: string;
  name: string;
  ownerId: string;
  status: string;
  schedule: string | null;
  updatedAt: string;
}
