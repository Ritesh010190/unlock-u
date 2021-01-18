export type VariantType = 'filled' | 'outlined' | 'standard';

export enum Color {
	RED = 'red',
	YELLOW = 'yellow',
	GREEN = 'green',
	OPEN = 'Open',
	isActive = 'false',
}

interface CommonInterface {
	name?: String;
	age?: Number;
}
export interface DefaultProps extends CommonInterface {
	id: Number;
	name: String;
	isActive: Boolean;
	date: Date | String;
	handleClick: (event: any) => void;
}

export interface OKRTextFieldProps extends CommonInterface {
	label?: String;
	variant?: VariantType;
	customClass?: String;
	textColor?: Color;
}
