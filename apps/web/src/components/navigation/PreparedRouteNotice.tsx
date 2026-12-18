import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import styles from './PreparedRouteNotice.module.css';

export interface PreparedRouteNoticeProps {
  title: string;
}

export function PreparedRouteNotice({ title }: PreparedRouteNoticeProps) {
  return (
    <>
      <Navbar />
      <main className={styles.wrapper}>
        <Container>
          <div className={styles.card}>
            <span className={styles.badge}>Route Prepared</span>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.copy}>
              This navigation route is prepared for DemandFlow Media. Detailed page
              content will be implemented in the next phase.
            </p>
            <Link href="/" className={styles.backLink}>
              Return to Home
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
