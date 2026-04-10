import Head from 'next/head';
import ExperiencePage from '../src/components/experience/ExperiencePage';

export default function ExperienceRoute() {
  return (
    <>
      <Head>
        <title>Experience | Yi-An(Kimi) Chu</title>
        <meta
          name="description"
          content="Featured projects plus detailed professional, teaching, and community experience for Yi-An Chu."
        />
      </Head>
      <ExperiencePage />
    </>
  );
}
