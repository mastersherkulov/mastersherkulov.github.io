export interface ContactMessage {
  fullName: string
  email: string
  message: string
}

/** Builds a link that opens the visitor's mail app with the message filled in. */
export function buildMailtoUrl(recipient: string, { fullName, email, message }: ContactMessage): string {
  const subject = `Message from ${fullName}`
  const body = `${message}\n\n${fullName}\n${email}`
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
