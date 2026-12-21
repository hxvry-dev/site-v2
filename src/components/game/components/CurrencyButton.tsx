import type { IdleGameMainButtonProps } from "../util/util";

export const CurrencyButton = ({
	engine,
	currencyToAdd,
}: IdleGameMainButtonProps) => {
	return (
		<button
			type="button"
			className="btn btn-ghost"
			onClick={() => engine?.addResource(currencyToAdd, 1)}
		>
			Add Currency
		</button>
	);
};
