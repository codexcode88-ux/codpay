'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, ChevronDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { EMAIL_CONTACTS, type DepartmentId } from '@/lib/contacts'

type FieldName = 'name' | 'email' | 'topic' | 'message'
type Errors = Partial<Record<FieldName, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null
  return (
    <p id={id} className="text-xs text-destructive">
      {error}
    </p>
  )
}

function read(form: FormData, key: string, max: number) {
  const value = form.get(key)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [sentTo, setSentTo] = useState<{ email: string; href: string } | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const data = {
      name: read(form, 'name', 120),
      email: read(form, 'email', 200),
      company: read(form, 'company', 160),
      topic: read(form, 'topic', 20) as DepartmentId,
      message: read(form, 'message', 2000),
    }

    const department = EMAIL_CONTACTS.find((c) => c.id === data.topic)
    const nextErrors: Errors = {}
    if (data.name.length < 2) nextErrors.name = 'Masukkan nama lengkap Anda.'
    if (!EMAIL_RE.test(data.email)) nextErrors.email = 'Masukkan alamat email yang valid.'
    if (!department) nextErrors.topic = 'Pilih topik pesan.'
    if (data.message.length < 10) nextErrors.message = 'Tulis pesan minimal 10 karakter.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0 || !department) return

    const subject = `[${department.label}] Pesan dari ${data.name}${data.company ? ` — ${data.company}` : ''}`
    const body = [
      data.message,
      '',
      '—',
      `Nama: ${data.name}`,
      `Email: ${data.email}`,
      data.company ? `Perusahaan: ${data.company}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n')

    const href = `mailto:${department.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSentTo({ email: department.email, href })
    window.location.href = href
  }

  if (sentTo) {
    return (
      <div className="flex flex-col items-start gap-5 py-6" role="status">
        <CheckCircle2 className="size-10 text-link" aria-hidden="true" />
        <h3 className="font-display text-3xl font-semibold tracking-[-0.03em]">Pesan Anda siap dikirim.</h3>
        <p className="max-w-md leading-relaxed text-silver text-pretty">
          Aplikasi email Anda sudah dibuka dengan pesan yang terisi otomatis. Tekan kirim di sana untuk
          meneruskannya ke <span className="text-foreground">{sentTo.email}</span>.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <a
            href={sentTo.href}
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-link px-6 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Buka aplikasi email lagi
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setSentTo(null)}
            className="text-sm text-link transition-opacity hover:opacity-80"
          >
            Tulis pesan baru
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">Nama lengkap</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="h-11 rounded-xl px-3.5"
          />
          <FieldError id="contact-name-error" error={errors.name} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="h-11 rounded-xl px-3.5"
          />
          <FieldError id="contact-email-error" error={errors.email} />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-company">Perusahaan (opsional)</Label>
          <Input
            id="contact-company"
            name="company"
            autoComplete="organization"
            className="h-11 rounded-xl px-3.5"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-topic">Topik</Label>
          <div className="relative">
            <select
              id="contact-topic"
              name="topic"
              required
              defaultValue=""
              aria-invalid={!!errors.topic}
              aria-describedby={errors.topic ? 'contact-topic-error' : 'contact-topic-hint'}
              className="h-11 w-full appearance-none rounded-xl border border-input bg-input/30 px-3.5 pr-10 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive/50 aria-invalid:ring-3 aria-invalid:ring-destructive/40"
            >
              <option value="" disabled>
                Pilih topik
              </option>
              {EMAIL_CONTACTS.map((c) => (
                <option key={c.id} value={c.id} className="bg-graphite">
                  {c.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-silver"
              aria-hidden="true"
            />
          </div>
          {errors.topic ? (
            <FieldError id="contact-topic-error" error={errors.topic} />
          ) : (
            <p id="contact-topic-hint" className="text-xs text-silver">
              Pesan diteruskan ke tim yang sesuai.
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-message">Pesan</Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className="min-h-36 rounded-xl px-3.5 py-3"
        />
        <FieldError id="contact-message-error" error={errors.message} />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-silver text-pretty">
          Pesan dikirim melalui aplikasi email Anda ke alamat tim yang dipilih.
        </p>
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center rounded-full bg-link px-8 text-base font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          Kirim pesan
        </button>
      </div>
    </form>
  )
}
