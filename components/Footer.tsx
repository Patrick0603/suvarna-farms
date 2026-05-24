import Link from 'next/link';
import { Logo } from './Logo';
import { buildWhatsAppUrl, generalEnquiry, PHONE_DISPLAY, BRAND_EMAIL } from '@/lib/whatsapp';

export function Footer() {
  return (
    <footer className="relative bg-earth-700 text-cream-100 overflow-hidden">
      <div className="absolute inset-0 grain" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Logo mono />
            <p className="mt-6 max-w-md text-cream-200/80 leading-relaxed text-[15px]">
              A single-origin turmeric farm in Erode, Tamil Nadu. We grow, dry, and stone-grind our
              own rhizomes — and deliver them with the care of a family that has tilled this soil for
              three generations.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs tracking-widest2 uppercase text-turmeric-300 mb-5">Shop</h4>
            <ul className="space-y-3 text-[14px] text-cream-200/80">
              <li><Link className="link-underline" href="/#products">Powder</Link></li>
              <li><Link className="link-underline" href="/#products">Whole Root</Link></li>
              <li><Link className="link-underline" href="/#products">Lakadong Reserve</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs tracking-widest2 uppercase text-turmeric-300 mb-5">Brand</h4>
            <ul className="space-y-3 text-[14px] text-cream-200/80">
              <li><Link className="link-underline" href="/#story">Our Story</Link></li>
              <li><Link className="link-underline" href="/#purity">Purity Promise</Link></li>
              <li><Link className="link-underline" href="/dashboard">Farmer Dashboard</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs tracking-widest2 uppercase text-turmeric-300 mb-5">Contact</h4>
            <ul className="space-y-3 text-[14px] text-cream-200/80">
              <li>
                <a href={buildWhatsAppUrl(generalEnquiry())} target="_blank" rel="noopener noreferrer" className="link-underline">
                  WhatsApp us
                </a>
              </li>
              <li><a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`} className="link-underline">{PHONE_DISPLAY}</a></li>
              <li><a href={`mailto:${BRAND_EMAIL}`} className="link-underline">{BRAND_EMAIL}</a></li>
              <li className="pt-3 text-cream-200/60 text-[13px] leading-relaxed">
                Suvarna Farms, Kavindapadi Road,<br />
                Erode 638001, Tamil Nadu, India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream-200/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[12px] text-cream-200/60 tracking-wide">
            © {new Date().getFullYear()} Suvarna Farms. All harvests reserved.
          </p>
          <p className="text-[12px] text-cream-200/40 tracking-widest2 uppercase">
            Grown · Cured · Ground · Shipped
          </p>
        </div>
      </div>
    </footer>
  );
}
