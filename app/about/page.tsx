import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, Phone, User } from 'lucide-react';
import { AboutSection } from '@/src/components/AboutSection';
import { BrandLogo } from '@/src/components/BrandLogo';
import { BrandsSection } from '@/src/components/BrandsSection';
import { Reveal } from '@/src/components/MotionPrimitives';
import { PageHeader } from '@/src/components/PageHeader';
import { WhyChooseUsSection } from '@/src/components/WhyChooseUsSection';
import { BUSINESS_INFO, SERVICES_LIST } from '@/src/data/solarData';

export const metadata: Metadata = {
  title: 'About Us | MASIMAGAM SOLAR AND BATTERY',
  description:
    'Learn about MASIMAGAM SOLAR AND BATTERY in Thottiyam – 621215, our multi-brand solar and battery identity, services overview, and customer-first approach.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="MASIMAGAM SOLAR AND BATTERY"
        description="Your local store for solar panels, batteries, lithium batteries, UPS systems, solar pumps, DC Home / RO and CCTV in Thottiyam."
        breadcrumb="About"
      />

      {/* Company Identity & Business Information */}
      <section className="bg-[#F4F7FA] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal
              direction="right"
              className="flex flex-col items-center justify-center rounded-2xl border border-[#162B47]/10 bg-white p-8 text-center transition-shadow duration-300 hover:shadow-md lg:col-span-5"
            >
              <BrandLogo variant="full" className="h-48 w-auto transition-transform duration-300 hover:scale-[1.03] sm:h-52" />

              <div className="mt-6 w-full max-w-xs">
                <div className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#435B78]">
                  <span aria-hidden="true" className="h-px flex-1 bg-[#162B47]/25" />
                  <span>DEALS IN</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-[#162B47]/25" />
                </div>

                <div className="mt-3 space-y-1 font-display text-base font-bold uppercase tracking-wide text-[#233E63] sm:text-lg">
                  <p>SOLAR SALES &amp; SERVICE</p>
                  <p>BATTERY SALES &amp; SERVICE</p>
                </div>
              </div>
            </Reveal>

            <Reveal
              direction="left"
              delay={0.08}
              className="flex flex-col justify-between rounded-2xl border border-[#162B47]/10 bg-white p-6 transition-shadow duration-300 hover:shadow-md sm:p-8 lg:col-span-7"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#18756C]">
                  Business Information
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-[#162B47]">
                  Who We Are &amp; What We Do
                </h2>

                <dl className="mt-5 divide-y divide-[#162B47]/10 text-sm">
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="inline-flex items-center gap-2 text-[#5A708B]">
                      <User className="h-4 w-4 text-[#18756C]" />
                      <span>Contact Person</span>
                    </dt>
                    <dd className="font-semibold text-[#162B47]">
                      {BUSINESS_INFO.contactPerson}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="inline-flex items-center gap-2 text-[#5A708B]">
                      <Phone className="h-4 w-4 text-[#18756C]" />
                      <span>Phone &amp; WhatsApp</span>
                    </dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-mono font-semibold text-[#162B47] hover:text-[#18756C]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="inline-flex items-center gap-2 text-[#5A708B]">
                      <MapPin className="h-4 w-4 text-[#18756C]" />
                      <span>Address</span>
                    </dt>
                    <dd className="font-medium text-[#162B47] sm:text-right">
                      {BUSINESS_INFO.address}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#5A708B]">
                    Services Offered
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SERVICES_LIST.map((srv) => (
                      <Link
                        key={srv.id}
                        href="/services"
                        className="rounded-lg border border-[#27A59A]/25 bg-[#E7F5F3]/70 px-3 py-1.5 text-xs font-semibold text-[#18756C] transition-colors hover:bg-[#E7F5F3]"
                      >
                        {srv.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#162B47]/10 pt-5">
                <Link
                  href="/services"
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#162B47] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#203E63]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#F2B035] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F2B035] px-4 py-2 text-xs font-semibold text-[#0F2038] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E89B2D]"
                >
                  <span>Contact Showroom</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <AboutSection />

      <BrandsSection />
      <WhyChooseUsSection />
    </>
  );
}
