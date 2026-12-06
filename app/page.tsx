"use client";
import { useState } from "react";
import { PRODUCTS, money } from "@/lib/products";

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
  ["Winch rating", "22,000 lbs"],
  ["Strap WLL", "Most 2\" straps are limited to 3,333 lbs"],
  ["Strap width", "2 inches"],
  ["Swivel", "360 degrees"],
  ["Finish", "Black powder coat"],
  ["Vibration test", "6 hours (double the DOT requirement)"],
  ["Mount options", "Tube Top, Stake Pocket"],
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
        <strong>SECURE Cargo Control</strong>
        <button className="ghost" onClick={() => { setOpen(true); setStep("cart"); }}>Cart ({count})</button>
      </div>

      <section id="hero">
        <h1>AnyMount Swivel Winch</h1>
        <p>Put a tie-down exactly where your load needs it. A clamp-on strap winch for trailers, pickups, and any surface without a permanent anchor point.</p>
        <a href="#products"><button>Shop AnyMount</button></a>
      </section>

      <section id="products">
        <h2>Choose your mount</h2>
        <div className="grid">
          {PRODUCTS.map((p) => (
            <div className="card" key={p.id}>
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={p.name} referrerPolicy="no-referrer" style={{ width: "100%", borderRadius: 8, background: "#fff", objectFit: "contain", aspectRatio: "1/1" }} />
              ) : (
                <div style={{ width: "100%", aspectRatio: "1/1", borderRadius: 8, background: "#1b2742", display: "grid", placeItems: "center" }}>Photo coming soon</div>
              )}
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <p><strong>{money(p.priceCents)}</strong></p>
              <button onClick={() => add(p.id)}>Add to cart</button>
            </div>
          ))}
        </div>
      </section>

      <section id="features">
        <h2>Features</h2>
        <div className="grid">
          {FEATURES.map((f) => (
            <div className="card" key={f}><p>{f}</p></div>
          ))}
        </div>
      </section>

      <section id="specs">
        <h2>Specifications</h2>
        <div className="card">
          {SPECS.map(([k, v]) => (
            <div className="row" key={k}><strong>{k}</strong><span>{v}</span></div>
          ))}
        </div>
        <p>Mounts onto suitable structure, including truck fender wells and trailer wheel wells.</p>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>SECURE Cargo Control, a Secure Tool company. Contact details coming soon.</p>
      </section>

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
            <button disabled={busy || !name || !email} onClick={pay}>{busy ? "Processing..." : `Pay ${money(total)}`}</button>
            <button className="ghost" onClick={() => setStep("cart")}>Back</button>
          </>)}

          {step === "done" && <p>Order received (stub). Payment is not wired yet.</p>}
        </aside>
      )}
    </main>
  );
}
