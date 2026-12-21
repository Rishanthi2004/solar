import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactSection } from '@/src/components/ContactSection';
import { PageHeader } from '@/src/components/PageHeader';
import { BUSINESS_INFO } from '@/src/data/solarData';

export const metadata: Metadata = {
  title: 'Contact Us | MASIMAGAM SOLAR AND BATTERY',
  description: `Contact ${BUSINESS_INFO.contactPerson} at ${BUSINESS_INFO.phoneDisplay} or visit ${BUSINESS_INFO.address}`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Have a Question? Talk to Us."
        description={`Need help choosing a battery or solar system? Contact ${BUSINESS_INFO.contactPerson} at ${BUSINESS_INFO.phoneDisplay} or visit ${BUSINESS_INFO.address}`}
        breadcrumb="Contact"
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#5A708B]">
            Loading contact form...
          </div>
        }
      >
        <ContactSection />
      </Suspense>
    </>
  );
}
