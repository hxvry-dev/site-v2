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

export const registerNextCoinUpgrade = (engine: Engine, level: number) => {
	const nextId = upgradeId(`rg-gold-coin-mint-${level}`);
	for (const def of engine.state.upgradeDefs) {
		if (def.id.startsWith(`rg-gold-coin-mint-`) && def.id !== nextId) {
			engine.unregisterUpgrade(def.id);
		}
	}
	if (engine.state.upgradeDefs.some((def) => def.id === nextId)) return;
	engine.registerUpgrade({
		id: nextId,
		name: `Gold Coin Mint (Level ${level + 1})`,
		cost: { "gold-coin-01": getUpgradeCost(level) },
		effect: {
			type: "custom",
			effectType: "rg-coin-mint",
			params: { level },
		},
	});
};

export const syncCoinUpgrades = (engine: Engine) => {
	const owned = engine.state.runtimeGenerators.filter((id) =>
		id.startsWith(`rg-gold-coin-mint`),
	).length;
	registerNextCoinUpgrade(engine, owned);
};
