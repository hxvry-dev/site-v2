import {
	createRealtimeDriver,
	Engine,
	gameId,
	generatorId,
	resourceId,
	upgradeId,
} from "idle-engine";
import { useEngine } from "idle-engine/react";
import { useEffect, useState } from "react";

export const IdleGame = () => {
	const GOLD_COIN = resourceId("gold-coin-01");
	const GOLD_BAR = resourceId("gold-bar-01");

	const [engine] = useState(() => {
		const e = new Engine({
			gameId: gameId("idle-game-01"),
			tickIntervalMs: 1_000,
			maxOfflineMs: 8 * 60 * 60 * 1_000,
			maxCatchUpTicks: 10_000,
		});
		e.registerGenerator({
			id: generatorId("gold-coin-mint"),
			resource: GOLD_COIN,
			amountPerTick: 0.125,
		});
		e.registerGenerator({
			id: generatorId("gold-bar-mint"),
			resource: GOLD_BAR,
			amountPerTick: 0.0125,
		});
		e.registerUpgrade({
			id: upgradeId("gold-coin-mint-thicker-i"),
			name: "Thicker Gold Coin Mint I",
			cost: { "gold-coin-01": 5 },
			effect: {
				type: "generatorBonus",
				resource: GOLD_COIN,
				amountPerTick: 0.125,
			},
		});
		e.registerUpgrade({
			id: upgradeId("gold-bar-mint-bigger-bars-i"),
			name: "Bigger Gold Bar Mint I",
			cost: { "gold-bar-01": 5 },
			effect: {
				type: "generatorBonus",
				resource: GOLD_BAR,
				amountPerTick: 0.125,
			},
		});
		return e;
	});

	useEffect(() => {
		const driver = createRealtimeDriver(engine);
		driver.start();
		return () => driver.stop();
	}, [engine]);

	const state = useEngine(engine);

	return (
		<div className="max-w-lg mx-auto justify-center">
			<p>Tick {state.tick}</p>
			<p>Currency:</p>

			<p>Gold Bars: {Number(state.resources[GOLD_BAR]).toFixed(3)}</p>

			<p>Gold Coins: {Number(state.resources[GOLD_COIN]).toFixed(3)}</p>

			<button
				type="button"
				onClick={() => {
					engine.addResource(GOLD_COIN, 1);
				}}
			>
				Add Resource
			</button>
		</div>
	);
};
