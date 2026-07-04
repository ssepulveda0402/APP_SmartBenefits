import { MOCK_BENEFICIARIES } from '../mock/beneficiaries.mock';
import type { Beneficiary } from '../models/beneficiary.model';

const simulateDelay = (ms = 600): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const beneficiaryService = {
  async getBeneficiaries(userId: string): Promise<Beneficiary[]> {
    await simulateDelay();
    return MOCK_BENEFICIARIES[userId] ?? [];
  },
};
