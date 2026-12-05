import React from 'react';
import { CoachingPost, CompetitionBankItem, Student } from '../types';
import { InlineCoachingForm } from './InlineCoachingForm';

interface PostComposerBoxProps {
  advisorAvatar: string;
  advisorName: string;
  targetStudent?: Student;
  students: Student[];
  competitionBank: CompetitionBankItem[];
  onSavePost: (
    postData: Omit<CoachingPost, 'id' | 'createdAt' | 'komentar'>,
    existingId?: string
  ) => void;
}

export const PostComposerBox: React.FC<PostComposerBoxProps> = ({
  advisorAvatar,
  advisorName,
  targetStudent,
  students,
  competitionBank,
  onSavePost,
}) => {
  return (
    <InlineCoachingForm
      mode="create"
      defaultStudentId={targetStudent?.id || students[0]?.id}
      students={students}
      competitionBank={competitionBank}
      advisorAvatar={advisorAvatar}
      advisorName={advisorName}
      onSave={onSavePost}
    />
  );
};
