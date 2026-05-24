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

/** Pre-filled message for product order CTAs */
export function orderMessage(productName: string, weight: string, price: number) {
  return `Hello,

I would like to place an order with Suvarna Farms.

Product: ${productName}
Pack size: ${weight}
Unit price: Rs ${price}

Please confirm availability, total amount (including delivery), and expected dispatch date.

Delivery details:
Name:
Mobile:
Address:
PIN code:

Thank you.`;
}

/** Pre-filled message for general enquiries (navbar, hero, contact) */
export function generalEnquiry() {
  return `Hello,

I am interested in Suvarna Farms turmeric products. Could you please share:

- Current product range and pack sizes
- Pricing and availability
- Delivery options and timelines

Thank you.`;
}

/** Farmer follow-up for a specific order */
export function orderFollowUp(customerFirstName: string, orderId: string) {
  return `Hello ${customerFirstName},

This is Murugan from Suvarna Farms, regarding your order ${orderId}.

I wanted to confirm the details and share dispatch / delivery updates. Please let me know a convenient time to connect.

Thank you.`;
}

/** Check-in message for existing customers */
export function customerCheckIn(customerFirstName: string) {
  return `Hello ${customerFirstName},

This is Murugan from Suvarna Farms. I hope you are doing well.

I wanted to check whether you received your last order in good condition and if we can assist with a reorder.

Thank you.`;
}
