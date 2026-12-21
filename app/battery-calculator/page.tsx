import type { Metadata } from 'next';
import { BackupCalculatorSection } from '@/src/components/BackupCalculatorSection';
import { PageHeader } from '@/src/components/PageHeader';

export const metadata: Metadata = {
  title: 'Battery Backup Calculator | MASIMAGAM SOLAR AND BATTERY',
  description:
    'Calculate estimated battery backup time in hours and minutes using Battery Capacity (Ah), Voltage (12V/24V/48V), and Total Electrical Load (Watts).',
};

export default function BatteryCalculatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Battery Calculator"
        title="Battery Backup Calculator"
        description="Check roughly how many hours and minutes a battery can run your lights, fans or other appliances."
        breadcrumb="Battery Calculator"
      />

      <BackupCalculatorSection />
    </>
  );
}
