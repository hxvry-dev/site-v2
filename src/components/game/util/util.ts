import {
	type Engine,
	type GameState,
	type ResourceId,
	resourceId,
} from "idle-engine";

export interface IdleGameProps {
	state: GameState;
}

export interface IdleGameMainButtonProps extends Partial<IdleGameProps> {
	engine: Engine;
	currencyToAdd: ResourceId;
}

/** Constants */
export const RESOURCE_NAMES: Record<string, string> = {
	"gold-coin-01": "Gold Coin",
	"gold-bar-01": "Gold Bar",
};
export const RESOURCES = {
	GOLD_COIN: resourceId("gold-coin-01"),
	GOLD_BAR: resourceId("gold-bar-01"),
} as const;
