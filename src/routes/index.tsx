import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  Leaf,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { bookingSchema, buildBookingWhatsAppUrl, getLocalTodayIso } from "@/lib/booking";

import villaValley from "@/assets/villa-valley.png";
import villaSunset from "@/assets/villa-sunset.png";
import villaEvening from "@/assets/villa-evening.png";
import guestRoomTeal from "@/assets/guest-room-teal.png";
import guestRoomValley from "@/assets/guest-room-valley.png";
import guestRoomWood from "@/assets/guest-room-wood.png";
import jakhooTemple from "@/assets/jakhoo-temple.png";
import shimlaLandmark from "@/assets/shimla-landmark.png";

const photos = {
  valley: villaValley,
  sunset: villaSunset,
  evening: villaEvening,
  roomTeal: guestRoomTeal,
  roomValley: guestRoomValley,
  roomWood: guestRoomWood,
  jakhoo: jakhooTemple,
  shimla: shimlaLandmark,
};
const mapEmbed =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3418.425014692304!2d77.1167743112122!3d31.042265674329578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39057f7f2dcfd609%3A0x82d370deb579c4f0!2sShubham%20Nature%20Villa%20Shimla%20Hills!5e0!3m2!1sen!2sin!4v1797409761130!5m2!1sen!2sin";
const destinations = [
  {
    name: "Shimla",
    text: "Colonial-era charm, mountain scenery and lively streets come together in this much-loved hill destination.",
    image: photos.shimla,
  },
  {
    name: "Shoghi",
    text: "A quieter Himalayan escape surrounded by green slopes and the unhurried rhythm of the hills.",
    image: photos.valley,
  },
  {
    name: "Kufri",
    text: "A favourite for open mountain views, outdoor experiences and seasonal snow scenery.",
    image: photos.sunset,
  },
  {
    name: "Jakhoo Temple",
    text: "A revered hilltop sanctuary with a peaceful setting above the town of Shimla.",
    image: photos.jakhoo,
  },
  {
    name: "The Ridge",
    text: "A historic open promenade with graceful architecture and wide mountain panoramas.",
    image: photos.shimla,
  },
  {
    name: "Village Panog",
    text: "Settle into the calm of the village where Shubham Nature Villa makes its home.",
    image: photos.evening,
  },
];
const navItems = [
  ["The villa", "about"],
  ["Stay", "stay"],
  ["Surroundings", "nature"],
  ["Explore", "destinations"],
  ["Enquire", "booking"],
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shubham Nature Villa Shimla Hills | Nature Stay in Shoghi, Himachal Pradesh" },
      {
        name: "description",
        content:
          "Experience a peaceful mountain getaway at Shubham Nature Villa Shimla Hills, located in Village Panog, Shoghi, Himachal Pradesh. Contact us for booking enquiries and a relaxing nature stay.",
      },
      {
        name: "keywords",
        content:
          "Shubham Nature Villa Shimla Hills, Nature Villa in Shoghi, Homestay in Shoghi, Stay in Shimla Hills, Village Panog accommodation, Nature stay near Shimla",
      },
      { property: "og:title", content: "Shubham Nature Villa Shimla Hills" },
      {
        property: "og:description",
        content: "A peaceful nature stay in Village Panog near Shoghi, Himachal Pradesh.",
      },
      { property: "og:type", content: "website" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "Shubham Nature Villa Shimla Hills",
          telephone: "+91 62307 11156",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Village Panog, Shimla Hills, Shoghi",
            addressLocality: "Shoghi",
            addressRegion: "Himachal Pradesh",
            postalCode: "171219",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: VillaHome,
});

