// Centralized WhatsApp + contact helpers
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210';

export const PHONE_DISPLAY =
  process.env.NEXT_PUBLIC_PHONE_DISPLAY || '+91 98765 43210';

export const BRAND_EMAIL =
  process.env.NEXT_PUBLIC_BRAND_EMAIL || 'hello@suvarnafarms.in';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function orderMessage(productName: string, weight: string, price: number) {
  return `Namaste Suvarna Farms 🙏

I'd like to order:
• Product: ${productName}
• Pack size: ${weight}
• Price: ₹${price}

Please share availability and delivery details.

Name:
Address:
Pin code:`;
}

export function generalEnquiry() {
  return `Namaste Suvarna Farms 🙏

I'd like to know more about your turmeric. Please share product details and pricing.`;
}
