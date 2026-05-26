import { useQuery } from "@tanstack/react-query";
import { restClient } from "../api/rest";

interface UserSummary {
  id: string;
  email: string;
  name: string;
}

export function Users() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users", "me"],
    queryFn: async () => {
      const res = await restClient.get<UserSummary>("/v1/users/me");
      return res.data;
    },
  });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Users</h2>
      {isLoading && <p className="text-gray-500">Loading…</p>}
      {error && <p className="text-red-600">Failed to load.</p>}
      {data && (
        <div className="rounded border bg-white p-4">
          <p className="text-sm text-gray-500">id</p>
          <p className="font-mono text-sm">{data.id}</p>
          <p className="text-sm text-gray-500 mt-2">email</p>
          <p>{data.email}</p>
          <p className="text-sm text-gray-500 mt-2">name</p>
          <p>{data.name}</p>
        </div>
      )}
    </div>
  );
}
