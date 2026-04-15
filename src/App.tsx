import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  AtSign,
  ArrowUpRight,
  BriefcaseBusiness,
  Code,
  Globe,
  Mail,
  Sparkles,
  Users,
  Trophy,
  Megaphone,
} from 'lucide-react'

interface Project {
  title: string
  description: string
  stack: string[]
  href: string
}

interface SocialLink {
  label: string
  href: string
  icon: LucideIcon
}

interface QuickStat {
  label: string
  value: string
}

interface Service {
  title: string
  detail: string
  icon: LucideIcon
}

interface OrgExperience {
  role: string
  org: string
  period: string
  highlights: string[]
  icon: LucideIcon
  image: string
}

const PROFILE_NAME = 'GHAISANI     ALAIKA Z'
const PROFILE_PHOTO_URL =
  'https://images.unsplash.com/photo-1541534401786-2077eed87a72?auto=format&fit=crop&w=900&q=80'

const marqueeStack = [
  'REACT',
  'TYPESCRIPT',
  'TAILWIND',
  'LARAVEL',
  'GIT',
  'MYSQL',
  'POSTGRESQL',
  'HEIDISQL',
]

const projectData: Project[] = [
  {
    title: 'Company Profile',
    description:
      'Website profile perusahaan dengan menampilkan tentang, visi, misi, dan target pasar dari perusahaan tersebut.',
    stack: ['React', 'TypeScript'],
    href: '#',
  },
  {
    title: 'E-Commerce',
    description:
      'Platform belanja dengan katalog cepat, pencarian pintar, cart, dan pembayaran.',
    stack: ['Next.js', 'Tailwind', 'Node.js'],
    href: '#',
  },
  {
    title: 'Portofolio',
    description:
      'Landing page personal dengan motion neo-brutal, copy punchy, dan CTA konversi.',
    stack: ['Framer Motion', 'Lucide', 'SEO'],
    href: '#',
  },
]

const socialData: SocialLink[] = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/ghsnz_kaa',
    icon: AtSign,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/username',
    icon: Globe,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/ghaisanialaika', 
    icon: Code,
  },
]

const quickStats: QuickStat[] = [
  { label: 'Years Building', value: '4+' },
  { label: 'Projects Shipped', value: '28' },
  { label: 'Happy Clients', value: '14' },
]

const serviceData: Service[] = [
  {
    title: 'Frontend Engineering',
    detail: 'React app cepat, reusable component, dan clean architecture.',
    icon: Sparkles,
  },
  {
    title: 'Product Dashboard',
    detail: 'Data-heavy UI untuk operasional, finance, dan monitoring realtime.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Brand Landing Page',
    detail: 'Website konversi tinggi dengan visual kuat dan motion terarah.',
    icon: Mail,
  },
]

const organizationData: OrgExperience[] = [
  {
    role: 'Ketua Divisi Kreatif',
    org: 'Himpunan Mahasiswa Informatika',
    period: '2023 - 2024',
    highlights: [
      'Pimpin 12 anggota untuk produksi visual event dan konten kampus.',
      'Bangun guideline desain agar output tim konsisten dan cepat.',
      'Naikkan engagement sosial media acara sampai 35%.',
    ],
    icon: Megaphone,
    image:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
  },
  {
    role: 'Koordinator Event',
    org: 'Tech Community Campus',
    period: '2022 - 2023',
    highlights: [
      'Rancang alur acara, timeline, dan KPI untuk 3 event besar.',
      'Kolaborasi lintas divisi dan sponsor untuk kebutuhan operasional.',
      'Pastikan execution rapi dari pre-event sampai post-event.',
    ],
    icon: Users,
    image:
      'https://images.unsplash.com/photo-1515165562835-c4c29b0b9b18?auto=format&fit=crop&w=900&q=80',
  },
  {
    role: 'Staff Kompetisi',
    org: 'Programming Club',
    period: '2021 - 2022',
    highlights: [
      'Susun materi, technical rundown, dan evaluasi peserta.',
      'Dukung 120+ peserta lewat mentorship dan sesi latihan.',
      'Perkuat branding komunitas lewat media dan dokumentasi.',
    ],
    icon: Trophy,
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  },
]

const skillBadges = [
  'UI Systems',
  'Design Tokens',
  'REST Integration',
  'Performance',
  'Accessibility',
  'Testing',
  'CI/CD',
  'Git Workflow',
]

const nameContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.2,
    },
  },
}

const nameLetter = {
  hidden: { y: 35, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 520, damping: 30 },
  },
}

function App() {
  const nameCharacters = PROFILE_NAME.split('')
  const marqueeLoop = [
    ...marqueeStack,
    ...marqueeStack,
    ...marqueeStack,
    ...marqueeStack,
    ...marqueeStack,
    ...marqueeStack,
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="mx-auto w-[min(96vw,1820px)] px-2 py-10 sm:px-6 lg:px-10 lg:py-16">
        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-6">
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="inline-block border-4 border-white bg-black px-4 py-2 text-xs font-extrabold uppercase tracking-[0.22em] shadow-[8px_8px_0_#FF007A]"
            >
              Hii Meet me !
            </motion.div>

            <motion.h1
              variants={nameContainer}
              initial="hidden"
              animate="show"
              className="text-[clamp(2.4rem,8vw,5.6rem)] font-black uppercase leading-[0.9] text-[#ADFF00]"
              style={{ fontFamily: '"Archivo Black", sans-serif' }}
            >
              {nameCharacters.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  variants={nameLetter}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="max-w-2xl border-4 border-white px-4 py-3 text-sm font-extrabold uppercase tracking-[0.1em] shadow-[10px_10px_0_#ADFF00] sm:text-base"
            >
              Full stack developer but leaning towards frontend developers focused on bold interfaces, clean code, and
              real business impact.
            </motion.p>
          </div>

          <motion.div
            className="brut-float relative mx-auto w-full max-w-[260px] border-4 border-white bg-black p-3 sm:max-w-[300px] lg:max-w-[340px] shadow-[10px_10px_0_#FF007A]"
            style={{ transformStyle: 'preserve-3d' }}
            whileHover={{ rotateX: 8, rotateY: -8, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 250, damping: 18 }}
          >
            <div className="pointer-events-none absolute -left-4 -top-4 h-10 w-10 border-4 border-[#ADFF00] bg-black" />
            <div className="pointer-events-none absolute -bottom-4 -right-4 h-10 w-10 border-4 border-[#FF007A] bg-black" />
            <img
              src={PROFILE_PHOTO_URL}
              alt="Portfolio profile"
              className="aspect-[3/4] w-full border-4 border-white object-cover"
            />
            <div className="mt-3 flex items-center justify-between border-4 border-white bg-[#FF007A] px-3 py-2 text-sm font-black uppercase text-black">
              <span>Main Character Frame</span>
              <ArrowUpRight className="h-5 w-5" />
            </div>
          </motion.div>
        </section>

        <section className="relative left-1/2 mt-14 w-screen -translate-x-1/2 overflow-hidden border-y-4 border-white bg-black">
          <div className="marquee-track flex gap-10 py-5 pr-8 text-2xl font-extrabold uppercase sm:text-4xl">
            {marqueeLoop.map((item, index) => (
              <span key={`${item}-${index}`} className="whitespace-nowrap">
                <span className="text-[#ADFF00]">{item}</span>{' '}
                <span className="text-white">{'\u2022'}</span>
              </span>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2
            className="text-[clamp(2.6rem,6vw,4.4rem)] font-black uppercase text-[#FF007A]"
            style={{ fontFamily: '"Archivo Black", sans-serif' }}
          >
            Selected Projects
          </h2>
          <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {projectData.map((project) => (
              <motion.a
                key={project.title}
                href={project.href}
                className="block border-4 border-white bg-black p-6 shadow-[12px_12px_0_#FF007A]"
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  rotate: -1,
                  boxShadow: '16px 16px 0 #ADFF00',
                }}
                transition={{ type: 'spring', stiffness: 290, damping: 16 }}
              >
                <h3 className="text-3xl font-black uppercase">{project.title}</h3>
                <p className="mt-3 text-base font-bold leading-relaxed text-zinc-200">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {project.stack.map((stackItem) => (
                    <span
                      key={stackItem}
                      className="border-4 border-white px-3 py-1.5 text-sm font-black uppercase text-[#ADFF00]"
                    >
                      {stackItem}
                    </span>
                  ))}
                </div>
                <div className="mt-6 inline-flex items-center gap-2 border-4 border-white bg-[#ADFF00] px-4 py-2.5 text-sm font-black uppercase text-black">
                  View project
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-7 lg:grid-cols-3">
          <div className="border-4 border-white bg-black p-6 shadow-[12px_12px_0_#ADFF00] lg:col-span-2">
            <h2
              className="text-4xl font-black uppercase text-white"
              style={{ fontFamily: '"Archivo Black", sans-serif' }}
            >
              About + Value
            </h2>
            <p className="mt-4 max-w-4xl text-base font-bold leading-relaxed text-zinc-200 sm:text-lg">
              Aku ngebangun produk digital dari nol sampai produksi, fokus di
              UI yang bold, rapi secara struktur code, dan enak dipakai user
              harian.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {quickStats.map((item) => (
                <div
                  key={item.label}
                  className="border-4 border-white bg-black px-5 py-4 shadow-[8px_8px_0_#FF007A]"
                >
                  <div className="text-3xl font-black text-[#ADFF00]">
                    {item.value}
                  </div>
                  <div className="text-sm font-black uppercase tracking-wider text-zinc-300">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-4 border-white bg-black p-6 shadow-[12px_12px_0_#FF007A]">
            <h3
              className="text-3xl font-black uppercase"
              style={{ fontFamily: '"Archivo Black", sans-serif' }}
            >
              Skill Mix
            </h3>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {skillBadges.map((badge) => (
                <span
                  key={badge}
                  className="border-4 border-white px-3 py-1.5 text-sm font-black uppercase text-[#ADFF00]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2
            className="text-[clamp(2.4rem,6vw,4.2rem)] font-black uppercase text-[#ADFF00]"
            style={{ fontFamily: '"Archivo Black", sans-serif' }}
          >
            Pengalaman Organisasi
          </h2>
          <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {organizationData.map((item) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={`${item.role}-${item.org}`}
                  className="border-4 border-white bg-black p-6 shadow-[12px_12px_0_#FF007A]"
                  whileHover={{ y: -8, rotate: -1, boxShadow: '16px 16px 0 #ADFF00' }}
                  transition={{ type: 'spring', stiffness: 290, damping: 16 }}
                >
                  <div className="border-4 border-white">
                    <img
                      src={item.image}
                      alt={`${item.role} - ${item.org}`}
                      className="aspect-[4/3] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="inline-flex items-center gap-3 border-4 border-white bg-[#ADFF00] px-3 py-2 text-black">
                    <Icon className="h-5 w-5" />
                    <span className="text-sm font-black uppercase tracking-wider">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-black uppercase">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-base font-bold uppercase tracking-[0.08em] text-[#FF007A]">
                    {item.org}
                  </p>
                  <ul className="mt-4 space-y-3 text-base font-bold leading-relaxed text-zinc-200">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="border-l-4 border-white pl-3">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </section>

        <section className="mt-14 grid gap-7 md:grid-cols-3">
          {serviceData.map((service) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                className="border-4 border-white bg-black p-6 shadow-[10px_10px_0_#ADFF00]"
                whileHover={{ y: -8, boxShadow: '12px 12px 0 #FF007A' }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              >
                <div className="inline-flex border-4 border-white bg-[#ADFF00] p-3 text-black">
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="mt-4 text-2xl font-black uppercase">
                  {service.title}
                </h4>
                <p className="mt-3 text-base font-bold leading-relaxed text-zinc-200">
                  {service.detail}
                </p>
              </motion.div>
            )
          })}
        </section>

        <section className="mt-14 border-4 border-white bg-black p-7 shadow-[14px_14px_0_#ADFF00]">
          <h2
            className="text-[clamp(2.3rem,5vw,3.8rem)] font-black uppercase"
            style={{ fontFamily: '"Archivo Black", sans-serif' }}
          >
            Social Connectivity
          </h2>
          <p className="mt-3 text-base font-bold uppercase tracking-[0.08em] text-zinc-200">
            Let us build something noisy, useful, and unforgettable.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            {socialData.map((social) => {
              const Icon = social.icon
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 border-4 border-white bg-[#FF007A] px-6 py-4 text-base font-black uppercase text-black"
                  whileHover={{ y: [0, -10, 0], scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.45 }}
                >
                  <Icon className="h-7 w-7" />
                  {social.label}
                </motion.a>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
