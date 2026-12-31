import {
	type Engine,
	type GameState,
	type PrestigeConfig,
	type ResourceId,
	resourceId,
	upgradeId,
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

/** Cost Constants */
const BASE_COST = 50;
const COST_MULT = 1.1;

/** Functions */
export const getUpgradeCost = (level: number): number => {
	return Math.floor(BASE_COST * COST_MULT ** level);
};

export const registerGoldCoinMint = (engine: Engine) => {
	const MAX_LEVEL = 20;
	engine.registerUpgrade({
		id: upgradeId("gold-coin-mint"),
		name: "Gold Coin Mint",
		description: "+5 gold coins per tick per level.",
		cost: { "gold-coin-01": getUpgradeCost(0) },
		effect: {
			type: "generatorBonus",
			resource: RESOURCES.GOLD_COIN,
			amountPerTick: 5,
		},
		maxLevel: MAX_LEVEL,
		levels: Array.from({ length: MAX_LEVEL }, (_, level) => ({
			cost: { "gold-coin-01": getUpgradeCost(level) },
			effect: {
				type: "generatorBonus" as const,
				resource: RESOURCES.GOLD_COIN,
				amountPerTick: 5,
			},
		})),
	});
};
