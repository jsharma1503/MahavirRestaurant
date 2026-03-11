import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CartProvider } from '../components/CartContext';

export const metadata = {
  title: 'Heritage Restaurant & Sweets | 26 Years in Nepal',
  description: 'Serving timeless flavors and traditional sweets for over 26 years in Nepal.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
