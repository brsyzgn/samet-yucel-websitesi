import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { SectionTitle } from "@/components/section-title";
import { TypewriterTitle } from "@/components/typewriter-title";

const stats = [
  "Fizyoterapist Desteği",
  "Bilimsel Tedavi Yaklaşımı",
  "Kişiye Özel Programlar",
  "Klinik Deneyim"
];

const services = [
  { icon: "🦴", title: "Ortopedik Rehabilitasyon", desc: "Kas-iskelet sistemi kaynaklı problemlerde fizyoterapi uygulamaları planlanır." },
  { icon: "🖐️", title: "Manuel Terapi Uygulamaları", desc: "Manuel terapi teknikleri, fizyoterapi değerlendirmesine göre uygulanır." },
  { icon: "🏃", title: "Sporcu Sağlığı ve Rehabilitasyonu", desc: "Sporcuların yaralanma sonrası güvenli şekilde spora dönüş süreçleri desteklenir." },
  { icon: "🧠", title: "Nörolojik Rehabilitasyon", desc: "Fonksiyonel bağımsızlığı desteklemeye yönelik nörolojik rehabilitasyon uygulamaları planlanır." },
  { icon: "💪", title: "Egzersiz Danışmanlığı", desc: "Bireysel değerlendirme doğrultusunda kişiye özel egzersiz programları planlanır." },
  { icon: "🩹", title: "Kronik Ağrı Yönetimi", desc: "Ağrı yönetimini desteklemeye yönelik fizyoterapi uygulamaları planlanır." }
];

const processSteps = [
  {
    title: "Ön görüşme ve Değerlendirme",
    detail: "Bireyin mevcut durumu detaylı olarak değerlendirilir."
  },
  {
    title: "Planlama",
    detail: "Değerlendirme bulgularına göre kişiye özel fizyoterapi planı oluşturulur."
  },
  {
    title: "Uygulama",
    detail: "Plan doğrultusunda egzersiz ve fizyoterapi uygulamaları gerçekleştirilir."
  },
  {
    title: "Takip",
    detail: "Süreç düzenli olarak takip edilerek ihtiyaçlara göre güncellenir."
  }
];

const aboutProfile = {
  imageSrc: "/kisisel.JPG",
  imageAlt: "Fizyoterapist Samet Yücel portre"
};

const googleMapsLocationUrl = "https://maps.app.goo.gl/iY4jTAuhyCBShd4J8";

