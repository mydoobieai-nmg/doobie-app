import EmailForm from "@/components/EmailForm";

export default function Home() {
  return (
    <main>
      {/* ───── NAV ───── */}
      <nav className="sticky top-0 z-50 backdrop-blur-sm" style={{ backgroundColor: "rgba(250,248,244,0.92)", borderBottom: "1px solid #e8e4de" }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="logo-text text-2xl tracking-tight">Doobie.</span>
          <span
            className="px-4 py-1.5 rounded-full text-sm font-semibold"
            style={{ backgroundColor: "var(--green)", color: "var(--dark)", fontFamily: "Nunito, sans-serif" }}
          >
            Early Access
          </span>
        </div>
      </nav>

      {/* ───── HERO ───── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
            style={{ backgroundColor: "var(--orange)", color: "var(--dark)" }}
          >
            ✦ Your AI companion for high-intent living
          </div>

          {/* H1 */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl leading-tight mb-6"
            style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, color: "var(--dark)" }}
          >
            Go beyond the high.{" "}
            <span style={{ color: "var(--green-deep)" }}>Elevate every journey.</span>
          </h1>

          {/* Tagline */}
          <p
            className="text-2xl mb-4"
            style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, color: "var(--dark)" }}
          >
            Master your state of mind.
          </p>

          {/* Sub copy */}
          <p className="text-lg mb-10 max-w-2xl" style={{ color: "#5a5260", lineHeight: "1.7" }}>
            Most people smoke and hope for the best. Doobie changes that. Tell it where you&apos;re at — mentally, emotionally, physically — and it guides you toward exactly what you need.
          </p>

          {/* Pain tags */}
          <div className="flex flex-wrap gap-3 mb-10">
            {[
              "Picked the wrong strain and got anxious",
              "No idea what Tincture 1:1 means",
              "Wanted a deep trip, got a couch lock",
              "No idea what to eat after a Lemon Haze",
            ].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full text-sm font-medium"
                style={{ backgroundColor: "var(--smoke)", color: "var(--dark)", border: "1px solid #ddd8d0" }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Email form */}
          <EmailForm source="hero" variant="hero" />

          {/* Social proof */}
          <p className="mt-4 text-sm" style={{ color: "#8a8490" }}>
            <span style={{ color: "var(--green-deep)", fontWeight: 700 }}>240+</span> curious minds already on the waitlist
          </p>
        </div>
      </section>

      {/* ───── WHY SECTION ───── */}
      <section className="py-24" style={{ backgroundColor: "var(--smoke)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <h2
            className="text-4xl mb-16 text-center"
            style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, color: "var(--dark)" }}
          >
            Why Doobie?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "You're not guessing anymore",
                body: "Doobie reads your current state and matches you with what actually works — not what's trending or what worked for your friend.",
                accent: "var(--green-mid)",
              },
              {
                num: "02",
                title: "Education that doesn't talk down",
                body: "No jargon walls, no condescending warnings. Real explanations that help you understand what you're consuming and why.",
                accent: "var(--orange)",
              },
              {
                num: "03",
                title: "Intentional, not accidental",
                body: "Every session has a purpose. Whether that's flow state, deep rest, creative spark, or social ease — Doobie helps you get there.",
                accent: "var(--purple)",
              },
            ].map((card) => (
              <div
                key={card.num}
                className="p-8 rounded-3xl"
                style={{ backgroundColor: "var(--cream)", border: "1px solid #e0dbd4" }}
              >
                <div
                  className="text-5xl mb-4"
                  style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, color: card.accent, opacity: 0.7 }}
                >
                  {card.num}
                </div>
                <h3
                  className="text-xl mb-3"
                  style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, color: "var(--dark)" }}
                >
                  {card.title}
                </h3>
                <p style={{ color: "#5a5260", lineHeight: "1.6" }}>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FEATURES GRID ───── */}
      <section className="py-24" style={{ backgroundColor: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <h2
            className="text-4xl mb-4 text-center"
            style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, color: "var(--dark)" }}
          >
            Everything you need to use cannabis better
          </h2>
          <p className="text-center mb-16" style={{ color: "#7a7480", fontSize: "1.1rem" }}>
            One AI. Every question you&apos;ve been too embarrassed to Google.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Guide your choice */}
            <div className="p-8 rounded-3xl" style={{ backgroundColor: "var(--green)" }}>
              <div className="text-3xl mb-4">🧭</div>
              <h3
                className="text-2xl mb-3"
                style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, color: "var(--dark)" }}
              >
                Guide your choice
              </h3>
              <p style={{ color: "#3a4a2a", lineHeight: "1.6" }}>
                Tell Doobie your intention, mood, and tolerance. Get a personalized recommendation — strain, format, dose — in seconds. No more trial and terror.
              </p>
            </div>

            {/* Decode any product */}
            <div className="p-8 rounded-3xl" style={{ backgroundColor: "var(--orange)" }}>
              <div className="text-3xl mb-4">🔬</div>
              <h3
                className="text-2xl mb-3"
                style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, color: "var(--dark)" }}
              >
                Decode any product
              </h3>
              <p style={{ color: "#5a3a10", lineHeight: "1.6" }}>
                Scan a label or describe a product. Doobie translates cannabinoid ratios, terpene profiles, and potency percentages into plain language you actually get.
              </p>
            </div>

            {/* Plan your trip */}
            <div className="p-8 rounded-3xl" style={{ backgroundColor: "var(--purple)" }}>
              <div className="text-3xl mb-4">🗺️</div>
              <h3
                className="text-2xl mb-3"
                style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, color: "var(--dark)" }}
              >
                Plan your trip
              </h3>
              <p style={{ color: "#2a1a4a", lineHeight: "1.6" }}>
                Set the scene before you begin. Doobie helps you prepare your environment, pick the right soundtrack, and know what to expect — so every experience feels intentional.
              </p>
            </div>

            {/* Perfect Baked munchie pairing */}
            <div className="p-8 rounded-3xl relative overflow-hidden" style={{ backgroundColor: "var(--smoke)" }}>
              <div
                className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold"
                style={{ backgroundColor: "var(--dark)", color: "var(--orange)", fontFamily: "Nunito, sans-serif" }}
              >
                ✦ Perfect Baked
              </div>
              <div className="text-3xl mb-4">🍴</div>
              <h3
                className="text-2xl mb-3"
                style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, color: "var(--dark)" }}
              >
                Perfect Baked munchie pairing
              </h3>
              <p className="mb-5" style={{ color: "#5a5260", lineHeight: "1.6" }}>
                Your strain deserves a worthy snack. Doobie pairs terpene profiles with flavors that actually make sense together.
              </p>
              <div className="space-y-3">
                <div
                  className="flex items-center justify-between px-4 py-3 rounded-2xl"
                  style={{ backgroundColor: "var(--cream)", border: "1px solid #ddd8d0" }}
                >
                  <span className="font-medium text-sm" style={{ color: "var(--dark)" }}>🍋 Lemon Haze</span>
                  <span className="text-sm" style={{ color: "#7a7480" }}>→ Lemon ricotta pancakes</span>
                </div>
                <div
                  className="flex items-center justify-between px-4 py-3 rounded-2xl"
                  style={{ backgroundColor: "var(--cream)", border: "1px solid #ddd8d0" }}
                >
                  <span className="font-medium text-sm" style={{ color: "var(--dark)" }}>🥭 Tangie</span>
                  <span className="text-sm" style={{ color: "#7a7480" }}>→ Thai mango sticky rice</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── DEMO CHAT ───── */}
      <section className="py-24" style={{ backgroundColor: "var(--smoke)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2
              className="text-4xl mb-4 text-center"
              style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, color: "var(--dark)" }}
            >
              See Doobie in action
            </h2>
            <p className="text-center mb-12" style={{ color: "#7a7480" }}>
              A real conversation. A real recommendation.
            </p>

            <div
              className="rounded-3xl overflow-hidden"
              style={{ border: "1px solid #ddd8d0", backgroundColor: "var(--cream)" }}
            >
              {/* Chat header */}
              <div
                className="px-6 py-4 flex items-center gap-3"
                style={{ backgroundColor: "var(--dark)", borderBottom: "1px solid #3a3048" }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                  style={{ backgroundColor: "var(--green)", color: "var(--dark)", fontFamily: "Nunito, sans-serif", fontWeight: 900 }}
                >
                  D
                </div>
                <span className="font-semibold text-white">Doobie</span>
                <span
                  className="ml-auto text-xs px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "var(--green-deep)", color: "white" }}
                >
                  ● Online
                </span>
              </div>

              {/* Chat messages */}
              <div className="p-6 space-y-6">
                {/* User message */}
                <div className="flex justify-end">
                  <div
                    className="max-w-xs px-5 py-3.5 rounded-3xl rounded-br-sm text-sm"
                    style={{ backgroundColor: "var(--dark)", color: "white", lineHeight: "1.6" }}
                  >
                    I had a brutal week at work. I need to fully decompress tonight — not just numb out, but actually let go and feel like myself again. What would you suggest?
                  </div>
                </div>

                {/* Doobie response */}
                <div className="flex gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm mt-1"
                    style={{ backgroundColor: "var(--green)", color: "var(--dark)", fontFamily: "Nunito, sans-serif", fontWeight: 900 }}
                  >
                    D
                  </div>
                  <div className="space-y-3 max-w-sm">
                    <div
                      className="px-5 py-4 rounded-3xl rounded-tl-sm text-sm"
                      style={{ backgroundColor: "var(--green)", color: "var(--dark)", lineHeight: "1.7" }}
                    >
                      <p className="mb-2" style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700 }}>
                        That kind of decompress? I&apos;ve got you. 🌿
                      </p>
                      <p className="mb-3">
                        You want emotional release without sedation — you want to feel again, not disappear. Two options come to mind:
                      </p>
                      <div
                        className="p-3 rounded-2xl mb-2"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}
                      >
                        <p style={{ fontWeight: 700 }}>Wedding Cake</p>
                        <p className="text-xs mt-0.5" style={{ color: "#4a6a2a" }}>
                          High in caryophyllene — stress relief, body ease. Hybrid. Lets you think without the weight.
                        </p>
                      </div>
                      <div
                        className="p-3 rounded-2xl"
                        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}
                      >
                        <p style={{ fontWeight: 700 }}>Gelato</p>
                        <p className="text-xs mt-0.5" style={{ color: "#4a6a2a" }}>
                          Balanced euphoria + body buzz. Great for unwinding while staying present and warm.
                        </p>
                      </div>
                    </div>
                    <div
                      className="px-5 py-3.5 rounded-3xl rounded-tl-sm text-sm"
                      style={{ backgroundColor: "var(--green)", color: "var(--dark)", lineHeight: "1.6" }}
                    >
                      Start with 1–2 hits. Give it 15 min. What format do you have available — flower, vape, or edible?
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat input */}
              <div
                className="px-6 py-4 flex gap-3 items-center"
                style={{ borderTop: "1px solid #e0dbd4" }}
              >
                <div
                  className="flex-1 px-4 py-3 rounded-2xl text-sm"
                  style={{ backgroundColor: "var(--smoke)", color: "#9a9590" }}
                >
                  Ask Doobie anything…
                </div>
                <button
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg"
                  style={{ backgroundColor: "var(--green-deep)" }}
                >
                  ↑
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── WAITLIST BANNER ───── */}
      <section className="py-24" style={{ backgroundColor: "var(--dark)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2
              className="text-4xl mb-4"
              style={{ fontFamily: "Nunito, sans-serif", fontWeight: 900, color: "var(--cream)" }}
            >
              Why join the waitlist?
            </h2>
            <p className="mb-12" style={{ color: "rgba(250,248,244,0.6)" }}>
              This isn&apos;t just reserving a spot. It&apos;s shaping what Doobie becomes.
            </p>

            {/* Perks */}
            <div className="grid grid-cols-2 gap-4 mb-12">
              {[
                { icon: "🚀", label: "First access", desc: "Be among the first to experience Doobie when we launch." },
                { icon: "🗺️", label: "Influence the roadmap", desc: "Your feedback directly shapes what we build next." },
                { icon: "🍴", label: "Perfect Baked beta", desc: "Exclusive early access to our munchie pairing feature." },
                { icon: "✦", label: "Free forever tier", desc: "Waitlist members lock in a generous free plan. Forever." },
              ].map((perk) => (
                <div
                  key={perk.label}
                  className="p-5 rounded-2xl text-left"
                  style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  <div className="text-2xl mb-2">{perk.icon}</div>
                  <div
                    className="text-sm mb-1"
                    style={{ color: "var(--green)", fontFamily: "Nunito, sans-serif", fontWeight: 700 }}
                  >
                    {perk.label}
                  </div>
                  <div className="text-xs" style={{ color: "rgba(250,248,244,0.55)", lineHeight: "1.5" }}>
                    {perk.desc}
                  </div>
                </div>
              ))}
            </div>

            <EmailForm source="banner" variant="banner" />
          </div>
        </div>
      </section>

      {/* ───── FOOTER ───── */}
      <footer
        className="py-8 text-center text-sm"
        style={{ backgroundColor: "var(--dark)", borderTop: "1px solid rgba(255,255,255,0.08)", color: "rgba(250,248,244,0.45)" }}
      >
        Doobie © 2025 · made with 🌿 in Barcelona ·{" "}
        <span style={{ color: "rgba(250,248,244,0.6)" }}>nomoregap.ai</span>
      </footer>
    </main>
  );
}
