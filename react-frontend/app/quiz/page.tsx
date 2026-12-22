// app/quiz/page.tsx  ← Server Component
import Quiz from './quiz';
import Background from '@/components/ui/Background';

export default function QuizPage() {
  return (
    <>
      <Background/>
      <Quiz />
    </>
  );
}