export default function HomePage() {
  return (
    <main>
      <Navbar />

      <section id="anasayfa" className="section-padding relative overflow-hidden pt-36">
        <div className="pointer-events-none absolute -right-20 top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-4 h-52 w-52 rounded-full bg-[#1C4FAF]/40 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm text-[#DDE4F0]">
              Bilimsel ve Kişiye Özel Fizyoterapi Desteği
            </p>
            <h1 className="text-balance text-4xl font-semibold leading-tight md:text-5xl">
              Ağrısız ve Güçlü Bir Yaşam İçin Profesyonel Fizyoterapi Desteği
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-[#DDE4F0]">
              Kişiye özel egzersiz programları ile hareket kalitenizi arttırmayı ve günlük yaşamınıza güvenle
              dönmenizi hedefliyoruz.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#iletisim"
                className="rounded-full bg-white px-7 py-3 font-semibold text-[#071A3D] transition hover:scale-[1.02]"
              >
                Randevu Al
              </a>
              <a
                href="#hizmetler"
                className="rounded-full border border-white/30 px-7 py-3 font-semibold transition hover:bg-white/10"
              >
                Hizmetleri İncele
              </a>
            </div>
          </div>

          <div className="glass relative rounded-3xl p-8">
            <div className="absolute -top-4 right-6 rounded-full bg-white px-4 py-1 text-sm font-medium text-[#071A3D]">
              Premium Danışmanlık
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-white/25 to-white/5 p-8">
              <div className="relative mb-6 h-64 overflow-hidden rounded-2xl">
                <Image
                  src="/hero-clinic.png"
                  alt="Fizyoterapi kliniği"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <h3 className="text-2xl font-semibold">Uzman Takibiyle Güçlü ve Dengeli Hareket</h3>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => (
            <article
              key={item}
              className="glass stats-card rounded-2xl p-5 text-center font-medium"
              style={{ animationDelay: `${index * 110}ms` }}
            >
              {item}
            </article>
          ))}
        </div>
      </section>

      <section id="yaklasimimiz" className="section-padding reveal-section">
        <div className="about-wrap mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div className="reveal-item">
            <TypewriterTitle
              text="Fizyoterapist Samet Yücel ile Bilimsel ve Fonksiyonel Yaklaşım"
              className="text-4xl font-semibold leading-tight md:text-5xl"
            />
            <p className="mt-6 max-w-2xl text-lg text-[#DDE4F0]">
              Danışanlar yalnızca kısa süreli rahatlama değil, uzun vadeli hareket kalitesi ve ağrı yönetimi odağıyla
              desteklenir. Amaç; günlük yaşamınıza uyumlu, sürdürülebilir bir iyileşme süreci oluşturmaktır.
            </p>
          </div>
          <div className="about-card reveal-item rounded-3xl p-3">
            <div className="about-card-inner h-full min-h-80 overflow-hidden rounded-2xl p-0">
              <div className="h-full overflow-hidden rounded-2xl border border-white/15 bg-[#071a3d]/40">
                <video
                  src="/sy.mp4"
                  className="h-full min-h-80 w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="misyon-vizyon" className="section-padding reveal-section">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            title="Misyon & Vizyon"
            description="Çalışma ilkelerimiz ve geleceğe dair hedeflerimiz."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="glass reveal-item rounded-2xl p-8">
              <h3 className="text-xl font-semibold">Misyon</h3>
              <p className="mt-4 leading-relaxed text-[#DDE4F0]">
                Bireylerin yaşam kalitesini artırmaya yönelik, bilimsel temellere dayanan ve kişiye özel planlanan
                fizyoterapi ve rehabilitasyon hizmetleri sunmak; fonksiyonel hareketin desteklenmesine ve günlük yaşam
                aktivitelerine katılımın artırılmasına katkı sağlamak.
              </p>
            </article>
            <article className="glass reveal-item rounded-2xl p-8">
              <h3 className="text-xl font-semibold">Vizyon</h3>
              <p className="mt-4 leading-relaxed text-[#DDE4F0]">
                Fizyoterapi ve rehabilitasyon alanında güncel bilimsel gelişmeleri takip eden, etik ve hasta odaklı
                yaklaşımı benimseyen bir sağlık hizmet sunucusu olarak sürdürülebilir bir yapı oluşturmak.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="hizmetler" className="section-padding">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            title="Hizmetler"
            description="Sunulan tüm hizmetler, bireysel değerlendirme sonrasında kişiye özel olarak planlanmaktadır."
          />
          <div className="services-grid mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="service-card"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <div className="service-icon mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold leading-snug">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#DDE4F0]">{service.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="surec" className="section-padding">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title="Tedavi Süreci Nasıl İlerler?" centered />
          <div className="process-timeline mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <article key={step.title} className="process-item relative">
                <span className="process-dot">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-4 text-xs uppercase tracking-[0.14em] text-[#9EB2D6]">Adım {index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug">{step.title}</h3>
                <p className="mt-3 flex gap-2 text-sm leading-relaxed text-[#DDE4F0]">
                  <span className="shrink-0 text-[#9EB2D6]" aria-hidden>
                    •
                  </span>
                  <span>{step.detail}</span>
                </p>
                {index < processSteps.length - 1 ? (
                  <span className="process-line" aria-hidden="true" />
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="hakkinda" className="section-padding reveal-section">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title="Hakkında" />
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-14">
            <div className="reveal-item order-2 space-y-5 text-[#DDE4F0] lg:order-1">
              <p className="text-lg leading-relaxed">
                Samet Yücel, 2019 yılında Marmara Üniversitesi Fizyoterapi ve Rehabilitasyon bölümünden mezun olmuştur.
                Mezuniyetinin ardından özel bir klinikte yaklaşık beş yıl süreyle çalışarak klinik pratiğini geliştirmiştir.
              </p>
              <p className="leading-relaxed">
                2021 yılında Uluslararası Sağlık Bilimleri Kongresi&apos;nde lisans tezi sunumunu gerçekleştirerek akademik
                alanda da aktif rol almıştır.
              </p>
              <p className="leading-relaxed">
                Klinik çalışma süreci boyunca uluslararası Mulligan ve McKenzie konseptlerine yönelik eğitimler alarak
                manuel terapi ve egzersiz temelli yaklaşımlar konusundaki yetkinliğini artırmıştır. Mesleki gelişim
                sürecinde, el rehabilitasyonu alanına yönelik edindiği uygulama ve gözlem deneyimi, özellikle üst
                ekstremiteye yönelik yaklaşımını şekillendirmiştir.
              </p>
              <p className="leading-relaxed">
                Ortopedik rehabilitasyon, nörolojik rehabilitasyon ve kronik ağrı yönetimi başlıca ilgi alanları arasında
                yer almakta olup, danışanlarına bilimsel temelli ve bireye özgü değerlendirme ve tedavi yaklaşımları sunmayı
                benimsemektedir.
              </p>
              <p className="leading-relaxed text-[#DDE4F0]/95">
                Mesleki birikimini daha kapsamlı ve kişiye özel bir hizmet anlayışıyla sunabilmek amacıyla kendi kliniğini
                kurmuştur.
              </p>
            </div>
            <div className="reveal-item order-1 flex justify-center lg:sticky lg:top-24 lg:order-2 lg:-mt-5 lg:justify-end xl:-mt-6">
              <div className="relative w-full max-w-[min(100%,243px)] sm:max-w-[min(100%,308px)] lg:max-w-[min(100%,356px)] xl:max-w-[min(100%,389px)]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-2 rounded-2xl bg-gradient-to-br from-[#3d6fd0]/18 via-transparent to-[#1C4FAF]/15 blur-lg"
                />
                <figure className="relative overflow-hidden rounded-xl border border-white/15 bg-[#071a3d]/50 shadow-[0_12px_32px_rgba(2,12,40,0.32)] ring-1 ring-white/[0.07]">
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src={aboutProfile.imageSrc}
                      alt={aboutProfile.imageAlt}
                      fill
                      className="object-cover object-[center_15%]"
                      sizes="(max-width: 640px) 243px, (max-width: 1024px) 308px, (max-width: 1280px) 356px, 389px"
                    />
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="egitimler" className="section-padding reveal-section">
        <div className="mx-auto max-w-7xl">
          <SectionTitle title="Eğitimler & Sertifikalar" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="glass reveal-item rounded-2xl p-8">
              <ul className="space-y-3 text-[#DDE4F0]">
                <li className="flex gap-2 leading-relaxed">
                  <span className="shrink-0 text-[#9EB2D6]" aria-hidden>
                    •
                  </span>
                  <span>Marmara Üniversitesi, Fizyoterapi ve Rehabilitasyon (2019)</span>
                </li>
                <li className="flex gap-2 leading-relaxed">
                  <span className="shrink-0 text-[#9EB2D6]" aria-hidden>
                    •
                  </span>
                  <span>Mulligan Konsepti (Manuel Terapi) Eğitimi</span>
                </li>
                <li className="flex gap-2 leading-relaxed">
                  <span className="shrink-0 text-[#9EB2D6]" aria-hidden>
                    •
                  </span>
                  <span>McKenzie Metodu – Lomber Omurga (Mechanical Diagnosis and Therapy)</span>
                </li>
              </ul>
            </article>
            <article className="glass reveal-item rounded-2xl p-8">
              <h3 className="text-xl font-semibold">Mesleki Gelişim</h3>
              <ul className="mt-4 space-y-3 text-[#DDE4F0]">
                <li className="flex gap-2 leading-relaxed">
                  <span className="shrink-0 text-[#9EB2D6]" aria-hidden>
                    •
                  </span>
                  <span>
                    Alanla ilgili ulusal ve uluslararası eğitim, seminer ve online programlara katılım sağlayarak mesleki
                    gelişimini sürdürmektedir.
                  </span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="iletisim" className="section-padding">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/15 bg-[#0A2354] p-10">
          <SectionTitle
            title="Ağrısız hareket ve yaşam kalitenizi artırmak için bizimle iletişime geçebilirsiniz."
            description="Size özel tedavi planı ve profesyonel fizyoterapi takibi için randevu oluşturun."
          />
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/905550062696"
              className="rounded-full bg-white px-7 py-3 font-semibold text-[#071A3D] transition hover:scale-[1.02]"
            >
              WhatsApp ile Randevu Al
            </a>
            <a href="tel:+905550062696" className="rounded-full border border-white/25 px-7 py-3 font-semibold hover:bg-white/10">
              Telefonla Ara
            </a>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Telefon", value: "0555 006 26 96" },
              { title: "E-posta", value: "fztsametyucel@gmail.com" },
              {
                title: "Konum",
                value: "Fizyoterapist Samet Yücel, Kadıköy, 20147.sokak Alkın İş Merkezi No:2 Kat:2 Ofis No:21, 10300 Edremit/Balıkesir",
                href: googleMapsLocationUrl
              },
              { title: "Çalışma Saatleri", value: "Pzt-Cmt 09:00 - 20:00" }
            ].map((contact) => (
              <div key={contact.title} className="rounded-2xl border border-white/20 bg-white/5 p-5">
                <p className="text-sm text-[#DDE4F0]">{contact.title}</p>
                {contact.href ? (
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/20"
                  >
                    Haritada Aç
                  </a>
                ) : (
                  <p className="mt-2 font-medium">{contact.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-10 md:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm text-[#DDE4F0]">© 2026 Fzt. Samet Yücel. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </main>
  );
}
