export function assignedExperiment(config: unknown, cohort: unknown): { cohort: string; early_bank: boolean; safari_tap: boolean } | undefined;
export const EARLY_ACCOUNT_HEADER: "x-template9-early-account";
export function handleClassicTemplate7Prepare(
  request: Request, env?: Record<string, string | undefined>, now?: number,
  queueEarlyAccount?: (token: string, proof: string) => void,
): Promise<Response>;
