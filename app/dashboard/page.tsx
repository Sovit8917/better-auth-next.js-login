import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import LogoutButton from "./LogoutButton";

// AuthGuard layout already ensures user is logged in before this renders

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: headers(),
  });

  const user = session!.user;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">You are successfully logged in</p>
          </div>
          <LogoutButton />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Name</span>
            <span className="text-gray-900 font-medium">{user.name}</span>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Email</span>
            <span className="text-gray-900 font-medium">{user.email}</span>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">User ID</span>
            <span className="text-gray-900 font-medium text-sm break-all">{user.id}</span>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Email Verified</span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              user.emailVerified ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
            }`}>
              {user.emailVerified ? "Verified" : "Not verified"}
            </span>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Role</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
              {(user as any).role ?? "user"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
