// app/chart/page.tsx  ← Server Component
import Chart from './chart';
import Background from '@/components/ui/Background';
import NavBar from '@/components/ui/NavBar';

export default function ChartPage() {
  return (
    <>
      <NavBar />
      <Background />
      <Chart />
    </>
  );
}
