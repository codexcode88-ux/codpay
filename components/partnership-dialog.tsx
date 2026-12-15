'use client'

import { useActionState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { submitPartnership, type PartnershipState } from '@/app/actions/partnership'

const initialState: PartnershipState = { status: 'idle' }

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null
  return (
    <p id={id} className="text-xs text-destructive">
      {error}
    </p>
  )
}

export function PartnershipDialog({
  triggerClassName,
  label = 'Ajukan Proposal Kemitraan',
}: {
  triggerClassName?: string
  label?: string
}) {
  const [state, formAction, pending] = useActionState(submitPartnership, initialState)
  const errors = state.fieldErrors ?? {}

  return (
    <Dialog>
      <DialogTrigger className={triggerClassName}>{label}</DialogTrigger>
      <DialogContent data-lenis-prevent className="max-h-[90vh] overflow-y-auto border border-border bg-card p-8 sm:max-w-lg">
        {state.status === 'success' ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center" role="status">
            <CheckCircle2 className="size-10 text-silver" aria-hidden="true" />
            <DialogTitle className="font-display text-2xl font-semibold">Proposal diterima</DialogTitle>
            <DialogDescription className="leading-relaxed text-muted-foreground">
              {state.message}
            </DialogDescription>
          </div>
        ) : (
          <>
            <DialogHeader className="gap-2">
              <DialogTitle className="font-display text-2xl font-semibold">
                Proposal Kemitraan Internasional
              </DialogTitle>
              <DialogDescription className="leading-relaxed text-muted-foreground">
                Sampaikan profil bisnis Anda. Tim kemitraan global kami akan meninjau dan
                menghubungi Anda secara langsung.
              </DialogDescription>
            </DialogHeader>

            <form action={formAction} className="flex flex-col gap-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Nama lengkap</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className="h-10"
                  />
                  <FieldError id="name-error" error={errors.name} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="company">Perusahaan</Label>
                  <Input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    required
                    aria-invalid={!!errors.company}
                    aria-describedby={errors.company ? 'company-error' : undefined}
                    className="h-10"
                  />
                  <FieldError id="company-error" error={errors.company} />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email bisnis</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className="h-10"
                />
                <FieldError id="email-error" error={errors.email} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="market">Pasar target</Label>
                  <Input
                    id="market"
                    name="market"
                    placeholder="mis. Brasil, Meksiko"
                    required
                    aria-invalid={!!errors.market}
                    aria-describedby={errors.market ? 'market-error' : undefined}
                    className="h-10"
                  />
                  <FieldError id="market-error" error={errors.market} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="volume">Volume bulanan (opsional)</Label>
                  <Input id="volume" name="volume" placeholder="mis. USD 500K" className="h-10" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="message">Kebutuhan bisnis</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                <FieldError id="message-error" error={errors.message} />
              </div>

              {state.status === 'error' && state.message && (
                <p className="text-sm text-destructive" role="alert">
                  {state.message}
                </p>
              )}

              <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-silver disabled:opacity-60"
              >
                {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                {pending ? 'Mengirim…' : 'Kirim Proposal'}
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
