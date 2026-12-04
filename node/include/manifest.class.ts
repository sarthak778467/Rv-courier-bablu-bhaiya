import { Request, Response, NextFunction } from "express";
import { ModelOtherUpload } from "../lib/model/ModelOthersUpload";
import { ModelRawNonQuery } from "../lib/model/RawNonQuery";
import { ModelRawQuery } from "../lib/model/RawQuery";
import { SessionManagment } from "../lib/model/Session";
import { Res406 } from "../lib/view/406";
import { RawView } from "../lib/view/RawView";
import { start } from "repl";
import { ModelCsvUpload } from "../lib/model/ModelCsvUpload";

/** Module-level helpers — Express detaches class methods so `this` is undefined in route handlers */
function escSql(val: any): string {
	return String(val ?? '').replace(/'/g, "''");
}

function parseTrackingNumbers(sdata: any): string[] {
	let list: string[] = [];
	if (Array.isArray(sdata?.tracking_numbers) && sdata.tracking_numbers.length > 0) {
		list = sdata.tracking_numbers;
	} else if (typeof sdata?.tracking_number === 'string' && sdata.tracking_number.trim()) {
		list = sdata.tracking_number.split(',');
	}
	return [...new Set(list.map((t: string) => String(t).trim()).filter((t: string) => t.length > 0))];
}

function insertTrackingChildren(req: Request, res: Response, manifestId: number, sheetNo: string, trackingNumbers: string[], shipmentStatus: string, userId: any, done: (ok: boolean, errMsg?: string) => void) {
	const values = trackingNumbers.map((tn: string) =>
		`('${manifestId}', '${escSql(sheetNo)}', '${escSql(tn)}')`
	).join(', ');

	const objs = new ModelRawNonQuery(req, res);
	objs.nonqrysql = `INSERT INTO drs_tracking_numbers (manifest_id, drs_sheet_no, tracking_number) VALUES ${values}`;
	objs.prepare();
	objs.execute((error: any, result: any) => {
		if (error != 1) {
			console.log("drs_tracking_numbers insert skipped/failed:", result?.sqlMessage);
		}
		for (const tracking_number of trackingNumbers) {
			const statusObj = new ModelRawNonQuery(req, res);
			statusObj.nonqrysql = `INSERT INTO drs_tracking_manifest_status (iduser, tracking_number, track_status) VALUES ('${userId}', '${escSql(tracking_number)}', '${escSql(shipmentStatus)}')`;
			statusObj.prepare();
			statusObj.execute(() => {});
		}
		done(true);
	});
}

export class Manifest {

	constructor() { }


	public getManifestsToForworder(req: Request, res: Response, next: NextFunction) {
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT * FROM manifest_to_forward WHERE iduser = '" + sessdata.id + "' ORDER BY id DESC";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
						objv.execute();
					}else{
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});	
			}
		})
	}


	public saveManifestsToForworder(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("saveManifestsToForworder sdata", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				let dateVal = (sdata.date) ? "'" + sdata.date + "'" : "NULL";
				objs.nonqrysql =
					"INSERT INTO manifest_to_forward (iduser, reference_number, origin, manifest_number, date, forwarding_number, forwarding_by, status, remarks, driver_contact, vehicle_number, driver_name, tracking_number, consignee_name) VALUES (" +
					"'" + sessdata.id + "', " +
					"'" + (sdata.reference_number ?? '') + "', " +
					"'" + (sdata.origin ?? '') + "', " +
					"'" + (sdata.manifest_number ?? '') + "', " +
					dateVal + ", " +
					"'" + (sdata.forwarding_number ?? '') + "', " +
					"'" + (sdata.forwarding_by ?? '') + "', " +
					"'" + (sdata.status ?? '') + "', " +
					"'" + (sdata.remarks ?? '') + "', " +
					"'" + (sdata.driver_contact ?? '') + "', " +
					"'" + (sdata.vehicle_number ?? '') + "', " +
					"'" + (sdata.driver_name ?? '') + "', " +
					"'" + (sdata.tracking_number ?? '') + "', " +
					"'" + (sdata.consignee_name ?? '') + "'" +
					")";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Saved Successfully!" });
						objv.execute();
					} else {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});
			} else {
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		})
	}

	public getManifestEditValueForworder(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("getManifestEditValueForworder sdata", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT * FROM manifest_to_forward WHERE id = '" + sdata + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
						objv.execute();
					}else{
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});
			}else{
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		})
	}

	public updateForworderManifest(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data.data;
		let nidds = req.body.data.id;
		console.log("updateForworderManifest sdata", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql = "UPDATE manifest_to_forward SET tracking_number = '" + sdata.tracking_number + "', origin = '" + sdata.origin + "', manifest_number = '" + sdata.manifest_number + "', reference_number = '" + sdata.reference_number + "', consignee_name = '" + sdata.consignee_name + "', date = '" + sdata.date + "', forwarding_number = '" + sdata.forwarding_number + "', forwarding_by = '" + sdata.forwarding_by + "', status = '" + sdata.status + "', remarks = '" + sdata.remarks + "', driver_contact = '" + sdata.driver_contact + "', vehicle_number = '" + sdata.vehicle_number + "', driver_name = '" + sdata.driver_name + "' WHERE id = '" + nidds + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Updated Successfully!" });
						objv.execute();
					} else {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});
			} else {
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		});
	}

	public deleteManifestsToForworder(req: Request, res: Response, next: NextFunction) {
		let nidds = req.body.data;
		console.log("deleteForworderManifest sdata", nidds);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql = "DELETE FROM manifest_to_forward WHERE id = '" + nidds + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Deleted Successfully!", data: result });
						objv.execute();
					} else {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage, data: result });
						objv.execute();
					}
				});
			} else {
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		});
	}

	public getManifestsToBranch(req: Request, res: Response, next: NextFunction) {
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT * FROM manifest_to_branch WHERE iduser = '" + sessdata.id + "' ORDER BY id DESC";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {	
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
						objv.execute();
					}else{
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});
			}else{	
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		});
	}

  public saveManifestsToBranch(req: Request, res: Response, next: NextFunction) {
    // status enum fix patch: normalize incoming status to the DB enum values
    const STATUS_MAP = {
        "in_transit": "In Transit", "in-transit": "In Transit", "in transit": "In Transit",
        "out_for_delivery": "In Transit", "out for delivery": "In Transit",
        "delivered": "Completed", "complete": "Completed", "completed": "Completed",
        "pending": "Pending"
    };
    const normStatus = (s) => {
        if (!s) return "Pending";
        return STATUS_MAP[String(s).toLowerCase()] || "Pending";
    };

		let sdata = req.body.data;
		console.log("saveManifestsToBranch sdata", sdata);	
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql = "INSERT INTO manifest_to_branch (iduser, tracking_number, reference_number, origin, manifest_number, date, forwarding_number, forwarding_by, destination, branch, vendor, status, remarks, driver_contact, vehicle_number, driver_name, consignee_name) VALUES (" +
					"'" + sessdata.id + "', " +
					"'" + (sdata.tracking_number ?? '') + "', " +
					"'" + (sdata.reference_number ?? '') + "', " +
					"'" + (sdata.origin ?? '') + "', " +
					"'" + (sdata.manifest_number ?? '') + "', " +
					"'" + (sdata.date ?? '') + "', " +
					"'" + (sdata.forwarding_number ?? '') + "', " +
					"'" + (sdata.forwarding_by ?? '') + "', " +
					"'" + (sdata.destination ?? '') + "', " +
					"'" + (sdata.branch ?? '') + "', " +
					"'" + (sdata.vendor ?? '') + "', " +
					"'" + normStatus(sdata.status) + "', " +
					"'" + (sdata.remarks ?? '') + "', " +
					"'" + (sdata.driver_contact ?? '') + "', " +
					"'" + (sdata.vehicle_number ?? '') + "', " +
					"'" + (sdata.driver_name ?? '') + "', " +
					"'" + (sdata.consignee_name ?? '') + "'" +
					")";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Saved Successfully!" });
						objv.execute();
					} else {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});
			} else {
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		});	
	}	

	public getManifestEditValueBranch(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("getManifestEditValueBranch sdata", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT * FROM manifest_to_branch WHERE id = '" + sdata + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
						objv.execute();
					}else{
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});
			}else{
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		});
	}

	public updateManifestBranchData(req: Request, res: Response, next: NextFunction) {					
		let sdata = req.body.data.data;
		let nidds = req.body.data.id;
		console.log("updateManifestBranchData sdata", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql = "UPDATE manifest_to_branch SET tracking_number = '" + (sdata.tracking_number ?? '') + "', reference_number = '" + (sdata.reference_number ?? '') + "', origin = '" + (sdata.origin ?? '') + "', manifest_number = '" + (sdata.manifest_number ?? '') + "', date = '" + (sdata.date ?? '') + "', forwarding_number = '" + (sdata.forwarding_number ?? '') + "', forwarding_by = '" + (sdata.forwarding_by ?? '') + "', destination = '" + (sdata.destination ?? '') + "', branch = '" + (sdata.branch ?? '') + "', vendor = '" + (sdata.vendor ?? '') + "', status = '" + (sdata.status ?? '') + "', remarks = '" + (sdata.remarks ?? '') + "', driver_contact = '" + (sdata.driver_contact ?? '') + "', vehicle_number = '" + (sdata.vehicle_number ?? '') + "', driver_name = '" + (sdata.driver_name ?? '') + "', consignee_name = '" + (sdata.consignee_name ?? '') + "' WHERE id = '" + nidds + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {	
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Updated Successfully!" });
						objv.execute();
					} else {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage });
						objv.execute();
					}
				});
			} else {		
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		});
	}

	public deleteManifestBranch(req: Request, res: Response, next: NextFunction) {
		let nidds = req.body.data;
		console.log("deleteManifestBranch sdata", nidds);		
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
				objs.nonqrysql = "DELETE FROM manifest_to_branch WHERE id = '" + nidds + "'";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "Data Deleted Successfully!", data: result });
						objv.execute();
					} else {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: result.sqlMessage, data: result });
						objv.execute();
					}
				});
			} else {
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		});
	}	
	
	public saveDRSData(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("saveDRSData", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error != 1) {
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
				return;
			}

			const trackingNumbers = parseTrackingNumbers(sdata);
			if (trackingNumbers.length === 0) {
				let objv = new RawView(res);
				objv.prepare({ status: 400, message: "No tracking numbers provided!" });
				objv.execute();
				return;
			}

			const sheetNo = (sdata.drs_sheet_no || '').trim();
			if (!sheetNo) {
				let objv = new RawView(res);
				objv.prepare({ status: 400, message: "DRS Sheet No is required!" });
				objv.execute();
				return;
			}

			const trackingCsv = trackingNumbers.join(',');
			const shipmentStatus = sdata.shipment_status || 'Pending';

			const objs = new ModelRawQuery(req, res);
			objs.qrysql = `INSERT INTO drs_manifest (
				iduser, manifest_number, origin, drs_sheet_date, drs_sheet_no,
				delivery_boys_name, delivery_boys_contact, shipment_status, tracking_number
			) VALUES (
				'${sessdata.id}',
				'${escSql(sdata.manifest_number)}',
				'${escSql(sdata.origin)}',
				'${escSql(sdata.drs_sheet_date)}',
				'${escSql(sheetNo)}',
				'${escSql(sdata.delivery_boys_name)}',
				'${escSql(sdata.delivery_boys_contact)}',
				'${escSql(shipmentStatus)}',
				'${escSql(trackingCsv)}'
			)`;
			objs.prepare();
			objs.execute((error: any, result: any) => {
				if (error != 1) {
					let objv = new RawView(res);
					const msg = result?.sqlMessage || "Something went wrong!";
					objv.prepare({ status: 500, message: msg.includes('uk_drs_sheet_no') || msg.includes('drs_sheet_no') ? 'DRS Sheet No already exists!' : msg });
					objv.execute();
					return;
				}

				const manifestId = result.insertId;
				insertTrackingChildren(req, res, manifestId, sheetNo, trackingNumbers, shipmentStatus, sessdata.id, (ok, errMsg) => {
					let objv = new RawView(res);
					if (ok) {
						objv.prepare({ status: 200, message: "DRS Data Saved Successfully!", data: { id: manifestId, drs_sheet_no: sheetNo } });
					} else {
						objv.prepare({ status: 500, message: errMsg || "DRS saved but tracking numbers failed!" });
					}
					objv.execute();
				});
			});
		});
	}

	public getDrsManifest(req: Request, res: Response, next: NextFunction) {
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = "SELECT id, manifest_number, drs_sheet_date, origin, drs_sheet_no, delivery_boys_name, delivery_boys_contact, shipment_status, tracking_number FROM drs_manifest WHERE iduser = '" + sessdata.id + "' ORDER BY id DESC";
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: 200, message: "DRS Manifest Data Fetched Successfully!", data: result });
						objv.execute();
					}
					else {
						let objv = new RawView(res);
						objv.prepare({ status: 500, message: "Something went wrong!" });
						objv.execute();
					}
				});
			}
		});
	}

	public deleteDRSData(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("value", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				// Child rows cascade via FK; also clean explicitly for DBs without FK
				const delChildren = new ModelRawNonQuery(req, res);
				delChildren.nonqrysql = `DELETE FROM drs_tracking_numbers WHERE manifest_id = '${escSql(sdata)}'`;
				delChildren.prepare();
				delChildren.execute(() => {
					let objs = new ModelRawQuery(req, res);
					objs.qrysql = "DELETE FROM drs_manifest WHERE id = '" + escSql(sdata) + "'";
					objs.prepare();
					objs.execute((error: any, result: any) => {
						if (error == 1) {
							let objv = new RawView(res);
							objv.prepare({ status: 200, message: "DRS Manifest Data Deleted Successfully!" });
							objv.execute();
						}
						else {
							let objv = new RawView(res);
							objv.prepare({ status: 500, message: "Something went wrong!" });
							objv.execute();
						}
					});
				});
			}
		});
	}

	public updateDRSData(req: Request, res: Response, next: NextFunction) {
		let payload = req.body.data;
		let sdata = payload?.data ? payload.data : payload;
		let nidds = payload?.id || sdata?.id;
		console.log("updateDRSData", sdata, nidds);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error != 1) {
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
				return;
			}

			const trackingNumbers = parseTrackingNumbers(sdata);
			if (trackingNumbers.length === 0) {
				let objv = new RawView(res);
				objv.prepare({ status: 400, message: "No tracking numbers provided!" });
				objv.execute();
				return;
			}

			const sheetNo = (sdata.drs_sheet_no || '').trim();
			const trackingCsv = trackingNumbers.join(',');
			const shipmentStatus = sdata.shipment_status || 'Pending';

			let objs = new ModelRawQuery(req, res);
			objs.qrysql = `UPDATE drs_manifest SET
				manifest_number = '${escSql(sdata.manifest_number)}',
				origin = '${escSql(sdata.origin)}',
				drs_sheet_date = '${escSql(sdata.drs_sheet_date)}',
				drs_sheet_no = '${escSql(sheetNo)}',
				delivery_boys_name = '${escSql(sdata.delivery_boys_name)}',
				delivery_boys_contact = '${escSql(sdata.delivery_boys_contact)}',
				shipment_status = '${escSql(shipmentStatus)}',
				tracking_number = '${escSql(trackingCsv)}'
			WHERE id = '${escSql(nidds)}' AND iduser = '${sessdata.id}'`;
			objs.prepare();
			objs.execute((error: any, result: any) => {
				if (error != 1) {
					let objv = new RawView(res);
					objv.prepare({ status: 500, message: result?.sqlMessage || "Something went wrong!" });
					objv.execute();
					return;
				}

				const del = new ModelRawNonQuery(req, res);
				del.nonqrysql = `DELETE FROM drs_tracking_numbers WHERE manifest_id = '${escSql(nidds)}'`;
				del.prepare();
				del.execute(() => {
					insertTrackingChildren(req, res, Number(nidds), sheetNo, trackingNumbers, shipmentStatus, sessdata.id, (ok, errMsg) => {
						let objv = new RawView(res);
						if (ok) {
							objv.prepare({ status: 200, message: "DRS Manifest Data Updated Successfully!" });
						} else {
							objv.prepare({ status: 500, message: errMsg || "Update partially failed!" });
						}
						objv.execute();
					});
				});
			});
		});
	}

	public getDRSManifestEditValue(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("value", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				objs.qrysql = `SELECT m.*, GROUP_CONCAT(t.tracking_number ORDER BY t.id SEPARATOR ',') AS tracking_numbers_csv
					FROM drs_manifest m
					LEFT JOIN drs_tracking_numbers t ON t.manifest_id = m.id
					WHERE m.id = '${escSql(sdata)}'
					GROUP BY m.id`;
				objs.prepare();
				objs.execute((error: any, result: any) => {
					const mapRows = (rows: any[]) => (rows || []).map((row: any) => {
						const csv = row.tracking_numbers_csv || row.tracking_number || '';
						row.tracking_numbers = String(csv).split(',').map((t: string) => t.trim()).filter((t: string) => t);
						return row;
					});

					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: 200, message: "DRS Manifest Data Fetched Successfully!", data: mapRows(result) });
						objv.execute();
						return;
					}

					// Fallback when child table is not migrated yet
					const fallback = new ModelRawQuery(req, res);
					fallback.qrysql = `SELECT * FROM drs_manifest WHERE id='${escSql(sdata)}'`;
					fallback.prepare();
					fallback.execute((err2: any, result2: any) => {
						let objv = new RawView(res);
						if (err2 == 1) {
							objv.prepare({ status: 200, message: "DRS Manifest Data Fetched Successfully!", data: mapRows(result2) });
						} else {
							objv.prepare({ status: 500, message: "Something went wrong!" });
						}
						objv.execute();
					});
				});
			}
		});
	}

	/** Search DRS report by unique DRS Sheet No — returns manifest header + shipment rows for each tracking number */
	public getDRSReportBySheetNo(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		const sheetNo = (typeof sdata === 'string' ? sdata : (sdata?.drs_sheet_no || '')).trim();
		console.log("getDRSReportBySheetNo", sheetNo);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error != 1) {
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
				return;
			}

			if (!sheetNo) {
				let objv = new RawView(res);
				objv.prepare({ status: 400, message: "DRS Sheet No is required!", data: [] });
				objv.execute();
				return;
			}

			const headerQ = new ModelRawQuery(req, res);
			headerQ.qrysql = `SELECT * FROM drs_manifest WHERE drs_sheet_no = '${escSql(sheetNo)}' AND iduser = '${sessdata.id}' LIMIT 1`;
			headerQ.prepare();
			headerQ.execute((error: any, headerResult: any) => {
				if (error != 1 || !headerResult || headerResult.length === 0) {
					let objv = new RawView(res);
					objv.prepare({ status: 404, message: "No DRS Manifest found for this DRS Sheet No.", data: [], manifest: null });
					objv.execute();
					return;
				}

				const manifest = headerResult[0];
				const rowsQ = new ModelRawQuery(req, res);
				rowsQ.qrysql = `
					SELECT
						dm.drs_sheet_no,
						dm.drs_sheet_date,
						dm.delivery_boys_name,
						dm.delivery_boys_contact,
						dm.origin,
						dm.manifest_number,
						dm.shipment_status,
						dt.tracking_number AS tracking_no,
						s.consignor_name,
						s.\`type\`,
						COALESCE(mf.forwarding_by, mb.forwarding_by) AS forwarding_by,
						COALESCE(mf.forwarding_number, mb.forwarding_number) AS forwarding_number
					FROM drs_manifest dm
					INNER JOIN drs_tracking_numbers dt ON dt.manifest_id = dm.id
					LEFT JOIN shipment2 s ON s.awb_no = dt.tracking_number
					LEFT JOIN manifest_to_forward mf ON mf.tracking_number = dt.tracking_number
					LEFT JOIN manifest_to_branch mb ON mb.tracking_number = dt.tracking_number
					WHERE dm.drs_sheet_no = '${escSql(sheetNo)}' AND dm.iduser = '${sessdata.id}'
					ORDER BY dt.id ASC
				`;
				rowsQ.prepare();
				rowsQ.execute((err2: any, rows: any) => {
					// Fallback: parse denormalized CSV if child table has no rows
					if (err2 != 1 || !rows || rows.length === 0) {
						const csv = String(manifest.tracking_number || '');
						const trackingList = csv.split(',').map((t: string) => t.trim()).filter((t: string) => t);
						if (trackingList.length === 0) {
							let objv = new RawView(res);
							objv.prepare({ status: 200, message: "DRS Manifest found but no tracking numbers.", data: [], manifest });
							objv.execute();
							return;
						}
						const inList = trackingList.map((t: string) => `'${escSql(t)}'`).join(',');
						const fallbackQ = new ModelRawQuery(req, res);
						fallbackQ.qrysql = `
							SELECT
								'${escSql(manifest.drs_sheet_no)}' AS drs_sheet_no,
								'${escSql(manifest.drs_sheet_date)}' AS drs_sheet_date,
								'${escSql(manifest.delivery_boys_name)}' AS delivery_boys_name,
								'${escSql(manifest.delivery_boys_contact)}' AS delivery_boys_contact,
								'${escSql(manifest.origin)}' AS origin,
								'${escSql(manifest.manifest_number)}' AS manifest_number,
								'${escSql(manifest.shipment_status)}' AS shipment_status,
								s.awb_no AS tracking_no,
								s.consignor_name,
								s.\`type\`,
								COALESCE(mf.forwarding_by, mb.forwarding_by) AS forwarding_by,
								COALESCE(mf.forwarding_number, mb.forwarding_number) AS forwarding_number
							FROM shipment2 s
							LEFT JOIN manifest_to_forward mf ON mf.tracking_number = s.awb_no
							LEFT JOIN manifest_to_branch mb ON mb.tracking_number = s.awb_no
							WHERE s.awb_no IN (${inList})
						`;
						fallbackQ.prepare();
						fallbackQ.execute((err3: any, fallbackRows: any) => {
							// Ensure every tracking number appears even without shipment match
							const byAwb: any = {};
							(fallbackRows || []).forEach((r: any) => { byAwb[r.tracking_no] = r; });
							const data = trackingList.map((tn: string) => byAwb[tn] || {
								drs_sheet_no: manifest.drs_sheet_no,
								drs_sheet_date: manifest.drs_sheet_date,
								delivery_boys_name: manifest.delivery_boys_name,
								delivery_boys_contact: manifest.delivery_boys_contact,
								origin: manifest.origin,
								manifest_number: manifest.manifest_number,
								shipment_status: manifest.shipment_status,
								tracking_no: tn,
								consignor_name: '',
								type: '',
								forwarding_by: '',
								forwarding_number: ''
							});
							let objv = new RawView(res);
							objv.prepare({ status: 200, message: "DRS Report Data Fetched Successfully!", data, manifest });
							objv.execute();
						});
						return;
					}

					let objv = new RawView(res);
					objv.prepare({
						status: 200,
						message: "DRS Report Data Fetched Successfully!",
						data: rows,
						manifest
					});
					objv.execute();
				});
			});
		});
	}
}