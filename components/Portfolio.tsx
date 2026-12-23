'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import * as d from '@/lib/data'

type Lang = 'id' | 'en'
type T = (v: d.L) => string

const foto = (n: string) => `/galeri/${n}.jpg`
const tunda = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

const Kepingan = ({ className }: { className: string }) => (
  <svg className={`keping ${className}`} viewBox="0 0 100 100" aria-hidden="true">
    {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="50" cy="27" rx="17" ry="24" transform={`rotate(${r} 50 50)`} />)}
    <circle cx="50" cy="50" r="12" />
  </svg>
)

function Huruf({ teks }: { teks: string }) {
  let n = 0
  return (
    <>
      {teks.split(' ').map((w, wi) => (
        <span key={wi} className="kata" aria-hidden="true">
          {Array.from(w).map((c, i) => <span key={i} className="h" style={{ '--i': n++ } as CSSProperties}><i>{c}</i></span>)}{' '}
        </span>
      ))}
    </>
  )
}

const Panah = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

const Gedung = () => (
  <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M4 21V6l8-3 8 3v15M9 21v-4h6v4M8 9h2m4 0h2M8 13h2m4 0h2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

function Judul({ children, pil }: { children: ReactNode; pil: ReactNode }) {
  return (
    <div className="pembatas">
      <h2 className="raksasa pecah tilt mh" aria-label={String(children)}><Huruf teks={String(children)} /></h2>
      <div className="pil-baris muncul" style={tunda(500)}>{pil}</div>
    </div>
  )
}

function Kartu({ it, t, label, balik, kontribusi }: { it: d.Item; t: T; label: string; balik: boolean; kontribusi?: d.L }) {
  return (
    <article className={`slide-isi ${balik ? 'balik' : ''} ${it.photos.length === 0 ? 'tanpa-foto' : ''}`}>
      <div className="kolom-teks">
        <p className="pil-label muncul">{label}</p>
        <div className={`kartu-taupe muncul ${balik ? 'dr-kanan' : 'dr-kiri'}`} style={tunda(80)}>
          <span className="logo-kotak" role="img" aria-label={t(d.ui.roleIcon)}><Gedung /></span>
          <div>
            {it.tag && <small>{t(it.tag)}</small>}
            <h3 className={t(it.role).length > 42 ? 'panjang' : ''}>{t(it.role)}</h3>
            <p>{it.org}</p>
            <p className="meta">{it.meta}</p>
          </div>
        </div>
        {it.points.length > 0 && <div className={`kartu-krem muncul ${balik ? 'dr-kanan' : 'dr-kiri'}`} style={tunda(200)}>
          <b>{t(kontribusi ?? d.ui.contrib)}</b>
          <ul>{it.points.map((p, i) => <li key={i} style={{ '--i': i } as CSSProperties}>{t(p)}</li>)}</ul>
          {it.subs?.map((s) => (
            <div className="sub" key={s.role.id}>
              <b>{t(s.role)}</b>
              <ul>{s.points.map((p, i) => <li key={i} style={{ '--i': i } as CSSProperties}>{t(p)}</li>)}</ul>
            </div>
          ))}
        </div>}
      </div>
      {it.photos.length > 0 && (
        <div className={`kolase kol ${it.photos.length === 1 ? 'solo' : it.photos.length === 2 ? 'duo' : ''}`}>
          {it.photos.map((f, i) => (
            <img key={f} className={i === 0 ? 'k-besar' : `k-kecil ${i === 1 ? 'a' : 'b'}`} src={foto(f)} alt="" loading="lazy" />
          ))}
        </div>
      )}
    </article>
  )
}

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>('id')
  const [aktif, setAktif] = useState('beranda')
  const [buka, setBuka] = useState(false)
  const [siap, setSiap] = useState(false)
  const akar = useRef<HTMLElement>(null)
  const t: T = (v) => v[lang]

  useEffect(() => {
    const simpan = localStorage.getItem('bahasa-beatrice')
    if (simpan === 'en' || simpan === 'id') setLang(simpan)
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'en' || q === 'id') setLang(q)
  }, [])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { const r = requestAnimationFrame(() => requestAnimationFrame(() => setSiap(true))); return () => cancelAnimationFrame(r) }, [])
  const ganti = (b: Lang) => { setLang(b); localStorage.setItem('bahasa-beatrice', b) }

  // muncul saat terlihat + menu aktif
  useEffect(() => {
    const el = akar.current
    if (!el) return
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('masuk'); io.unobserve(e.target) } }), { threshold: 0.12 })
    el.querySelectorAll('.muncul, .mh, .kol').forEach((n) => io.observe(n))
    const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setAktif(e.target.id) }), { rootMargin: '-45% 0px -50% 0px' })
    el.querySelectorAll('section[id]').forEach((n) => io2.observe(n))
    return () => { io.disconnect(); io2.disconnect() }
  }, [])

  // judul raksasa miring 3D mengikuti gulir + paralaks pointer di sampul
  useEffect(() => {
    const el = akar.current
    if (!el) return
    const reduce = false // animasi selalu tampil di semua perangkat (permintaan pemilik)
    let raf = 0
    const hitung = () => {
      raf = 0
      const vh = window.innerHeight
      el.querySelectorAll<HTMLElement>('.slide').forEach((n) => {
        const rk = n.getBoundingClientRect()
        n.style.setProperty('--out', reduce ? '0' : Math.min(1, Math.max(0, -rk.top / vh)).toFixed(3))
        // pudar isi hanya saat ujung bawah bagian keluar layar (bagian panjang tidak redup di tengah)
        n.style.setProperty('--fade', reduce ? '0' : Math.min(1, Math.max(0, (vh - rk.bottom) / vh)).toFixed(3))
      })
      el.querySelectorAll<HTMLElement>('.kol, .keping, .edu-besar, .potret-2').forEach((n) => {
        const r = n.getBoundingClientRect()
        n.style.setProperty('--py', reduce ? '0px' : `${((r.top + r.height / 2 - vh / 2) * -0.07).toFixed(1)}px`)
      })
      el.querySelectorAll<HTMLElement>('.tilt').forEach((n) => {
        const r = n.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, 1 - (r.top + r.height / 2 - vh * 0.5) / (vh * 0.55)))
        n.style.setProperty('--p', reduce ? '1' : p.toFixed(3))
      })
    }
    const minta = () => { if (!raf) raf = requestAnimationFrame(hitung) }
    hitung()
    window.addEventListener('scroll', minta, { passive: true })
    window.addEventListener('resize', minta)
    const sampul = el.querySelector<HTMLElement>('.sampul')
    const gerak = (e: PointerEvent) => {
      if (!sampul || reduce) return
      const r = sampul.getBoundingClientRect()
      sampul.style.setProperty('--mx', (((e.clientX - r.left) / r.width) - 0.5).toFixed(3))
      sampul.style.setProperty('--my', (((e.clientY - r.top) / r.height) - 0.5).toFixed(3))
    }
    const miring = (e: PointerEvent) => {
      const n = (e.target as HTMLElement).closest<HTMLElement>('.miring')
      if (!n || reduce) return
      const r = n.getBoundingClientRect()
      n.style.setProperty('--ry', `${(((e.clientX - r.left) / r.width) - 0.5) * 14}deg`)
      n.style.setProperty('--rx', `${(((e.clientY - r.top) / r.height) - 0.5) * -12}deg`)
    }
    const lepas = (e: PointerEvent) => { const n = (e.target as HTMLElement).closest<HTMLElement>('.miring'); if (n) { n.style.setProperty('--ry', '0deg'); n.style.setProperty('--rx', '0deg') } }
    el.addEventListener('pointermove', miring)
    el.addEventListener('pointerout', lepas)
    sampul?.addEventListener('pointermove', gerak)
    return () => { window.removeEventListener('scroll', minta); window.removeEventListener('resize', minta); sampul?.removeEventListener('pointermove', gerak); el.removeEventListener('pointermove', miring); el.removeEventListener('pointerout', lepas); cancelAnimationFrame(raf) }
  }, [])

  const ke = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const unduh = (href: string, nama: string) => { const a = document.createElement('a'); a.href = href; a.download = nama; document.body.appendChild(a); a.click(); a.remove() }
  const berkasPdf = `${d.profile.pdfFile}_${lang.toUpperCase()}.pdf`
  const unduhCv = () => unduh(d.profile.cv, 'CV_Beatrice_Florensia_Layen.pdf')
  const unduhPdf = () => unduh(berkasPdf, `Portofolio_Beatrice_Florensia_Layen_${lang.toUpperCase()}.pdf`)

  return (
    <main ref={akar}>
      <nav className="menu" aria-label="Navigasi">
        <span className="menu-nama">{d.profile.short}</span>
        <div className={`menu-tautan ${buka ? 'buka' : ''}`}>
          {d.ui.nav.map(([id, v]) => (
            <a key={id} href={`#${id}`} className={aktif === id ? 'aktif' : ''} onClick={(e) => { e.preventDefault(); setBuka(false); ke(id) }}>{t(v)}</a>
          ))}
          <a href={d.profile.cv} download="CV_Beatrice_Florensia_Layen.pdf" className="tautan-cv">{t(d.ui.cv)}</a>
          <a href={berkasPdf} download={`Portofolio_Beatrice_Florensia_Layen_${lang.toUpperCase()}.pdf`} className="tautan-cv">{t(d.ui.pdf)}</a>
        </div>
        <div className="menu-alat">
          <button type="button" className="tombol-menu" aria-expanded={buka} onClick={() => setBuka(!buka)}>Menu</button>
          <button type="button" className={lang === 'id' ? 'on' : ''} onClick={() => ganti('id')} aria-pressed={lang === 'id'}>ID</button>
          <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => ganti('en')} aria-pressed={lang === 'en'}>EN</button>
          <button type="button" className="pdf cv" onClick={unduhCv}>{t(d.ui.cv)}</button>
          <button type="button" className="pdf" onClick={unduhPdf}>{t(d.ui.pdf)}</button>
        </div>
      </nav>

      {/* 1. SAMPUL */}
      <section id="beranda" className={`slide sampul ${siap ? 'siap' : ''} ${d.profile.potret ? '' : 'tanpa-potret'}`}>
        <Kepingan className="p1" />
        <Kepingan className="p2" />
        <p className="sudut kiri">{t(d.ui.coverLabel)} {d.profile.year}</p>
        <p className="sudut kanan">{t(d.profile.degree)}</p>
        <h1 className="raksasa pecah sampul-judul" aria-label={t(d.ui.cover)}><Huruf teks={t(d.ui.cover)} /></h1>
        {d.profile.potret
          ? <img className="potret" src={`/galeri/${d.profile.potret}`} alt={`Foto ${d.profile.name}`} />
          : <p className="sampul-nama">{d.profile.name}<span>{t(d.profile.affiliation)}</span></p>}
        <div className="sampul-pil">
          <span className="pil taupe">{d.profile.name}</span>
          <a className="pil krem" href="#kemampuan" onClick={(e) => { e.preventDefault(); ke('kemampuan') }}>{t(d.ui.start)} <Panah /></a>
        </div>
      </section>

      {/* 2. KEMAMPUAN */}
      <section id="kemampuan" className="slide">
        <Kepingan className="p3" />
        <div className={`isi kemampuan ${d.profile.potret2 ? '' : 'tanpa-potret'}`}>
          {d.profile.potret2 && <img className="potret-2 muncul dr-kiri" src={`/galeri/${d.profile.potret2}`} alt="" loading="lazy" />}
          <div className="kanan-blok">
            <h2 className="muncul">{t(d.ui.skillsTitle)}</h2>
            <div className="kartu-krem ringkas muncul" style={tunda(40)}><span className="pil-kepala">{t(d.ui.summary)}</span><p>{t(d.summary)}</p></div>
            <div className="dua muncul" style={tunda(80)}>
              <div className="kartu-krem kecil muncul"><span className="pil-kepala">{t(d.ui.soft)}</span><ul>{d.soft.map((s, i) => <li key={i} style={{ '--i': i } as CSSProperties}>{t(s)}</li>)}</ul></div>
              <div className="kartu-krem kecil muncul"><span className="pil-kepala">{t(d.ui.hard)}</span><ul>{d.hard.map((s, i) => <li key={i} style={{ '--i': i } as CSSProperties}>{t(s)}</li>)}</ul></div>
            </div>
            {d.languages.length > 0 && (
              <div className="kartu-krem bahasa muncul" style={tunda(160)}>
                <span className="pil-kepala">{t(d.ui.langs)}</span>
                <p>{d.languages.map((x, i) => <span key={i} className="chip" style={{ '--i': i } as CSSProperties}>{t(x)}</span>)}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. PENDIDIKAN */}
      <section id="pendidikan" className="slide">
        <Judul pil={<><span className="pil taupe">{d.profile.name}</span><span className="pil krem">{t(d.ui.eduRange)}</span></>}>{t(d.ui.eduTitle)}</Judul>
        <div className="isi pendidikan">
          {d.education.map((e, i) => (
            <div key={e.campus} className={`kartu-krem edu-kartu muncul ${i === 0 ? 'dr-kiri' : 'dr-kanan'}`} style={tunda(100 + i * 120)}>
              <p className="meta">{e.period} </p>
              <h3 className="edu-judul">{t(e.title)}</h3>
              <p className="edu-kampus">{e.campus}</p>
              {e.gpa && <p className="edu-ipk"><span>{t(d.ui.gpa)}</span> {e.gpa}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* 4. PENGALAMAN */}
      <section id="pengalaman" className="slide">
        {d.experience.map((it, i) => (
          <div key={it.org} className="halaman">
            {i === 0 && <Judul pil={<><span className="pil taupe">{d.profile.name}</span><span className="pil krem">{t(d.ui.start)} <Panah /></span></>}>{t(d.ui.expTitle)}</Judul>}
            <div className="isi"><Kartu it={it} t={t} label={t(d.ui.expLabel)} balik={i % 2 === 1} /></div>
          </div>
        ))}
      </section>

      {/* 5. ORGANISASI */}
      <section id="organisasi" className="slide">
        <Kepingan className="p4" />
        {d.organization.map((it, i) => (
          <div key={it.org + i} className="halaman">
            {i === 0 && <Judul pil={<><span className="pil taupe">{d.profile.name}</span><span className="pil krem">{t(d.ui.start)} <Panah /></span></>}>{t(d.ui.orgTitle)}</Judul>}
            <div className="isi"><Kartu it={it} t={t} label={t(d.ui.orgLabel)} balik={i % 2 === 1} /></div>
          </div>
        ))}
      </section>

      {/* 6. SERTIFIKASI */}
      <section id="sertifikasi" className="slide">
        {d.certifications.map((it, i) => (
          <div key={it.role.id} className="halaman">
            {i === 0 && <Judul pil={<><span className="pil taupe">{d.profile.name}</span><span className="pil krem">{t(d.ui.start)} <Panah /></span></>}>{t(d.ui.certTitle)}</Judul>}
            <div className="isi"><Kartu it={it} t={t} label={t(d.ui.certLabel)} balik={i % 2 === 1} kontribusi={d.ui.certContrib} /></div>
          </div>
        ))}
        <div className="isi prestasi galeri-sertifikat">
          {d.certificates.map((a, i) => (
            <figure key={a.img} className="sertifikat muncul miring" style={tunda((i % 3) * 140)}>
              <img src={foto(a.img)} alt={t(a.title)} loading="lazy" />
              <figcaption><b>{t(a.title)}</b><span>{a.by} | {a.year}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 7. KONTAK + TERIMA KASIH */}
      <section id="kontak" className="slide">
        <Kepingan className="p5" />
        <div className="isi kontak">
          <p className="pil-label muncul">{d.profile.name} | {d.profile.year}</p>
          <div className="kartu-krem kontak-kartu muncul" style={tunda(80)}>
            <h2>{t(d.ui.contactTitle)}</h2>
            <ul>
              <li><img src="/ikon/whatsapp.svg" alt="WhatsApp" /><a href={`https://wa.me/${d.profile.phoneLink}`}>{d.profile.phone}</a></li>
              <li><img src="/ikon/gmail.svg" alt="Gmail" /><a href={`mailto:${d.profile.email}`}>{d.profile.email}</a></li>
              <li><img src="/ikon/linkedin.svg" alt="LinkedIn" /><a href={d.profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="pembatas akhir">
          <h2 className="raksasa pecah tilt mh" aria-label={t(d.ui.thanks)}><Huruf teks={t(d.ui.thanks)} /></h2>
          <p className="catatan">{t(d.ui.thanksNote)}</p>
        </div>
        <footer className="kaki">{d.profile.name} | {d.profile.city} | {d.profile.year}</footer>
      </section>
    </main>
  )
}
