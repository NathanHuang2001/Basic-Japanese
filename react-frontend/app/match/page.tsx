// app/match/page.tsx  ← Server Component
import Match from './match';
import Background from '@/components/ui/Background';

export default function MatchPage() {
  return (
    <>
      <Background />
      <Match />
    </>
  );
}
