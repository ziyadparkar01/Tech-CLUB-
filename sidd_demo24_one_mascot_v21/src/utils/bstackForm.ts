import type { Vertical } from '../data/club';

export interface JoinApplicationInput {
  fullName: string;
  email: string;
  batchYear: string;
  vertical: Vertical['id'];
  buildPitch: string;
  rsvpEventTitle?: string;
}

export interface JoinValidationErrors {
  fullName?: string;
  email?: string;
  batchYear?: string;
  buildPitch?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateJoinApplication(input: JoinApplicationInput): JoinValidationErrors {
  const errors: JoinValidationErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!input.email.trim()) {
    errors.email = 'Please enter your college or personal email.';
  } else if (!EMAIL_RE.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.batchYear.trim()) {
    errors.batchYear = 'Please select your batch year.';
  }

  if (!input.buildPitch.trim() || input.buildPitch.trim().length < 12) {
    errors.buildPitch = 'Share at least a short sentence on what you want to build (12+ characters).';
  }

  return errors;
}

export function createApplicationCode(
  vertical: Vertical['id'],
  fullName: string,
  timestampMs = Date.now(),
): string {
  const prefixMap: Record<Vertical['id'], string> = {
    'B/Algo': 'ALG',
    'B/Uild': 'BLD',
    'B/Hack': 'HCK',
    'B/Dev': 'DEV',
  };
  const initials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? 'X')
    .join('')
    .padEnd(2, 'X');
  const suffix = String(Math.abs(timestampMs) % 10000).padStart(4, '0');
  return `BST-${prefixMap[vertical]}-${initials}${suffix}`;
}
