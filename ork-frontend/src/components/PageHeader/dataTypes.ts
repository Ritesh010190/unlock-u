export interface ReferenceObject {
	clientHeight: number;
	clientWidth: number;
	referenceNode?: Node;

	getBoundingClientRect(): ClientRect;
}
