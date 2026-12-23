// app/page.tsx  ← Server Component
import Home from './home';
import Background from '@/components/ui/Background';
import NavBar from '@/components/ui/NavBar';

export default function HomePage() {
  return (
    <>
      <NavBar />
      <Background />
      <Home />
    </>
  );
}
