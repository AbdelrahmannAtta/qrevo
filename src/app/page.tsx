import { redirect } from 'next/navigation';

export default function HomePage() {
  redirect(
    '/restaurant/saffron-house/menu?branch=zamalek&table=t-04&token=qr-sh-zmk-04'
  );
}