function VillaHome() {
  const [slide, setSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [status, setStatus] = useState("");
  const slides = [photos.valley, photos.sunset, photos.evening];
  const gallery = [
    photos.valley,
    photos.roomTeal,
    photos.evening,
    photos.roomWood,
    photos.sunset,
    photos.roomValley,
  ];
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = window.setInterval(() => setSlide((n) => (n + 1) % slides.length), 6000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearInterval(timer);
    };
  }, [slides.length]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight" && lightbox !== null) setLightbox((lightbox + 1) % gallery.length);
      if (e.key === "ArrowLeft" && lightbox !== null)
        setLightbox((lightbox + gallery.length - 1) % gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, gallery.length]);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("");
    const form = new FormData(e.currentTarget);
    const parsed = bookingSchema.safeParse(Object.fromEntries(form.entries()));
    if (!parsed.success) {
      setStatus(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    window.open(buildBookingWhatsAppUrl(parsed.data), "_blank", "noopener,noreferrer");
    setStatus(
      "Your enquiry is ready in WhatsApp. Send the message there to contact the property; this is not a confirmed reservation.",
    );
  };
  return (
    <>
      <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
        <a className="brand" href="#top" aria-label="Shubham Nature Villa home">
          <span className="brand-mark">
            <Leaf size={20} />
          </span>
          <span>
            SHUBHAM <small>NATURE VILLA · SHIMLA HILLS</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-open" : ""}>
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-call" href="tel:+916230711156">
            <Phone size={15} /> Call us
          </a>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          {slides.map((image, i) => (
            <div
              className={`hero-image ${i === slide ? "hero-active" : ""}`}
              key={image}
              style={{ backgroundImage: `url("${image}")` }}
              aria-hidden="true"
            />
          ))}
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light-eyebrow">
              <span /> Welcome to Shubham Nature Villa
            </p>
            <h1>
              Escape to nature.
              <br />
              <em>Experience the beauty</em>
              <br />
              of Shimla Hills.
            </h1>
            <p className="hero-copy">
              A peaceful mountain stay in Village Panog, where the quiet beauty of the hills makes
              room to slow down.
            </p>
            <div className="hero-actions">
              <a className="button button-cream" href="#about">
                Explore our villa <ArrowRight size={16} />
              </a>
              <a className="button button-outline" href="tel:+916230711156">
                Call now <Phone size={16} />
              </a>
              <a
                className="button button-outline"
                target="_blank"
                rel="noreferrer"
                href="https://www.google.com/maps/search/?api=1&query=Shubham+Nature+Villa+Shimla+Hills"
              >
                Get directions <Compass size={16} />
              </a>
            </div>
            <div className="hero-bottom">
              <span>
                <MapPin size={15} /> Village Panog · Shoghi · Shimla Hills
              </span>
              <div className="slider-controls">
                <button
                  aria-label="Previous hero image"
                  onClick={() => setSlide((slide + slides.length - 1) % slides.length)}
                >
                  <ChevronLeft />
                </button>
                {slides.map((_, i) => (
                  <button
                    aria-label={`Show image ${i + 1}`}
                    className={`slider-dot ${i === slide ? "selected" : ""}`}
                    key={i}
                    onClick={() => setSlide(i)}
                  />
                ))}
                <button
                  aria-label="Next hero image"
                  onClick={() => setSlide((slide + 1) % slides.length)}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to discover">
            <span>Scroll to discover</span>
            <ArrowDown size={16} />
          </a>
        </section>
        <section className="intro section-pad" id="about">
          <div className="intro-photo image-wrap">
            <img
              src={photos.evening}
              alt="Shubham Nature Villa framed by the peaceful hills"
              loading="lazy"
            />
            <span className="photo-caption">A slower kind of mountain stay</span>
          </div>
          <div className="intro-copy">
            <p className="eyebrow">
              <span /> A little closer to nature
            </p>
            <h2>
              A place to pause,
              <br />
              <em>breathe and belong.</em>
            </h2>
            <p className="lead">
              Tucked into Village Panog near Shoghi, Shubham Nature Villa is a welcoming base for
              discovering the quieter side of Shimla Hills.
            </p>
            <p>
              Come for the Himalayan atmosphere, the calm of green surroundings and a comfortable
              place to return to after a day in the mountains. Whether you are here to unwind or
              explore the region, we look forward to welcoming you.
            </p>
            <div className="value-list">
              <span>
                <Check /> Peaceful natural surroundings
              </span>
              <span>
                <Check /> A relaxing mountain getaway
              </span>
              <span>
                <Check /> Convenient to Shoghi and Shimla
              </span>
            </div>
            <a className="text-link" href="#booking">
              Plan your stay <ArrowRight size={16} />
            </a>
          </div>
        </section>
        <section className="stay section-pad" id="stay">
          <div className="section-heading centered">
            <p className="eyebrow">
              <span /> Rest well, wake to the hills
            </p>
            <h2>
              A comfortable place
              <br />
              <em>to call your own.</em>
            </h2>
            <p>
              Welcoming guest accommodation, thoughtfully set in the natural calm of Shimla Hills.
            </p>
          </div>
          <div className="room-grid">
            {[
              [
                photos.roomTeal,
                "A restful retreat",
                "Comfortable, welcoming accommodation for a relaxed stay.",
              ],
              [
                photos.roomValley,
                "A view to remember",
                "A quiet space to settle in and take in the hill surroundings.",
              ],
              [
                photos.roomWood,
                "Warmth in the details",
                "An inviting interior made for slowing down after a day outdoors.",
              ],
            ].map(([image, title, copy]) => (
              <article className="room-card" key={title}>
                <div className="room-image image-wrap">
                  <img src={image} alt={title} loading="lazy" />
                  <span className="room-number">
                    0
                    {[[photos.roomTeal], [photos.roomValley], [photos.roomWood]].findIndex(
                      ([x]) => x === image,
                    ) + 1}
                  </span>
                </div>
                <div className="room-info">
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <a className="text-link" href="#booking">
                    Enquire about a stay <ArrowRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="fine-print">
            Room preferences and availability are confirmed directly with the property.
          </p>
        </section>
        <section className="nature" id="nature">
          <div className="nature-image" style={{ backgroundImage: `url("${photos.valley}")` }} />
          <div className="nature-shade" />
          <div className="nature-content">
            <p className="eyebrow light-eyebrow">
              <span /> The quiet side of the mountains
            </p>
            <h2>
              Find your peace
              <br />
              <em>in the heart of nature.</em>
            </h2>
            <p>
              Let the fresh mountain air, rolling green landscapes and unhurried pace of the Shoghi
              region set the tone for your stay.
            </p>
            <a className="button button-cream" href="#gallery">
              See the surroundings <ArrowRight size={16} />
            </a>
          </div>
          <div className="nature-note">
            <Sparkles size={18} />
            <span>
              Room to breathe.
              <br />
              Space to simply be.
            </span>
          </div>
        </section>
        <section className="destinations section-pad" id="destinations">
          <div className="section-heading">
            <p className="eyebrow">
              <span /> Make the most of the hills
            </p>
            <h2>
              Discover Shimla
              <br />
              <em>& its surroundings.</em>
            </h2>
            <p>
              From the village quiet of Panog to the storied streets of Shimla, make this your
              starting point for the region.
            </p>
          </div>
          <div className="destination-grid">
            {destinations.map((d, i) => (
              <article className="destination-card" key={d.name}>
                <img src={d.image} alt={d.name} loading="lazy" />
                <div className="destination-overlay" />
                <span className="destination-index">0{i + 1}</span>
                <div className="destination-copy">
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="essentials section-pad">
          <div className="essentials-heading">
            <p className="eyebrow">
              <span /> The essentials
            </p>
            <h2>
              Simple comforts.
              <br />
              <em>Thoughtful details.</em>
            </h2>
            <p>
              Everything about a good stay begins with feeling at ease. Our setting is made for
              comfortable accommodation, quiet surroundings and an easy base for exploring.
            </p>
          </div>
          <div className="essential-grid">
            <article>
              <span>
                <Leaf />
              </span>
              <h3>Nature, all around</h3>
              <p>Peaceful surroundings in the hills of Village Panog.</p>
            </article>
            <article>
              <span>
                <Sparkles />
              </span>
              <h3>A relaxing stay</h3>
              <p>A welcoming place to slow down and settle in.</p>
            </article>
            <article>
              <span>
                <Compass />
              </span>
              <h3>Well placed</h3>
              <p>In Shoghi, within reach of the wider Shimla region.</p>
            </article>
            <article>
              <span>
                <Clock3 />
              </span>
              <h3>Plan with us</h3>
              <p>Contact the property to confirm timings and details.</p>
            </article>
          </div>
        </section>
        <section className="experience">
          <div className="experience-inner">
            <span className="quote-mark">“</span>
            <p className="eyebrow light-eyebrow">
              <span /> A stay shaped by the setting
            </p>
            <h2>
              Come for the mountains.
              <br />
              <em>Leave with a little more calm.</em>
            </h2>
            <p>
              We believe a memorable mountain stay is made of the simple things: a comfortable
              place, a warm welcome and the beauty of being somewhere quiet.
            </p>
            <a className="button button-cream" href="#booking">
              Get in touch <ArrowRight size={16} />
            </a>
          </div>
        </section>
        <section className="gallery-section section-pad" id="gallery">
          <div className="gallery-heading">
            <div>
              <p className="eyebrow">
                <span /> A glimpse of the villa
              </p>
              <h2>
                Stay awhile.
                <br />
                <em>Take it all in.</em>
              </h2>
            </div>
            <p>A few views of the spaces and surroundings that make a stay here feel different.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((image, i) => (
              <button
                className={`gallery-item gallery-${i + 1}`}
                key={image}
                onClick={() => setLightbox(i)}
                aria-label={`Open gallery image ${i + 1}`}
              >
                <img
                  src={image}
                  alt={
                    [
                      "Villa and valley view",
                      "Guest room with thoughtful details",
                      "Villa in the evening light",
                      "Warm guest room interior",
                      "The hills at sunset",
                      "Comfortable guest room",
                    ][i]
                  }
                  loading="lazy"
                />
                <span>
                  View image <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </section>
        <section className="booking-section section-pad" id="booking">
          <div className="booking-intro">
            <p className="eyebrow light-eyebrow">
              <span /> Your mountain stay starts here
            </p>
            <h2>
              Let’s plan
              <br />
              <em>your escape.</em>
            </h2>
            <p>
              Tell us a little about your plans. Your details will open in WhatsApp so you can send
              the enquiry directly to the property.
            </p>
            <div className="booking-contact">
              <a href="tel:+916230711156">
                <Phone /> +91 62307 11156
              </a>
              <span>
                <MapPin /> Village Panog, Shoghi
              </span>
            </div>
            <p className="booking-note">
              Sending an enquiry does not confirm a reservation. Availability and stay details are
              confirmed by the property.
            </p>
          </div>
          <form className="booking-form" onSubmit={submit} noValidate>
            <div className="form-title">
              <span>01 / ENQUIRY</span>
              <h3>Tell us about your stay</h3>
            </div>
            <div className="form-grid">
              <label>
                Guest name
                <input name="guestName" autoComplete="name" placeholder="Your full name" required />
              </label>
              <label>
                Phone number
                <input
                  name="phoneNumber"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91"
                  required
                />
              </label>
              <label>
                Check-in
                <input name="checkIn" type="date" min={getLocalTodayIso()} required />
              </label>
              <label>
                Check-out
                <input name="checkOut" type="date" min={getLocalTodayIso()} required />
              </label>
              <label>
                Adults
                <input name="adults" type="number" min="1" max="99" defaultValue="2" required />
              </label>
              <label>
                Children
                <input name="children" type="number" min="0" max="99" defaultValue="0" required />
              </label>
              <label className="full-field">
                Room preference <small>(optional)</small>
                <input
                  name="roomPreference"
                  placeholder="Any preference you would like us to know?"
                />
              </label>
              <label className="full-field">
                Additional message <small>(optional)</small>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Share any other details about your visit"
                />
              </label>
            </div>
            <button className="button button-cream submit-button" type="submit">
              Send booking enquiry <ArrowRight size={16} />
            </button>
            <p
              className={`form-status ${status.includes("ready") ? "success" : ""}`}
              aria-live="polite"
            >
              {status}
            </p>
          </form>
        </section>
        <section className="timing section-pad">
          <div className="timing-icon">
            <Clock3 />
          </div>
          <div>
            <p className="eyebrow">
              <span /> Before you arrive
            </p>
            <h2>Timing &amp; arrival</h2>
            <p>
              Please contact Shubham Nature Villa directly to confirm check-in and check-out
              timings.
            </p>
          </div>
          <a className="text-link" href="tel:+916230711156">
            Call to confirm <ArrowRight size={16} />
          </a>
        </section>
        <section className="contact section-pad" id="contact">
          <div className="contact-info">
            <p className="eyebrow">
              <span /> Find your way here
            </p>
            <h2>
              We’ll be glad
              <br />
              <em>to welcome you.</em>
            </h2>
            <p className="contact-lead">Shubham Nature Villa Shimla Hills</p>
            <p className="contact-address">
              Village Panog, Shimla Hills,
              <br />
              Shoghi, Himachal Pradesh 171219, India.
            </p>
            <div className="contact-links">
              <a href="tel:+916230711156">
                <span>
                  <Phone />
                </span>
                <div>
                  <small>Call us</small>
                  <strong>+91 62307 11156</strong>
                </div>
                <ArrowRight />
              </a>
              <a href="https://wa.me/916230711156" target="_blank" rel="noreferrer">
                <span className="wa-icon">W</span>
                <div>
                  <small>Booking enquiries</small>
                  <strong>Message on WhatsApp</strong>
                </div>
                <ArrowRight />
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Shubham+Nature+Villa+Shimla+Hills"
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <MapPin />
                </span>
                <div>
                  <small>Find us</small>
                  <strong>Open Google Maps</strong>
                </div>
                <ArrowRight />
              </a>
            </div>
          </div>
          <div className="map-frame">
            <iframe
              src={mapEmbed}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Map showing Shubham Nature Villa Shimla Hills"
            />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-main">
          <div>
            <a className="brand footer-brand" href="#top">
              <span className="brand-mark">
                <Leaf size={20} />
              </span>
              <span>
                SHUBHAM <small>NATURE VILLA · SHIMLA HILLS</small>
              </span>
            </a>
            <p>A welcoming mountain stay in Village Panog, Shoghi. Find your quiet in the hills.</p>
          </div>
          <div className="footer-nav">
            <h4>Discover</h4>
            {navItems.slice(0, 4).map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </div>
          <div className="footer-nav">
            <h4>Get in touch</h4>
            <a href="tel:+916230711156">+91 62307 11156</a>
            <a href="https://wa.me/916230711156">WhatsApp</a>
            <a href="https://www.google.com/maps/search/?api=1&query=Shubham+Nature+Villa+Shimla+Hills">
              Get directions
            </a>
            <p>
              Village Panog, Shoghi,
              <br />
              Himachal Pradesh 171219
            </p>
          </div>
          <div className="footer-cta">
            <p>Ready for a little mountain air?</p>
            <a href="#booking">
              Plan your stay <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Shubham Nature Villa Shimla Hills</span>
          <a href="#top">Back to top ↑</a>
          <span>Village Panog · Shoghi · Himachal Pradesh</span>
        </div>
      </footer>
      <div className="floating-actions">
        <a
          className="float-whatsapp"
          href="https://wa.me/916230711156"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
        >
          W
        </a>
        <a className="float-call" href="tel:+916230711156" aria-label="Call Shubham Nature Villa">
          <Phone />
        </a>
      </div>
      {lightbox !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery"
          onClick={() => setLightbox(null)}
        >
          <button
            className="lightbox-close"
            aria-label="Close gallery"
            onClick={() => setLightbox(null)}
          >
            <X />
          </button>
          <button
            className="lightbox-prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + gallery.length - 1) % gallery.length);
            }}
          >
            <ChevronLeft />
          </button>
          <img
            src={gallery[lightbox]}
            alt="Shubham Nature Villa gallery"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lightbox-next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % gallery.length);
            }}
          >
            <ChevronRight />
          </button>
          <span className="lightbox-count">
            {lightbox + 1} / {gallery.length}
          </span>
        </div>
      )}
    </>
  );
}
