export const STORAGE_KEYS = {
  PHONE: 'medina_grill_phone',
  ADDRESS: 'medina_grill_address',
} as const;

export const DEFAULT_PLACEHOLDERS = {
  phone: '020 3645 3232',
  address: '135 Cannon St Rd, London E1 2LX',
};

export function getStoredPhone(): string {
  if (typeof window === 'undefined') return DEFAULT_PLACEHOLDERS.phone;
  return localStorage.getItem(STORAGE_KEYS.PHONE) ?? DEFAULT_PLACEHOLDERS.phone;
}

export function getStoredAddress(): string {
  if (typeof window === 'undefined') return DEFAULT_PLACEHOLDERS.address;
  return localStorage.getItem(STORAGE_KEYS.ADDRESS) ?? DEFAULT_PLACEHOLDERS.address;
}

export function setStoredPhone(value: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.PHONE, value);
}

export function setStoredAddress(value: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.ADDRESS, value);
}
