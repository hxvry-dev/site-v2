import { type IdleGameProps, RESOURCE_NAMES } from "../util/util";

export const ViewUpgrades = ({ state }: IdleGameProps) => {
	return (
		<div className="grid grid-cols-[auto-1fr] gap-x-5 p-5">
			<div className="font-mono text-sm">Resources gained/tick</div>
			<div className="divider col-span-2 my-0" />
			{Object.entries(state?.generators ?? {}).map(([k, v]) => (
				<div key={k} className="grid grid-cols-subgrid col-span-2">
					<span className="text-sm">{RESOURCE_NAMES[v.resource]}:</span>
					<span className="text-sm font-mono">
						{v.amountPerTick.toFixed(3)}
					</span>
				</div>
			))}
		</div>
	);
};
