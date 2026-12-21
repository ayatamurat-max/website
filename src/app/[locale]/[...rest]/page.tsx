import { notFound } from 'next/navigation';

// Var olmayan her adres, menüsü olan ve ziyaretçinin dilindeki 404 sayfasına düşer (../not-found.tsx)
export default function CatchAll() {
  notFound();
}
