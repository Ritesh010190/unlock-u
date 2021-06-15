export class DiagramJsonHelper {
	static diagramIns;
	static jsonData;
	static allKrNodes = [];
	static allKrLink = [];
	constructor() { }
	static SetDiagramIns(diagramIns) {
		this.diagramIns = diagramIns;
	}
	static SetData(jsonData) {
		this.jsonData = jsonData;
	}
	static UpdateHelperProperties(jsonData) {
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
		let myOkrList = this.jsonData.filter((j) => {
			return j.isMyOkr;
		});
		let ins = this;
		if (myOkrList) {
			myOkrList.forEach((d) => {
				ins.UpdatMyOkrParents(d);
			});
		}
	}
	static UpdatMyOkrParents(myOkrJson) {
		if (myOkrJson) {
			for (let i = 0; i < myOkrJson.parent.length; i++) {
				let parentJson = this.jsonData.find(j => j.objectiveUniqueId == myOkrJson.parent[i]);
				parentJson["isParentOkr"] = true;
				this.UpdatMyOkrParents(parentJson);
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
