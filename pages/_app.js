import '../src/index.css';
import '../src/styles/global.css';
import TopNav from '../src/components/layout/TopNav';
import Footer from '../src/components/layout/Footer';

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <TopNav />
      <Component {...pageProps} />
      <Footer />
    </>
  );
}
