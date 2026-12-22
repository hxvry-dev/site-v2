import { type IdleGameResourceViewProps, RESOURCE_NAMES } from "../util/util";

export const ResourceView = ({ state }: IdleGameResourceViewProps) => {
	return (
		<div className="grid grid-cols-[auto-1fr] gap-x-5 p-5">
			<div className="font-mono text-sm">Resource Collection</div>
			<div className="divider col-span-2 my-0" />
			{Object.entries(state?.resources ?? {}).map(([k, v]) => (
				<div key={k} className="grid grid-cols-subgrid col-span-2">
					<span className="text-sm">{RESOURCE_NAMES[k]}:</span>
					<span className="text-sm font-mono">{v.toFixed(3)}</span>
				</div>
			))}
		</div>
	);
};
