const whatsappNumber = '91984710999'

/** Numero no formato internacional exigido pelo wa.me (Brasil = 55). */
export const whatsappHref = `55${whatsappNumber}`

/** Numero como aparece na tela. */
export const whatsappDisplay = '(91) 98471-0999'

/** Link do WhatsApp com mensagem pre-preenchida. */
export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappHref}?text=${encodeURIComponent(message)}`
}
