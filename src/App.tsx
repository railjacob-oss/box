import { useState } from 'react';

// ====== DATA ======
const tableOfContents = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'why-small-batch', label: 'Why Small Batch Production?' },
  { id: 'production-workflow', label: 'Production Workflow' },
  { id: 'core-machines', label: 'Core Machines' },
  { id: 'machine-glue', label: '① Simple Glue Machine' },
  { id: 'machine-vgroove', label: '② Box V Grooving Machine' },
  { id: 'machine-corner', label: '③ Easy Corner Taping Machine' },
  { id: 'machine-forming', label: '④ Rigid Box Forming Machine' },
  { id: 'optional-tools', label: 'Optional Box-Making Tools' },
  { id: 'tool-thumb', label: '⤷ Thumb Cutting Machine' },
  { id: 'tool-hotglue', label: '⤷ Mini Handheld Hot Glue Machine' },
  { id: 'tool-magnet', label: '⤷ Magnet Separator' },
  { id: 'tool-cornercutter', label: '⤷ Paper Corner Cutting Machine' },
  { id: 'tool-folding', label: '⤷ Single Folding Cover Machine' },
  { id: 'comparison', label: 'Machine Comparison Table' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Get a Quote' },
];

const faqs = [
  {
    q: 'What is the minimum order quantity for rigid box production with these machines?',
    a: 'These machines are specifically designed for small batch production — you can produce as few as 1 box for prototyping or sample-making, and efficiently handle batches of 50–500 boxes. The semi-automatic nature of these machines allows quick changeover between different box sizes and designs.'
  },
  {
    q: 'How much space do I need to set up a small batch rigid box production line?',
    a: 'A complete small batch production line (glue machine + V grooving machine + corner taping machine + box forming machine) requires approximately 15–25 square meters of floor space. The machines are designed with compact footprints specifically for small workshops and studio environments.'
  },
  {
    q: 'Do I need skilled operators to run these machines?',
    a: 'No. These machines are designed for easy operation with minimal training. Most come with PLC touch panel controls, and Kylin provides comprehensive training programs. A new operator can typically learn to use the machines within 1–2 days.'
  },
  {
    q: 'What materials can these machines process?',
    a: 'The machines handle greyboard (1–5mm thickness), cardboard, MDF board, art paper, specialty wrapping papers, and various laminated materials. The V grooving machine supports board thicknesses from 1–5mm, and the forming machine can handle wrap paper of various weights.'
  },
  {
    q: 'What types of rigid boxes can I produce?',
    a: 'You can produce a wide range: luxury gift boxes, jewelry boxes, cosmetic packaging, electronic product boxes, wine and spirits boxes, phone boxes, tea boxes, shoe boxes, moon cake boxes, book covers, photo albums, and more. The machines support both standard and custom box designs.'
  },
  {
    q: 'What warranty and support is provided?',
    a: 'Kylin provides a 3-year machine quality warranty, free phone technical support, on-site training and installation services, regular maintenance options, and field engineer repair services. Their team of over 10,000 customers in 30+ countries speaks to their reliable after-sales support.'
  },
];

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* ===== STICKY NAV ===== */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="https://kylinmachines.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-bold text-xl text-amber-700 hover:text-amber-800 transition-colors">
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V6h16v12zM6 10h2v2H6zm0 4h8v2H6zm10 0h2v2h-2zm-6-4h8v2h-8z"/></svg>
            Kylin Machines
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#core-machines" className="hover:text-amber-700 transition-colors">Core Machines</a>
            <a href="#optional-tools" className="hover:text-amber-700 transition-colors">Optional Tools</a>
            <a href="#comparison" className="hover:text-amber-700 transition-colors">Comparison</a>
            <a href="#faq" className="hover:text-amber-700 transition-colors">FAQ</a>
            <a href="#contact" className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors">Get a Quote</a>
          </div>
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white px-4 py-3 space-y-2">
            <a href="#core-machines" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-amber-700">Core Machines</a>
            <a href="#optional-tools" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-amber-700">Optional Tools</a>
            <a href="#comparison" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-amber-700">Comparison</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-amber-700">FAQ</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 bg-amber-600 text-white text-center rounded-lg font-semibold">Get a Quote</a>
          </div>
        )}
      </nav>

      {/* ===== HERO ===== */}
      <header className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-amber-900 text-white">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 relative">
          <div className="inline-block bg-amber-600/20 border border-amber-500/30 rounded-full px-4 py-1 text-amber-300 text-sm font-medium mb-6">
            📦 Complete Production Guide 2025
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 max-w-4xl">
            The Ultimate Guide to <span className="text-amber-400">Small Batch Rigid Box Set</span> Production
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mb-8 leading-relaxed">
            Everything you need to know about setting up an efficient, cost-effective rigid box production line for luxury packaging. Discover the essential machines, workflow, and tools for producing premium gift boxes, jewelry boxes, cosmetic packaging, and more — even in small quantities.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#core-machines" className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2">
              Explore Machines <span>→</span>
            </a>
            <a href="#contact" className="border border-white/30 hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Request a Quote
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12 lg:py-16 flex flex-col lg:flex-row gap-10">
        {/* ===== SIDEBAR TOC ===== */}
        <aside className="hidden lg:block lg:w-72 shrink-0">
          <div className="sticky top-24">
            <h3 className="text-sm font-bold uppercase text-gray-500 mb-4 tracking-wider">Table of Contents</h3>
            <nav className="space-y-1 text-sm border-l-2 border-gray-200">
              {tableOfContents.map(item => (
                <a key={item.id} href={`#${item.id}`} className={`block pl-4 py-1.5 hover:text-amber-700 hover:border-l-2 hover:border-amber-700 hover:-ml-[2px] hover:pl-[18px] transition-colors ${item.label.startsWith('⤷') ? 'text-gray-500 text-xs' : 'text-gray-700'}`}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* ===== MAIN CONTENT ===== */}
        <main className="flex-1 min-w-0">
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-500 mb-8 flex items-center gap-2 flex-wrap">
            <a href="https://kylinmachines.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-700">Home</a>
            <span>/</span>
            <a href="https://kylinmachines.com/resources/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-700">Resources</a>
            <span>/</span>
            <span className="text-gray-900 font-medium">Small Batch Rigid Box Production Guide</span>
          </nav>

          {/* ===== INTRODUCTION ===== */}
          <section id="introduction" className="mb-16 scroll-mt-24">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Introduction: Why Rigid Boxes Are the Gold Standard of Premium Packaging</h2>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-4">
              <p>
                In today's competitive marketplace, packaging has evolved far beyond its traditional role as mere product protection. It has become a powerful <strong>brand differentiator</strong>, a storytelling medium, and a crucial touchpoint in the customer journey. <a href="https://refinepackaging.com/blog/rigid-boxes-luxury-packaging/" target="_blank" rel="noopener noreferrer" className="text-amber-700 underline hover:text-amber-800">Rigid boxes</a> — also known as set-up boxes or luxury boxes — represent the pinnacle of packaging quality and are the preferred choice for premium brands across industries.
              </p>
              <p>
                Unlike folding cartons, rigid boxes are made from thick <strong>greyboard (typically 1200–2000 GSM)</strong> that is wrapped with printed paper, specialty materials, or fabric. This construction gives them their distinctive sturdy, non-collapsible structure that immediately communicates quality and luxury to the end consumer.
              </p>
              <p>
                For businesses entering the luxury packaging space — whether you're a <strong>startup brand, boutique manufacturer, print shop, or packaging studio</strong> — setting up a small batch rigid box production line is now more accessible and cost-effective than ever, thanks to compact, semi-automatic machines designed specifically for lower-volume, high-quality production.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: '🎁', label: 'Gift Boxes' },
                { icon: '💍', label: 'Jewelry Boxes' },
                { icon: '💄', label: 'Cosmetic Packaging' },
                { icon: '📱', label: 'Electronics Boxes' },
                { icon: '🍫', label: 'Food & Confectionery' },
                { icon: '🍷', label: 'Wine & Spirits' },
                { icon: '👟', label: 'Shoe Boxes' },
                { icon: '📚', label: 'Book Covers' },
              ].map(item => (
                <div key={item.label} className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-center hover:shadow-md transition-shadow">
                  <span className="text-2xl block mb-1">{item.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ===== WHY SMALL BATCH ===== */}
          <section id="why-small-batch" className="mb-16 scroll-mt-24">
            <h2 className="text-3xl font-bold mb-6">Why Small Batch Rigid Box Production?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'Lower Investment, Faster ROI', desc: 'Semi-automatic machines cost a fraction of fully automated production lines, making rigid box production accessible for startups and small businesses. Most setups pay for themselves within months.', icon: '💰' },
                { title: 'Flexibility & Customization', desc: 'Quick changeover between different box sizes and designs. Perfect for limited-edition collections, seasonal packaging, and bespoke client orders without the need for expensive molds.', icon: '🔧' },
                { title: 'Premium Quality Output', desc: 'These machines deliver the same precision and finish quality as high-end automated lines. PLC controls, pneumatic systems, and brush roller technology ensure consistent, professional results.', icon: '⭐' },
                { title: 'Growing Market Demand', desc: 'The global luxury packaging market is expanding rapidly. Brands increasingly demand small-run premium packaging for VIP kits, influencer boxes, and special editions — a perfect niche for small batch producers.', icon: '📈' },
              ].map(item => (
                <div key={item.title} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                  <span className="text-3xl mb-3 block">{item.icon}</span>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ===== PRODUCTION WORKFLOW ===== */}
          <section id="production-workflow" className="mb-16 scroll-mt-24">
            <h2 className="text-3xl font-bold mb-6">Small Batch Rigid Box Production Workflow</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Understanding the complete production workflow is essential before investing in machinery. Here's the step-by-step process for creating premium rigid boxes:
            </p>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-amber-200 hidden md:block"></div>
              {[
                { step: 1, title: 'Greyboard Preparation & Cutting', desc: 'Cut thick greyboard (1–5mm) to the required dimensions for the box base, lid, and sides.', machine: 'Manual cutting or board slitter' },
                { step: 2, title: 'V-Grooving / Scoring', desc: 'Create precise V-grooves in the greyboard to enable clean, sharp folds at exact angles (90°–120°).', machine: 'Box V Grooving Machine (Ky-800A)', link: '#machine-vgroove' },
                { step: 3, title: 'Wrap Paper Printing & Preparation', desc: 'Print brand artwork on wrap paper, apply lamination or specialty finishes (matte, gloss, foil stamping).', machine: 'Pre-press / printing equipment' },
                { step: 4, title: 'Glue Application', desc: 'Apply adhesive evenly to the wrap paper surface for secure bonding to the greyboard structure.', machine: 'Simple Glue Machine', link: '#machine-glue' },
                { step: 5, title: 'Corner Taping / Reinforcement', desc: 'Apply corner tape to reinforce the box structure and ensure clean, tight corners that won\'t separate.', machine: 'Easy Corner Taping Machine', link: '#machine-corner' },
                { step: 6, title: 'Box Forming & Wrapping', desc: 'Feed the glued wrap paper and greyboard into the forming machine, which automatically folds, wraps, and presses the box into its final shape.', machine: 'Rigid Box Forming Machine (KY-550C)', link: '#machine-forming' },
                { step: 7, title: 'Finishing & Accessories', desc: 'Add optional features: thumb cuts for easy opening, magnetic closures, foam inserts, ribbon ties, or other decorative elements.', machine: 'Various optional tools', link: '#optional-tools' },
              ].map(item => (
                <div key={item.step} className="relative md:pl-16 mb-6">
                  <div className="hidden md:flex absolute left-0 top-1 w-12 h-12 bg-amber-500 text-white rounded-full items-center justify-center font-bold text-lg z-10">
                    {item.step}
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:bg-amber-50/50 transition-colors">
                    <div className="flex items-start gap-3">
                      <span className="md:hidden bg-amber-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm shrink-0">{item.step}</span>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                        <p className="text-gray-600 text-sm mb-2">{item.desc}</p>
                        <div className="text-xs text-amber-700 font-medium">
                          🔧 Equipment: {item.link ? <a href={item.link} className="underline hover:text-amber-800">{item.machine}</a> : item.machine}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ===== CORE MACHINES HEADER ===== */}
          <section id="core-machines" className="mb-12 scroll-mt-24">
            <div className="bg-gradient-to-r from-amber-600 to-amber-800 text-white rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Machines for Small Batch Rigid Box Production</h2>
              <p className="text-amber-100 text-lg max-w-3xl">
                These four essential machines form the backbone of any small batch rigid box production line. Each is designed for easy operation, compact footprint, and premium output quality.
              </p>
            </div>
          </section>

          {/* ===== MACHINE A: SIMPLE GLUE MACHINE ===== */}
          <section id="machine-glue" className="mb-16 scroll-mt-24">
            <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 px-6 py-4 border-b border-gray-200">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Step 1 — Glue Application</span>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">Simple Glue Machine</h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img
                      src="https://kylinmachines.com/wp-content/uploads/2020/12/simple-glue-machine-1024x620.jpg"
                      alt="Simple Glue Machine for rigid box production"
                      className="w-full rounded-xl shadow-md object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-gray-900">Machine Description</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      The Simple Glue Machine is the essential first step in rigid box production. It applies adhesive evenly and consistently to wrap paper, ensuring a perfect bond between the printed wrap and the greyboard structure. Designed for small batch and sample production, this machine delivers reliable, bubble-free gluing with minimal waste.
                    </p>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      Its compact design and straightforward operation make it ideal for workshops, print shops, and packaging studios that need professional-grade glue application without the complexity of large automated systems.
                    </p>
                    <div className="flex flex-wrap gap-3 mb-6">
                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">Even Glue Distribution</span>
                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">Compact Design</span>
                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">Easy Operation</span>
                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">Low Maintenance</span>
                    </div>
                    <a href="https://kylinmachines.com/Machine/simple-glue-machine-3/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-amber-700 font-semibold hover:text-amber-800">
                      View Full Product Details →
                    </a>
                  </div>
                </div>
                {/* Video */}
                <div className="mt-8">
                  <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span className="text-red-500">▶</span> Machine in Action
                  </h4>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-md bg-gray-100">
                    <iframe
                      src="https://www.youtube.com/embed/oXxCvHoDpdg"
                      title="Simple Glue Machine Demo Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== MACHINE B: V GROOVING MACHINE ===== */}
          <section id="machine-vgroove" className="mb-16 scroll-mt-24">
            <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-r from-green-50 to-green-100 px-6 py-4 border-b border-gray-200">
                <span className="text-xs font-bold text-green-600 uppercase tracking-wider">Step 2 — V-Grooving</span>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">Easy Sample Rigid Cover Box V Grooving Machine</h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img
                      src="https://kylinmachines.com/wp-content/uploads/2025/04/Smart-v-groove-machine-with-corner-cutter-1024x821.jpg"
                      alt="Easy Sample Rigid Cover Box V Grooving Machine"
                      className="w-full rounded-xl shadow-md object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-gray-900">Machine Description</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      The Easy Sample Rigid Cover Box V-Grooving Machine is a compact and efficient solution designed for creating precise V-grooves in cardboard and greyboard materials. Perfect for rigid box making, this machine enables clean, accurate folding lines for high-quality packaging production.
                    </p>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      With a maximum groove length of 800mm and the ability to handle board thicknesses from 1–5mm, this versatile machine is ideal for sample making, small batch production, and prototyping. The adjustable slotted angle from 90° to 120° provides flexibility for various box designs and folding requirements.
                    </p>
                    {/* Specs Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                        <thead className="bg-green-50">
                          <tr>
                            <th className="text-left px-4 py-2 font-semibold text-gray-700" colSpan={2}>Technical Specifications</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ['Model', 'Ky-800A'],
                            ['Max Groove Length', '800mm'],
                            ['Board Thickness', '1–5mm'],
                            ['Slotted Angle', '90°–120°'],
                            ['Machine Dimension', '1060 × 980 × 735mm'],
                            ['Machine Weight', '150 Kg'],
                          ].map(([k, v], i) => (
                            <tr key={k} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                              <td className="px-4 py-2 font-medium text-gray-700 border-t border-gray-100">{k}</td>
                              <td className="px-4 py-2 text-gray-600 border-t border-gray-100">{v}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <a href="https://kylinmachines.com/Machine/easy-sample-rigid-cover-box-v-grooving-machines/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-amber-700 font-semibold hover:text-amber-800 mt-4">
                      View Full Product Details →
                    </a>
                  </div>
                </div>
                {/* Video */}
                <div className="mt-8">
                  <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span className="text-red-500">▶</span> Machine in Action
                  </h4>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-md bg-gray-100">
                    <iframe
                      src="https://www.youtube.com/embed/o91EccTFdJI"
                      title="V Grooving Machine Demo Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
                {/* Key Features */}
                <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { icon: '🎯', title: 'High Precision', desc: 'Accurate V-grooves for clean folding lines' },
                    { icon: '📐', title: 'Adjustable Angle', desc: '90° to 120° flexibility' },
                    { icon: '📦', title: 'Compact Design', desc: 'Small footprint for workshops' },
                    { icon: '🔄', title: 'Versatile Materials', desc: '1–5mm board thickness' },
                    { icon: '👆', title: 'Easy Operation', desc: 'Minimal training required' },
                    { icon: '🧪', title: 'Prototype Ready', desc: 'Perfect for sample making' },
                  ].map(f => (
                    <div key={f.title} className="bg-green-50/50 border border-green-100 rounded-lg p-3">
                      <span className="text-lg">{f.icon}</span>
                      <h5 className="font-semibold text-sm mt-1">{f.title}</h5>
                      <p className="text-xs text-gray-500">{f.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ===== MACHINE C: EASY CORNER TAPING MACHINE ===== */}
          <section id="machine-corner" className="mb-16 scroll-mt-24">
            <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-r from-purple-50 to-purple-100 px-6 py-4 border-b border-gray-200">
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">Step 3 — Corner Reinforcement</span>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">Easy Corner Taping Machine</h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img
                      src="https://kylinmachines.com/wp-content/uploads/2026/03/easy_corner_taping_machine.png"
                      alt="Easy Corner Taping Machine for rigid box production"
                      className="w-full rounded-xl shadow-md object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-gray-900">Machine Description</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      The Easy Corner Taping Machine is a critical piece of equipment in the rigid box production process. It applies adhesive tape precisely to the corners of assembled box trays, reinforcing the structure and ensuring that the box maintains its shape and rigidity over time.
                    </p>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      This machine handles boxes as small as 40 × 40 × 10mm, making it versatile enough for tiny jewelry boxes and larger gift packaging alike. Its fast, consistent corner taping eliminates the inconsistencies of manual taping and dramatically improves production speed.
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                        <thead className="bg-purple-50">
                          <tr>
                            <th className="text-left px-4 py-2 font-semibold text-gray-700" colSpan={2}>Technical Specifications</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ['Min Finished Case Size', '40 × 40 × 10 mm'],
                            ['Operation', 'Semi-Automatic'],
                            ['Corner Type', 'Adhesive Tape Reinforcement'],
                            ['Suitable For', 'All rigid box types'],
                          ].map(([k, v], i) => (
                            <tr key={k} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                              <td className="px-4 py-2 font-medium text-gray-700 border-t border-gray-100">{k}</td>
                              <td className="px-4 py-2 text-gray-600 border-t border-gray-100">{v}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-4">
                      <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">Fast Corner Taping</span>
                      <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">Precise Application</span>
                      <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">Saves Labor</span>
                    </div>
                  </div>
                </div>
                {/* Video */}
                <div className="mt-8">
                  <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span className="text-red-500">▶</span> Machine in Action
                  </h4>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-md bg-gray-100">
                    <iframe
                      src="https://www.youtube.com/embed/kif-M1lMkK0"
                      title="Easy Corner Taping Machine Demo Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== MACHINE D: RIGID BOX FORMING MACHINE ===== */}
          <section id="machine-forming" className="mb-16 scroll-mt-24">
            <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-r from-amber-50 to-orange-100 px-6 py-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Step 4 — Box Forming</span>
                  <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold animate-pulse">BEST SELLER</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">Rigid Box Forming Machine KY-550C</h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img
                      src="https://kylinmachines.com/wp-content/uploads/2022/06/rigid-box-forming-machine-844x1024.jpg"
                      alt="Rigid Box Forming Machine KY-550C"
                      className="w-full rounded-xl shadow-md object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-gray-900">Machine Description</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      Introducing the Rigid Box Machine KY-550C — the centerpiece of any small batch rigid box production line! This amazing device can take a flat piece of cardboard and transform it into a beautifully-shaped gift box. Whether you're looking for a high-end box for luxury gifts, a cosmetics box for your makeup collection, or a tea box to store your favorite blends, this machine has got you covered.
                    </p>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      The KY-550C is the upgraded version of KY-500B (2022), featuring stronger construction and easier setup. As a semi-auto rigid box forming machine, the box is placed by hand, and the machine automatically folds, wraps, and presses it into shape — increasing capacity and worker safety.
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                        <thead className="bg-amber-50">
                          <tr>
                            <th className="text-left px-4 py-2 font-semibold text-gray-700" colSpan={2}>Technical Specifications</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ['Model', 'KY-550C'],
                            ['Max Box Size', '550 × 400 × 120mm'],
                            ['Min Box Size', '40 × 40 × 10mm'],
                            ['Working Speed', '18–24 PCS/min'],
                            ['Power', '1.2 Kw'],
                            ['Machine Dimension', '1000 × 1340 × 2100mm'],
                            ['Machine Weight', '750 Kg'],
                          ].map(([k, v], i) => (
                            <tr key={k} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                              <td className="px-4 py-2 font-medium text-gray-700 border-t border-gray-100">{k}</td>
                              <td className="px-4 py-2 text-gray-600 border-t border-gray-100">{v}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <a href="https://kylinmachines.com/Machine/rigid-box-machine-ky-550c/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-amber-700 font-semibold hover:text-amber-800 mt-4">
                      View Full Product Details →
                    </a>
                  </div>
                </div>
                {/* Key Features */}
                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: '🎯', title: 'Smart Size Setting', desc: 'Easy adjustment and quick changeover for different box sizes' },
                    { icon: '🖌️', title: 'Brush Roller System', desc: 'Ensures even wrap around of glue paster for all 4 sides perfectly' },
                    { icon: '💨', title: 'Pneumatic Control', desc: 'Bubble-free pasting with controlled flap bending and pressing' },
                    { icon: '📱', title: 'PLC Touch Panel', desc: 'Store programs for various jobs with intuitive touch controls' },
                  ].map(f => (
                    <div key={f.title} className="bg-amber-50/50 border border-amber-100 rounded-lg p-4 text-center">
                      <span className="text-2xl block mb-2">{f.icon}</span>
                      <h5 className="font-semibold text-sm">{f.title}</h5>
                      <p className="text-xs text-gray-500 mt-1">{f.desc}</p>
                    </div>
                  ))}
                </div>
                {/* Video */}
                <div className="mt-8">
                  <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span className="text-red-500">▶</span> Machine in Action
                  </h4>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-md bg-gray-100">
                    <iframe
                      src="https://www.youtube.com/embed/AEBYNGGRMWg?si=n5trcki2Wc7EdJCO"
                      title="Rigid Box Forming Machine KY-550C Demo Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
                {/* Applications */}
                <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6">
                  <h4 className="font-bold mb-3">Suitable Applications</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Phone Box', 'Tea Box', 'Sweet Box', 'Shoe Box', 'Jewelry Box', 'Moon Cake Box', 'Cosmetics Box', 'Gift Box'].map(app => (
                      <span key={app} className="bg-white border border-amber-200 px-3 py-1 rounded-full text-sm text-amber-800">{app}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== OPTIONAL TOOLS ===== */}
          <section id="optional-tools" className="mb-12 scroll-mt-24">
            <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Optional Box-Making Tools & Accessories</h2>
              <p className="text-gray-300 text-lg max-w-3xl">
                Enhance your rigid box production line with these specialized tools. Each addresses a specific finishing or assembly need, helping you create truly premium packaging.
              </p>
            </div>
          </section>

          {/* ===== TOOL E1: THUMB CUTTING MACHINE ===== */}
          <section id="tool-thumb" className="mb-12 scroll-mt-24">
            <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Optional Tool 1</span>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-1">Boxes Thumb Cutting Machine (Ky-600T)</h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img
                      src="https://kylinmachines.com/wp-content/uploads/2020/12/thumb-cutter-1024x765.png"
                      alt="Boxes Thumb Cutting Machine Ky-600T"
                      className="w-full rounded-xl shadow-md object-cover"
                      loading="lazy"
                    />
                    <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                      An ideal machine for the boxes thumb cutting process. After box wrapping, it cuts the thumb notch with high precision and efficiency — creating easy-open functionality for end users. With a processing speed of 30 pcs/min and weighing only 15 Kg, it's incredibly compact and productive.
                    </p>
                  </div>
                  <div>
                    <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                      <thead className="bg-gray-50">
                        <tr><th className="text-left px-4 py-2 font-semibold text-gray-700" colSpan={2}>Technical Specifications</th></tr>
                      </thead>
                      <tbody>
                        {[
                          ['Model', 'Ky-600T'],
                          ['Blade Diameter', '20mm (customizable)'],
                          ['Width of Box', '22–320mm'],
                          ['Cardboard Thickness', '1–4mm'],
                          ['Speed', '30 pcs/min'],
                          ['Power', '220V'],
                          ['Machine Dimension', '600 × 320 × 180mm'],
                          ['Machine Weight', '15 Kg'],
                        ].map(([k, v], i) => (
                          <tr key={k} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-4 py-2 font-medium text-gray-700 border-t border-gray-100">{k}</td>
                            <td className="px-4 py-2 text-gray-600 border-t border-gray-100">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <a href="https://kylinmachines.com/Machine/boxes-thumb-cutting-machine/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-amber-700 font-semibold hover:text-amber-800 mt-4 text-sm">
                      View Full Product Details →
                    </a>
                  </div>
                </div>
                {/* Video */}
                <div className="mt-8">
                  <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span className="text-red-500">▶</span> Machine in Action
                  </h4>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-md bg-gray-100">
                    <iframe
                      src="https://www.youtube.com/embed/nxpXMq5p09M?si=EvhwExRaQ0lASQ_P"
                      title="Boxes Thumb Cutting Machine Demo Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== TOOL E2: MINI HANDHELD HOT GLUE MACHINE ===== */}
          <section id="tool-hotglue" className="mb-12 scroll-mt-24">
            <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Optional Tool 2</span>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-1">Mini Handheld Hot Glue Machine (KY-520A)</h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img
                      src="https://postpressmachines.com/wp-content/uploads/2024/04/pic5-1024x802.jpg"
                      alt="Mini Handheld Hot Glue Machine (KY-520A)"
                      className="w-full rounded-xl shadow-md object-cover"
                      loading="lazy"
                    />
                    <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                      A mini handheld hot glue machine — a smaller, more portable version of industrial glue guns. Perfect for quick fixes, crafting, detail work, and small projects in rigid box production. Supports glue width from 3mm to 20mm with a 100ml or 150ml glue tank.
                    </p>
                  </div>
                  <div>
                    <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                      <thead className="bg-gray-50">
                        <tr><th className="text-left px-4 py-2 font-semibold text-gray-700" colSpan={2}>Technical Specifications</th></tr>
                      </thead>
                      <tbody>
                        {[
                          ['Model', 'KY-520A'],
                          ['Used Air Pressure', '0.6 MPa'],
                          ['Machine Size', '25 × 30 × 15 CM'],
                          ['Power Source', '220V / 80W'],
                          ['Net Weight', '4 KG'],
                          ['Gross Weight', '6 KG'],
                          ['Glue Width', '3mm – 20mm'],
                          ['Glue Tank Capacity', '100ml / 150ml'],
                        ].map(([k, v], i) => (
                          <tr key={k} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-4 py-2 font-medium text-gray-700 border-t border-gray-100">{k}</td>
                            <td className="px-4 py-2 text-gray-600 border-t border-gray-100">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <a href="https://postpressmachines.com/Machine/mini-handheld-hot-glue-machine/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-amber-700 font-semibold hover:text-amber-800 mt-4 text-sm">
                      View Full Product Details →
                    </a>
                  </div>
                </div>
                {/* Video */}
                <div className="mt-8">
                  <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span className="text-red-500">▶</span> Machine in Action
                  </h4>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-md bg-gray-100">
                    <iframe
                      src="https://www.youtube.com/embed/6dfhLm_A4gc?si=Uj4lniekvc6Ge6yp"
                      title="Mini Handheld Hot Glue Machine Demo Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== TOOL E3: MAGNET SEPARATOR ===== */}
          <section id="tool-magnet" className="mb-12 scroll-mt-24">
            <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Optional Tool 3</span>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-1">Magnet Separator (Ky-20A)</h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img
                      src="https://postpressmachines.com/wp-content/uploads/2023/02/Magnet-separator1-1024x843.jpg"
                      alt="Magnet Separator for magnetic closure boxes"
                      className="w-full rounded-xl shadow-md object-cover"
                      loading="lazy"
                    />
                    <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                      The Magnet Separator is an essential tool for producing magnetic closure boxes. It easily separates individual magnets from a group — whether round or square, small or large — at a speed of 60 pcs/min. Weighing only 2.5 Kg, it's a compact yet indispensable addition to any box-making workshop.
                    </p>
                  </div>
                  <div>
                    <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                      <thead className="bg-gray-50">
                        <tr><th className="text-left px-4 py-2 font-semibold text-gray-700" colSpan={2}>Technical Specifications</th></tr>
                      </thead>
                      <tbody>
                        {[
                          ['Model', 'Ky-20A'],
                          ['Magnet Thickness', 'Within 10mm'],
                          ['Magnet Diameter', '3–20mm'],
                          ['Production Speed', '60 pcs/min'],
                          ['Dimension', '230 × 160 × 170mm'],
                          ['Weight', '2.5 Kg'],
                        ].map(([k, v], i) => (
                          <tr key={k} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-4 py-2 font-medium text-gray-700 border-t border-gray-100">{k}</td>
                            <td className="px-4 py-2 text-gray-600 border-t border-gray-100">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <a href="https://postpressmachines.com/Machine/magnet-separator-for-magnet-closure-box/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-amber-700 font-semibold hover:text-amber-800 mt-4 text-sm">
                      View Full Product Details →
                    </a>
                  </div>
                </div>
                {/* Video */}
                <div className="mt-8">
                  <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span className="text-red-500">▶</span> Machine in Action
                  </h4>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-md bg-gray-100">
                    <iframe
                      src="https://www.youtube.com/embed/vYDPvteLTJM?si=D3D0NLQBZVI7m2YR"
                      title="Magnet Separator Demo Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== TOOL E4: PAPER CORNER CUTTING MACHINE ===== */}
          <section id="tool-cornercutter" className="mb-12 scroll-mt-24">
            <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Optional Tool 4</span>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-1">Paper Corner Cutting Machine</h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img
                      src="https://kylinmachines.com/wp-content/uploads/2026/03/corner-cutting-machine.jpg"
                      alt="Paper Corner Cutting Machine"
                      className="w-full rounded-xl shadow-md object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-gray-900">Machine Description</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      The Paper Corner Cutting Machine is a pneumatic-powered tool designed for precision corner cutting on paper stacks and board materials. It can handle stacks up to 60mm high with a cutting width of 60mm, making it ideal for processing wrap paper corners before box wrapping. The pneumatic operation ensures clean, consistent cuts every time.
                    </p>
                    <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                      <thead className="bg-gray-50">
                        <tr><th className="text-left px-4 py-2 font-semibold text-gray-700" colSpan={2}>Technical Specifications</th></tr>
                      </thead>
                      <tbody>
                        {[
                          ['Paper Stack Height', '60mm'],
                          ['Cutting Width', '60mm'],
                          ['Working Air Pressure', '0.4–0.6 MPa'],
                          ['Worktable Size', '430 × 800mm'],
                          ['Machine Weight', '80 Kg'],
                          ['Machine Dimension', 'L450 × W350 × H1570mm'],
                        ].map(([k, v], i) => (
                          <tr key={k} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-4 py-2 font-medium text-gray-700 border-t border-gray-100">{k}</td>
                            <td className="px-4 py-2 text-gray-600 border-t border-gray-100">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {/* Video */}
                <div className="mt-8">
                  <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span className="text-red-500">▶</span> Machine in Action
                  </h4>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-md bg-gray-100">
                    <iframe
                      src="https://www.youtube.com/embed/E8_GdyE-POQ"
                      title="Paper Corner Cutting Machine Demo Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== TOOL E5: SINGLE FOLDING COVER MACHINE ===== */}
          <section id="tool-folding" className="mb-16 scroll-mt-24">
            <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Optional Tool 5</span>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mt-1">Single Folding Cover Machine</h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img
                      src="https://kylinmachines.com/wp-content/uploads/2026/03/single-folding-machine.jpg"
                      alt="Single Folding Cover Machine"
                      className="w-full rounded-xl shadow-md object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-gray-900">Machine Description</h4>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      The Single Folding Cover Machine is designed for folding and wrapping cover materials for rigid boxes, book covers, and similar products. It creates clean, precise folds on wrap paper or covering material, ensuring a professional finish for single-fold cover applications.
                    </p>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      This machine is particularly useful for producing book-style rigid boxes, hinged lid boxes, and other packaging that requires a single-fold cover. It streamlines a process that would otherwise be done entirely by hand, improving both speed and consistency.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">Single-Fold Precision</span>
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">Book-Style Boxes</span>
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">Cover Wrapping</span>
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">Hinged Lid Boxes</span>
                    </div>
                  </div>
                </div>
                {/* Video */}
                <div className="mt-8">
                  <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <span className="text-red-500">▶</span> Machine in Action
                  </h4>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-md bg-gray-100">
                    <iframe
                      src="https://www.youtube.com/embed/4N5_jOUNzww"
                      title="Single Folding Cover Machine Demo Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      loading="lazy"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== COMPARISON TABLE ===== */}
          <section id="comparison" className="mb-16 scroll-mt-24">
            <h2 className="text-3xl font-bold mb-6">Machine Comparison Table</h2>
            <p className="text-gray-600 mb-6">A quick overview of all core machines and optional tools for your small batch rigid box production line:</p>
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-amber-600 to-amber-700 text-white">
                    <th className="px-4 py-3 text-left font-semibold">Machine</th>
                    <th className="px-4 py-3 text-left font-semibold">Model</th>
                    <th className="px-4 py-3 text-left font-semibold">Function</th>
                    <th className="px-4 py-3 text-left font-semibold">Weight</th>
                    <th className="px-4 py-3 text-left font-semibold">Category</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Simple Glue Machine', model: '—', func: 'Adhesive application to wrap paper', weight: '—', cat: 'Core', bg: 'bg-amber-50' },
                    { name: 'V Grooving Machine', model: 'Ky-800A', func: 'V-groove cutting for precise folds', weight: '150 Kg', cat: 'Core', bg: 'bg-white' },
                    { name: 'Corner Taping Machine', model: '—', func: 'Corner tape reinforcement', weight: '—', cat: 'Core', bg: 'bg-amber-50' },
                    { name: 'Rigid Box Forming Machine', model: 'KY-550C', func: 'Box folding, wrapping & forming', weight: '750 Kg', cat: 'Core', bg: 'bg-white' },
                    { name: 'Thumb Cutting Machine', model: 'Ky-600T', func: 'Thumb notch cutting on boxes', weight: '15 Kg', cat: 'Optional', bg: 'bg-gray-50' },
                    { name: 'Mini Hot Glue Machine', model: 'KY-520A', func: 'Portable hot glue application', weight: '4 Kg', cat: 'Optional', bg: 'bg-white' },
                    { name: 'Magnet Separator', model: 'Ky-20A', func: 'Separate magnets for closure boxes', weight: '2.5 Kg', cat: 'Optional', bg: 'bg-gray-50' },
                    { name: 'Paper Corner Cutter', model: '—', func: 'Precision paper corner cutting', weight: '80 Kg', cat: 'Optional', bg: 'bg-white' },
                    { name: 'Single Folding Machine', model: '—', func: 'Single-fold cover wrapping', weight: '—', cat: 'Optional', bg: 'bg-gray-50' },
                  ].map((row, i) => (
                    <tr key={i} className={`${row.bg} border-t border-gray-100 hover:bg-amber-50/50 transition-colors`}>
                      <td className="px-4 py-3 font-medium text-gray-900">{row.name}</td>
                      <td className="px-4 py-3 text-gray-600 font-mono text-xs">{row.model}</td>
                      <td className="px-4 py-3 text-gray-600">{row.func}</td>
                      <td className="px-4 py-3 text-gray-600">{row.weight}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${row.cat === 'Core' ? 'bg-amber-100 text-amber-800' : 'bg-gray-200 text-gray-600'}`}>
                          {row.cat}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ===== FAQ ===== */}
          <section id="faq" className="mb-16 scroll-mt-24">
            <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                    <svg className={`w-5 h-5 shrink-0 text-gray-400 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-4 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* ===== CUSTOMER TESTIMONIALS ===== */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-6">What Customers Say</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: 'Nadine Kodsy', title: 'CEO, Bassil Bookbinding', quote: 'The machine is working now fine, beautiful… thank you so much and maybe if we need other kind of box making machines I will contact you.' },
                { name: 'Armin Akbarzadeh', title: 'CEO, X-PRESS Grafik & Druck GmbH', quote: 'Hi Jacob, thanks and I let you know… But until now everything is perfect!' },
                { name: 'Jason Hopkins', title: 'Ampersand Print & Marketing', quote: 'Your box corner taper has been running like a champion saving us time and money!! As we continue to grow we will definitely keep in touch.' },
              ].map(t => (
                <div key={t.name} className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                  <div className="text-amber-500 text-2xl mb-3">★★★★★</div>
                  <p className="text-gray-600 text-sm italic mb-4">"{t.quote}"</p>
                  <div>
                    <p className="font-bold text-sm text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.title}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-gray-500 text-sm mt-6">
              Trusted by <strong>10,000+ customers</strong> in <strong>30+ countries</strong> worldwide
            </p>
          </section>

          {/* ===== CTA / CONTACT ===== */}
          <section id="contact" className="mb-16 scroll-mt-24">
            <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800 text-white rounded-2xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2V0h2v20h2V0h2v20h2V0h2v20h2V0h2v20.5z\' fill=\'%23ffffff\' fill-opacity=\'0.15\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }}></div>
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Rigid Box Production Line?</h2>
                <p className="text-amber-100 text-lg mb-8 max-w-2xl">
                  Get a personalized quote and technical consultation from our experts. We'll help you choose the perfect combination of machines for your specific production needs and budget.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <a href="https://kylinmachines.com/contact/" target="_blank" rel="noopener noreferrer" className="bg-white text-amber-800 hover:bg-amber-50 font-bold px-8 py-4 rounded-xl text-center transition-colors text-lg shadow-lg">
                    📧 Contact Us for a Quote
                  </a>
                  <a href="https://kylinmachines.com/products/" target="_blank" rel="noopener noreferrer" className="border-2 border-white/50 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl text-center transition-colors">
                    Browse All Products
                  </a>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📞</span>
                    <div>
                      <p className="font-semibold">Phone / WhatsApp</p>
                      <p className="text-amber-200">+86-13809820550</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🌐</span>
                    <div>
                      <p className="font-semibold">Website</p>
                      <a href="https://kylinmachines.com" target="_blank" rel="noopener noreferrer" className="text-amber-200 hover:underline">kylinmachines.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🛡️</span>
                    <div>
                      <p className="font-semibold">Warranty</p>
                      <p className="text-amber-200">3-Year Quality Guarantee</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ===== RELATED RESOURCES ===== */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Related Resources & Further Reading</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: 'How to Make Rigid Boxes Efficiently Using Machines', url: 'https://kylinmachines.com/how-to-make-rigid-boxes-efficiently-using-machines/', type: 'Guide' },
                { title: 'Rigid Boxes: A Complete Guide to Luxury Packaging', url: 'https://refinepackaging.com/blog/rigid-boxes-luxury-packaging/', type: 'External' },
                { title: 'Kylin Machines — Full Product Catalog', url: 'https://kylinmachines.com/products/', type: 'Catalog' },
                { title: 'PostPress Machines — Equipment Directory', url: 'https://postpressmachines.com/', type: 'Catalog' },
                { title: 'Custom Rigid Box Packaging for Luxury Brands in 2025', url: 'https://vocal.media/journal/custom-rigid-box-packaging-for-luxury-brands-in-2025', type: 'External' },
                { title: 'Luxury Rigid Packaging Trends 2025 — Emmeci Innovations', url: 'https://www.emmeci.it/en/news/luxury-rigid-packaging-trends-for-2025-emmecis-innovations-for-the-future', type: 'External' },
              ].map(link => (
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 border border-gray-200 rounded-xl hover:bg-amber-50 hover:border-amber-200 transition-colors group">
                  <span className="text-amber-600 mt-0.5 group-hover:translate-x-0.5 transition-transform">🔗</span>
                  <div>
                    <p className="font-medium text-gray-900 group-hover:text-amber-800 text-sm">{link.title}</p>
                    <span className="text-xs text-gray-400">{link.type}</span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-3">Kylin Machines</h3>
              <p className="text-sm leading-relaxed">
                Professional rigid box making machinery manufacturer. Serving 10,000+ customers in 30+ countries with quality packaging equipment since 2003.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Core Machines</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#machine-glue" className="hover:text-amber-400 transition-colors">Simple Glue Machine</a></li>
                <li><a href="#machine-vgroove" className="hover:text-amber-400 transition-colors">V Grooving Machine</a></li>
                <li><a href="#machine-corner" className="hover:text-amber-400 transition-colors">Corner Taping Machine</a></li>
                <li><a href="#machine-forming" className="hover:text-amber-400 transition-colors">Box Forming Machine</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Optional Tools</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#tool-thumb" className="hover:text-amber-400 transition-colors">Thumb Cutting Machine</a></li>
                <li><a href="#tool-hotglue" className="hover:text-amber-400 transition-colors">Hot Glue Machine</a></li>
                <li><a href="#tool-magnet" className="hover:text-amber-400 transition-colors">Magnet Separator</a></li>
                <li><a href="#tool-cornercutter" className="hover:text-amber-400 transition-colors">Corner Cutting Machine</a></li>
                <li><a href="#tool-folding" className="hover:text-amber-400 transition-colors">Folding Cover Machine</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>📞 +86-13809820550</li>
                <li>🌐 <a href="https://kylinmachines.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">kylinmachines.com</a></li>
                <li>🌐 <a href="https://postpressmachines.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">postpressmachines.com</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs">
              © {new Date().getFullYear()} Kylin Machines. All rights reserved. | Professional Rigid Box Making Equipment
            </p>
            <p className="text-xs text-gray-500">
              SEO Keywords: small batch rigid box production, rigid box making machine, V grooving machine, box forming machine, luxury packaging equipment, semi-automatic box making
            </p>
          </div>
        </div>
      </footer>

      {/* ===== BACK TO TOP ===== */}
      <a href="#" className="fixed bottom-6 right-6 bg-amber-600 hover:bg-amber-700 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors z-40" aria-label="Back to top">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
      </a>
    </div>
  );
}

export default App;
