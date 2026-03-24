import { useState } from 'react'

const services = [
  { id: 'haircut', name: 'Luxe Haircut', description: 'Expert cut & styling', price: 95, icon: '✂️', duration: '60 min' },
  { id: 'facial', name: 'Signature Facial', description: 'Rejuvenating luxury facial', price: 145, icon: '✨', duration: '75 min' },
  { id: 'massage', name: 'Aromatherapy Massage', description: 'Full body relaxation', price: 165, icon: '💆', duration: '90 min' },
  { id: 'nails', name: 'Gel Manicure', description: 'Premium nail artistry', price: 65, icon: '💅', duration: '45 min' },
  { id: 'brows', name: 'Brow Sculpting', description: 'Brow design & tint', price: 55, icon: '👁️', duration: '30 min' },
  { id: 'makeup', name: 'Bridal Makeup', description: 'Flawless glam transformation', price: 185, icon: '💄', duration: '120 min' },
]

const team = [
  { name: 'Sophia Laurent', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop' },
  { name: 'Isabella Chen', role: 'Master Stylist', image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400&h=400&fit=crop' },
  { name: 'Emma Rousseau', role: 'Spa Specialist', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop' },
]

const gallery = [
  { before: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop', after: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop', title: 'Blonde Transformation' },
  { before: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&h=400&fit=crop', after: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=400&fit=crop', title: 'Bridal Glam' },
  { before: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=400&fit=crop', after: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=400&h=400&fit=crop', title: 'Nail Art' },
]

const reviews = [
  { name: 'Victoria M.', text: 'An absolute dream experience. The attention to detail and luxurious ambiance made me feel like royalty.', rating: 5 },
  { name: 'Olivia S.', text: 'Best facial I\'ve ever had. My skin has never looked better. The gold-accent treatment is divine.', rating: 5 },
  { name: 'Charlotte R.', text: 'Sophia transformed my hair. I received so many compliments. Worth every penny!', rating: 5 },
]

const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM']

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={`text-lg ${star <= rating ? 'text-amber-400' : 'text-rose-200'}`}>★</span>
      ))}
    </div>
  )
}

