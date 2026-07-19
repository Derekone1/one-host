export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$5.99",
      cpu: "2 vCPU Ryzen",
      ram: "4 GB DDR5",
      disk: "50 GB NVMe",
    },
    {
      name: "Business",
      price: "$12.99",
      cpu: "4 vCPU Ryzen",
      ram: "8 GB DDR5",
      disk: "100 GB NVMe",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$24.99",
      cpu: "8 vCPU Ryzen",
      ram: "16 GB DDR5",
      disk: "250 GB NVMe",
    },
  ];

  return (
    <section className="bg-black py-28 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-center text-5xl font-bold mb-4">
          Planes <span className="text-green-400">VPS</span>
        </h2>

        <p className="text-center text-zinc-400 mb-16">
          Elige el plan perfecto para tu proyecto.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-8 transition-all duration-300 hover:scale-105 ${
                plan.popular
                  ? "border-green-500 bg-zinc-900 shadow-2xl shadow-green-500/20"
                  : "border-zinc-800 bg-zinc-950 hover:border-green-500"
              }`}
            >
              {plan.popular && (
                <div className="mb-5 inline-block bg-green-500 text-black px-4 py-1 rounded-full text-sm font-bold">
                  Más vendido
                </div>
              )}

              <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>

              <h1 className="text-5xl font-extrabold text-green-400 mb-6">
                {plan.price}
                <span className="text-lg text-zinc-500">/mes</span>
              </h1>

              <div className="space-y-3 text-zinc-300">
                <p>✅ {plan.cpu}</p>
                <p>✅ {plan.ram}</p>
                <p>✅ {plan.disk}</p>
                <p>✅ Protección DDoS</p>
                <p>✅ Soporte 24/7</p>
              </div>

              <button className="mt-8 w-full py-3 rounded-xl bg-green-500 hover:bg-green-400 text-black font-bold transition">
                Comprar Ahora
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}