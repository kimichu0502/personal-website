import '../src/index.css';
import '../src/styles/global.css';
import { useRouter } from 'next/router';
import TopNav from '../src/components/layout/TopNav';
import Footer from '../src/components/layout/Footer';

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const hideLayoutChrome = router.pathname === '/alice-bd';

  return (
    <>
      {!hideLayoutChrome && <TopNav />}
      <Component {...pageProps} />
      {!hideLayoutChrome && <Footer />}
    </>
  );
}
