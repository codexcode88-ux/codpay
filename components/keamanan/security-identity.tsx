import { Fingerprint, KeyRound, Mail, Smartphone, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Benefit, ChapterHeading, CheckList, Details } from './chapter'
import { ParallaxImage } from './parallax-image'

const ACCOUNT_CONTROLS = [
  'Kata sandi di-hash dengan algoritma modern ber-salt, tidak pernah disimpan dalam bentuk asli.',
  'Pengenalan perangkat dan peringatan instan untuk login dari lokasi atau perangkat baru.',
  'Penguncian otomatis setelah percobaan login gagal berulang.',
  'Hak akses berbasis peran (RBAC): setiap anggota tim hanya melihat yang mereka perlukan.',
  'Batas waktu sesi dan pencabutan akses dari seluruh perangkat dalam satu klik.',
  'Jejak audit lengkap untuk setiap perubahan pengaturan, kunci API, dan rekening tujuan.',
]

const FACTORS: { icon: LucideIcon; name: string; detail: string }[] = [
  { icon: Smartphone, name: 'Authenticator', detail: 'Kode TOTP yang berganti setiap 30 detik.' },
  { icon: Fingerprint, name: 'Passkey', detail: 'Sidik jari atau wajah via WebAuthn.' },
  { icon: KeyRound, name: 'Kunci FIDO2', detail: 'Kunci fisik untuk akses tertinggi.' },
  { icon: Mail, name: 'OTP Cadangan', detail: 'Pemulihan sekali pakai yang terkontrol.' },
]

export function SecurityIdentity() {
  return (
    <section id="akun" aria-labelledby="akun-title" className="scroll-mt-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-28 md:py-40">
        <ChapterHeading
          id="akun-title"
          eyebrow="Keamanan Akun & 2FA/MFA"
          title={
            <>
              Hanya Anda.
              <br />
              <span className="text-silver">Bukan sekadar kata sandi.</span>
            </>
          }
          lead="Kata sandi dapat dicuri. Identitas berlapis tidak."
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal as="figure" className="relative overflow-hidden rounded-3xl bg-graphite">
            <ParallaxImage
              src="/images/keamanan-mfa.png"
              alt="Smartphone titanium dengan pemindai sidik jari dan kunci keamanan fisik"
              sizes="(min-width: 1024px) 490px, 100vw"
              className="aspect-[4/5] h-full"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-background via-background/70 to-transparent p-8 pt-24">
              <p className="text-sm font-semibold text-link">MFA wajib</p>
              <p className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance">
                Untuk login, penarikan dana, perubahan rekening, dan kunci API.
              </p>
            </figcaption>
          </Reveal>

          <div className="flex flex-col gap-4">
            <Reveal as="article" delay={100} className="flex flex-col gap-6 rounded-3xl bg-foreground p-8 text-background md:p-10">
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-balance">
                Faktor kedua. Pilihan Anda.
              </h3>
              <ul className="grid grid-cols-2 gap-3">
                {FACTORS.map((factor) => (
                  <li
                    key={factor.name}
                    className="flex flex-col gap-3 rounded-2xl bg-background/5 p-4 transition-colors duration-300 hover:bg-background/10"
                  >
                    <factor.icon className="size-6" aria-hidden="true" />
                    <div className="flex flex-col gap-0.5">
                      <p className="font-semibold">{factor.name}</p>
                      <p className="text-sm leading-snug text-background/65">{factor.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="article" delay={200} className="flex flex-1 flex-col gap-5 rounded-3xl bg-graphite p-8 md:p-10">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-balance">
                Akun yang menjaga dirinya sendiri.
              </h3>
              <Benefit className="border-t-0 pt-0">
                Akses ke dana dan data pelanggan tetap di tangan orang yang tepat, bahkan saat tim Anda
                terus bertambah.
              </Benefit>
              <Details summary="Lihat 6 perlindungan akun" className="mt-auto">
                <CheckList items={ACCOUNT_CONTROLS} />
              </Details>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
