export default function OwnerBadge() {
  return (
    <div className="fixed top-5 left-5 z-50">
      <div className="bg-[#0B1220]/95 backdrop-blur-md border border-green-500 rounded-xl px-5 py-3 shadow-[0_0_25px_rgba(34,197,94,0.35)]">

        <div className="flex items-center gap-2">
          <span className="text-yellow-400 text-lg">👑</span>

          <span className="text-gray-300 uppercase text-xs tracking-widest font-bold">
            Owner
          </span>
        </div>

        <h2 className="text-3xl font-extrabold text-green-400 mt-1">
          Derek_one1
        </h2>
      </div>
    </div>
  );
}