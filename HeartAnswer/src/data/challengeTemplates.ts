import type { ChallengeTemplate } from '../types';

export const challengeTemplates: ChallengeTemplate[] = [
  {
    id: 'gratitude_7',
    title: '7 Ngày Biết Ơn',
    description:
      'Mỗi ngày, hãy ghi lại một điều bạn cảm thấy biết ơn. Thực hành lòng biết ơn giúp tâm hồn bạn nhẹ nhàng và tích cực hơn.',
    durationDays: 7,
    category: 'gratitude',
  },
  {
    id: 'positivity_3',
    title: '3 Ngày Tích Cực',
    description:
      'Trong 3 ngày, hãy ghi nhận những điều tích cực xảy ra với bạn. Bạn sẽ nhận ra cuộc sống luôn có những điều tốt đẹp.',
    durationDays: 3,
    category: 'positivity',
  },
  {
    id: 'luck_21',
    title: '21 Ngày May Mắn',
    description:
      'Thu thập những "điều may mắn" mỗi ngày trong 21 ngày. Xây dựng thói quen nhìn thấy những điều tốt đẹp xung quanh bạn.',
    durationDays: 21,
    category: 'luck',
  },
  {
    id: 'gratitude_28',
    title: '28 Ngày Chữa Lành',
    description:
      'Hành trình 28 ngày thực hành lòng biết ơn sâu sắc. Mỗi ngày một bài tập nhỏ giúp bạn chữa lành và yêu thương bản thân hơn.',
    durationDays: 28,
    category: 'gratitude',
  },
];

export function getTemplateById(id: string): ChallengeTemplate | undefined {
  return challengeTemplates.find((t) => t.id === id);
}
