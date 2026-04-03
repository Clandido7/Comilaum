import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Menu as MenuIcon,
  Phone,
  ShoppingBag,
  X,
} from 'lucide-react';
import { CONTACT, LOCATIONS, MENU_CATEGORIES, ORDER_LINKS, REAL_PHOTOS, REAL_REVIEWS } from './constants';

function LinkButton({
  href,
  children,
  className,
  external = true,
}: {
  href: string;
  children: ReactNode;
  className: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className={className}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  );
}

function TikTokIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.68h-3.13v12.8a2.71 2.71 0 1 1-2.71-2.71c.3 0 .6.05.88.15V9.07a5.84 5.84 0 1 0 4.96 5.74V8.33a7.9 7.9 0 0 0 4.61 1.48V6.69h-.84Z" />
    </svg>
  );
}

function ComilaumLogo({ className = 'w-[7.5rem] h-[2.45rem] sm:w-[8.775rem] sm:h-[2.835rem]' }: { className?: string }) {
  return (
    <img
      src="/LOGO.png"
      alt=""
      aria-hidden="true"
      className={`${className} block object-contain`}
      style={{
        filter: 'brightness(0) saturate(100%) invert(100%)',
      }}
    />
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<'braga' | 'porto'>('braga');
  const [reservationForm, setReservationForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    notes: '',
  });

  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const activeLocation = LOCATIONS[selectedLocation];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleReservationChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setReservationForm((current) => ({ ...current, [name]: value }));
  };

  const handleReservationSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = [
      `Olá! Quero pedir uma reserva no Comilaum ${activeLocation.label}.`,
      `Nome: ${reservationForm.name}`,
      `Telefone: ${reservationForm.phone}`,
      `Data: ${reservationForm.date}`,
      `Hora: ${reservationForm.time}`,
      `Pessoas: ${reservationForm.guests}`,
      reservationForm.notes ? `Notas: ${reservationForm.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappHref = `https://wa.me/${activeLocation.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-charcoal text-cream selection:bg-cheddar selection:text-charcoal">
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-charcoal/95 backdrop-blur-2xl py-3 md:py-4 shadow-[0_1px_0_rgba(255,255,255,0.04)]'
            : 'bg-transparent py-5 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 flex justify-between items-center">
          <motion.a
            href="#topo"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-cheddar transition-opacity hover:opacity-85"
            aria-label="Comilaum"
          >
            <ComilaumLogo />
            <span className="sr-only">Comilaum</span>
          </motion.a>

          <div className="hidden md:flex items-center gap-10 text-sm font-bold tracking-widest text-white/60">
            <a href="#menu" className="hover:text-cheddar transition-colors">
              O Menu
            </a>
            <a href="#destaque" className="hover:text-cheddar transition-colors">
              Destaque
            </a>
            <a href="#galeria" className="hover:text-cheddar transition-colors">
              Reviews
            </a>
            <a href="#contacto" className="hover:text-cheddar transition-colors">
              Contacto
            </a>
            <a
              href="#contacto"
              className="bg-sauce text-white px-8 py-4 rounded-none font-bold hover:bg-cheddar hover:text-charcoal transition-all flex items-center gap-3 border border-white/10 uppercase"
            >
              <ShoppingBag size={16} />
              Pedir Agora
            </a>
          </div>

          <button className="md:hidden text-cream shrink-0" onClick={() => setIsMenuOpen(true)} aria-label="Abrir menu">
            <MenuIcon size={28} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-0 z-[60] bg-charcoal px-6 py-10 sm:p-10 flex flex-col justify-center"
          >
            <button
              className="absolute top-6 right-6 sm:top-8 sm:right-8"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Fechar menu"
            >
              <X size={36} />
            </button>
            <div className="flex flex-col gap-7 text-3xl sm:text-4xl font-bold tracking-tight">
              <a href="#menu" onClick={() => setIsMenuOpen(false)}>
                O Menu
              </a>
              <a href="#destaque" onClick={() => setIsMenuOpen(false)}>
                Destaque
              </a>
              <a href="#galeria" onClick={() => setIsMenuOpen(false)}>
                Reviews
              </a>
              <a href="#contacto" onClick={() => setIsMenuOpen(false)}>
                Contacto
              </a>
              <a
                href="#contacto"
                className="bg-cheddar text-charcoal p-4 sm:p-5 rounded-none text-lg sm:text-xl flex justify-center items-center gap-4 font-bold mt-4 sm:mt-6 uppercase"
              >
                Pedir Agora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="topo" className="relative min-h-[100svh] flex items-center overflow-hidden">
        <motion.div style={{ scale: heroScale, opacity: heroOpacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/15 via-charcoal/45 to-charcoal z-10" />
          <img
            src="/images/Hero.jpg"
            alt="Hambúrguer em destaque"
            className="w-full h-full object-cover brightness-90"
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-6 md:px-8 w-full pt-32 sm:pt-36 md:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl md:max-w-5xl"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block bg-cheddar text-charcoal font-bold mb-6 sm:mb-8 px-3 sm:px-4 py-1 text-[11px] sm:text-sm tracking-widest uppercase"
            >
              Braga + Porto
            </motion.span>
            <h1 className="text-[3.8rem] sm:text-8xl md:text-[11rem] font-bold leading-[0.88] mb-8 sm:mb-10 text-editorial relative">
              Delírio
              <br />
              <span className="text-cheddar italic font-medium">guloso.</span>
            </h1>
            <div className="flex flex-col lg:flex-row gap-8 lg:items-end lg:justify-between">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <a
                  href="#contacto"
                  className="w-full sm:w-auto bg-sauce text-cream px-8 sm:px-10 py-4 sm:py-5 font-bold text-base md:text-xl hover:bg-cheddar hover:text-charcoal transition-all flex items-center justify-center gap-4 group uppercase"
                >
                  <span>Quero Comer</span>
                  <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="menu" className="py-20 sm:py-28 md:py-40 px-5 sm:px-6 md:px-8 relative bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col mb-14 sm:mb-20 md:mb-28 items-center text-center">
            <div className="sticker mb-6 inline-block">Uma amostra à maneira</div>
            <h2 className="text-4xl sm:text-5xl md:text-8xl font-bold text-editorial">O Menu</h2>
            <p className="text-cream/70 font-medium mt-4 sm:mt-6 text-base md:text-xl max-w-2xl">
              O suficiente para abrir o apetite agora. O resto está no menu completo.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-14 sm:gap-y-20">
            {MENU_CATEGORIES.map((category) => (
              <div key={category.id} className="relative">
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 text-cheddar border-b border-white/10 pb-4 sm:pb-5">
                  {category.title}
                </h3>
                <div className="space-y-6 sm:space-y-8">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className={`group relative ${
                        item.highlight ? 'bg-white/5 p-5 sm:p-6 md:p-8 sm:-mx-2 md:-mx-6 border-l-4 border-cheddar' : ''
                      }`}
                    >
                      {item.highlight && (
                        <div className="absolute -top-3 right-0 badge-pop text-[10px] py-1 px-3">Destaque</div>
                      )}
                      <div className="flex justify-between items-start sm:items-baseline mb-3 gap-4">
                        <h4 className="text-xl sm:text-2xl md:text-3xl font-bold group-hover:text-cheddar transition-colors">
                          {item.name}
                        </h4>
                        <div className="flex-grow border-b border-dashed border-white/20 relative top-[-8px]" />
                        <span className="text-cheddar font-display font-bold text-xl sm:text-2xl md:text-3xl shrink-0">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-cream/60 text-base sm:text-lg leading-relaxed font-medium max-w-[90%]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 sm:mt-20 md:mt-24 text-center">
            <LinkButton
              href={CONTACT.menuPdfHref}
              className="w-full sm:w-auto bg-sauce text-cream px-8 sm:px-10 py-4 sm:py-5 font-bold text-base md:text-xl hover:bg-cheddar hover:text-charcoal transition-all uppercase inline-flex items-center justify-center gap-4 group"
            >
              Ver Menu Completo
              <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
            </LinkButton>
          </div>
        </div>
      </section>

      <section id="destaque" className="py-20 sm:py-28 md:py-44 relative overflow-hidden bg-black">
        <div className="absolute inset-0 spotlight opacity-60" />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 md:gap-24 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="relative z-10"
            >
              <img
                src="/images/O%20Atinadinho.png"
                alt="O Atinadinho"
                className="w-[80%] sm:w-[86%] max-w-[18rem] sm:max-w-[34rem] h-auto mx-auto mega-shadow"
              />
            </motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] sm:w-[180%] sm:h-[180%] bg-cheddar/10 blur-[120px] sm:blur-[150px] -z-10" />
          </div>
          <div className="relative z-20">
            <div className="sticker mb-6 inline-block">A estrela da casa</div>
            <h2 className="text-[3rem] sm:text-5xl md:text-[6rem] lg:text-[6.8rem] font-bold mb-8 sm:mb-10 leading-[0.95] text-editorial whitespace-normal sm:whitespace-nowrap">
              O Atinadinho
            </h2>
            <p className="text-xl sm:text-2xl md:text-4xl text-cream mb-8 sm:mb-10 leading-tight font-medium italic">
              O tipo de hambúrguer que chega à mesa já com a mania que manda nisto tudo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <LinkButton
                href={ORDER_LINKS[2].href}
                className="w-full sm:w-auto bg-sauce text-cream px-8 sm:px-12 py-4 sm:py-6 font-bold text-base md:text-xl hover:bg-cheddar hover:text-charcoal transition-all uppercase text-center"
              >
                Pedir no Uber Eats
              </LinkButton>
              <a
                href="#menu"
                className="w-full sm:w-auto bg-white/5 text-white border border-white/10 px-8 sm:px-12 py-4 sm:py-6 font-bold text-base md:text-xl hover:bg-white/10 transition-all uppercase text-center"
              >
                Ver no Menu
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="galeria" className="py-20 sm:py-28 md:py-40 px-5 sm:px-6 md:px-8 relative overflow-hidden bg-black">
        <div className="hidden md:block absolute top-0 left-6 md:left-8 sticker z-20">#ocomilaum</div>
        <div className="hidden md:block absolute bottom-0 right-6 md:right-8 badge-pop z-20">Prova real</div>
        <div className="max-w-7xl mx-auto text-center mb-14 sm:mb-16 md:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-bold mb-5 sm:mb-6 text-editorial">Quem já foi, volta</h2>
          <p className="text-cheddar font-medium tracking-widest text-base md:text-lg uppercase">
            A marca vive na mesa, nas reviews e nas redes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 max-w-6xl mx-auto mb-8 sm:mb-10 md:mb-12">
          {REAL_PHOTOS.map((photo, index) => (
            <motion.div
              key={photo.src}
              whileHover={{ scale: 0.97, rotate: index % 2 === 0 ? 1.5 : -1.5 }}
              className="aspect-[4/4.8] bg-white/5 rounded-none overflow-hidden group relative border-2 border-white/5 hover:border-cheddar transition-all"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-5 max-w-6xl mx-auto">
          {REAL_REVIEWS.map((review) => (
            <a
              key={`${review.author}-${review.date}`}
              href={review.href}
              target="_blank"
              rel="noreferrer"
              className="group border border-white/10 bg-white/5 p-5 md:p-6 hover:border-cheddar hover:bg-white/8 transition-all min-h-full"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <p className="text-cheddar text-[10px] tracking-[0.24em] uppercase">{review.source}</p>
                <p className="text-white/50 text-[10px] uppercase tracking-[0.24em]">{review.rating}</p>
              </div>
              <p className="text-base md:text-lg leading-relaxed text-cream/92 mb-4">{review.text}</p>
              <div className="flex items-center justify-between gap-3 text-[10px] md:text-xs font-bold tracking-[0.18em] uppercase text-white/70 group-hover:text-cheddar transition-colors">
                <span>
                  {review.author} • {review.date}
                </span>
                <ArrowRight size={14} />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="contacto" className="py-20 sm:py-24 md:py-32 px-5 sm:px-6 md:px-8 relative bg-charcoal border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
            <div>
              <div className="sticker mb-6 inline-block">Casa de {activeLocation.label}</div>
              <h2 className="text-4xl sm:text-5xl md:text-8xl font-bold mb-6 sm:mb-8 text-editorial">Vem com fome.</h2>
              <p className="text-cream/70 font-medium text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-lg">
                O plano mais simples é ligar, abrir o mapa ou escolher uma plataforma de delivery.
              </p>

              <div className="inline-flex w-full sm:w-auto p-1 border border-white/10 bg-white/[0.03] mb-8 sm:mb-10">
                {(['braga', 'porto'] as const).map((locationKey) => {
                  const location = LOCATIONS[locationKey];
                  const active = selectedLocation === locationKey;

                  return (
                    <button
                      key={locationKey}
                      type="button"
                      onClick={() => setSelectedLocation(locationKey)}
                      className={`flex-1 sm:flex-none px-5 py-3 text-sm font-bold tracking-widest uppercase transition-all ${
                        active ? 'bg-cheddar text-charcoal' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      {location.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-7 sm:space-y-8 mb-10 sm:mb-12">
                <div className="flex items-start gap-4">
                  <Phone className="text-cheddar shrink-0 mt-1" size={28} />
                  <div>
                    <h4 className="font-display font-bold text-xl sm:text-2xl text-white mb-1">Ligar para reservar</h4>
                    <a href={activeLocation.phoneHref} className="text-cream/70 font-medium text-base sm:text-lg hover:text-cheddar transition-colors">
                      {activeLocation.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="text-cheddar shrink-0 mt-1" size={28} />
                  <div>
                    <h4 className="font-display font-bold text-xl sm:text-2xl text-white mb-1">Morada</h4>
                    <p className="text-cream/70 font-medium text-base sm:text-lg mb-3">
                      {activeLocation.addressLine1},
                      <br />
                      {activeLocation.addressLine2}
                    </p>
                    <a
                      href={activeLocation.mapHref}
                      target="_blank"
                      rel="noreferrer"
                      className="text-cheddar font-bold uppercase tracking-widest text-sm hover:text-white transition-colors flex items-center gap-2"
                    >
                      Abrir no Google Maps <ArrowRight size={16} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="text-cheddar shrink-0 mt-1" size={28} />
                  <div>
                    <h4 className="font-display font-bold text-xl sm:text-2xl text-white mb-1">Horário</h4>
                    <div className="text-cream/70 font-medium text-base sm:text-lg space-y-1">
                      <p>Domingo a Quinta: 19h00 - 00h00</p>
                      <p>Sexta e Sábado: 19h00 - 00h30</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={activeLocation.phoneHref}
                  className="w-full sm:w-auto bg-cheddar text-charcoal px-8 sm:px-10 py-4 sm:py-5 font-bold text-base sm:text-lg hover:bg-white transition-all uppercase text-center"
                >
                  Ligar agora
                </a>
              </div>
            </div>

            <div className="border border-white/10 bg-white/[0.03] p-5 sm:p-6 md:p-8 lg:mt-40">
              <div className="mb-6">
                <p className="text-cheddar text-xs tracking-[0.32em] uppercase mb-3">Pedido de reserva</p>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">Reserva pelo site</h3>
                <p className="text-cream/60 text-sm sm:text-base md:text-lg leading-relaxed">
                  Preenche os dados para a casa de {activeLocation.label} e abrimos um pedido de reserva já pronto a enviar.
                </p>
              </div>

              <form onSubmit={handleReservationSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-[11px] tracking-[0.28em] uppercase text-white/40 mb-2">Nome</span>
                    <input
                      required
                      name="name"
                      value={reservationForm.name}
                      onChange={handleReservationChange}
                      className="w-full border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-cheddar transition-colors"
                      placeholder="O teu nome"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-[11px] tracking-[0.28em] uppercase text-white/40 mb-2">Telefone</span>
                    <input
                      required
                      name="phone"
                      value={reservationForm.phone}
                      onChange={handleReservationChange}
                      className="w-full border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-cheddar transition-colors"
                      placeholder="Contacto"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="block">
                    <span className="block text-[11px] tracking-[0.28em] uppercase text-white/40 mb-2">Data (dd/mm/aaaa)</span>
                    <input
                      required
                      type="text"
                      name="date"
                      value={reservationForm.date}
                      onChange={handleReservationChange}
                      inputMode="numeric"
                      pattern="\d{2}/\d{2}/\d{4}"
                      placeholder="dd/mm/aaaa"
                      className="w-full border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-cheddar transition-colors"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-[11px] tracking-[0.28em] uppercase text-white/40 mb-2">Hora (24h)</span>
                    <input
                      required
                      type="time"
                      name="time"
                      value={reservationForm.time}
                      onChange={handleReservationChange}
                      step={900}
                      className="w-full border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-cheddar transition-colors"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-[11px] tracking-[0.28em] uppercase text-white/40 mb-2">Pessoas</span>
                    <select
                      name="guests"
                      value={reservationForm.guests}
                      onChange={handleReservationChange}
                      className="w-full border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-cheddar transition-colors"
                    >
                      {['2', '3', '4', '5', '6', '7', '8+'].map((guests) => (
                        <option key={guests} value={guests}>
                          {guests}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="block text-[11px] tracking-[0.28em] uppercase text-white/40 mb-2">Notas</span>
                  <textarea
                    name="notes"
                    value={reservationForm.notes}
                    onChange={handleReservationChange}
                    rows={4}
                    className="w-full border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-cheddar transition-colors resize-none"
                    placeholder="Aniversário, cadeira de bebé, pedido especial..."
                  />
                </label>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-cheddar text-charcoal px-8 py-4 font-bold text-sm md:text-base tracking-widest uppercase hover:bg-white transition-all"
                  >
                    Enviar pedido de reserva
                  </button>
                  <a
                    href={CONTACT.phoneHref}
                    className="w-full sm:w-auto border border-white/10 bg-black/20 px-8 py-4 font-bold text-sm md:text-base tracking-widest uppercase text-center hover:border-cheddar hover:text-cheddar transition-all"
                  >
                    Ligar em vez disso
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black py-8 sm:py-10 px-5 sm:px-6 md:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr_1fr] gap-8 sm:gap-10 items-start">
            <div>
              <div className="mb-4 text-cheddar" aria-label="Comilaum">
                <ComilaumLogo className="w-[8.5rem] h-[2.75rem] sm:w-[9.7875rem] sm:h-[3.1725rem]" />
                <span className="sr-only">Comilaum</span>
              </div>
              <p className="text-white/55 text-base leading-relaxed max-w-sm">
                Hambúrgueres, francesinhas e comfort food com casas em Braga e no Porto.
              </p>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex mt-5 text-white/70 hover:text-cheddar transition-colors text-sm font-medium tracking-widest uppercase"
              >
                Ligar: {CONTACT.phoneDisplay}
              </a>
              <div className="flex gap-4 mt-4">
                <a
                  href={CONTACT.instagramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/40 hover:text-cheddar transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={22} />
                </a>
                <a
                  href={CONTACT.tiktokHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/40 hover:text-cheddar transition-colors"
                  aria-label="TikTok"
                >
                  <TikTokIcon size={22} />
                </a>
                <a
                  href={CONTACT.facebookHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/40 hover:text-cheddar transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={22} />
                </a>
              </div>
            </div>

            <div>
              <p className="text-cheddar text-xs tracking-[0.3em] uppercase mb-4">Casas</p>
              <div className="space-y-5 text-white/60">
                <div>
                  <p className="text-white font-semibold mb-1">{LOCATIONS.braga.label}</p>
                  <p>{LOCATIONS.braga.addressLine1}</p>
                  <p>{LOCATIONS.braga.addressLine2}</p>
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">{LOCATIONS.porto.label}</p>
                  <p>{LOCATIONS.porto.addressLine1}</p>
                  <p>{LOCATIONS.porto.addressLine2}</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-cheddar text-xs tracking-[0.3em] uppercase mb-4">Navegação</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm font-medium tracking-widest uppercase text-white/45">
                <a href="#menu" className="hover:text-cheddar transition-colors">
                  Menu
                </a>
                <a href="#destaque" className="hover:text-cheddar transition-colors">
                  Destaque
                </a>
                <a href="#galeria" className="hover:text-cheddar transition-colors">
                  Reviews
                </a>
                <a href="#contacto" className="hover:text-cheddar transition-colors">
                  Reservas
                </a>
                <a href={CONTACT.instagramHref} target="_blank" rel="noreferrer" className="hover:text-cheddar transition-colors">
                  Instagram
                </a>
                <a href={CONTACT.facebookHref} target="_blank" rel="noreferrer" className="hover:text-cheddar transition-colors">
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-5">
            <p className="text-white/40 text-sm font-medium tracking-widest uppercase text-center md:text-left">
              Comilaum em Braga e Porto
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
