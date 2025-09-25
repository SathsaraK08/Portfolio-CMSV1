const required = [
  'DATABASE_URL',
  'NEXTAUTH_SECRET',
  'NEXTAUTH_URL',
  'ADMIN_EMAIL',
  'ADMIN_PASSWORD',
]

const optional = [
  'CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET',
  'CLOUDINARY_UPLOAD_FOLDER',
  'NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME',
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'SMTP_FROM',
  'REDIS_URL',
]

function check(keys) {
  return keys.map((k) => ({ key: k, present: !!process.env[k] }))
}

console.log('Environment Variables Checklist')
console.log('Required:')
for (const item of check(required)) {
  console.log(`- ${item.key}: ${item.present ? '✅' : '❌'}`)
}
console.log('Optional:')
for (const item of check(optional)) {
  console.log(`- ${item.key}: ${item.present ? '✅' : '⚠️ missing'}`)
}

const missing = check(required).filter((i) => !i.present)
if (missing.length) {
  console.warn('\nMissing required environment variables:', missing.map((m) => m.key).join(', '))
  process.exitCode = 1
}

