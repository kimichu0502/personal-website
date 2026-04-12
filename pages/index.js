import Head from 'next/head';
import HomePage from '../src/components/home/HomePage';

export default function HomeRoute() {
  return (
    <>
      <Head>
        <title>Yi-An(Kimi) Chu | Portfolio</title>
        <meta
          name="description"
          content="Yi-An Chu personal portfolio website."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <HomePage />
    </>
  );
}
