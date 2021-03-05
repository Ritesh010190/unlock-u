export interface ReferenceObject {
	clientHeight: number;
	clientWidth: number;
	referenceNode?: Node;

	getBoundingClientRect(): ClientRect;
}
export interface PageHeaderProps {
	open: boolean;
	anchorEl?: null | ReferenceObject | (() => ReferenceObject);
	closePopup: () => void;
	showAddGoalForm: (hideShowFlag: Boolean) => void;
	scrollTo: () => void;
	setShowAlignGoal: (hideShowFlag: Boolean) => void;
	history?: any;
	updateRoute: (route: string) => void;
	resetOkr: () => void;
}
