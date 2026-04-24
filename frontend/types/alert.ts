export type AlertCondition = "above" | "below";

export interface AlertItem {
  id: number;
  userId: number;
  symbol: string;
  targetPrice: number;
  condition: AlertCondition;
  triggered: boolean;
}

export interface CreateAlertPayload {
  userId: number;
  symbol: string;
  targetPrice: number;
  condition: AlertCondition;
}
