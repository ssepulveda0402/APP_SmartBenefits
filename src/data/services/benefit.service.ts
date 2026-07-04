import { MOCK_BENEFITS } from '../mock/benefits.mock';
import type { Benefit } from '../models/benefit.model';

const simulateDelay = (ms = 600): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const benefitService = {
  async getBenefits(userId: string): Promise<Benefit[]> {
    await simulateDelay();
    return MOCK_BENEFITS[userId] ?? [];
  },
};
