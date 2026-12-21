export type BatteryVoltage = 12 | 24 | 48;

export interface VoltageOption {
  value: BatteryVoltage;
  label: string;
  configNote: string;
}

export const VOLTAGE_OPTIONS: VoltageOption[] = [
  { value: 12, label: '12V', configNote: 'Single 12V battery setup' },
  { value: 24, label: '24V', configNote: '2 × 12V batteries in series' },
  { value: 48, label: '48V', configNote: '4 × 12V batteries in series' },
];

export interface InputValidationResult {
  value: number | null;
  error?: string;
}

export interface BackupCalculationResult {
  capacityAh: number;
  voltage: BatteryVoltage;
  loadWatts: number;
  usableWh: number;
  rawHours: number;
  hours: number;
  minutes: number;
  formattedTime: string;
}

export function validatePositiveNumber(
  raw: string,
  fieldName: string,
  unit: string,
  maxAllowed: number
): InputValidationResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      value: null,
      error: `Please enter ${fieldName.toLowerCase()} (${unit}). Field cannot be empty.`,
    };
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) {
    return {
      value: null,
      error: `${fieldName} must be greater than 0 ${unit} (zero or negative values are not allowed).`,
    };
  }
  if (num > maxAllowed) {
    return {
      value: null,
      error: `Please enter a ${fieldName.toLowerCase()} up to ${maxAllowed.toLocaleString()} ${unit}.`,
    };
  }
  return { value: num };
}

export function formatBackupDuration(hoursDecimal: number): {
  hours: number;
  minutes: number;
  formattedTime: string;
} {
  const totalMinutes = Math.round(hoursDecimal * 60);
  if (totalMinutes < 1) {
    return { hours: 0, minutes: 0, formattedTime: 'Less than 1 Minute' };
  }
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const parts: string[] = [];
  if (hours > 0) {
    parts.push(`${hours} ${hours === 1 ? 'Hour' : 'Hours'}`);
  }
  if (minutes > 0 || hours === 0) {
    parts.push(`${minutes} ${minutes === 1 ? 'Minute' : 'Minutes'}`);
  }
  return { hours, minutes, formattedTime: parts.join(' ') };
}

/**
 * Computes estimated battery backup time using:
 * Backup Time (Hours) = (Battery Capacity (Ah) * Battery Voltage (V) * 0.8) / Total Load (Watts)
 */
export function calculateBackupTime(
  capacityAh: number,
  voltage: BatteryVoltage,
  loadWatts: number
): BackupCalculationResult | null {
  if (
    !Number.isFinite(capacityAh) ||
    !Number.isFinite(loadWatts) ||
    capacityAh <= 0 ||
    loadWatts <= 0
  ) {
    return null;
  }

  const usableWh = capacityAh * voltage * 0.8;
  const rawHours = usableWh / loadWatts;
  const { hours, minutes, formattedTime } = formatBackupDuration(rawHours);

  return {
    capacityAh,
    voltage,
    loadWatts,
    usableWh,
    rawHours,
    hours,
    minutes,
    formattedTime,
  };
}
