import Head from 'next/head';
import ResumeView from '../src/components/resume/ResumeView';

export default function ResumeRoute() {
  return (
    <>
      <Head>
        <title>Resume | Yi-An(Kimi) Chu</title>
        <meta
          name="description"
          content="Resume for Yi-An(Kimi) Chu."
        />
      </Head>
      <ResumeView />
    </>
  );
}
