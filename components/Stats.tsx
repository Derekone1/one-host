export default function Stats() {
  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

        <div>
          <h2 className="text-5xl font-bold text-green-400">99.99%</h2>
          <p className="text-zinc-400 mt-2">Uptime</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-green-400">500+</h2>
          <p className="text-zinc-400 mt-2">Clientes</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-green-400">24/7</h2>
          <p className="text-zinc-400 mt-2">Soporte</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-green-400">12</h2>
          <p className="text-zinc-400 mt-2">Ubicaciones</p>
        </div>

      </div>
    </section>
  );
}