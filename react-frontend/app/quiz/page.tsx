// app/quiz/page.tsx  ← Server Component
import Quiz from './quiz';
import Background from '@/components/ui/Background';
import NavBar from '@/components/ui/NavBar';

export default function QuizPage() {
  return (
    <>
      <NavBar />
      <Background/>
      <Quiz />
    </>
  );
}