"use client";

import { useEffect, useState } from "react";

export default function LandingCosmeticos() {
  const [counter, setCounter] = useState(47);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    productos: "",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() < 0.15) setCounter((prev) => prev + 1);
    }, 8000);

    return () => clearInterval(timer);
  }, []);
  
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FDF6F0] text-[#1A1118]">      
      {/* NAV */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-pink-200/70 bg-[#FDF6F0]/90 px-6 py-4 backdrop-blur-xl md:px-10">
        <a
          href="#inicio"
          className="font-serif text-2xl font-black tracking-tight text-[#E8496A]"
        >
          Stock<span className="text-[#D4A853]">Glow</span>
        </a>

        <div className="flex items-center gap-6 text-sm font-semibold">
          <a
            className="hidden transition hover:text-[#E8496A] md:inline"
            href="#problema"
          >
            Contacto
          </a>
          <a
            className="rounded-full bg-[#E8496A] px-5 py-2.5 text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#c93358]"
            href="https://forms.gle/2xMRe9FER6E9pmRW9"
            target="_blank"
            rel="noreferrer"
          >
            Probar StockGlow
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="inicio"
        className="relative flex min-h-[calc(100vh-96px)] items-center overflow-hidden px-6 py-20 md:px-12 lg:px-24"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_80%_40%,#fde0e9_0%,transparent_65%),radial-gradient(ellipse_50%_50%_at_10%_80%,#fde8c8_0%,transparent_60%)]" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-[#FDE8ED] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E8496A]">
              ✨ Gestión de inventario para cosméticos
            </div>

            <h1 className="mt-8 font-serif text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Nunca más pierdas ventas por{" "}
              <span className="text-[#E8496A]">falta de stock</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-[#7B6E76] lg:mx-0">
              StockGlow te avisa automáticamente qué productos están por
              agotarse para que hagas tus pedidos a tiempo: sin libretas, sin
              WhatsApp y sin suposiciones.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="https://forms.gle/2xMRe9FER6E9pmRW9"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#E8496A] px-8 py-4 text-center text-base font-bold text-white shadow-[0_8px_30px_rgba(232,73,106,.35)] transition hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(232,73,106,.45)]"
              >
                Probar StockGlow
              </a>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="animate-[float_4s_ease-in-out_infinite] rounded-[1.5rem] border border-pink-200 bg-white p-7 shadow-[0_30px_80px_rgba(26,17,24,.12)]">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#7B6E76]">
                  Stock de hoy
                </h3>
                <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-black text-yellow-800">
                  ⚠️ 2 alertas
                </span>
              </div>

              <StockItem
                name="Base Líquida Max"
                sub="Maybelline · Tono 120"
                pct="18%"
                level="low"
              />
              <StockItem
                name="Labial Rojo Pasión"
                sub="L'Oréal · Edición clásica"
                pct="72%"
                level="ok"
              />
              <StockItem
                name="Rímel Voluminizador"
                sub="Revlon · Waterproof"
                pct="40%"
                level="mid"
              />

              <div className="mt-6 rounded-xl bg-[#FDE8ED] p-4 text-sm font-bold text-[#E8496A]">
                🔔 Pedir: Base Líquida Max · pronto: Rímel
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section id="problema" className="px-6 py-24 md:px-12 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            label="El problema real"
            title="¿Te suena familiar?"
            text="Cada noche recorres el exhibidor, anotas en una libreta o mandas mensajes de WhatsApp con lo que crees que falta. Un método que falla justo cuando más vendes."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <ProblemCard
              icon="📒"
              title="Libretas y hojas de cálculo"
              text="Registrar el inventario a mano tarda, se llena de errores y nadie sabe qué número es el correcto cuando hay prisa."
            />
            <ProblemCard
              icon="😰"
              title="Desabasto de los más vendidos"
              text="Los productos estrella se agotan sin aviso. Pierdes ventas, decepcionas a tus clientes y la competencia gana terreno."
            />
            <ProblemCard
              icon="📦"
              title="Pedidos tardíos o excesivos"
              text="Sin datos claros pides de más o de menos. Capital inmovilizado en productos lentos y vacíos en los más rentables."
            />
            <ProblemCard
              icon="💸"
              title="Pérdida de ingresos silenciosa"
              text="Cada 'no tenemos' es dinero que se va y una venta que probablemente no regresa."
            />
          </div>
        </div>
      </section>

      {/* SOLUCION */}
      <section
        id="solucion"
        className="bg-[#1A1118] px-6 py-24 text-white md:px-12 lg:px-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            dark
            label="La solución"
            title="Inventario inteligente en 3 minutos al día"
            text="StockGlow conecta tu inventario con alertas automáticas. Sin complicaciones técnicas, desde tu celular."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon="📊"
              title="Dashboard en tiempo real"
              text="Ve el nivel de stock de cada producto de un vistazo. Sin fórmulas ni hojas complicadas."
            />
            <FeatureCard
              icon="🔔"
              title="Alertas de reorden"
              text="Te avisa cuando un producto está por debajo del nivel mínimo que tú defines."
            />
            <FeatureCard
              icon="📱"
              title="Desde tu celular"
              text="Registra entradas y salidas en segundos buscando el producto por nombre."
            />
            <FeatureCard
              icon="📈"
              title="Productos estrella"
              text="Descubre qué productos venden más para comprar mejor y reducir faltantes."
            />
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
<section id="beneficios" className="bg-[#FDF6F0] px-6 py-24 md:px-12 lg:px-24">
  <div className="mx-auto max-w-7xl">
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-[#E8496A]">
        Beneficios para tu tienda
      </p>

      <h2 className="mt-4 font-serif text-4xl font-black leading-tight text-[#1A1118] md:text-5xl">
        Controla tu inventario sin complicarte
      </h2>

      <p className="mt-5 text-lg leading-8 text-[#7B6E76]">
        StockGlow está pensado para tiendas pequeñas que quieren saber qué productos
        tienen, cuáles se están agotando y qué deben pedir al proveedor.
      </p>
    </div>

    <div className="mt-14 grid gap-6 md:grid-cols-3">
      <div className="rounded-[2rem] border border-pink-200 bg-white p-8 shadow-[0_20px_50px_rgba(26,17,24,0.06)] transition hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(26,17,24,0.10)]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FDE8ED] text-3xl">
          🔔
        </div>

        <h3 className="mt-6 text-xl font-black text-[#1A1118]">
          Evita quedarte sin productos
        </h3>

        <p className="mt-4 text-base leading-7 text-[#7B6E76]">
          Recibe una alerta cuando un producto esté por debajo del stock mínimo
          y sepas que ya es momento de volver a pedirlo.
        </p>
      </div>

      <div className="rounded-[2rem] border border-pink-200 bg-white p-8 shadow-[0_20px_50px_rgba(26,17,24,0.06)] transition hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(26,17,24,0.10)]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FDE8ED] text-3xl">
          📦
        </div>

        <h3 className="mt-6 text-xl font-black text-[#1A1118]">
          Haz pedidos más inteligentes
        </h3>

        <p className="mt-4 text-base leading-7 text-[#7B6E76]">
          Identifica qué productos se mueven más y evita gastar dinero en mercancía
          que tarda mucho en venderse.
        </p>
      </div>

      <div className="rounded-[2rem] border border-pink-200 bg-white p-8 shadow-[0_20px_50px_rgba(26,17,24,0.06)] transition hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(26,17,24,0.10)]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FDE8ED] text-3xl">
          📱
        </div>

        <h3 className="mt-6 text-xl font-black text-[#1A1118]">
          Consulta todo desde tu celular
        </h3>

        <p className="mt-4 text-base leading-7 text-[#7B6E76]">
          Revisa tu inventario sin depender de libretas, hojas de cálculo o mensajes
          perdidos en WhatsApp.
        </p>
      </div>
    </div>

    <div className="mt-12 rounded-[2rem] border border-pink-200 bg-white px-6 py-8 text-center shadow-[0_20px_50px_rgba(26,17,24,0.06)] md:px-10">
      <p className="text-lg font-bold text-[#1A1118]">
        Ideal para tiendas que hoy revisan su inventario visualmente o anotan pedidos en libreta.
      </p>

      <p className="mx-auto mt-3 max-w-3xl text-base leading-7 text-[#7B6E76]">
        El objetivo de StockGlow es ayudarte a tomar mejores decisiones antes de que el producto se agote,
        no cuando la venta ya se perdió.
      </p>

      <a
        href="#cta"
        className="mt-7 inline-flex rounded-full bg-[#E8496A] px-8 py-4 text-base font-black text-white shadow-[0_14px_35px_rgba(232,73,106,0.35)] transition hover:-translate-y-1 hover:bg-[#c93358]"
      >
        Probar StockGlow
      </a>
    </div>
  </div>
</section>


      {/* TESTIMONIOS */}
      
{/* COMO FUNCIONA */}
<section className="bg-[#FDE8ED] px-6 py-24 md:px-12 lg:px-24">
  <div className="mx-auto max-w-7xl">
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-[#E8496A]">
        Cómo funciona
      </p>

      <h2 className="mt-4 font-serif text-4xl font-black leading-tight text-[#1A1118] md:text-5xl">
        De la libreta al control real de tu inventario
      </h2>

      <p className="mt-5 text-lg leading-8 text-[#7B6E76]">
        StockGlow está diseñado para que una tienda pequeña pueda empezar rápido,
        sin procesos complicados y sin depender de hojas de cálculo.
      </p>
    </div>

    <div className="mt-14 grid gap-6 md:grid-cols-3">
      <div className="relative rounded-[2rem] border border-pink-200 bg-white p-8 shadow-[0_20px_50px_rgba(26,17,24,0.06)]">
        <div className="absolute -top-5 left-8 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8496A] text-lg font-black text-white shadow-lg">
          1
        </div>

        <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FDE8ED] text-4xl">
          🧴
        </div>

        <h3 className="mt-6 text-xl font-black text-[#1A1118]">
          Registra tus productos
        </h3>

        <p className="mt-4 text-base leading-7 text-[#7B6E76]">
          Agrega tus cosméticos, existencia actual, proveedor y stock mínimo.
          Así sabrás qué tienes disponible sin revisar exhibidor por exhibidor.
        </p>
      </div>

      <div className="relative rounded-[2rem] border border-pink-200 bg-white p-8 shadow-[0_20px_50px_rgba(26,17,24,0.06)]">
        <div className="absolute -top-5 left-8 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8496A] text-lg font-black text-white shadow-lg">
          2
        </div>

        <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FDE8ED] text-4xl">
          📉
        </div>

        <h3 className="mt-6 text-xl font-black text-[#1A1118]">
          Detecta productos bajos
        </h3>

        <p className="mt-4 text-base leading-7 text-[#7B6E76]">
          Cuando un producto se acerque al mínimo definido, StockGlow lo marca
          como producto por pedir para que no te tome por sorpresa.
        </p>
      </div>

      <div className="relative rounded-[2rem] border border-pink-200 bg-white p-8 shadow-[0_20px_50px_rgba(26,17,24,0.06)]">
        <div className="absolute -top-5 left-8 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8496A] text-lg font-black text-white shadow-lg">
          3
        </div>

        <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FDE8ED] text-4xl">
          🛒
        </div>

        <h3 className="mt-6 text-xl font-black text-[#1A1118]">
          Haz mejores pedidos
        </h3>

        <p className="mt-4 text-base leading-7 text-[#7B6E76]">
          Consulta una lista clara de productos que necesitas reponer y evita
          comprar mercancía que no se mueve.
        </p>
      </div>
    </div>

    <div className="mt-14 grid gap-6 rounded-[2rem] border border-pink-200 bg-white p-6 shadow-[0_20px_50px_rgba(26,17,24,0.06)] md:grid-cols-[1fr_auto] md:items-center md:p-8">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.18em] text-[#E8496A]">
          Validación del proyecto
        </p>

        <h3 className="mt-3 text-2xl font-black text-[#1A1118]">
          Queremos comprobar si las tiendas necesitan una forma más simple de controlar su inventario.
        </h3>

        <p className="mt-3 text-base leading-7 text-[#7B6E76]">
          Por eso el botón de prueba dirige a un formulario. Cada respuesta nos ayuda
          a medir interés real y entender mejor el problema de las tiendas pequeñas.
        </p>
      </div>

      <a
        href="#cta"
        className="inline-flex justify-center rounded-full bg-[#E8496A] px-8 py-4 text-base font-black text-white shadow-[0_14px_35px_rgba(232,73,106,0.35)] transition hover:-translate-y-1 hover:bg-[#c93358]"
      >
        Probar 
      </a>
    </div>
  </div>
</section>


{/* CTA */}
<section
  id="cta"
  className="bg-[#FDF6F0] px-6 py-24 md:px-12 lg:px-24"
>
  <div className="mx-auto max-w-6xl rounded-[2rem] border border-pink-200 bg-white px-6 py-16 text-center shadow-[0_30px_80px_rgba(26,17,24,0.10)] md:px-12">
    <p className="text-xs font-black uppercase tracking-[0.18em] text-[#E8496A]">
      Acceso gratuito
    </p>

    <h2 className="mt-4 font-serif text-4xl font-black leading-tight text-[#1A1118] md:text-5xl">
      ¿Quieres probar StockGlow?
    </h2>

    <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#7B6E76]">
      Déjanos tus datos y conoce cómo puede ayudarte a controlar tu inventario,
      evitar faltantes y hacer mejores pedidos para tu tienda.
    </p>

    <div className="mt-10">
      <a
        href="https://forms.gle/2xMRe9FER6E9pmRW9"
        target="_blank"
        rel="noreferrer"
        className="inline-flex rounded-full bg-[#E8496A] px-10 py-5 text-lg font-black text-white shadow-[0_14px_35px_rgba(232,73,106,0.35)] transition hover:-translate-y-1 hover:bg-[#c93358] hover:shadow-[0_20px_45px_rgba(232,73,106,0.45)]"
      >
        Probar StockGlow
      </a>
    </div>

    <p className="mt-5 text-sm text-[#7B6E76]">
      Responde el formulario y solicita acceso a la prueba.
    </p>
  </div>
</section>


      <footer className="bg-[#1A1118] px-6 py-10 text-center text-sm text-white/50">
        © 2026 <strong className="text-[#E8496A]">StockGlow</strong> · Hecho
        para tiendas pequeñas de cosméticos
      </footer>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }
      `}</style>
    </main>
  );
}

function StockItem({
  name,
  sub,
  pct,
  level,
}: {
  name: string;
  sub: string;
  pct: string;
  level: "low" | "ok" | "mid";
}) {
  const config = {
    low: { width: "18%", bg: "bg-[#E8496A]", text: "text-[#E8496A]" },
    ok: { width: "72%", bg: "bg-emerald-400", text: "text-emerald-600" },
    mid: { width: "40%", bg: "bg-[#D4A853]", text: "text-[#D4A853]" },
  }[level];

  return (
    <div className="flex items-center justify-between border-b border-pink-100 py-4 last:border-b-0">
      <div>
        <p className="text-sm font-bold">{name}</p>
        <p className="mt-1 text-xs text-[#7B6E76]">{sub}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-2 w-24 overflow-hidden rounded-full bg-pink-100">
          <div
            className={`h-full rounded-full ${config.bg}`}
            style={{ width: config.width }}
          />
        </div>
        <span className={`text-xs font-black ${config.text}`}>{pct}</span>
      </div>
    </div>
  );
}

function SectionHeader({
  label,
  title,
  text,
  dark = false,
}: {
  label: string;
  title: string;
  text: string;
  dark?: boolean;
}) {
  return (
    <div>
      <p
        className={`text-xs font-black uppercase tracking-[0.18em] ${dark ? "text-[#D4A853]" : "text-[#E8496A]"}`}
      >
        {label}
      </p>
      <h2 className="mt-4 font-serif text-4xl font-black leading-tight md:text-5xl">
        {title}
      </h2>
      <p
        className={`mt-5 max-w-2xl text-lg leading-8 ${dark ? "text-white/60" : "text-[#7B6E76]"}`}
      >
        {text}
      </p>
    </div>
  );
}

function ProblemCard({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-pink-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="text-4xl">{icon}</div>
      <h3 className="mt-5 text-lg font-black">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[#7B6E76]">{text}</p>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:bg-white/[0.1]">
      <div className="text-4xl">{icon}</div>
      <h3 className="mt-5 text-lg font-black text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-white/60">{text}</p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl border border-pink-200 bg-white p-6 text-center shadow-sm">
      <p className="font-serif text-4xl font-black text-[#E8496A]">{value}</p>
      <p className="mt-2 text-sm leading-6 text-[#7B6E76]">{label}</p>
    </div>
  );
}

function TestCard({
  initial,
  text,
  name,
  role,
}: {
  initial: string;
  text: string;
  name: string;
  role: string;
}) {
  return (
    <div className="rounded-3xl border border-pink-200 bg-white p-7 text-left shadow-sm">
      <p className="text-base leading-8 text-[#1A1118]">“{text}”</p>
      <div className="mt-6 flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8496A] font-black text-white">
          {initial}
        </div>
        <div>
          <p className="text-sm font-black">{name}</p>
          <p className="text-xs text-[#7B6E76]">{role}</p>
        </div>
      </div>
    </div>
  );
}
