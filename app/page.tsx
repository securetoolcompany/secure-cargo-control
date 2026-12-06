"use client";
import { useState } from "react";
import { PRODUCTS, money } from "@/lib/products";
import { GALLERY } from "@/lib/gallery";

type Cart = Record<string, number>;

const FEATURES = [
  "360-degree swivel head: point the strap any direction",
  "Anti-vibration cap with cross hair turn handle",
  "Hand tighten: no tools, no welding",
  "Large clamping surface",
  "Grade 8 cap bolt, black powder-coated steel",
  "Designed for 2\" wide straps",
];

const SPECS: [string, string][] = [
  ["WINCH_RATING", "22,000 lbs"],
  ["STRAP_WLL", "Most 2\" straps limited to 3,333 lbs"],
  ["STRAP_WIDTH", "2 inches"],
  ["SWIVEL", "360 degrees"],
  ["FINISH", "Black powder coat"],
  ["VIBRATION_TEST", "6 hrs (2x DOT requirement)"],
  ["MOUNT_OPTIONS", "Tube Top, Stake Pocket"],
];

export default function Home() {
  const [cart, setCart] = useState<Cart>({});
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"cart" | "checkout" | "done">("cart");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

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

  return (
    <main>
      <div className="topbar">
        <strong>SECURE_CARGO_CONTROL</strong>
        <nav>
          <a href="#products">Products</a>
          <a href="#in-use">In Use</a>
          <a href="#features">Features</a>
          <a href="#specs">Specs</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="ghost" onClick={() => { setOpen(true); setStep("cart"); }}>Cart [{count}]</button>
      </div>

      <section id="hero">
        <div className="tag">SECURE_CARGO // <span className="ok">SYS.ONLINE</span></div>
        <h1>Cargo securement,<br />right where you need it.</h1>
        <p style={{ maxWidth: 640 }}>AnyMount is a clamp-on swivel strap winch for trailers, pickups, and any surface without a permanent tie-down point. Hand tighten. No tools. No welding.</p>
        <a href="#products"><button>Shop AnyMount</button></a>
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
              <div className="tag" style={{ marginTop: 14 }}>MOUNT // {p.mount}</div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <p><strong style={{ color: "var(--text)", fontSize: "1.3rem" }}>{money(p.priceCents)}</strong></p>
              <button onClick={() => add(p.id)}>Add to cart</button>
            </div>
          ))}
        </div>
      </section>

      <section id="in-use">
        <div className="tag">FIELD_FEED // LIVE DEPLOYMENTS</div>
        <h2>In use</h2>
        <div className="grid">
          {GALLERY.map((g, i) => (
            <figure key={i} style={{ margin: 0 }}>
              {g.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="photo" src={g.src} alt={g.alt} referrerPolicy="no-referrer" loading="lazy" />
              ) : (
                <div className="photo">PHOTO_{String(i + 1).padStart(2, "0")} // PENDING</div>
              )}
              <figcaption className="tag" style={{ marginTop: 8 }}>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="features">
        <div className="tag">CAPABILITIES</div>
        <h2>Features</h2>
        <div className="grid">
          {FEATURES.map((f, i) => (
            <div className="card" key={f}><div className="tag">0{i + 1}</div><p style={{ color: "var(--text)" }}>{f}</p></div>
          ))}
        </div>
      </section>

      <section id="specs">
        <div className="tag">PRODUCT_INTEL</div>
        <h2>Specifications</h2>
        <div className="card">
          {SPECS.map(([k, v]) => (
            <div className="row" key={k}><span className="tag">{k}</span><span>{v}</span></div>
          ))}
        </div>
        <p>Mounts onto suitable structure, including truck fender wells and trailer wheel wells.</p>
      </section>

      <section id="contact">
        <div className="tag">COMMS</div>
        <h2>Contact</h2>
        <p>SECURE Cargo Control, a SECURE Tool Company business. Contact details coming soon.</p>
      </section>

      <footer>SECURE TOOL COMPANY // TUCSON, AZ</footer>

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
