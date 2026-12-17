/** Opens the visitor's mail app with the message filled in. */
export function buildMailtoUrl(recipient: string, subject: string, body: string): string {
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/** Opens a Telegram chat with the message typed in but not sent. */
export function buildTelegramUrl(username: string, text: string): string {
  return `https://t.me/${username}?text=${encodeURIComponent(text)}`
}
