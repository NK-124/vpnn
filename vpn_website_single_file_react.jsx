import React from 'react'
import { motion } from 'framer-motion'

// Single-file React component for a VPN marketing/landing site
// Tailwind classes are used (no imports required here).
// This component is ready to drop into a project that supports Tailwind + React.

export default function VPNLanding() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 antialiased">
      {/* NAV */}
      <header className="max-w-7xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-teal-400 rounded-2xl flex items-center justify-center shadow"> 
            <span className="font-bold text-white">VPN</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold">ShieldNet</h1>
            <p className="text-xs text-slate-500 -mt-1">Fast. Private. Global.</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a className="hover:underline" href="#features">Features</a>
          <a className="hover:underline" href="#pricing">Pricing</a>
          <a className="hover:underline" href="#faq">FAQ</a>
          <a className="hover:underline" href="#contact">Contact</a>
          <button className="ml-4 px-4 py-2 rounded-2xl bg-indigo-600 text-white shadow">Sign up</button>
        </nav>

        <div className="md:hidden"> 
          <button className="p-2 rounded-lg bg-white shadow">☰</button>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl md:text-5xl font-extrabold leading-tight"
          >
            Browse privately. Connect globally.
          </motion.h2>
          <p className="mt-4 text-slate-600 max-w-xl">
            ShieldNet protects your online activity with lightning-fast servers in 80+ countries, top-tier encryption, and a strict no-logs policy. Works on Windows, macOS, iOS, Android, and routers.
          </p>

          <div className="mt-6 flex gap-4">
            <a href="#pricing" className="px-5 py-3 rounded-2xl bg-indigo-600 text-white font-medium shadow">Get started — 7‑day trial</a>
            <a href="#features" className="px-5 py-3 rounded-2xl bg-white border text-slate-700">Explore features</a>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-600">
            <li>256-bit AES encryption</li>
            <li>Kill switch</li>
            <li>No logs</li>
            <li>1‑click connect</li>
          </ul>

          <div className="mt-8 flex items-center gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center">★</div>
              <div>
                <div className="font-semibold">4.8/5</div>
                <div>From 12k reviews</div>
              </div>
            </div>

            <div className="h-6 border-l" />

            <div>
              <div className="font-medium">Servers</div>
              <div className="text-slate-500">80+ countries</div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-2xl shadow-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500">Connected to</div>
              <div className="font-semibold">New York — ShieldNet Server</div>
            </div>
            <div className="text-sm text-slate-500">Latency 34ms</div>
          </div>

          <div className="mt-6 flex items-center justify-center">
            <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-indigo-500 to-teal-400 flex items-center justify-center text-white text-2xl font-bold shadow-2xl">ON</div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-600">
            <div className="p-3 bg-gray-50 rounded-lg">Protocol: WireGuard</div>
            <div className="p-3 bg-gray-50 rounded-lg">Auto-reconnect</div>
            <div className="p-3 bg-gray-50 rounded-lg">Split tunneling</div>
            <div className="p-3 bg-gray-50 rounded-lg">Multi-hop (beta)</div>
          </div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold">Why ShieldNet?</h3>
        <p className="text-slate-600 mt-2 max-w-2xl">A fast, secure VPN built for privacy-minded people who also want simplicity — no configuration required.</p>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <FeatureCard title="Rock-solid privacy" desc="No activity logs, no connection logs. We keep your browsing private." />
          <FeatureCard title="Blazing speeds" desc="Optimized WireGuard and global edge servers to reduce latency and throttling." />
          <FeatureCard title="Easy apps" desc="Simple apps for every device with one account and up to 10 simultaneous connections." />
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-12 bg-white rounded-2xl shadow mt-6">
        <h3 className="text-2xl font-semibold">Pricing</h3>
        <p className="text-slate-600 mt-1">Pick a plan — all plans include the 7-day trial and a 30-day money-back guarantee.</p>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <PriceCard name="Monthly" price="$9.99/mo" perks={["Unlimited data","1 device"]} highlight={false} />
          <PriceCard name="1 Year" price="$59.99/yr" perks={["Unlimited data","5 devices","Save 50%"]} highlight={true} />
          <PriceCard name="Family" price="$99.99/yr" perks={["Unlimited data","10 devices","Priority support"]} highlight={false} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold">FAQs</h3>
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <FaqItem q="Do you keep logs?" a="No. We follow a strict no-logs policy — we do not store activity or connection logs." />
          <FaqItem q="Can I use it on my router?" a="Yes. We provide router guides for common firmware and 1‑click setup files for supported models." />
          <FaqItem q="Which protocols do you support?" a="WireGuard, OpenVPN, and IKEv2 are available." />
          <FaqItem q="How do I claim a refund?" a="Contact support within 30 days and we'll process your refund — no questions asked." />
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="max-w-7xl mx-auto px-6 py-12 border-t bg-gradient-to-b from-transparent to-white">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h4 className="text-xl font-semibold">Get in touch</h4>
            <p className="text-slate-600 mt-2">Support is available 24/7. We typically respond within a few hours.</p>

            <div className="mt-6">
              <div className="text-sm text-slate-500">Email</div>
              <div className="font-medium">support@shieldnet.example</div>
            </div>

            <div className="mt-4">
              <div className="text-sm text-slate-500">Office</div>
              <div className="font-medium">New York, USA</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h5 className="font-semibold">Send a message</h5>
            <form className="mt-4 grid gap-3">
              <input className="p-3 border rounded-lg" placeholder="Your name" />
              <input className="p-3 border rounded-lg" placeholder="Email" />
              <textarea className="p-3 border rounded-lg" placeholder="How can we help?" rows={4} />
              <div className="flex items-center justify-between">
                <div className="text-xs text-slate-500">By submitting you agree to our terms.</div>
                <button type="button" className="px-4 py-2 rounded-2xl bg-indigo-600 text-white">Send</button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-8 text-sm text-slate-500 text-center">© {new Date().getFullYear()} ShieldNet — Privacy first.</div>
      </footer>
    </div>
  )
}

function FeatureCard({ title, desc }:{title:string; desc:string}){
  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gray-50">🔒</div>
      <h4 className="mt-4 font-semibold">{title}</h4>
      <p className="mt-2 text-slate-600 text-sm">{desc}</p>
    </div>
  )
}

function PriceCard({ name, price, perks, highlight }:{name:string; price:string; perks:string[]; highlight:boolean}){
  return (
    <div className={`p-6 rounded-2xl ${highlight ? 'bg-gradient-to-br from-indigo-600 to-teal-400 text-white shadow-xl' : 'bg-white shadow'}`}>
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-sm opacity-80">{name}</div>
          <div className="mt-2 text-2xl font-bold">{price}</div>
        </div>
        <div className="text-xs">{highlight ? 'Popular' : ''}</div>
      </div>

      <ul className={`mt-4 space-y-2 ${highlight ? 'text-white/90' : 'text-slate-600'}`}>
        {perks.map((p,i)=>(<li key={i}>• {p}</li>))}
      </ul>

      <div className="mt-6">
        <button className={`${highlight ? 'bg-white text-indigo-700' : 'bg-indigo-600 text-white'} px-4 py-2 rounded-2xl`}>Choose</button>
      </div>
    </div>
  )
}

function FaqItem({ q, a }:{q:string; a:string}){
  return (
    <details className="p-4 bg-white rounded-lg shadow">
      <summary className="cursor-pointer font-medium">{q}</summary>
      <p className="mt-2 text-slate-600 text-sm">{a}</p>
    </details>
  )
}
