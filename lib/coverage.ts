export type Country = { name: string; code: string }

export type Region = {
  id: string
  name: string
  countries: Country[]
}

export const REGIONS: Region[] = [
  {
    id: 'asia-tenggara',
    name: 'Asia Tenggara',
    countries: [
      { name: 'Indonesia', code: 'ID' },
      { name: 'Thailand', code: 'TH' },
      { name: 'Malaysia', code: 'MY' },
      { name: 'Vietnam', code: 'VN' },
      { name: 'Kamboja', code: 'KH' },
    ],
  },
  {
    id: 'amerika-latin',
    name: 'Amerika Latin',
    countries: [
      { name: 'Argentina', code: 'AR' },
      { name: 'Brasil', code: 'BR' },
      { name: 'Peru', code: 'PE' },
      { name: 'Kolombia', code: 'CO' },
      { name: 'Chili', code: 'CL' },
      { name: 'Venezuela', code: 'VE' },
      { name: 'Bolivia', code: 'BO' },
      { name: 'Meksiko', code: 'MX' },
    ],
  },
  {
    id: 'afrika',
    name: 'Afrika',
    countries: [
      { name: 'Mesir', code: 'EG' },
      { name: 'Senegal', code: 'SN' },
      { name: 'Kenya', code: 'KE' },
      { name: 'Zambia', code: 'ZM' },
      { name: 'Kamerun', code: 'CM' },
      { name: 'Uganda', code: 'UG' },
      { name: 'Rwanda', code: 'RW' },
    ],
  },
  {
    id: 'timur-tengah',
    name: 'Timur Tengah',
    countries: [
      { name: 'Bahrain', code: 'BH' },
      { name: 'Yordania', code: 'JO' },
      { name: 'Arab Saudi', code: 'SA' },
      { name: 'Suriah', code: 'SY' },
      { name: 'UEA', code: 'AE' },
    ],
  },
  {
    id: 'asia-selatan',
    name: 'Asia Selatan',
    countries: [
      { name: 'India', code: 'IN' },
      { name: 'Pakistan', code: 'PK' },
      { name: 'Bangladesh', code: 'BD' },
    ],
  },
  {
    id: 'eurasia',
    name: 'Eurasia',
    countries: [
      { name: 'Turki', code: 'TR' },
      { name: 'Azerbaijan', code: 'AZ' },
    ],
  },
  {
    id: 'asia-timur-oseania',
    name: 'Asia Timur & Oseania',
    countries: [
      { name: 'Korea', code: 'KR' },
      { name: 'Mongolia', code: 'MN' },
      { name: 'Australia', code: 'AU' },
    ],
  },
]

export const TOTAL_COUNTRIES = REGIONS.reduce((sum, r) => sum + r.countries.length, 0)
export const TOTAL_TERRITORIES = 19
