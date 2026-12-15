import { ServiceSlug } from '../p5Data';
import { TrialGoal } from '../../components/FreeTrialModal';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePillar {
  title: string;
  description: string;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  index: string;
  title: string;
  shortTagline: string;
  homeSummary: string;
  heroImage: string;
  trialGoal: TrialGoal;
  sessionDuration: string;
  weeklyFrequency: string;
  idealFor: string;
  overviewParagraphs: string[];
  whoItIsForTitle: string;
  whoItIsForParagraphs: string[];
  methodologyTitle: string;
  methodologyParagraphs: string[];
  floorStandardsTitle: string;
  pillars: ServicePillar[];
  safetyAndTechniqueTitle: string;
  safetyAndTechniqueParagraphs: string[];
  coachingChecklist: string[];
  midCtaHeadline: string;
  midCtaCopy: string;
  milestonesTitle: string;
  milestonesParagraphs: string[];
  nutritionIntegrationTitle: string;
  nutritionIntegrationParagraphs: string[];
  localEnvironmentTitle: string;
  localEnvironmentParagraphs: string[];
  faqs: [ServiceFaq, ServiceFaq, ServiceFaq, ServiceFaq, ServiceFaq];
  bottomCtaHeadline: string;
  bottomCtaCopy: string;
}
