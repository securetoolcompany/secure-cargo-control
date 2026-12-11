"use client";
import { useState } from "react";
import { PRODUCTS, money } from "@/lib/products";
import { WORKS_ON } from "@/lib/gallery";

type Cart = Record<string, number>;

const CONTACT_EMAIL = "sholbrook@securetool.company";
const PARENT_URL = "https://securetool.company";

const PROBLEMS = [
  { text: "Anchor point in the wrong spot for this load?", img: "/anymount-vs-weld-on.jpg", alt: "AnyMount winches clamped on a truck rack" },
  { text: "More than one trailer or truck that needs tie-downs?", img: "/winch-on-car-hauler-use.jpg", alt: "AnyMount winch clamped on a car hauler" },
];

const FEATURES = [
  "360-degree swivel head: point the strap any direction",
  "Anti-vibration cap with cross hair turn handle",
  "Hand tighten: no tools, no welding",
  "Large clamping surface",
  "Grade 8 cap bolt, black powder-coated steel",
  "Designed for 2\" wide straps",
];

const SPECS: [string, string][] = [
  ["WLL", "5,000 lbs"],
  ["WINCH_RATING", "22,000 lbs"],
  ["STRAP_WLL", "Most 2\" straps limited to 3,333 lbs"],
  ["STRAP_WIDTH", "2 inches"],
  ["SWIVEL", "360 degrees"],
  ["FINISH", "Black powder coat"],
  ["VIBRATION_TEST", "6 hrs (2x DOT requirement)"],
];

