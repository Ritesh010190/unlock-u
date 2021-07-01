export class DiagramJsonHelper {
	static bindProps = {
		okrId: 'objectiveUniqueId',
		okrParent: 'parent',
	};
	static diagramIns: any;
	static jsonData: any;
	static allKrNodes = [];
	static allKrLink = [];
	constructor() {}
	static SetDiagramIns(diagramIns: any) {
		this.diagramIns = diagramIns;
	}
	static SetData(jsonData: any) {
		this.jsonData = jsonData;
	}
	static UpdateHelperProperties(jsonData: any) {
		this.SetData(jsonData);
		for (let i = 0; i < this.jsonData.length; i++) {
			let data = this.jsonData[i];
			data['visible'] = true;
			data['isExpanded'] = true;
			data['jsonNode'] = true;
		}
		let myOkrList = this.jsonData.filter((j: any) => {
			return j.employeeId === 0;
		});
		let ins = this;
		if (myOkrList) {
			myOkrList.forEach((d: any, index: number) => {
				d['sIndex'] = index;
				d['isExpanded'] = true;
				d['visible'] = true;
				ins.UpdatMyOkrParents(d);
			});
		}
	}
	static UpdatMyOkrParents(myOkrJson: any) {
		if (myOkrJson) {
			for (let i = 0; i < myOkrJson.parent.length; i++) {
				let parentJson = this.jsonData.find((j: any) => j.objectiveUniqueId == myOkrJson.parent[i]);
				parentJson['isParentOkr'] = true;
				this.UpdatMyOkrParents(parentJson);
			}
		}
	}
}
