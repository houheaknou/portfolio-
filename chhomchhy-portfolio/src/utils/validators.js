export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export const isPhone = (v) => /^[+\d\s\-()]{7,20}$/.test(v.trim())

export const minLength = (v, n) => v.trim().length >= n

export const required = (v) => !!v.trim()