export default function Home() {
  const [cart, setCart] = useState<Cart>({});
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep] = useState<"cart" | "checkout" | "done">("cart");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const [cName, setCName] = useState("");
  const [cCompany, setCCompany] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cPhone, setCPhone] = useState("");
  const [cMessage, setCMessage] = useState("");

  const lines = PRODUCTS.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((n, l) => n + l.qty * l.priceCents, 0);

  const add = (id: string) => { setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 })); setOpen(true); setStep("cart"); };
  const setQty = (id: string, q: number) =>
    setCart((c) => { const n = { ...c }; if (q <= 0) delete n[id]; else n[id] = q; return n; });

  async function pay() {
    setBusy(true); setMsg("");
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: lines.map((l) => ({ id: l.id, qty: l.qty })), customer: { name, email } }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) { setMsg(data.error || "Checkout failed"); return; }
    // TODO: confirm payment with Stripe using data.clientSecret (custom card form)
    setCart({}); setStep("done");
  }

  function sendContact(e: React.FormEvent) {
    e.preventDefault();
    const subject = `SECURE Cargo Control inquiry from ${cName}${cCompany ? ` (${cCompany})` : ""}`;
    const body = [
      `Name: ${cName}`,
      `Company: ${cCompany}`,
      `Email: ${cEmail}`,
      `Phone: ${cPhone}`,
      "",
      "Message:",
      cMessage,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main>
      <div className="topbar">
        <strong>SECURE_CARGO_CONTROL</strong>
        <div className="topbar-actions">
          <button className="ghost menu-btn" aria-expanded={menuOpen} aria-label="Toggle menu" onClick={() => setMenuOpen((m) => !m)}>
            {menuOpen ? "Close ✕" : "Menu ☰"}
          </button>
          <button className="ghost" onClick={() => { setOpen(true); setStep("cart"); setMenuOpen(false); }}>Cart [{count}]</button>
        </div>
        <nav className={menuOpen ? "open" : ""} onClick={() => setMenuOpen(false)}>
          <a href="#why">Why AnyMount</a>
          <a href="#products">Products</a>
          <a href="#details">Features &amp; Specs</a>
          <a href="#works-on">Works On</a>
          <a href="#contact">Contact</a>
          <a href={PARENT_URL} target="_blank" rel="noopener noreferrer">SECURE Tool Co. &#8599;</a>
        </nav>
      </div>

      <section id="hero">
        <div className="tag">SECURE_CARGO // <span className="ok">SYS.ONLINE</span></div>
        <h1>Your anchor point,<br />wherever the load needs it.</h1>
        <p style={{ maxWidth: 640 }}>SECURE AnyMount creates a new anchor point every time you tie down. Clamp it on, tighten by hand, and run your strap exactly where it works best. No welding, no tools, no commitment.</p>
        <a href="#products"><button>Shop AnyMount</button></a>
      </section>

      <section id="why">
        <div className="tag">THE_PROBLEM</div>
        <h2>Welded anchors are permanent. Your loads aren&apos;t.</h2>
        <div className="grid">
          {PROBLEMS.map((p) => (
            <div className="card" key={p.text}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="photo" src={p.img} alt={p.alt} onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <p style={{ color: "var(--text)", marginBottom: 0 }}>{p.text}</p>
            </div>
          ))}
        </div>
        <p>A welded-on anchor stays exactly where it was put, whatever the next load looks like. An AnyMount winch clamps on wherever you need it and comes off when you don&apos;t.</p>
      </section>

      <section id="products">
        <div className="tag">NODE_01 // IN STOCK</div>
        <h2>Choose your mount</h2>
        <div className="grid">
          {PRODUCTS.map((p) => (
            <div className="card" key={p.id}>
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="photo" src={p.image} alt={p.name} referrerPolicy="no-referrer" style={{ background: "#fff", objectFit: "contain" }} />
              ) : (
                <div className="photo">PRODUCT_PHOTO // PENDING</div>
              )}
              <div className="tag" style={{ marginTop: 14 }}>MOUNT // {p.mount} // {p.sku}</div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <div className="row"><span className="tag">WLL</span><span>{p.wll}</span></div>
              <div className="row"><span className="tag">WEIGHT</span><span>{p.weight}</span></div>
              <div className="row"><span className="tag">SIZE</span><span>{p.dimensions}</span></div>
              <p><strong style={{ color: "var(--text)", fontSize: "1.3rem" }}>{money(p.priceCents)}</strong></p>
              <button onClick={() => add(p.id)}>Add to cart</button>
            </div>
          ))}
        </div>

        <div id="details" className="grid" style={{ marginTop: 32 }}>
          <div className="card">
            <div className="tag">CAPABILITIES</div>
            <h3>Features</h3>
            {FEATURES.map((f) => (
              <div className="row" key={f}><span style={{ color: "var(--text)" }}>{f}</span></div>
            ))}
          </div>
          <div className="card">
            <div className="tag">PRODUCT_INTEL</div>
            <h3>Specifications</h3>
            {SPECS.map(([k, v]) => (
              <div className="row" key={k}><span className="tag">{k}</span><span>{v}</span></div>
            ))}
            {PRODUCTS.map((p) => (
              <div className="row" key={p.sku}><span className="tag">{p.sku}</span><span>UPC {p.upc}</span></div>
            ))}
            <p>Mounts onto suitable structure, including truck fender wells and trailer wheel wells.</p>
          </div>
        </div>
      </section>

      <section id="works-on">
        <div className="tag">WORKS_ON // FIELD_PROVEN</div>
        <h2>Fits the rigs you already run</h2>
        <div className="grid">
          {WORKS_ON.map((w) => (
            <figure key={w.label} style={{ margin: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="photo" src={w.src} alt={w.alt} loading="lazy" />
              <figcaption className="tag" style={{ marginTop: 8 }}>{w.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="contact">
        <div className="tag">COMMS // OPEN_CHANNEL</div>
        <h2>Contact us</h2>
        <p>Questions, bulk orders, or dealer inquiries? Fill this out and your email app will open with the message ready to send.</p>
        <form className="card" onSubmit={sendContact} style={{ maxWidth: 560 }}>
          <label>Name<input required value={cName} onChange={(e) => setCName(e.target.value)} autoComplete="name" /></label>
          <label>Company name<input required value={cCompany} onChange={(e) => setCCompany(e.target.value)} autoComplete="organization" /></label>
          <label>Contact email<input required type="email" value={cEmail} onChange={(e) => setCEmail(e.target.value)} autoComplete="email" /></label>
          <label>Phone<input required type="tel" value={cPhone} onChange={(e) => setCPhone(e.target.value)} autoComplete="tel" /></label>
          <label>Message
            <textarea
              required
              rows={5}
              value={cMessage}
              onChange={(e) => setCMessage(e.target.value)}
              style={{ width: "100%", padding: 10, margin: "6px 0 12px", borderRadius: 3, border: "1px solid var(--line)", background: "var(--bg)", color: "var(--text)", fontFamily: "var(--mono)", resize: "vertical" }}
            />
          </label>
          <button type="submit">Send email</button>
        </form>
      </section>

      <footer>
        SECURE CARGO CONTROL is a business of{" "}
        <a href={PARENT_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>SECURE TOOL COMPANY</a>
        {" "}// TUCSON, AZ
      </footer>

      {open && (
        <aside className="cart">
          <div className="row"><h3>{step === "checkout" ? "Checkout" : "Your cart"}</h3><button className="ghost" onClick={() => setOpen(false)}>Close</button></div>

          {step === "cart" && (<>
            {lines.length === 0 && <p>Cart is empty.</p>}
            {lines.map((l) => (
              <div className="row" key={l.id}>
                <span>{l.name}</span>
                <span>
                  <button className="ghost" onClick={() => setQty(l.id, l.qty - 1)}>-</button> {l.qty}{" "}
                  <button className="ghost" onClick={() => setQty(l.id, l.qty + 1)}>+</button>
                </span>
              </div>
            ))}
            <div className="row"><strong>Total</strong><strong>{money(total)}</strong></div>
            <button disabled={!lines.length} onClick={() => setStep("checkout")}>Checkout</button>
          </>)}

          {step === "checkout" && (<>
            <label>Name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
            <p>Card details: Stripe Elements goes here (TODO).</p>
            <div className="row"><strong>Total</strong><strong>{money(total)}</strong></div>
            {msg && <p>{msg}</p>}
            <button disabled={busy || !name || !email} onClick={pay}>{busy ? "Processing..." : `Pay ${money(total)}`}</button>{" "}
            <button className="ghost" onClick={() => setStep("cart")}>Back</button>
          </>)}

          {step === "done" && <p>Order received (stub). Payment is not wired yet.</p>}
        </aside>
      )}
    </main>
  );
}
