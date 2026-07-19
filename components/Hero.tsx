export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-black via-zinc-900 to-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-28 flex flex-col lg:flex-row items-center justify-between">

        {/* Texto */}
        <div className="max-w-xl">
          <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm">
            🚀 Servidores VPS Premium
          </span>

          <h1 className="mt-6 text-6xl font-extrabold leading-tight">
            Potencia tu proyecto con
            <span className="text-green-400"> One Hosting</span>
          </h1>

          <p className="mt-6 text-zinc-400 text-lg">
            VPS de alto rendimiento con almacenamiento NVMe,
            protección DDoS y soporte técnico 24/7.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl font-semibold transition">
              Comprar VPS
            </button>

            <button className="border border-zinc-600 hover:border-green-400 px-6 py-3 rounded-xl transition">
              Ver Planes
            </button>
          </div>

          <div className="mt-12 flex gap-8">
            <div>
              <h2 className="text-3xl font-bold text-green-400">99.99%</h2>
              <p className="text-zinc-500">Uptime</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-400">24/7</h2>
              <p className="text-zinc-500">Soporte</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-400">500+</h2>
              <p className="text-zinc-500">Clientes</p>
            </div>
          </div>
        </div>

        {/* Ilustración */}
        <div className="mt-20 lg:mt-0">
          <div className="bg-zinc-900 border border-green-500/30 rounded-3xl p-8 shadow-2xl shadow-green-500/20">
            <h3 className="text-2xl font-bold mb-6">VPS Enterprise</h3>

            <div className="space-y-3 text-zinc-300">
              <p>✅ 8 vCPU Ryzen</p>
              <p>✅ 16 GB RAM DDR5</p>
              <p>✅ 250 GB NVMe</p>
              <p>✅ 10 TB Tráfico</p>
              <p>✅ Protección DDoS</p>
            </div>

            <button className="mt-8 w-full bg-green-500 py-3 rounded-xl font-bold hover:bg-green-600 transition">
              Desde $24.99/mes
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}