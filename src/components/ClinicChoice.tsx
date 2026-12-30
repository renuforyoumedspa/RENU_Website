import Link from '@/components/Link';
import { LOCATIONS } from '@/lib/seo';
import styles from './ClinicChoice.module.css';

export default function ClinicChoice({ variant = 'dark' }: { variant?: 'dark' | 'aside' }) {
  const aside = variant === 'aside';
  return (
    <nav
      className={`${styles.choice} ${aside ? styles.aside : styles.dark}`}
      aria-label={aside ? 'Clinic contact details' : 'Choose your clinic'}
    >
      <p className={styles.label}>Choose your clinic</p>
      <ul className={styles.clinics}>
        {LOCATIONS.map((clinic) => (
          <li key={clinic.id} className={styles.clinic}>
            <Link className={styles.location} href={clinic.path}>
              {clinic.id === 'tequesta' ? 'Tequesta near Jupiter' : 'Stuart'}{' '}
              <span aria-hidden="true">→</span>
            </Link>
            {aside && <span className={styles.address}>{clinic.street}</span>}
            <a className={styles.call} href={`tel:${clinic.phone}`} aria-label={`Call RENU ${clinic.city} at ${clinic.phone.replace('+1-', '')}`}>
              Call {clinic.phone.replace('+1-', '')}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
