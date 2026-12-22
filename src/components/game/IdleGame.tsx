import {
	createRealtimeDriver,
	ENGINE_VERSION,
	Engine,
	gameId,
	generatorId,
	upgradeId,
} from "idle-engine";
import { useEngine } from "idle-engine/react";
import { useEffect, useState } from "react";
import { CurrencyButton } from "./components/CurrencyButton";
import { PrestigeView } from "./components/PrestigeView";
import { ResourceView } from "./components/ResourceView";
import { ViewUpgrades } from "./components/ViewUpgrades";
import { PRESTIGE, RESOURCES } from "./util/util";

export const IdleGame = () => {
	const [engine] = useState(() => {
		const e = new Engine({
			gameId: gameId("idle-game-01"),
			tickIntervalMs: 1_000,
			maxOfflineMs: 8 * 60 * 60 * 1_000,
			maxCatchUpTicks: 10_000,
		});
		e.registerUpgrade({
			id: upgradeId("gold-coin-mint-thicker-i"),
			name: "Thicker Gold Coin Mint I",
			cost: { "gold-coin-01": 5 },
			effect: {
				type: "generatorBonus",
				resource: RESOURCES.GOLD_COIN,
				amountPerTick: 0.125,
			},
		});
		e.registerUpgrade({
			id: upgradeId("gold-bar-mint-bigger-bars-i"),
			name: "Bigger Gold Bar Mint I",
			cost: { "gold-bar-01": 5 },
			effect: {
				type: "generatorBonus",
				resource: RESOURCES.GOLD_BAR,
				amountPerTick: 0.125,
			},
		});
		e.registerGenerator({
			id: generatorId("gold-coin-mint"),
			resource: RESOURCES.GOLD_COIN,
			amountPerTick: 0.125,
		});
		e.registerGenerator({
			id: generatorId("gold-bar-mint"),
			resource: RESOURCES.GOLD_BAR,
			amountPerTick: 0.0125,
		});
		e.configurePrestige(PRESTIGE);
		return e;
	});

	const state = useEngine(engine);

	useEffect(() => {
		const driver = createRealtimeDriver(engine);
		driver.start();
		return () => driver.stop();
	}, [engine]);

	console.log(`State: `, state);
	console.log(`Engine: `, engine);

	return (
		<div className="flex flex-col max-w-fit mx-auto text-center space-y-5 mt-5">
			<div className="join border-none gap-5 mx-auto text-left *:join-item">
				<ViewUpgrades state={state} />
				<PrestigeView state={state} />
				<ResourceView state={state} />
			</div>
			<div>
				<CurrencyButton engine={engine} currencyToAdd={RESOURCES.GOLD_COIN} />
			</div>
			<small className="max-w-sm mx-auto font-mono">
				<span>Engine Version: </span>
				{ENGINE_VERSION}
			</small>
		</div>
	);
};
