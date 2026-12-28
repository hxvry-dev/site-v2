import {
	type Engine,
	type GameState,
	type PrestigeConfig,
	type ResourceId,
	resourceId,
} from "idle-engine";

export interface IdleGameProps {
	state: GameState;
}

export interface IdleGameResourceViewProps extends Partial<IdleGameProps> {}

export interface IdleGamePrestigeViewProps extends Partial<IdleGameProps> {}

export interface IdleGamePanelProps extends Partial<IdleGameProps> {
	engine: Engine;
	currencyToAdd: ResourceId;
}

export interface IdleGameUpgradeViewProps extends Partial<IdleGameProps> {
	engine: Engine;
}

/** Constants */
export const RESOURCE_NAMES: Record<string, string> = {
	"gold-coin-01": "Gold Coin",
	"gold-bar-01": "Gold Bar",
};
export const RESOURCES: Record<string, ResourceId> = {
	GOLD_COIN: resourceId("gold-coin-01"),
	GOLD_BAR: resourceId("gold-bar-01"),
} as const;

export const PRESTIGE: PrestigeConfig = {
	resource: RESOURCES.GOLD_BAR,
	threshold: 200_000,
	multiplierPerLevel: 0.15, // +15% production boost per prestige level.
};
