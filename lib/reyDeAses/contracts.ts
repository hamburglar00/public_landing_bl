export type TargetProvider = "rey_de_ases" | "multi_skin" | "ases_del_norte" | "ganamos_net";
export type { MultiSkinCode } from "../multi-skin-catalog";
import type { MultiSkinCode } from "../multi-skin-catalog";

export type StartRequest = {
  experiment_cohort?: string;
  entry_funnel?: import("../landing/entryFunnel").EntryFunnelContext;
  landing_id: string;
  card_index?: number;
  landing_slug: string;
  name: string;
  phone?: string;
  player_password?: string;
  device_id: string;
  atrio_client_id: string;
  advisor_id: string;
  advisor_slug: string;
  promo_code: string;
  metaVisit?: ReturnType<typeof import("../tracking/metaVisit").metaVisit>;
  attribution?: Record<string, string>;
};

export type AssignedAdvisor = { atrioClientId: string; advisorId: string; advisorSlug: string };

export type ResolvedPlayer = {
  manager_id?: number;
  agency_id?: number;
  manager_connection_id?: string;
  advisor_id: string;
  advisor_slug: string;
  player_id: string;
  created: boolean;
  device_id: string;
  player_provider_account_id: string;
  target_provider: TargetProvider;
  provider_account_created: boolean;
};

export type PlayerResolveRequest = {
  advisor: AssignedAdvisor;
  deviceId: string;
  name: string;
  phone?: string;
  landingId: string;
  landingSlug: string;
  promoCode: string;
  targetProvider: TargetProvider;
};

export type Api2ResolveAccountRequest = {
  agency_id?: number;
  manager_id?: number;
  external_user_id: string;
  request_id?: string;
  name: string;
  playerPassword?: { value?: string };
  advisor_id: string;
  advisor_slug: string;
  target_provider: TargetProvider;
  skin_code?: MultiSkinCode;
};

export type TargetAccount = {
  username: string;
  password: string;
  platform: TargetProvider;
  created: boolean;
  externalAccountId?: string | null;
  provisionTiming?: string;
};

export type LinkedProviderAccount = {
  player_provider_account_id: string;
  target_provider: TargetProvider;
  provider_username: string;
  provider_external_account_id: string | null;
};

export type HandoffResult = {
  handoff_url: string;
  expires_at: string;
  binding_created: boolean;
  provider_username?: string;
};
