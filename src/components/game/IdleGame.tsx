import {
	createRealtimeDriver,
	Engine,
	gameId,
	generatorId,
	upgradeId,
} from "idle-engine";
import { useEngine } from "idle-engine/react";
import { useEffect, useState } from "react";
import { CurrencyButton } from "./components/CurrencyButton";
import { DisplayUpgrades } from "./components/ViewUpgrades";
import { RESOURCES } from "./util/util";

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
		return e;
	});

	const state = useEngine(engine);

	useEffect(() => {
		const driver = createRealtimeDriver(engine);
		driver.start();
		return () => driver.stop();
	}, [engine]);

	return (
		<div className="flex flex-col max-w-lg mx-auto text-center space-y-5 mt-5">
			<DisplayUpgrades state={state} />
			<div>
				<CurrencyButton engine={engine} currencyToAdd={RESOURCES.GOLD_COIN} />
			</div>
		</div>
	);
};
