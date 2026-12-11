"use client";
import { useState } from "react";
import { PRODUCTS, money, IMG_TUBE_TOP_2, IMG_STAKE_POCKET_2 } from "@/lib/products";
import { GALLERY } from "@/lib/gallery";

type Cart = Record<string, number>;

const PROBLEMS = [
  { text: "D-rings in the wrong place for this load?", img: IMG_TUBE_TOP_2, alt: "AnyMount tube top winch clamped on a trailer rail" },
  { text: "More than one trailer that needs anchor points?", img: IMG_STAKE_POCKET_2, alt: "AnyMount stake pocket winch on a trailer" },
];

const USE_CASES = ["Utility trailers", "Gooseneck trailers", "Work truck flatbeds", "Pickup truck racks", "Scaffolding", "And more"];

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
          <a href="#why">Why AnyMount</a>
          <a href="#products">Products</a>
          <a href="#in-use">In Use</a>
          <a href="#specs">Specs</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="ghost" onClick={() => { setOpen(true); setStep("cart"); }}>Cart [{count}]</button>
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
              <img className="photo" src={p.img} alt={p.alt} referrerPolicy="no-referrer" style={{ background: "#fff", objectFit: "contain" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <p style={{ color: "var(--text)", marginBottom: 0 }}>{p.text}</p>
            </div>
          ))}
        </div>
        <p>Once a D-ring or winch is welded on, it stays put and you can&apos;t optimize for the next load. AnyMount lets you reposition your anchor point for every haul.</p>
        <div className="tag" style={{ marginTop: 24 }}>WORKS_ON</div>
        <div className="grid" style={{ marginTop: 12 }}>
          {USE_CASES.map((u) => (<div className="card" key={u}><strong>{u}</strong></div>))}
        </div>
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
          {PRODUCTS.map((p) => (
            <div className="row" key={p.sku}><span className="tag">{p.sku}</span><span>UPC {p.upc}</span></div>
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
