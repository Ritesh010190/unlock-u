export type VariantType = 'filled' | 'outlined' | 'standard';
export enum Color {
	RED = 'red',
	YELLOW = 'yellow',
	GREEN = 'green',
}

export interface DefaultProps {
	id: Number;
	name: String;
	isActive: Boolean;
	date: Date | String;
	handleClick: (event: any) => void;
}

export interface OKRTextFieldProps {
	label?: String;
	variant?: VariantType;
	customClass?: String;
	textColor?: Color;
}
