export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="bg-black/40 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl">
        <h1 className="text-4xl font-bold mb-4 text-emerald-400">Contact Us</h1>
        <p className="text-zinc-300 mb-8 font-medium">Have a question or want to list your turf? Get in touch with us.</p>
        
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-1 text-zinc-200">Name</label>
              <input type="text" className="w-full bg-black/50 border border-white/10 text-white rounded-lg px-4 py-3 outline-none focus:border-emerald-500 transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-zinc-200">Email</label>
              <input type="email" className="w-full bg-black/50 border border-white/10 text-white rounded-lg px-4 py-3 outline-none focus:border-emerald-500 transition-colors" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Subject</label>
            <input type="text" className="w-full bg-black/50 border border-white/10 text-white rounded-lg px-4 py-3 outline-none focus:border-emerald-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-zinc-200">Message</label>
            <textarea rows={5} className="w-full bg-black/50 border border-white/10 text-white rounded-lg px-4 py-3 outline-none focus:border-emerald-500 transition-colors"></textarea>
          </div>
          <button className="bg-emerald-500 text-black px-8 py-3 rounded-xl font-bold hover:bg-emerald-400 transition-transform hover:scale-105 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
