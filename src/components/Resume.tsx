import { Profile } from './Profile';
import { Competencies } from './Competencies';
import { Experience } from './Experience';
import { Education } from './Education';

interface ResumeProps {
  onViewWork: () => void;
}

export function Resume({ onViewWork }: ResumeProps) {
  return (
    <div className="bg-[#080809] text-[#F4F3EF]">
      <Profile />
      <Competencies />
      <Experience />
      <Education onViewWork={onViewWork} />
    </div>
  );
}
