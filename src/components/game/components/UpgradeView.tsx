import { type IdleGameUpgradeViewProps, RESOURCE_NAMES } from "../util/util";

export const UpgradeView = ({ state, engine }: IdleGameUpgradeViewProps) => {
	return (
		<div className="flex flex-col space-y-5 gap-5 max-w-lg">
			<div className="max-w-fit mx-auto text-2xl font-bold font-mono">
				Upgrades:
			</div>
			{Object.entries(state?.upgradeDefs ?? {}).map(([k, v]) => (
				<div
					key={k}
					className="border border-accent-content grid grid-cols-2 gap-3 p-5 whitespace-nowrap items-center"
				>
					<span
						className="tooltip font-mono font-bold"
						data-tip={v.description}
					>
						{v.name}
					</span>
					<button
						type="button"
						className="btn btn-ghost font-sans h-full"
						disabled={
							!engine.canAfford(v.cost) || engine.isUpgradePurchased(v.id)
						}
						onClick={() =>
							engine.canAfford(v.cost) &&
							!engine.isUpgradePurchased(v.id) &&
							engine.purchaseUpgrade(v.id)
						}
					>
						{engine.isUpgradePurchased(v.id) ? (
							`Upgrade Purchased!`
						) : (
							<div className="flex flex-col gap-1">
								<span>Purchase Upgrade?</span>
								<span>
									{Object.entries(v.cost).map(([resource, amount]) => (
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
			))}
		</div>
	);
};
