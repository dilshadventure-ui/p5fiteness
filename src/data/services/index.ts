import { ServiceSlug } from '../p5Data';
import { SERVICES_GROUP_A } from './servicesGroupA';
import { SERVICES_GROUP_B } from './servicesGroupB';
import { SERVICES_GROUP_C } from './servicesGroupC';
import { ServiceDetail, ServiceFaq } from './types';

export type { ServiceDetail, ServiceFaq, ServicePillar } from './types';

export const ALL_SERVICES: ServiceDetail[] = [
  ...SERVICES_GROUP_A,
  ...SERVICES_GROUP_B,
  ...SERVICES_GROUP_C,
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return ALL_SERVICES.find((s) => s.slug === (slug as ServiceSlug));
}

export const SERVICES_HUB_FAQS: ServiceFaq[] = [
  {
    question: 'Which P5 Fitness service should a complete beginner start with?',
    answer:
      'Every beginner starts best with a complimentary Fitness Consultation followed by foundational Weight Training or our Yoga & Cardio mix. During your opening week at P5 Fitness, our trainers teach proper machine setup, breathing, and progressive loads so you gain confidence fast without soreness overload.',
  },
  {
    question: 'Can I combine Weight Training, Cardio Training, and Yoga Sessions in one week?',
    answer:
      'Yes—in fact, blending disciplines yields the strongest results. Many P5 Fitness members lift weights three to four mornings a week, slot in two 25-minute Cardio Training finishers or Zumba batches, and restore hip and shoulder mobility in a weekend Yoga Session.',
  },
  {
    question: 'How does Diet and Nutrition Guidance pair with Weight Loss or Weight Gain Programs?',
    answer:
      'Training provides the physical stimulus, while food provides the raw material and calorie balance. Whether your goal is losing 8 kg of stubborn body fat or adding 5 kg of lean athletic weight, our nutrition guidance adjusts everyday Indian dal, roti, rice, paneer, eggs, and meat portions to match your gym schedule.',
  },
  {
    question: 'What is included when I click Book Free Trial on any service page?',
    answer:
      'Your complimentary 1-day guest pass grants full access to P5 Fitness training zones—including power racks, pin-loaded chest presses, low cable rows, leg curls, cardio treadmills, and an introductory goal discussion with a floor trainer across our branches.',
  },
  {
    question: 'Do Body Transformation and Core & Abs Training require prior gym experience?',
    answer:
      'No prior gym experience is needed. Both programs scale exercise complexity and starting weights directly to your current movement screen, allowing first-timers and returning professionals to progress safely week by week.',
  },
];
