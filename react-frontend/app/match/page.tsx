// app/match/page.tsx  ← Server Component
import Match from './match';
import Background from '@/components/ui/Background';
import NavBar from '@/components/ui/NavBar';

export default function MatchPage() {
  return (
    <>
      <NavBar />
      <Background />
      <Match />
    </>
  );
}
