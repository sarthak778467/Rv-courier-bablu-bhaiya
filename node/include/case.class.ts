import { Request, Response, NextFunction } from "express";
import { ModelOtherUpload } from "../lib/model/ModelOthersUpload";
import { ModelRawNonQuery } from "../lib/model/RawNonQuery";
import { ModelRawQuery } from "../lib/model/RawQuery";
import { SessionManagment } from "../lib/model/Session";
import { Res406 } from "../lib/view/406";
import { RawView } from "../lib/view/RawView";


export class cases {

	constructor() { }

    
	public saveCase(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawNonQuery(req, res);
                objs.nonqrysql = `INSERT INTO case_records (iduser, client_name, respondent_name, is_petitioner, respondent_advocate, case_no, case_type, case_sub_type, stage_of_case, act, filing_number, filing_date, registration_number, registration_date, first_hearing_date, cnr_number, description, priority, police_station, fir_number, fir_date, court_no, court_type, court_name, judge_type, judge_name, remarks, assigned_users) VALUES ('${sessdata.id}','${sdata.clientName}', '${sdata.respondentName}', '${sdata.isPetitioner}', '${sdata.respondentAdvocate}', '${sdata.caseNo}', '${sdata.caseType}', '${sdata.caseSubType}', '${sdata.stageOfCase}', '${sdata.act}', '${sdata.filingNumber}', '${sdata.filingDate}', '${sdata.registrationNumber}', '${sdata.registrationDate}', '${sdata.firstHearingDate}', '${sdata.cnrNumber}', '${sdata.description}', '${sdata.priority}', '${sdata.policeStation}', '${sdata.firNumber}', '${sdata.firDate}', '${sdata.courtNo}', '${sdata.courtType}', '${sdata.courtName}', '${sdata.judgeType}', '${sdata.judgeName}', '${sdata.remarks}', '${sdata.assignedUsers}')`;
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: 200, message: "case Created Successfully" });
						objv.execute();
						// if (sdata.sendemail) {
						// 	sendMail(sdata);
						// }
					}
					else {
						console.log(error, result.sqlMessage)
						let objv = new RawView(res);
						objv.prepare({ status: 502, message: result.sqlMessage });
						objv.execute();
					}

				});
			}
			else {
				let objv = new Res406(res);
				objv.prepare("No seesion found!");
				objv.execute();
			}
		});

	}


	public getMemberById(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		console.log("value", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
		  if (error == 1) {
			let objs = new ModelRawQuery(req, res);
			objs.qrysql = `SELECT * FROM case_records WHERE id='${sdata}' AND iduser='${sessdata.id}'`;
			objs.prepare();
			objs.execute((error: any, result: any) => {
			  if (error == 1) {
				let objv = new RawView(res);
				objv.prepare({
				  status: error,
				  message: "Data Get Successfully!",
				  data: result,
				});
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



	  public updateMember(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data;
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
		  if (error == 1) {
			let objs = new ModelRawQuery(req, res);
			objs.qrysql = `UPDATE case_records SET client_name='${sdata.data.clientName}', respondent_name='${sdata.data.respondentName}', is_petitioner='${sdata.data.isPetitioner}', respondent_advocate='${sdata.data.respondentAdvocate}', case_no='${sdata.data.caseNo}', case_type='${sdata.data.caseType}', case_sub_type='${sdata.data.caseSubType}', stage_of_case='${sdata.data.stageOfCase}', act='${sdata.data.act}', filing_number='${sdata.data.filingNumber}', filing_date='${sdata.data.filingDate}', registration_number='${sdata.data.registrationNumber}', registration_date='${sdata.data.registrationDate}', first_hearing_date='${sdata.data.firstHearingDate}', cnr_number='${sdata.data.cnrNumber}', description='${sdata.data.description}', priority='${sdata.data.priority}', police_station='${sdata.data.policeStation}', fir_number='${sdata.data.firNumber}', fir_date='${sdata.data.firDate}', court_no='${sdata.data.courtNo}', court_type='${sdata.data.courtType}', court_name='${sdata.data.courtName}', judge_type='${sdata.data.judgeType}', judge_name='${sdata.data.judgeName}', remarks='${sdata.data.remarks}', assigned_users='${sdata.data.assignedUsers}' WHERE id='${sdata.id}' AND iduser='${sessdata.id}'`;
			objs.prepare();
			objs.execute((error: any, result: any) => {
			  if (error == 1) {
				let objv = new RawView(res);
				objv.prepare({
				  status: error,
				  message: "Case Details Updated Successfully!",
				});
				objv.execute();
			  } else {
				let objv = new RawView(res);
				objv.prepare({ status: error, message: "Something went wrong!" });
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

}
