export class DiagramHelperUtil {
	constructor() {}
	static isNullOrUndefined(val: any) {
		return val === null || val === undefined;
	}
	static IsHelperNode(obj: any) {
		return (
			obj &&
			(obj.id.indexOf('_contributorIcon') >= 0 ||
				obj.id.indexOf('_sourceIcon') >= 0 ||
				obj.id.indexOf('_link_helper') >= 0 ||
				obj.id.indexOf('_okrItem') >= 0 ||
				obj.id.indexOf('krResItem_') >= 0)
		);
	}
}
