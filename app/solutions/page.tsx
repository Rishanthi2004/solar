import type { Metadata } from 'next';
import { HowSolarWorksSection } from '@/src/components/HowSolarWorksSection';
import { PageHeader } from '@/src/components/PageHeader';
import { SolutionsSection } from '@/src/components/SolutionsSection';

export const metadata: Metadata = {
  title: 'Solar Solutions | MASIMAGAM SOLAR AND BATTERY',
  description:
    'Residential Solar, Commercial Solar, Agricultural Solar, On-grid Solar, and Off-grid Solar solutions engineered for your load.',
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solar Solutions"
        title="Solar Options for Home, Shop & Farm"
        description="Compare Residential, Commercial, Agricultural, On-Grid and Off-Grid setups to see what matches your daily usage."
        breadcrumb="Solutions"
      />

      <SolutionsSection />
      <HowSolarWorksSection />
    </>
  );
}
