export default function Features() {

  const features = [

    {

      title: "SSD NVMe",

      desc: "Almacenamiento ultrarrápido para el mejor rendimiento.",

      icon: "⚡",

    },

    {

      title: "Protección DDoS",

      desc: "Protección avanzada contra ataques las 24 horas.",

      icon: "🛡️",

    },

    {

      title: "Uptime 99.99%",

      desc: "Tus servicios siempre disponibles.",

      icon: "📈",

    },

    {

      title: "Soporte 24/7",

      desc: "Nuestro equipo está disponible todos los días.",

      icon: "💬",

    },

    {

      title: "Servidores Globales",

      desc: "Ubicaciones en EE.UU. y Europa.",

      icon: "🌍",

    },

    {

      title: "Máximo Rendimiento",

      desc: "Procesadores Ryzen y almacenamiento NVMe.",

      icon: "🚀",

    },

  ];



  return (

    <section className="bg-zinc-950 py-28 px-6">

      <div className="max-w-7xl mx-auto">



        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">

            ¿Por qué elegir <span className="text-green-400">One Hosting</span>?

          </h2>



          <p className="text-zinc-400 mt-4">

            Tecnología moderna para proyectos exigentes.

          </p>

        </div>



        <div className="grid md:grid-cols-3 gap-8">



          {features.map((item) => (

            <div

              key={item.title}

              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-green-500 hover:-translate-y-2 transition-all duration-300"

            >

              <div className="text-5xl mb-5">{item.icon}</div>



              <h3 className="text-2xl font-bold mb-3">

                {item.title}

              </h3>



              <p className="text-zinc-400">

                {item.desc}

              </p>

            </div>

          ))}



        </div>



      </div>

    </section>

  );

}