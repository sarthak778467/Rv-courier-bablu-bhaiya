import { Request, Response, NextFunction } from "express";
import { ModelRawNonQuery } from "../lib/model/RawNonQuery";
import { SessionManagment } from "../lib/model/Session";
import { Res406 } from "../lib/view/406";
import { RawView } from "../lib/view/RawView";
import { ModelRawQuery } from "../lib/model/RawQuery";

export class Task {
  constructor() { }

  public saveClient(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    // let session = new SessionManagment(req, res, next);
    // session.GetSession((error: any, sessdata: any) => {
    //   if (error == 1) {
    //     let objs = new ModelRawNonQuery(req, res);
    //     objs.nonqrysql = `INSERT INTO client ("id", "iduser", "first_name", "middle_name", "last_name", "email", "mobile_no", "gender", "alternative_no", "address", "country","state","city","reference_name", "reference_number") VALUES ('${sessdata.idaccount}', '${sessdata.iduser}', '${sdata.username}', '${sdata.password}', '${sdata.type}', '${sdata.first_name}', '${sdata.last_name}', '${sdata.email}', '${sdata.phoneno}', '${sdata.address}', '${sdata.country}', '${sdata.state}', '${sdata.city}', '${sdata.role}', '${sdata.profile_image}')`;
    //     objs.prepare();
    //     objs.execute((error: any, result: any) => {
    //       if (error == 1) {
    // 		let objv = new RawView(res);
    //         objv.prepare({ status: error, message: "Client Create Successfully!" });
    //         objv.execute();
    //       } else {
    //         let objv = new RawView(res);
    //         objv.prepare({ status: error, message: result.sqlMessage });
    //         objv.execute();
    //       }
    //     });
    //   } else {
    //     let objv = new Res406(res);
    //     objv.prepare("No seesion found!");
    //     objv.execute();
    //   }
    // });
  }

  public editData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT DATE_FORMAT(deadline, '%d:%m:%Y') AS deadline, decripations, id, iduser, priority, relatedTo, DATE_FORMAT(startDate, '%d:%m:%Y') AS startDate, status, subject FROM task WHERE id='${sdata}'`;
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

  public editTask(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    // console.log("value", sdata, sdata.value);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `UPDATE task SET subject='${sdata.data.subject}', decripations='${sdata.data.decripations}', priority='${sdata.data.priority}', status='${sdata.data.status}', startDate='${sdata.data.startDate}', deadline='${sdata.data.deadline}', relatedTo='${sdata.data.relatedTo}' WHERE id='${sdata.id}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({
              status: error,
              message: "Task Update Successfully!",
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

  public getFilterMISdata(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data || {};
		console.log("mis filter", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				let where: string[] = [];

				if (sdata.start && sdata.end) {
					where.push("s.booking_date BETWEEN '" + sdata.start + "' AND '" + sdata.end + "'");
				}
				if (sdata.client) {
					where.push("s.`client`='" + sdata.client + "'");
				}

				let whereClause = where.length > 0 ? " WHERE " + where.join(" AND ") : "";
				objs.qrysql = "SELECT mf.forwarding_number, c.client_name AS client_name, c.pincode AS client_pincode, s.awb_no AS tracking_number,s.origin_city AS destination, s.pin_code AS destination_pincode, s.consignor_name AS consignee_name, CONCAT(s.`pickup_point`, s.`state`, ', ', s.`country`, ', ', s.`pin_code`)`consignee_address`, s.mobile_no AS consignee_mobile_number, s.booking_date, s.final_volumetric_weight AS weight, s.actual_weight AS final_chargeable_wt, s.billing_service FROM shipment2 s LEFT JOIN manifest_to_forward mf ON s.awb_no=mf.tracking_number LEFT JOIN client c ON c.client_name = s.client" + whereClause;
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "filter data get Successfully!", data: result });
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

  public getFilterPicupdata(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data || {};
		console.log("pickup filter", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				let where: string[] = [];

				if (sdata.start && sdata.end) {
					where.push("s.booking_date BETWEEN '" + sdata.start + "' AND '" + sdata.end + "'");
				}
				if (sdata.client) {
					where.push("s.`client`='" + sdata.client + "'");
				}
				if (sdata.trackingNumbers && Array.isArray(sdata.trackingNumbers) && sdata.trackingNumbers.length > 0) {
					where.push("s.awb_no IN ('" + sdata.trackingNumbers.join("','") + "')");
				}

				let whereClause = where.length > 0 ? " WHERE " + where.join(" AND ") : "";
				objs.qrysql = "SELECT mf.forwarding_number, c.client_name AS client_name, c.pincode AS client_pincode, s.awb_no AS tracking_number,s.origin_city AS destination, s.pin_code AS destination_pincode, s.consignor_name AS consignee_name, CONCAT(s.`pickup_point`, s.`state`, ', ', s.`country`, ', ', s.`pin_code`)`consignee_address`, s.mobile_no AS consignee_mobile_number, s.booking_date, s.final_volumetric_weight AS weight, s.actual_weight AS final_chargeable_wt, s.billing_service FROM shipment2 s LEFT JOIN manifest_to_forward mf ON s.awb_no=mf.tracking_number LEFT JOIN client c ON c.client_name = s.client" + whereClause;
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "filter data get Successfully!", data: result });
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

  public getFilterStatusdata(req: Request, res: Response, next: NextFunction) {
		let sdata = req.body.data || {};
		console.log("status filter", sdata);
		let session = new SessionManagment(req, res, next);
		session.GetSession((error: any, sessdata: any) => {
			if (error == 1) {
				let objs = new ModelRawQuery(req, res);
				let where: string[] = [];

				if (sdata.start && sdata.end) {
					where.push("delivery_date BETWEEN '" + sdata.start + "' AND '" + sdata.end + "'");
				}
				if (sdata.client) {
					where.push("client='" + sdata.client + "'");
				}

				let whereClause = where.length > 0 ? " WHERE " + where.join(" AND ") : "";
				objs.qrysql = "SELECT s.client, d.tracking_number, s.consignor_name, s.booking_date, s.origin_city AS destination, s.mobile_no AS consignee_mobile_number, d.delivery_date, d.status FROM delivery d LEFT JOIN shipment2 s ON d.tracking_number = s.awb_no" + whereClause;
				objs.prepare();
				objs.execute((error: any, result: any) => {
					if (error == 1) {
						let objv = new RawView(res);
						objv.prepare({ status: error, message: "filter data get Successfully!", data: result });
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

  getDataMISReport(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = "select tracking_number, consignee_name, booked_on as booking_date,destination, mobile_number as consignee_mobile_number, delivery_date, status FROM delivery  WHERE client='"+ sdata +"'";
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({status: error,message: "Data Get Successfully!", data: result});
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
