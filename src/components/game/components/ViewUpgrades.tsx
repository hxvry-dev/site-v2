import { type IdleGameProps, RESOURCE_NAMES } from "../util/util";

export const DisplayUpgrades = ({ state }: IdleGameProps) => {
	return (
		<div>
			<ul>
				{state?.generators.map((x) => (
					<li key={x.id}>
						{RESOURCE_NAMES[x.resource]}: {x.amountPerTick.toFixed(3)}
					</li>
				))}
				<div className="divider" />
				{Object.entries(state?.resources ?? {}).map(([k, v]) => (
					<li key={k}>
						{RESOURCE_NAMES[k]}: {v.toFixed(3)}
					</li>
				))}
			</ul>
		</div>
	);
};