function App() {
  const [booking, setBooking] = useState({ service: '', date: '', time: '', name: '', email: '', phone: '' })
  const [booked, setBooked] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleBooking = (e) => {
    e.preventDefault()
    setBooked(true)
  }

  const generateDates = () => {
    const dates = []
    for (let i = 0; i < 14; i++) {
      const d = new Date()
      d.setDate(d.getDate() + i)
      dates.push(d)
    }
    return dates
  }

  return (
    <div className="min-h-screen bg-rose-50/50 text-rose-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-rose-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative">
          <a href="#" className="font-display text-2xl font-semibold tracking-wider text-rose-800">
            <span className="text-amber-600">L</span>umière
          </a>
          <div className="hidden md:flex gap-10">
            {['Services', 'Team', 'Gallery', 'Reviews', 'Book'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-rose-700 hover:text-rose-500 font-medium transition-colors duration-300">
                {item}
              </a>
            ))}
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-rose-700 hover:text-rose-500"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          {mobileMenuOpen && (
            <div className="absolute top-full left-0 right-0 md:hidden bg-white border-b border-rose-100 py-4 px-6 flex flex-col gap-4 shadow-lg">
              {['Services', 'Team', 'Gallery', 'Reviews', 'Book'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)} className="text-rose-700 hover:text-rose-500 font-medium">
                  {item}
                </a>
              ))}
            </div>
          )}
          <a href="#book" className="px-5 py-2.5 bg-rose-600 text-white rounded-full font-medium hover:bg-rose-700 transition-all duration-300 hover:shadow-lg hover:shadow-rose-200">
            Book Now
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-100/80 via-rose-50/60 to-amber-50/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/30 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <p className="text-amber-600 font-medium tracking-[0.3em] uppercase text-sm mb-4 animate-fade-in-up opacity-0" style={{ animationFillMode: 'forwards' }}>
            Luxury Salon & Spa
          </p>
          <h1 className="font-display text-6xl md:text-8xl font-light text-rose-900 mb-6 animate-fade-in-up opacity-0 stagger-1" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            Where Beauty
            <br />
            <span className="text-rose-500 italic">Meets Elegance</span>
          </h1>
          <p className="text-xl text-rose-600 max-w-2xl mx-auto mb-10 animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            Indulge in timeless luxury. Our master stylists and spa experts create transformative experiences in an oasis of sophistication.
          </p>
          <a href="#book" className="inline-flex items-center gap-2 px-8 py-4 bg-rose-600 text-white rounded-full font-medium hover:bg-rose-700 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-rose-300/50 animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
            Book Your Experience
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#services" className="text-rose-400 hover:text-rose-600 transition-colors">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-amber-600 font-medium tracking-[0.3em] uppercase text-sm text-center mb-4">Our Services</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-center text-rose-900 mb-16">
            Curated Experiences
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={service.id}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-rose-50 to-white border border-rose-100 hover:border-rose-200 transition-all duration-500 hover:shadow-xl hover:shadow-rose-100/50 hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                <h3 className="font-display text-xl font-medium text-rose-900 mb-2">{service.name}</h3>
                <p className="text-rose-600 mb-4">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-amber-600 font-semibold text-lg">${service.price}</span>
                  <span className="text-sm text-rose-500">{service.duration}</span>
                </div>
                <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-amber-100/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-amber-600 text-xs font-medium">★</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="book" className="py-24 px-6 bg-gradient-to-b from-rose-50/80 to-amber-50/30">
        <div className="max-w-2xl mx-auto">
          <p className="text-amber-600 font-medium tracking-[0.3em] uppercase text-sm text-center mb-4">Reservations</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-center text-rose-900 mb-16">
            Book Your Appointment
          </h2>

          {booked ? (
            <div className="text-center py-16 px-8 rounded-2xl bg-white border border-rose-100 shadow-lg">
              <div className="w-20 h-20 rounded-full bg-rose-100 flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-display text-2xl text-rose-900 mb-2">Booking Confirmed!</h3>
              <p className="text-rose-600">We'll send a confirmation to your email. We can't wait to welcome you.</p>
            </div>
          ) : (
            <form onSubmit={handleBooking} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-rose-700 mb-2">Select Service</label>
                <select
                  required
                  value={booking.service}
                  onChange={(e) => setBooking({ ...booking, service: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-rose-200 bg-white focus:ring-2 focus:ring-rose-200 focus:border-rose-400 transition-all outline-none"
                >
                  <option value="">Choose a service...</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>{s.name} - ${s.price}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-rose-700 mb-2">Select Date</label>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {generateDates().map((date) => {
                    const dateStr = date.toISOString().split('T')[0]
                    const isSelected = booking.date === dateStr
                    return (
                      <button
                        key={dateStr}
                        type="button"
                        onClick={() => setBooking({ ...booking, date: dateStr })}
                        className={`flex-shrink-0 px-4 py-3 rounded-xl border transition-all ${
                          isSelected ? 'bg-rose-600 text-white border-rose-600' : 'bg-white border-rose-200 hover:border-rose-400 text-rose-700'
                        }`}
                      >
                        <span className="block text-xs">{date.toLocaleDateString('en', { weekday: 'short' })}</span>
                        <span className="block font-medium">{date.getDate()}</span>
                        <span className="block text-xs">{date.toLocaleDateString('en', { month: 'short' })}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-rose-700 mb-2">Select Time</label>
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((time) => {
                    const isSelected = booking.time === time
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setBooking({ ...booking, time })}
                        className={`px-4 py-2 rounded-lg border transition-all ${
                          isSelected ? 'bg-rose-600 text-white border-rose-600' : 'bg-white border-rose-200 hover:border-rose-400 text-rose-700'
                        }`}
                      >
                        {time}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-rose-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={booking.name}
                    onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 bg-white focus:ring-2 focus:ring-rose-200 focus:border-rose-400 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-rose-700 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={booking.email}
                    onChange={(e) => setBooking({ ...booking, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-rose-200 bg-white focus:ring-2 focus:ring-rose-200 focus:border-rose-400 transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-rose-700 mb-2">Phone</label>
                <input
                  type="tel"
                  required
                  value={booking.phone}
                  onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                  placeholder="(555) 123-4567"
                  className="w-full px-4 py-3 rounded-xl border border-rose-200 bg-white focus:ring-2 focus:ring-rose-200 focus:border-rose-400 transition-all outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-rose-600 text-white rounded-xl font-medium hover:bg-rose-700 transition-all duration-300 hover:shadow-lg hover:shadow-rose-200"
              >
                Confirm Booking
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-amber-600 font-medium tracking-[0.3em] uppercase text-sm text-center mb-4">Our Experts</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-center text-rose-900 mb-16">
            Meet Our Team
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white font-medium">{member.role}</p>
                  </div>
                </div>
                <h3 className="font-display text-xl font-medium text-rose-900">{member.name}</h3>
                <p className="text-rose-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 px-6 bg-gradient-to-b from-rose-50/50 to-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-amber-600 font-medium tracking-[0.3em] uppercase text-sm text-center mb-4">Portfolio</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-center text-rose-900 mb-16">
            Before & After
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {gallery.map((item) => (
              <div key={item.title} className="group">
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="overflow-hidden rounded-xl">
                    <img src={item.before} alt="Before" className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="overflow-hidden rounded-xl">
                    <img src={item.after} alt="After" className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                </div>
                <h3 className="font-display text-lg text-rose-800">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-amber-600 font-medium tracking-[0.3em] uppercase text-sm text-center mb-4">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-center text-rose-900 mb-16">
            Loved by Our Clients
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.name} className="p-8 rounded-2xl bg-rose-50/50 border border-rose-100 hover:border-rose-200 transition-all duration-300 hover:shadow-lg">
                <StarRating rating={review.rating} />
                <p className="text-rose-700 mt-4 mb-6 italic">&ldquo;{review.text}&rdquo;</p>
                <p className="font-medium text-rose-900">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-rose-900 text-rose-100 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <a href="#" className="font-display text-3xl font-semibold text-white inline-block mb-4">
                <span className="text-amber-400">L</span>umière
              </a>
              <p className="text-rose-300 max-w-md">
                Where beauty meets elegance. Experience transformative treatments in our luxurious sanctuary.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-white mb-4">Contact</h4>
              <p className="text-rose-300">123 Luxury Lane</p>
              <p className="text-rose-300">Beverly Hills, CA 90210</p>
              <p className="text-rose-300 mt-2">(555) 123-4567</p>
              <p className="text-rose-300">hello@lumiere-salon.com</p>
            </div>
            <div>
              <h4 className="font-medium text-white mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {['Instagram', 'Pinterest', 'Facebook'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-rose-800 flex items-center justify-center hover:bg-amber-500 hover:text-rose-900 transition-all duration-300">
                    <span className="text-sm font-medium">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-rose-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-rose-400 text-sm">© 2025 Lumière Salon & Spa. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-rose-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-rose-400 hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
