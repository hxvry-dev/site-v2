import type { IdleGamePrestigeViewProps } from "../util/util";

export const PrestigeView = ({ state }: IdleGamePrestigeViewProps) => {
	return (
		<div className="grid grid-cols-[auto-1fr] gap-x-5 p-5 place-items-center">
			<div>
				<span className="font-mono text-sm">Prestige Points: </span>
				<span className="font-mono text-sm underline">
					{state?.prestige.points}
				</span>
			</div>
		</div>
	);
};
