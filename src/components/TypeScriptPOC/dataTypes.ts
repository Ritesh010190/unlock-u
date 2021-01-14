export interface DefaultProps {
	id: Number;
	name: String;
	isActive: Boolean;
	date: Date | String;
	handleClick: (event: any) => void;
}

export type VariantType = 'filled' | 'outlined' | 'standard';

export interface OKRTextFieldProps {
	label?: String;
	variant?: VariantType;
	customClass?: String;
}
