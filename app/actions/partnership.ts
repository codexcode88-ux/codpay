'use server'

export type PartnershipState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  fieldErrors?: Partial<Record<'name' | 'company' | 'email' | 'market' | 'message', string>>
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function field(formData: FormData, key: string, max: number) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function submitPartnership(
  _prev: PartnershipState,
  formData: FormData,
): Promise<PartnershipState> {
  const data = {
    name: field(formData, 'name', 120),
    company: field(formData, 'company', 160),
    email: field(formData, 'email', 200),
    market: field(formData, 'market', 160),
    volume: field(formData, 'volume', 60),
    message: field(formData, 'message', 2000),
  }

  const fieldErrors: PartnershipState['fieldErrors'] = {}
  if (data.name.length < 2) fieldErrors.name = 'Masukkan nama lengkap Anda.'
  if (data.company.length < 2) fieldErrors.company = 'Masukkan nama perusahaan.'
  if (!EMAIL_RE.test(data.email)) fieldErrors.email = 'Masukkan email bisnis yang valid.'
  if (data.market.length < 2) fieldErrors.market = 'Sebutkan pasar target Anda.'
  if (data.message.length < 10) fieldErrors.message = 'Ceritakan kebutuhan Anda (min. 10 karakter).'

  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Periksa kembali isian formulir.', fieldErrors }
  }

  // TODO: forward `data` to the CODA partnerships inbox or CRM (e.g. Resend or a database).

  return {
    status: 'success',
    message: `Terima kasih, ${data.name}. Tim kemitraan CODA akan menghubungi ${data.email} dalam 1–2 hari kerja.`,
  }
}
