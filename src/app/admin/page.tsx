export default function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 border-b border-zinc-800 pb-6">
        <h1 className="text-3xl font-bold text-red-400">Admin Control Panel</h1>
        <p className="text-zinc-400">Manage platform users, turfs, and monitor analytics.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="border border-zinc-800 rounded-xl p-6 bg-zinc-950">
          <h3 className="text-zinc-400 mb-1">Total Users</h3>
          <p className="text-3xl font-bold">1,245</p>
        </div>
        <div className="border border-zinc-800 rounded-xl p-6 bg-zinc-950">
          <h3 className="text-zinc-400 mb-1">Total Turfs</h3>
          <p className="text-3xl font-bold">48</p>
        </div>
        <div className="border border-zinc-800 rounded-xl p-6 bg-zinc-950">
          <h3 className="text-zinc-400 mb-1">Platform Revenue</h3>
          <p className="text-3xl font-bold text-emerald-400">\u20b91.2M</p>
        </div>
        <div className="border border-zinc-800 rounded-xl p-6 bg-zinc-950">
          <h3 className="text-zinc-400 mb-1">Pending Approvals</h3>
          <p className="text-3xl font-bold text-yellow-400">3</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-4">Pending Turf Approvals</h2>
          <div className="border border-zinc-800 rounded-xl overflow-hidden">
            <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex justify-between">
              <span className="font-semibold">New Turf Name</span>
              <span className="text-zinc-400">Action</span>
            </div>
            <div className="p-4 bg-zinc-950 flex justify-between items-center border-b border-zinc-800">
              <div>
                <p className="font-bold">Coimbatore Sports Club</p>
                <p className="text-sm text-zinc-400">Submitted 2 hours ago</p>
              </div>
              <div className="flex gap-2">
                <button className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 px-3 py-1 rounded hover:bg-emerald-500/30">Approve</button>
                <button className="bg-red-500/20 text-red-400 border border-red-500/50 px-3 py-1 rounded hover:bg-red-500/30">Reject</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
