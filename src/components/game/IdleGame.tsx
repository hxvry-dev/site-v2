import {
	createRealtimeDriver,
	ENGINE_VERSION,
	Engine,
	gameId,
	generatorId,
	LocalStorageAdapter,
	upgradeId,
} from "idle-engine";
import { useEngine } from "idle-engine/react";
import { useEffect, useState } from "react";
import { GamePanel } from "./components/GamePanel";
import {
	PRESTIGE,
	RESOURCES,
	registerNextCoinUpgrade,
	syncCoinUpgrades,
} from "./util/util";

export const IdleGame = () => {
	const adapter: LocalStorageAdapter = new LocalStorageAdapter();
	const [engine] = useState(() => {
		const e = new Engine({
			gameId: gameId("idle-game-01"),
			tickIntervalMs: 1_000,
			maxOfflineMs: 8 * 60 * 60 * 1_000,
			maxCatchUpTicks: 10_000,
		});
		syncCoinUpgrades(e);
		e.load(adapter, e.gameId)
			.then((res) => {
				if (res.loaded) {
					e.configurePrestige(PRESTIGE);
					syncCoinUpgrades(e);
				}
			})
			.finally(() => e.save(adapter, e.gameId));
		e.registerUpgrade({
			id: upgradeId("gold-coin-mint-thicker-i"),
			name: "Thicker Gold Coin Mint I",
			cost: { "gold-coin-01": 5 },
			effect: {
				type: "generatorBonus",
				resource: RESOURCES.GOLD_COIN,
				amountPerTick: 0.125,
			},
			description: "Test 1",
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
			description: "Test 2",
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

		/** This is how we do multi-level upgrades for now. */
		e.registerUpgradeEffect("rg-coin-mint", (params, ctx) => {
			const level = params.level as number;

			ctx.addGenerator({
				id: generatorId(`rg-gold-coin-mint-${level}`),
				resource: RESOURCES.GOLD_COIN,
				amountPerTick: 5,
				every: 1,
			});

			registerNextCoinUpgrade(engine, level + 1);
		});
		return e;
	});

	const state = useEngine(engine);

	useEffect(() => {
		const driver = createRealtimeDriver(engine);
		driver.start();
		return () => driver.stop();
	}, [engine]);

	engine.save(adapter, state.gameId);

	return (
		<div className="flex flex-col max-w-fit mx-auto text-center space-y-5 mt-5">
			<div className="flex flex-row justify-center border-none gap-5 mx-auto text-left">
				<GamePanel
					engine={engine}
					state={state}
					currencyToAdd={RESOURCES.GOLD_COIN}
				/>
			</div>
			<small className="max-w-sm mx-auto font-mono">
				<span>Engine Version: </span>
				{ENGINE_VERSION}
			</small>
			<button
				type="button"
				className="btn btn-error"
				onClick={() => {
					localStorage.removeItem(state.gameId);
					window.location.reload();
				}}
			>
				Delete Storage
			</button>
		</div>
	);
};
