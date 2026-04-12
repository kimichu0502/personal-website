import Link from 'next/link';
import Experience from './Experience';

export default function ExperiencePage() {
  return (
    <main className="experience-page">
      <section className="experience-page-inner">
        <div className="page-nav">
          <Link href="/">Back to home</Link>
        </div>
        <Experience />
      </section>
    </main>
  );
}
