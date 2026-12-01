'use client';

import { useState } from 'react';

type Menu = {
  name: string;
  desc: string;
  price: number;
  tag: string;
};

const menus: Menu[] = [
  { name: 'Espresso Senja', desc: 'Shot pekat dari biji Gayo medium roast.', price: 18000, tag: 'Hot' },
  { name: 'Manual Brew V60', desc: 'Single origin Toraja, floral dan bright.', price: 28000, tag: 'Brew' },
  { name: 'Kopi Susu Gula Aren', desc: 'Signature kedai, susu segar dan gula aren cair.', price: 26000, tag: 'Favorit' },
  { name: 'Cold Brew 12 Jam', desc: 'Ekstraksi dingin, rendah asam, sangat smooth.', price: 30000, tag: 'Dingin' },
];

const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID');

export default function Home() {
  const [cart, setCart] = useState<Record<string, number>>({});

  const add = (name: string) => setCart((c) => ({ ...c, [name]: (c[name] || 0) + 1 }));
  const remove = (name: string) =>
    setCart((c) => {
      const next = { ...c };
      const qty = (next[name] || 0) - 1;
      if (qty <= 0) delete next[name];
      else next[name] = qty;
      return next;
    });

  const items = Object.entries(cart);
  const total = items.reduce((sum, [name, qty]) => {
    const item = menus.find((m) => m.name === name);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  return (
    <div className="page">
      <header className="nav">
        <div className="brand">
          <span className="dot" />
          Kopi Senja
        </div>
        <nav className="links">
          <a href="#menu">Menu</a>
          <a href="#tentang">Tentang</a>
          <a href="#lokasi">Lokasi</a>
        </nav>
        <div className="cart-pill">{items.reduce((s, [, q]) => s + q, 0)} item</div>
      </header>

      <section className="hero">
        <h1>
          Secangkir kopi,
          <br />
          <em>sepotong senja.</em>
        </h1>
        <p>
          Biji kopi nusantara pilihan, diseduh tangan oleh barista kami setiap hari.
          Datang, duduk, dan biarkan aromanya bekerja.
        </p>
        <div className="cta">
          <a className="btn" href="#menu">
            Lihat Menu
          </a>
          <a className="btn ghost" href="#lokasi">
            Kunjungi Kami
          </a>
        </div>
        <dl className="stats">
          <div>
            <dt>4.9</dt>
            <dd>Rating pelanggan</dd>
          </div>
          <div>
            <dt>12</dt>
            <dd>Single origin</dd>
          </div>
          <div>
            <dt>07–23</dt>
            <dd>Buka tiap hari</dd>
          </div>
        </dl>
      </section>

      <section id="menu" className="section">
        <h2>Menu andalan</h2>
        <div className="grid">
          {menus.map((m) => (
            <article key={m.name} className="card">
              <div className="card-top">
                <h3>{m.name}</h3>
                <span className="tag">{m.tag}</span>
              </div>
              <p>{m.desc}</p>
              <div className="row">
                <strong>{rupiah(m.price)}</strong>
                <div className="qty">
                  {cart[m.name] ? (
                    <>
                      <button onClick={() => remove(m.name)} aria-label={`Kurangi ${m.name}`}>
                        −
                      </button>
                      <span>{cart[m.name]}</span>
                      <button onClick={() => add(m.name)} aria-label={`Tambah ${m.name}`}>
                        +
                      </button>
                    </>
                  ) : (
                    <button className="btn small" onClick={() => add(m.name)}>
                      Tambah
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart">
          <h3>Pesanan kamu</h3>
          {items.length === 0 ? (
            <p className="muted">Belum ada pesanan. Pilih menu di atas.</p>
          ) : (
            <ul>
              {items.map(([name, qty]) => (
                <li key={name}>
                  <span>
                    {name} <small className="muted">x{qty}</small>
                  </span>
                  <span>{rupiah((menus.find((m) => m.name === name)?.price || 0) * qty)}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="total">
            <span>Total</span>
            <strong>{rupiah(total)}</strong>
          </div>
          <button className="btn wide" onClick={() => setCart({})} disabled={items.length === 0}>
            Kosongkan
          </button>
        </aside>
      </section>

      <section id="tentang" className="section split">
        <div>
          <h2>Tentang kedai</h2>
          <p>
            Kopi Senja dimulai dari satu mesin espresso bekas dan obsesi pada seduhan yang jujur.
            Kami menyangrai sendiri dalam batch kecil, mencatat setiap profil, dan menyajikannya
            tanpa gula berlebih — supaya karakter bijinya yang bicara.
          </p>
        </div>
        <ul className="features">
          <li>Sangrai sendiri tiap minggu</li>
          <li>Biji dari petani Gayo, Toraja, Kintamani</li>
          <li>Wifi cepat &amp; colokan di setiap meja</li>
          <li>Area outdoor ramah hewan</li>
        </ul>
      </section>

      <section id="lokasi" className="section">
        <h2>Lokasi</h2>
        <div className="glass">
          <iframe
            width="100%"
            height="250"
            style={{ border: 0, borderRadius: 12 }}
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3965.805865011247!2x!3f!4f!5i0!6i10!2m3!1e1!2e1!3e4!4v..."
          ></iframe>
          <address>
            Jl. Melati No. 18, Yogyakarta<br />
            Setiap hari 07.00 – 23.00
          </address>
        </div>
      </section>

      <footer id="lokasi" className="footer">
        <div>
          <h2>Kunjungi kami</h2>
          <p>Jl. Melati No. 18, Yogyakarta</p>
          <p>Setiap hari 07.00 – 23.00</p>
        </div>
        <div className="social">
          <a href="#menu">Instagram</a>
          <a href="#menu">GoFood</a>
          <a href="#menu">WhatsApp</a>
        </div>
        <p className="muted small-text">© {new Date().getFullYear()} Kopi Senja</p>
      </footer>
    </div>
  );
}