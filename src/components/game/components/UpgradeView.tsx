import { type IdleGameUpgradeViewProps, RESOURCE_NAMES } from "../util/util";

export const UpgradeView = ({ state, engine }: IdleGameUpgradeViewProps) => {
	return (
		<div className="flex flex-col space-y-5 gap-5 max-w-lg">
			<div className="max-w-fit mx-auto text-2xl font-bold font-mono">
				Upgrades:
			</div>
			{state?.upgradeDefs?.map((def) => {
				const level = engine.upgradeLevel(def.id);
				const max = engine.maxLevel(def.id);
				const nextCost = engine.nextUpgradeCost(def.id);
				const maxed = nextCost === null;
				const affordable = nextCost !== null && engine.canAfford(nextCost);
				return (
					<div
						key={def.id}
						className="border border-accent-content grid grid-cols-2 gap-3 p-5 whitespace-nowrap items-center"
					>
						<span
							className="tooltip font-mono font-bold"
							data-tip={def.description}
						>
							{def.name}
							{max > 1 ? ` (${level}/${max})` : ""}
						</span>
						<button
							type="button"
							className="btn btn-ghost font-sans h-full"
							disabled={maxed || !affordable}
							onClick={() => engine.purchaseUpgrade(def.id)}
						>
							{maxed ? (
								max > 1 ? (
									"Maxed!"
								) : (
									"Upgrade Purchased!"
								)
							) : (
								<div className="flex flex-col gap-1">
									<span>Purchase Upgrade?</span>
									<span>
										{Object.entries(nextCost).map(([resource, amount]) => (
											<div
												key={resource}
												className="flex justify-between w-full gap-2"
											>
												<span>{RESOURCE_NAMES[resource]}</span>
												&mdash;
												<span>{amount}</span>
											</div>
										))}
									</span>
								</div>
							)}
						</button>
					</div>
				);
			})}
		</div>
	);
};
