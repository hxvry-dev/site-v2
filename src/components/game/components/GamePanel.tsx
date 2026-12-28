import { type IdleGamePanelProps, RESOURCE_NAMES } from "../util/util";
import { UpgradeView } from "./UpgradeView";

export const GamePanel = ({
	state,
	engine,
	currencyToAdd,
}: IdleGamePanelProps) => {
	return (
		<div className="flex flex-col">
			<div className="join *:join-item gap-5">
				<div className="grid grid-cols-[auto-1fr] gap-x-5 p-5 place-items-center">
					<div className="font-mono text-sm">Resource Collection</div>
					<div className="divider col-span-2 my-0" />
					{Object.entries(state?.resources ?? {}).map(([k, v]) => (
						<div key={k} className="grid grid-cols-subgrid col-span-2">
							<span className="text-sm">{RESOURCE_NAMES[k]}:</span>
							<div
								className="tooltip"
								data-tip={
									Object.values(state?.generators ?? {})
										.filter((g) => g.resource === k)
										.map(
											(g) =>
												`${RESOURCE_NAMES[g.resource]}: ${g.amountPerTick.toFixed(3)}/tick`,
										)
										.join(" · ") || "No generators"
								}
							>
								<span className="text-sm font-mono">{v.toFixed(3)}</span>
							</div>
						</div>
					))}
				</div>
				<div className="grid grid-cols-[auto-1fr] gap-x-5 p-5 place-items-center">
					<span className="font-mono text-sm">Prestige Points: </span>
					<span className="font-mono text-sm underline">
						{state?.prestige.points}
					</span>
				</div>
			</div>
			<button
				type="button"
				className="btn btn-ghost max-w-md mx-auto mt-5"
				onClick={() => engine?.addResource(currencyToAdd, 1)}
			>
				Add Currency: {RESOURCE_NAMES[currencyToAdd]}
			</button>
			<div className="divider" />
			<UpgradeView state={state} engine={engine} />
		</div>
	);
};
