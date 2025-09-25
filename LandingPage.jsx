import React from 'react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900 antialiased">
      {/* HEADER */}
      <header className="max-w-4xl mx-auto px-6 py-6 flex items-center gap-3">
        <img src="/logo-newport.png" alt="Newport Independent Living" className="w-14 h-14 object-contain" />
        <div>
          <h1 className="text-xl font-semibold">Newport Independent Living</h1>
          <p className="text-sm text-slate-500">Safe. Stable. Independent.</p>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-4">About Us</h2>
        <p className="text-slate-600">At Newport Independent Living, we provide safe, stable, and affordable housing for individuals seeking a fresh start. We maintain a safe, drug- and alcohol-free living environment, designed as a co-living community with shared rooms where residents can thrive together.</p>
      </section>

      {/* INTAKE FORM */}
      <section id="intake" className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-4">Resident Intake Form</h2>
        <form action="https://formspree.io/f/xkgqgooo" method="POST" className="space-y-4 bg-white p-6 rounded-xl shadow">
          <div>
            <label className="block text-sm font-medium text-slate-700">Full Name</label>
            <input type="text" name="name" required className="mt-1 w-full rounded-lg border border-slate-300 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Age</label>
            <input type="number" name="age" className="mt-1 w-full rounded-lg border border-slate-300 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Contact Information</label>
            <input type="text" name="contact" required className="mt-1 w-full rounded-lg border border-slate-300 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">How much will you be able to pay?</label>
            <input type="text" name="payment" className="mt-1 w-full rounded-lg border border-slate-300 p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Do you have any mental health diagnoses?</label>
            <textarea name="mental_health" className="mt-1 w-full rounded-lg border border-slate-300 p-2"></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Are you independent or do you need assistance?</label>
            <select name="independence" className="mt-1 w-full rounded-lg border border-slate-300 p-2">
              <option value="Independent">Independent</option>
              <option value="Needs Assistance">Needs Assistance</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Are you open to a shared living space?</label>
            <select name="shared" className="mt-1 w-full rounded-lg border border-slate-300 p-2">
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
          <button type="submit" className="px-5 py-3 bg-pink-600 text-white rounded-lg shadow hover:bg-pink-700">Submit</button>
        </form>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <p className="text-slate-600 mb-2">Email: <a href="mailto:newportindependentliving@gmail.com" className="underline">newportindependentliving@gmail.com</a></p>
        <p className="text-slate-600">Phone: <a href="tel:+15551234567" className="underline">(555) 123-4567</a></p>
      </section>

      {/* FOOTER */}
      <footer className="mt-12 border-t border-slate-100 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-6 text-sm text-slate-600">
          © {new Date().getFullYear()} Newport Independent Living — All rights reserved.
        </div>
      </footer>
    </div>
  )
}
