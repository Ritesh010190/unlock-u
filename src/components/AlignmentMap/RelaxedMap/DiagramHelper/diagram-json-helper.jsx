export class DiagramJsonHelper {
	static diagramIns;
	static jsonData;
	static allKrNodes = [];
	static allKrLink = [];
	constructor() {}
	static SetDiagramIns(diagramIns) {
		this.diagramIns = diagramIns;
	}
	static SetData(jsonData) {
		this.jsonData = jsonData;
	}
	static UpdateChildOkrs(jsonData) {
		this.SetData(jsonData);
		for (let i = 0; i < this.jsonData.length; i++) {
			let data = this.jsonData[i];
			if (data?.okrViewKeyResults && data.okrViewKeyResults?.length > 0) {
				for (let j = 0; j < data.okrViewKeyResults.length; j++) {
					let result = data.okrViewKeyResults[j];
					if (result.parentId) {
						let parentOkr = this.GetOkrResultDataById(result.parentId);
						if (parentOkr) {
							if (!parentOkr.childOkrs) {
								parentOkr.childOkrs = [];
							}
							parentOkr.childOkrs.push(result.krId);
						}
					}
					if (!result.krClassNames) {
						result.krClassNames = '';
					}
				}
			}
		}
	}
	static GetOkrResultDataById(krId) {
		let jsonData = this.jsonData;
		let okrResult;
		let okr;
		for (let i = 0; i < jsonData.length; i++) {
			okr = jsonData[i];
			okrResult = this.GetOkrResultObject(krId, okr);
			if (okrResult) {
				return okrResult;
			}
		}
		return null;
	}
	static GetOkrResultObject(krId, okr) {
		if (okr?.okrViewKeyResults && okr.okrViewKeyResults?.length > 0) {
			for (let j = 0; j < okr.okrViewKeyResults.length; j++) {
				if (okr.okrViewKeyResults[j].krId === krId) {
					return okr.okrViewKeyResults[j];
				}
			}
		}
	}
}
