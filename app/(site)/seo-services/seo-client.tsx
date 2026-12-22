"use client"
import { useEffect, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleCheck,
  Code2,
  Globe2,
  Layers3,
  Link2,
  Menu,
  MousePointer2,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react"
import Image from "next/image"
import { AuditForm } from "./audit-form"

const services = [
  [
    Search,
    "SEO Audit & Strategy",
    "Find the gaps holding you back and get a clear, prioritised roadmap for sustainable growth.",
  ],
  [
    Code2,
    "Technical SEO",
    "Make it easy for search engines to find, understand and rank your website.",
  ],
  [
    Target,
    "Keyword & Content",
    "Show up for the questions your customers are asking, with content made to convert.",
  ],
  [
    Link2,
    "Authority Building",
    "Earn relevant links and build the trust signals that make your brand stand out.",
  ],
  [
    Globe2,
    "Local & Global SEO",
    "Reach the right people in the right places, whether around the corner or around the world.",
  ],
  [
    Sparkles,
    "AI Search Visibility",
    "Get your brand ready to be discovered in AI answers and emerging search experiences.",
  ],
] as const
const industries = [
  [
    "Business Website",
    "https://digitalfueled.com/images/OnlineProject/FullSmallSizeProject/allykart.png",
  ],
  [
    "Corporate Website",
    "https://digitalfueled.com/images/OnlineProject/FullSmallSizeProject/sehgal.png",
  ],
  [
    "Progressive Web Apps",
    "https://digitalfueled.com/images/OnlineProject/FullSmallSizeProject/opa.png",
  ],
  [
    "Portfolio Website",
    "https://digitalfueled.com/images/OnlineProject/FullSmallSizeProject/pune-reality.png",
  ],
  [
    "SaaS Applications",
    "https://digitalfueled.com/images/OnlineProject/FullSmallSizeProject/supervity.png",
  ],
  [
    "Landing Pages",
    "https://digitalfueled.com/images/OnlineProject/FullSmallSizeProject/echo.png",
  ],
]
const faqs = [
  [
    "How long does SEO take to show results?",
    "SEO is a long-term investment. Technical improvements can make an early difference, while meaningful organic growth often develops over several months. Timing depends on your website, competition and goals.",
  ],
  [
    "What is included in the free SEO audit?",
    "We review your website’s search visibility, technical health and opportunities, then share practical next steps tailored to your business.",
  ],
  [
    "Do you work with businesses outside India?",
    "Yes. Search strategies can be tailored to local, national and international audiences, depending on where your customers are.",
  ],
  [
    "What is AI search optimisation?",
    "AI search optimisation helps make your content clear, useful and accessible across emerging answer engines, alongside a strong foundation in traditional SEO.",
  ],
]

const clients = [
  {
    id: 1,
    src: "/images/client/sehgalneohospital.jpg",
    alt: "Sehgal Hospital",
  },
  { id: 2, src: "/images/client/canon.jpg", alt: "Canon" },
  { id: 3, src: "/images/client/WWF.jpg", alt: "WWF" },
  { id: 4, src: "/images/client/Agarwal-packers.jpg", alt: "Agarwal Packers" },
  { id: 5, src: "/images/client/caho.jpg", alt: "CAHO" },
  { id: 6, src: "/images/client/ahpi.jpg", alt: "AHPI" },
  { id: 7, src: "/images/client/supervity.webp", alt: "Fashion TV" },
  { id: 8, src: "/images/client/Gaur-City-mall.jpg", alt: "Gaur Mall" },
  { id: 9, src: "/images/client/havells-logo.png", alt: "Havells" },
  { id: 10, src: "/images/client/PIndBaluchi.png", alt: "Pind Baluchi" },
  { id: 11, src: "/images/client/magik-logo.png", alt: "Magik" },
  { id: 12, src: "/images/client/paraslogo.png", alt: "Paras" },
  { id: 13, src: "/images/client/century-led.png", alt: "Century" },
  { id: 14, src: "/images/client/fabpiks.jpg", alt: "FabPiks" },
  { id: 15, src: "/images/client/venturaindia.jpg", alt: "Ventura" },
  { id: 16, src: "/images/client/mygleeo.jpg", alt: "Gleeo Health" },
  { id: 17, src: "/images/client/adtu.jpg", alt: "ADTU" },
  { id: 18, src: "/images/client/fhrai.png", alt: "FHRAI" },
  { id: 19, src: "/images/client/harmonia.png", alt: "Blue Bells" },
  { id: 20, src: "/images/client/dost.jpg", alt: "Dost" },
  {
    id: 21,
    src: "/images/client/scientificpathology-logo-hp.png",
    alt: "Scientific Pathology",
  },
  { id: 22, src: "/images/client/finedge-logo.png", alt: "Finedge" },
  { id: 23, src: "/images/client/indorama.svg", alt: "Indorama" },
  { id: 24, src: "/images/client/rg.jpg", alt: "Rate Gain" },
  { id: 25, src: "/images/client/BalajiTyping.jpg", alt: "BalajiTyping" },
  { id: 26, src: "/images/client/blue-bell.png", alt: "Blue Bells" },
  { id: 27, src: "/images/client/p4psi.jpg", alt: "p4psi" },
  { id: 28, src: "/images/client/prakash.svg", alt: "Prakash" },
  { id: 29, src: "/images/client/AGRI-PRO.jpg", alt: "AGRI-PRO" },
  { id: 30, src: "/images/client/century-led.png", alt: "century-led" },
  // { id: 31, src: "/images/client/bschool.png", alt: "bhartiyaschoolnigeria" },
  // { id: 32, src: "/images/client/moddern-collage.png", alt: "Moddern Collage" },
]

const wrap =
  "mx-auto w-[calc(100%-36px)] max-w-[1280px] md:w-[calc(100%-48px)] xl:w-[calc(100%-100px)]"
const section = "py-[50px] md:py-20 lg:py-[70px]"
const heading =
  "mt-5 mb-[22px] font-mono text-[42px] leading-[1.08] md:text-[55px]"
const button =
  "inline-flex items-center justify-center gap-6 rounded-[5px] bg-[#0b37cb] px-5 py-[17px] text-xs font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-black hover:shadow-lg"
const under =
  "inline-flex items-center gap-4 border-b border-[#a8c4e3] pb-2 text-xs font-bold text-[#0b37cb] transition hover:gap-5"
function Label({
  children,
  light = false,
}: {
  children: React.ReactNode
  light?: boolean
}) {
  return (
    <div
      className={`flex items-center gap-2.5 text-[10px] font-extrabold tracking-[1.8px] ${light ? "text-[#a8cbfa]" : "text-[#00339c]"}`}
    >
      <span
        className={`size-1.75 shrink-0 rounded-full ${light ? "bg-[#89bfff]" : "bg-[#00339c]"}`}
      />
      {children}
    </div>
  )
}

// function AuditForm() {
//   const [sent, setSent] = useState(false)
//   const field =
//     "mt-2 h-11 w-full rounded border border-[#dce3ed] px-3 text-sm font-normal text-[#26384f] outline-none transition placeholder:text-[#97a4b7] focus:border-[#4c91ff] focus:ring-2 focus:ring-blue-100"
//   return (
//     <div
//       id="audit"
//       className="animate-rise rounded-xl border border-[#e3eaf4] bg-white px-5 py-7 shadow-[0_20px_65px_rgba(42,71,100,.09)] md:px-8"
//     >
//       <div className="text-center">
//         <h2 className="font-mono text-2xl">
//           Let’s discuss your project.
//         </h2>
//         <p className="mt-2 mb-6 leading-[1.7] text-[#333] text-sm">
//           Share your details, and we’ll book a call at your preferred time.
//         </p>
//       </div>
//       {sent ? (
//         <div className="py-10 text-[#396eac]">
//           <CircleCheck size={34} />
//           <h3 className="mt-4 font-heading text-xl text-[#15243a]">
//             Thanks for reaching out!
//           </h3>
//           <p className="mt-2 text-[#111827]">
//             This is a demo form. Connect it to your preferred lead capture
//             service to receive submissions.
//           </p>
//           <button
//             className="mt-4 flex items-center gap-2 text-sm font-bold"
//             onClick={() => setSent(false)}
//           >
//             Send another enquiry <ArrowRight size={15} />
//           </button>
//         </div>
//       ) : (
//         <form
//           onSubmit={(e) => {
//             e.preventDefault()
//             setSent(true)
//           }}
//         >
//           <div className="grid grid-cols-1 gap-4 min-[400px]:grid-cols-2">
//             <label className="text-xs font-bold text-[#26384f]">
//               Your Name
//               <input
//                 className={field}
//                 name="name"
//                 required
//                 placeholder="Enter Your Name"
//                 autoComplete="name"
//               />
//             </label>
//             <label className="text-xs font-bold text-[#26384f]">
//               Your Email
//               <input
//                 className={field}
//                 name="email"
//                 required
//                 type="email"
//                 placeholder="Enter Your Email"
//                 autoComplete="email"
//               />
//             </label>
//             <label className="text-xs font-bold text-[#26384f]">
//               Your Phone Number
//               <input
//                 className={field}
//                 name="phone"
//                 required
//                 type="tel"
//                 placeholder="Enter Phone Number"
//                 autoComplete="tel"
//               />
//             </label>
//             <label className="text-xs font-bold text-[#26384f]">
//               What are you looking for?
//               <span className="relative block">
//                 <select
//                   className={`${field} appearance-none bg-white pr-9`}
//                   name="service"
//                   required
//                   defaultValue=""
//                 >
//                   <option value="" disabled>
//                     Select Service..
//                   </option>
//                   <option>Website Design and Development</option>
//                   <option>Mobile App Development</option>
//                   <option>Digital Marketing</option>
//                   <option>Game Development</option>
//                   <option>Search Engine Optimization (SEO)</option>
//                   <option>Other</option>
//                 </select>
//                 <ChevronDown
//                   size={16}
//                   className="pointer-events-none absolute top-[22px] right-3 text-[#66778a]"
//                 />
//               </span>
//             </label>
//             <label className="text-xs font-bold text-[#26384f] min-[400px]:col-span-2">
//               Project Brief
//               <textarea
//                 className="mt-2 min-h-[96px] w-full resize-y rounded border border-[#dce3ed] px-3 py-3 text-sm font-normal text-[#26384f] transition outline-none placeholder:text-[#97a4b7] focus:border-[#4c91ff] focus:ring-2 focus:ring-blue-100"
//                 name="projectBrief"
//                 placeholder="Enter Your Message"
//               />
//             </label>
//           </div>
//           <button
//             type="submit"
//             className="mt-5 flex h-[49px] w-full items-center justify-center gap-4 rounded bg-[#0b37cb] text-sm font-bold text-white transition hover:bg-[#174881]"
//           >
//             Submit <ArrowRight size={18} />
//           </button>
//         </form>
//       )}
//     </div>
//   )
// }
function IndustriesCarousel() {
  const [viewportRef, api] = useEmblaCarousel({ align: "start", loop: true })
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (
      !api ||
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return
    const timer = window.setInterval(() => api.scrollNext(), 3500)
    return () => window.clearInterval(timer)
  }, [api, paused])
  return (
    <section className={`${section} bg-white`} id="industries">
      <div
        className={`${wrap} grid items-center gap-7 md:grid-cols-[260px_minmax(0,1fr)] md:gap-[30px] lg:grid-cols-[310px_minmax(0,1fr)] lg:gap-[55px]`}
      >
        <div>
          {/* <Label>INDUSTRIES WE SERVE</Label> */}
          <h2 className={heading}>
            Industires We{" "}
            <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
              Serve.
            </span>
          </h2>
          <p className="max-w-[290px] leading-[1.7] text-[#333]">
            Every industry has its own story. We help the right people discover
            yours.
          </p>
          <div className="mt-7 flex gap-2.5">
            {(
              [
                [ArrowLeft, "Previous industries", () => api?.scrollPrev()],
                [ArrowRight, "Next industries", () => api?.scrollNext()],
              ] as const
            ).map(([Icon, label, action]) => (
              <button
                key={label}
                onClick={action}
                aria-label={label}
                className="grid h-[45px] w-[45px] place-items-center rounded-full border border-[#c8d8eb] bg-white text-[#0b37cb] transition hover:-translate-y-0.5 hover:bg-[#0b37cb] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
              >
                <Icon size={20} />
              </button>
            ))}
          </div>
        </div>
        <div
          className="min-w-0"
          role="region"
          aria-roledescription="carousel"
          aria-label="Industries we serve"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false)
          }}
        >
          <div className="overflow-hidden" ref={viewportRef}>
            <div className="-ml-4 flex touch-pan-y">
              {industries.map(([title, image], i) => (
                <div
                  key={title}
                  className="min-w-0 flex-[0_0_72%] pl-4 min-[430px]:flex-[0_0_72%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${industries.length}`}
                >
                  <article className="group relative overflow-hidden rounded-lg bg-gray-200 p-3">
                    <div className="h-50 overflow-hidden rounded-sm">
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div>
                      <h3 className="mt-4 mb-5 font-mono text-xl leading-tight font-thin text-black">
                        {title}
                      </h3>
                      <a
                        className="flex w-full items-center justify-between rounded-sm bg-white px-4 py-3.5 text-base font-semibold text-black transition-all hover:bg-[#0b37cb] hover:text-white"
                        href="/contact"
                      >
                        Start Now
                        <ArrowUpRight size={18} />
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function TestimonialCarousel() {
  const [ref, api] = useEmblaCarousel({ align: "start", loop: true })
  const [paused, setPaused] = useState(false)
  const [selected, setSelected] = useState(0)
  useEffect(() => {
    if (!api) return
    const update = () => setSelected(api.selectedScrollSnap())
    update()
    api.on("select", update)
    return () => {
      api.off("select", update)
    }
  }, [api])
  useEffect(() => {
    if (
      !api ||
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return
    const timer = window.setInterval(() => api.scrollNext(), 5000)
    return () => window.clearInterval(timer)
  }, [api, paused])
  const quotes = [
    [
      "A space to share how your team made search strategy clearer, more collaborative, and more connected to business goals.",
      "01",
      "Strategy & collaboration",
    ],
    [
      "A space for a real client story about the difference a focused organic growth strategy made for their business.",
      "02",
      "Organic growth",
    ],
    [
      "A space to highlight the communication, expertise, and ongoing support your clients value most.",
      "03",
      "A true partnership",
    ],
  ]
  return (
    <section
      className={`${section} overflow-hidden bg-white`}
      id="testimonials"
    >
      <div className={wrap}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
          <div>
            <Label>WORDS FROM OUR PARTNERS</Label>
            <h2 className={`${heading} mb-0`}>
              Good work. Great people.
              <br />
              <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
                Better together.
              </span>
            </h2>
          </div>
          <div className="max-w-[340px]">
            <p className="leading-[1.7] text-[#333]">
              The best results start with a partnership built on trust, clarity,
              and a shared vision for growth.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                onClick={() => api?.scrollPrev()}
                aria-label="Previous testimonial"
                className="grid h-11 w-11 place-items-center rounded-full border border-[#c7d9ee] bg-white text-[#0b37cb] transition hover:-translate-y-0.5 hover:bg-[#0b37cb] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
              >
                <ArrowLeft size={19} />
              </button>
              <button
                onClick={() => api?.scrollNext()}
                aria-label="Next testimonial"
                className="grid h-11 w-11 place-items-center rounded-full border border-[#c7d9ee] bg-white text-[#0b37cb] transition hover:-translate-y-0.5 hover:bg-[#0b37cb] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonial placeholders"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false)
          }}
        >
          <div ref={ref} className="overflow-hidden">
            <div className="-ml-4 flex touch-pan-y">
              {quotes.map(([quote, num, tag], i) => (
                <div
                  className="min-w-0 flex-[0_0_100%] pl-4 md:flex-[0_0_50%] lg:flex-[0_0_41%]"
                  key={num}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${quotes.length}`}
                >
                  <article className="relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-xl border border-[#dce8f5] bg-white p-7 shadow-[0_12px_35px_rgba(32,75,128,.05)] sm:p-9">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div
                          className="text-sm tracking-[4px] text-[#e3a938]"
                          aria-label="Five decorative stars"
                        >
                          ★★★★★
                        </div>
                        <span className="mt-3 inline-block rounded-full bg-[#edf5ff] px-3 py-1 text-[10px] font-bold tracking-[1px] text-[#5683b8] uppercase">
                          {tag}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="-mt-4 font-mono text-[82px] leading-none text-[#d9e9fa]"
                      >
                        “
                      </span>
                    </div>
                    <blockquote className="my-7 flex-1 font-mono text-xl leading-[1.45] tracking-[-.3px] text-[#1a3557] sm:text-[23px]">
                      “{quote}”
                    </blockquote>
                    <div className="flex items-center gap-3 border-t border-[#e8eff7] pt-5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e6f1ff] text-xs font-bold text-[#4978b1]">
                        {num}
                      </span>
                      <div>
                        <strong className="block text-sm text-[#1a3557]">
                          Client testimonial
                        </strong>
                        <small className="mt-1 block text-xs text-[#71849b]">
                          Placeholder · add an approved quote
                        </small>
                      </div>
                      <span className="ml-auto text-[#a3bddb]">
                        <ArrowUpRight size={19} />
                      </span>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function ClientLogo({ client }: { client: (typeof clients)[number] }) {
  const [missing, setMissing] = useState(false)
  return (
    <div className="flex h-24 w-[190px] shrink-0 items-center justify-center rounded-lg border border-[#e1eaf5] bg-[#f9fbfe] px-6 py-4 md:w-[220px]">
      {missing ? (
        <span className="text-center text-sm font-semibold text-[#8da3be]">
          {client.alt}
        </span>
      ) : (
        <img
          src={client.src}
          alt={client.alt}
          onError={() => setMissing(true)}
          className="max-h-full max-w-full object-contain"
        />
      )}
    </div>
  )
}

export default function SeoClient() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const elements = document.querySelectorAll(
      "main section:not(:first-of-type) article"
    )
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0", "translate-y-5")
            observer.unobserve(entry.target)
          }
        }),
      { threshold: 0.1 }
    )
    elements.forEach((el) => {
      el.classList.add(
        "opacity-0",
        "translate-y-5",
        "transition-all",
        "duration-700"
      )
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return (
    <main id="contact" className="text-[#15243a]">
      <section className="relative overflow-hidden bg-[#f3f7ff]">
        <div className="pointer-events-none absolute -top-[360px] -left-[170px] h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle,#d8e9ff_0%,transparent_70%)] opacity-65" />
        <div
          className={`${wrap} relative grid items-center gap-9 pt-12 pb-12 md:grid-cols-[1.1fr_.9fr] md:gap-9 md:pt-[68px] lg:gap-[90px]`}
        >
          <div className="animate-rise">
            <Label>SEO THAT MEANS BUSINESS</Label>
            <h1 className="mt-6 mb-6 font-mono text-[55px] leading-[1.02] md:text-[57px] lg:text-[clamp(42px,5.25vw,58px)]">
              Best SEO Services Company in{" "}
              <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
                Delhi NCR
              </span>
            </h1>
            {/* <p className="mb-2.5 max-w-[490px] text-lg leading-[1.55] font-semibold text-[#333]">
              Your next customer is searching for you. Let’s make sure they find
              you first.
            </p> */}
            <p className="max-w-[490px] leading-[1.7] text-[#333]">
              From creating scroll-stopping campaigns to driving meaningful
              conversions, we empower brands to win online. Our full-suite
              digital marketing solutions are built to boost visibility,
              engagement, and long-term success.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a className={button} href="#audit">
                Request Your Proposal <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="mt-9 flex items-center gap-3 border-t border-[#dce6f3] pt-6">
              <div className="flex pl-1">
                {[
                  "photo-1500648767791-00dcc994a43e",
                  "photo-1534528741775-53994a69daeb",
                  "photo-1507003211169-0a1dd7228f2d",
                ].map((src) => (
                  <img
                    key={src}
                    src={`https://images.unsplash.com/${src}?w=100&h=100&fit=crop&crop=faces`}
                    alt=""
                    className="-ml-1 h-10 w-10 rounded-full border-2 border-[#f3f7ff] object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="text-xs tracking-[2px] text-[#eea321]">
                  ★★★★★
                </div>
                <span className="text-xs text-[#333]">
                  Made for ambitious businesses
                </span>
              </div>
            </div>
          </div>
          <AuditForm  defaultService="SEO"/>
        </div>
      </section>
      <section className="border-b border-[#eaf0f7]">
        <div
          className={`${wrap} grid grid-cols-2 items-center gap-5 py-6 md:flex md:min-h-[95px] md:justify-between`}
        >
          <div className="col-span-2 text-[9px] leading-[1.8] tracking-[1.3px] text-[#9baabd]">
            BUILT FOR THE WAY
            <br />
            <strong className="text-[#5a6e88]">PEOPLE SEARCH TODAY</strong>
          </div>
          {[
            [Search, "Google", "Search"],
            [Sparkles, "AI", "Answers"],
            [MousePointer2, "Qualified", "Traffic"],
            [TrendingUp, "Real", "Growth"],
          ].map(([Icon, a, b]) => (
            <div
              key={a as string}
              className="flex items-center gap-2 text-[#7189a4]"
            >
              {typeof Icon !== "string" && <Icon size={21} />}
              <span className="text-sm font-bold lg:text-[17px]">
                {a as string}{" "}
                <small className="text-xs font-normal lg:text-sm">
                  {b as string}
                </small>
              </span>
            </div>
          ))}
        </div>
      </section>
      <section className={section} id="why">
        <div
          className={`${wrap} grid items-center gap-11 md:grid-cols-2 md:gap-14 lg:gap-[110px]`}
        >
          <div className="relative mr-5 h-[310px] md:mr-0 md:h-[435px]">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85"
              alt="A team collaborating around a table"
              className="h-full w-full rounded-lg object-cover"
            />
            <div className="absolute top-5 left-5 grid h-[38px] w-[38px] place-items-center rounded-full bg-[#c5dfff] text-[26px] text-[#245b9c]">
              ✳
            </div>
            <div className="absolute -right-5 bottom-6 flex items-center gap-3 rounded-lg bg-white px-5 py-4 shadow-xl md:-right-9">
              <span className="grid h-10 w-10 place-items-center rounded bg-[#e8f2ff] text-[#4b7db8]">
                <TrendingUp size={22} />
              </span>
              <span>
                <strong className="block text-xs">Growth, with purpose.</strong>
                <small className="mt-1 block text-[10px] text-[#9eaebf]">
                  More than just rankings.
                </small>
              </span>
            </div>
          </div>
          <div>
            <Label>THE SEARCHWELL DIFFERENCE</Label>
            <h2 className={heading}>
              More visibility.
              <br />
              <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
                More possibility.
              </span>
            </h2>
            <p className="mb-4 text-lg leading-[1.65] font-semibold text-[#333]">
              Good SEO isn’t just about being seen. It’s about being found by
              the right people, at the right moment.
            </p>
            <p className="leading-[1.7] text-[#333]">
              From technical fixes to content that answers real questions, we
              connect the dots between search and the goals that matter to your
              business.
            </p>
            <div className="my-7 grid grid-cols-1 gap-4 border-t border-[#dfe7f1] pt-6 min-[400px]:grid-cols-2">
              {[
                "A strategy built around you",
                "Clarity at every step",
                "Built for sustainable growth",
                "Focused on real outcomes",
              ].map((x) => (
                <div
                  key={x}
                  className="flex items-center gap-2 text-sm font-semibold"
                >
                  <CircleCheck size={16} className="text-[#6c9cda]" />
                  {x}
                </div>
              ))}
            </div>
            {/* <a href="#approach" className={under}>
              Get to know our approach <ArrowUpRight size={17} />
            </a> */}
          </div>
        </div>
      </section>
      <section className={section}>
        <div className={wrap}>
          <div className="max-w-[690px]">
            <Label>SOUND FAMILIAR?</Label>
            <h2 className={heading}>
              Being online isn’t the same as{" "}
              <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
                being found.
              </span>
            </h2>
            <p className="leading-[1.7] text-[#333]">
              Search is more competitive and more complex than ever. The right
              strategy helps turn missed opportunities into meaningful
              conversations.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [
                Search,
                "Your competitors are showing up first",
                "When your ideal customers search, competing businesses are getting the attention—and the enquiries.",
              ],
              [
                MousePointer2,
                "Traffic isn’t turning into leads",
                "More visits don’t always mean more business. Search intent and a clear next step make all the difference.",
              ],
              [
                Sparkles,
                "Search is changing around you",
                "AI answers and evolving search experiences are creating new ways for customers to discover brands.",
              ],
            ].map(([Icon, title, text]) => (
              <article
                key={title as string}
                className="group rounded-lg border border-[#e1eaf5] p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="grid h-[42px] w-[42px] place-items-center rounded-md bg-[#eff6ff] text-[#477dbb] transition group-hover:scale-105">
                  {typeof Icon !== "string" && <Icon size={21} />}
                </div>
                <h3 className="mt-5 mb-2.5 font-mono text-lg">
                  {title as string}
                </h3>
                <p className="leading-[1.7] text-[#333]">{text as string}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`${section} bg-[#f6f9fd]`} id="services">
        <div className={wrap}>
          <div className="mb-10 justify-between gap-12 md:flex md:items-end">
            <div>
              <Label>WHAT WE DO</Label>
              <h2 className={`${heading} mb-0!`}>
                Everything you need
                <br />
                to{" "}
                <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
                  get found.
                </span>
              </h2>
            </div>
            <p className="mt-3 max-w-[360px] leading-[1.7] text-[#333]">
              From the foundations to the future of search, we bring all the
              right pieces together to help your business grow.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(([Icon, title, text], i) => (
              <article
                key={title}
                className="group rounded-md border border-[#e7edf5] bg-white p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="grid h-[46px] w-[46px] place-items-center rounded bg-[#edf5ff] text-[#5281bb] transition group-hover:scale-105">
                    <Icon size={24} />
                  </div>
                </div>
                <h3 className="mt-6 mb-2.5 font-mono text-lg">{title}</h3>
                <p className="leading-[1.7] text-[#333]">{text}</p>
                {/* <a
                  href="#audit"
                  className="mt-5 inline-flex items-center gap-2.5 text-[10px] font-bold text-[#477ab7]"
                >
                  Explore service <ArrowUpRight size={16} />
                </a> */}
              </article>
            ))}
          </div>
          <div className="mt-8 text-center text-sm text-[#8b9aad]">
            Not sure where to start?{" "}
            <a
              href="#audit"
              className="ml-1 inline-flex items-center gap-2 font-bold text-[#255c9e]"
            >
              Let’s figure it out together <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <section
        className={`${section} relative overflow-hidden bg-cover bg-top bg-no-repeat text-white`}
        id="approach"
        style={{
          backgroundImage: `url('/images/bg.avif')`,
        }}
      >
        <div className={wrap}>
          <div className="justify-between gap-12 md:flex md:items-end">
            <div>
              <Label light>A SMARTER WAY TO GROW</Label>
              <h2 className={`${heading} mb-0`}>
                Good things happen
                <br />
                when there’s a <span className="text-[#a8d1ff]">plan.</span>
              </h2>
            </div>
            <p className="mt-5 max-w-[360px] leading-[1.7]">
              No guesswork. No one-size-fits-all checklists. Just a thoughtful
              process that keeps your goals in focus.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-7 lg:mt-[72px] lg:grid-cols-4">
            {[
              [
                "Discover",
                "We get to know your business, your audience, and where you want to go.",
              ],
              [
                "Build the roadmap",
                "We turn insights into a focused strategy with clear priorities.",
              ],
              [
                "Make it happen",
                "We bring technical SEO, content, and authority together.",
              ],
              [
                "Learn & grow",
                "We measure what matters, refine the work, and keep moving forward.",
              ],
            ].map(([title, text], i) => (
              <div key={title}>
                <span className="font-mono text-[33px] text-[#9cbfe8]">
                  0{i + 1}
                </span>
                <div className="relative my-5 h-px bg-[#4c6687] before:absolute before:-top-[3px] before:left-0 before:h-[7px] before:w-[7px] before:rounded-full before:bg-[#a2ccff]" />
                <h3 className="mb-3 font-mono text-lg">{title}</h3>
                <p className="max-w-[230px] leading-[1.7]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className={section}>
        <div
          className={`${wrap} grid items-center gap-12 md:grid-cols-2 lg:gap-[100px]`}
        >
          <div>
            <Label>READY FOR WHAT’S NEXT</Label>
            <h2 className={heading}>
              Search is changing.
              <br />
              <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
                Let’s stay ahead.
              </span>
            </h2>
            <p className="leading-[1.7] text-[#333]">
              People are finding answers in more places than ever. We help your
              brand show up across traditional search and emerging AI
              experiences, with useful content and a strong technical
              foundation.
            </p>
            <div className="my-7 grid gap-5">
              {[
                [
                  Sparkles,
                  "Be part of the answer",
                  "Create clear, helpful content for the questions people actually ask.",
                ],
                [
                  Layers3,
                  "Build lasting authority",
                  "Strengthen the signals that help search engines understand your brand.",
                ],
              ].map(([Icon, title, text]) => (
                <div key={title as string} className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded bg-[#eef5ff] text-[#6693c8]">
                    {typeof Icon !== "string" && <Icon size={19} />}
                  </span>
                  <p className="leading-[1.7] text-[#333]">
                    <strong>{title as string}</strong>
                    <br />
                    {text as string}
                  </p>
                </div>
              ))}
            </div>
            <a href="#audit" className={button}>
              Explore your opportunity <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="relative mr-5 h-[310px] md:mr-0 md:h-130">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85"
              alt="A team collaborating around a table"
              className="h-full w-full rounded-lg object-cover"
            />
          </div>
          {/* <div className="relative grid h-[350px] place-items-center overflow-hidden rounded-lg bg-[#edf5ff] md:h-[400px]">
            <div className="absolute h-[210px] w-[210px] rounded-full border border-[#d5e5f8]" />
            <div className="absolute h-[330px] w-[330px] rounded-full border border-[#d5e5f8]" />
            <div className="grid h-[110px] w-[110px] place-items-center rounded-full bg-[#245fa8] text-[75px] text-[#d5e8ff] shadow-[0_0_0_20px_#e0edfc]">
              ✳
            </div>
            {[
              [
                Search,
                "Search visibility",
                "Be discovered",
                "left-[8%] top-[14%]",
              ],
              [Sparkles, "AI answers", "Be considered", "right-[5%] top-[36%]"],
              [
                BarChart3,
                "Business growth",
                "Be chosen",
                "bottom-[16%] left-[10%]",
              ],
            ].map(([Icon, title, sub, pos]) => (
              <div
                key={title as string}
                className={`absolute ${pos as string} animate-float flex items-center gap-2.5 rounded bg-white px-4 py-3 text-[#5b87bb] shadow-lg motion-reduce:animate-none`}
              >
                {typeof Icon !== "string" && <Icon size={19} />}
                <span className="text-[10px] font-bold text-[#334d6d]">
                  {title as string}
                  <small className="mt-1 block text-[9px] font-normal text-[#a3b2c5]">
                    {sub as string}
                  </small>
                </span>
              </div>
            ))}
            <div className="absolute bottom-4 text-[8px] tracking-[1.3px] text-[#91a9c4]">
              A MORE CONNECTED APPROACH TO SEARCH ↗
            </div>
          </div> */}
        </div>
      </section>
      <section className={`${section} bg-[#eef5ff]`}>
        <div
          className={`${wrap} grid items-center gap-8 md:grid-cols-2 lg:gap-20`}
        >
          <div>
            <Label>WHAT SUCCESS LOOKS LIKE</Label>
            <h2 className={heading}>
              More than a report.
              <br />
              <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
                A clearer picture.
              </span>
            </h2>
            <p className="leading-[1.7] text-[#333]">
              Rankings help people find you. Qualified demand is what helps your
              business grow. Our approach connects search activity to the
              outcomes you actually care about.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#dce6f1] pt-5">
              {[
                "Clear priorities",
                "Transparent reporting",
                "Continuous improvement",
              ].map((x) => (
                <div
                  key={x}
                  className="flex items-center gap-2 text-[11px] font-bold text-[#52739b]"
                >
                  <CircleCheck size={16} />
                  {x}
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 min-[400px]:grid-cols-2">
            {[
              [
                "Visibility signals",
                "Keyword positions",
                "Organic impressions",
                "Website health and indexing",
                "Relevant backlinks",
                "AI search visibility",
              ],
              [
                "Business outcomes",
                "Qualified organic enquiries",
                "Engaged website visitors",
                "Conversion opportunities",
                "High-intent search traffic",
                "Long-term organic growth",
              ],
            ].map(([title, ...items]) => (
              <div
                key={title}
                className="rounded-lg border border-[#dce8f7] bg-white p-6"
              >
                <h3 className="mb-5 font-mono text-base">{title}</h3>
                <ul>
                  {items.map((x) => (
                    <li
                      key={x}
                      className="my-4 flex items-start gap-2 text-sm text-[#72849a]"
                    >
                      <span className="flex size-6 items-center justify-center rounded-full bg-green-50">
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0 text-green-500"
                        />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* <IndustriesCarousel /> */}
      <TestimonialCarousel />
      {/* <section className={section} id="partners">
        <div
          className={`${wrap} grid items-center gap-9 md:grid-cols-2 lg:gap-20`}
        >
          <div>
            <Label>BETTER TOGETHER</Label>
            <h2 className={heading}>
              Built for ambitious
              <br />
              <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">teams and partners.</span>
            </h2>
            <p className="mb-6 max-w-[480px] leading-[1.7] text-[#333]">
              From growing startups to established businesses, great search
              strategies come to life through collaboration. Add your trusted
              client and partner logos here.
            </p>
            <a href="#audit" className={under}>
              Let’s grow together <ArrowUpRight size={17} />
            </a>
          </div>
          <div>
            <div
              className="grid grid-cols-2 gap-3 sm:grid-cols-3"
              aria-label="Placeholder spaces for partner logos"
            >
              {[1, 2, 3, 4, 5, 6].map((x) => (
                <div
                  key={x}
                  className="flex min-h-[94px] items-center justify-center gap-1.5 rounded-md border border-[#e1eaf5] bg-[#f9fbfe] text-[13px] font-extrabold tracking-wider text-[#8da3be] transition hover:-translate-y-1 hover:border-[#98bce5]"
                >
                  YOUR LOGO{" "}
                  <span className="text-[10px] text-[#b0bfd0]">0{x}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[13px] text-[#333]">
              Partner logos are placeholders, not endorsements.
            </p>
          </div>
        </div>
      </section> */}
      <section className={`${section} overflow-hidden`} id="partners">
        <div className={wrap}>
          <div className="mx-auto max-w-[680px] text-center">
            <div className="flex justify-center">
              <Label>BETTER TOGETHER</Label>
            </div>
            <h2 className={heading}>
              Built for ambitious
              <br />
              <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
                teams and partners.
              </span>
            </h2>
            <p className="leading-[1.7] text-[#111827]">
              From growing startups to established businesses, great search
              strategies come to life through collaboration.
            </p>
          </div>
          <div
            className="mt-12 space-y-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
            aria-label="Client logos"
          >
            {[0, 1].map((row) => (
              <div key={row} className="group flex w-full overflow-hidden">
                <div
                  className={`flex w-max shrink-0 gap-4 pr-4 ${row === 0 ? "animate-marquee-left" : "animate-marquee-right"} group-hover:[animation-play-state:paused] motion-reduce:animate-none`}
                >
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      aria-hidden={copy === 1 ? true : undefined}
                      className="flex shrink-0 gap-4"
                    >
                      {clients.slice(row * 15, (row + 1) * 15).map((client) => (
                        <ClientLogo key={client.id} client={client} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section className={section} id="client">
        <div className={`${wrap} text-center`}>
          <h2 className={heading}>
            Built for ambitious
            <br />
            <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
              teams and partners.
            </span>
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-gray-200 bg-gray-200 md:grid-cols-4 lg:grid-cols-5">
            {clients.map((client) => (
              <div
                key={client.id}
                className="group flex h-32 items-center justify-center bg-white p-6 transition-colors hover:bg-gray-50"
              >
                <div className="relative h-full w-full transition-transform duration-300 group-hover:scale-110">
                  <Image
                    src={client.src}
                    alt={client.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                    className="object-contain transition-all duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      <section className={`${section} bg-[#f6f9fd]`} id="faq">
        <div
          className={`${wrap} grid gap-9 md:grid-cols-[.8fr_1.2fr] lg:gap-[100px]`}
        >
          <div>
            <Label>GOOD TO KNOW</Label>
            <h2 className={heading}>
              Questions?
              <br />
              <span className="bg-linear-to-tl from-[#0091DA] via-[#143DA7] to-[#080C5E] bg-clip-text text-transparent">
                We’ve got you.
              </span>
            </h2>
            <p className="leading-[1.7] text-[#333]">
              Everything you need to know about getting started with a smarter
              search strategy.
            </p>
            <a href="#audit" className={`${under} mt-5`}>
              Have another question? Let’s talk <ArrowUpRight size={17} />
            </a>
          </div>
          <div>
            {faqs.map(([q, a]) => (
              <details
                key={q}
                className="group border-b border-[#dce6f1] first:border-t"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#d4e2f2] transition group-hover:bg-[#e8f2ff]">
                    <ChevronDown
                      size={19}
                      className="transition group-open:rotate-180"
                    />
                  </span>
                </summary>
                <p className="mr-10 mb-6 leading-[1.7] text-[#333]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section
        className="relative overflow-hidden bg-cover bg-top bg-no-repeat text-white"
        style={{
          backgroundImage: `url('/images/bg1.avif')`,
        }}
      >
        <div
          className={`${wrap} relative py-16 md:flex md:min-h-[300px] md:items-center md:justify-between`}
        >
          <div className="relative z-[1]">
            <Label light>YOUR NEXT CHAPTER STARTS HERE</Label>
            <h2 className={`${heading} my-4`}>
              Ready to be
              <br />
              <span className="text-[#a8d1ff]">found first?</span>
            </h2>
            <p className="leading-[1.7] text-white">
              Let’s turn more of the right searches into your next big
              opportunity.
            </p>
          </div>
          <a
            href="#contact"
            className="relative z-[1] mt-6 inline-flex items-center gap-9 rounded bg-white px-6 py-5 text-xs font-bold text-black transition hover:-translate-y-1 hover:bg-[#3f2fee] hover:text-white md:mt-0"
          >
            Get your SEO audit <ArrowUpRight size={20} />
          </a>
          {/* <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -right-20 text-[350px] leading-none text-white/[.03] md:-top-[115px] md:right-[200px] md:text-[440px]"
          >
            ✳
          </div> */}
        </div>
      </section>
    </main>
  )
}
