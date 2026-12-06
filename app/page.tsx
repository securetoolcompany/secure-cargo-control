"use client";
import { useState } from "react";
import { PRODUCTS, money } from "@/lib/products";

type Cart = Record<string, number>;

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

  const add = (id: string) => { setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 })); setOpen(true); };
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
        <strong>Secure Cargo Control</strong>
        <button className="ghost" onClick={() => { setOpen(true); setStep("cart"); }}>Cart ({count})</button>
      </div>

      <section id="hero">
        <h1>Secure Cargo Control</h1>
        <p>Placeholder tagline: protect, track, and verify every load.</p>
        <a href="#products"><button>Shop now</button></a>
      </section>

      <section id="features">
        <h2>Features</h2>
        <div className="grid">
          {["Feature one", "Feature two", "Feature three"].map((f) => (
            <div className="card" key={f}><h3>{f}</h3><p>Placeholder copy.</p></div>
          ))}
        </div>
      </section>

      <section id="products">
        <h2>Products</h2>
        <div className="grid">
          {PRODUCTS.map((p) => (
            <div className="card" key={p.id}>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <p><strong>{money(p.priceCents)}</strong></p>
              <button onClick={() => add(p.id)}>Add to cart</button>
            </div>
          ))}
        </div>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Placeholder contact info.</p>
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
