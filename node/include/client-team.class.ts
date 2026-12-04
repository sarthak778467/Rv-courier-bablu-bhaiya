import { Request, Response, NextFunction } from "express";
import { ModelRawNonQuery } from "../lib/model/RawNonQuery";
import { SessionManagment } from "../lib/model/Session";
import { Res406 } from "../lib/view/406";
import { RawView } from "../lib/view/RawView";
import { ModelRawQuery } from "../lib/model/RawQuery";

function respondTrackingSearch(res: Response, error: any, result: any) {
  if (error != 1) {
    let objv = new RawView(res);
    objv.prepare({ status: 500, message: result?.sqlMessage || "Something went wrong!", data: [] });
    objv.execute();
    return;
  }

  const rows = result || [];
  if (!rows.length) {
    let objv = new RawView(res);
    objv.prepare({ status: 404, message: "No tracking information found. Please check the tracking number and try again.", data: [] });
    objv.execute();
    return;
  }

  const row = rows[0];
  const history: any[] = [];
  const pushEvent = (status: string, at: any, remark?: string) => {
    if (!at && status !== 'Booked') return;
    history.push({
      status,
      event_at: at || row.booked_at || row.booking_date,
      remark: remark || ''
    });
  };
  pushEvent('Booked', row.booked_at || row.booking_date, row.shipment_remark);
  if (row.forward_manifest_at || row.forwarding_number) {
    pushEvent('Manifest to Forwarder', row.forward_manifest_at || row.manifest_date, row.manifest_remark);
  }
  if (row.branch_manifest_at || row.branch) {
    pushEvent('Manifest to Branch', row.branch_manifest_at || row.manifest_date, row.manifest_remark);
  }
  if (row.drs_at || row.drs_sheet_no || row.drs_status) {
    pushEvent(row.drs_status || 'Out for Delivery (DRS)', row.drs_at || row.drs_sheet_date, row.delivery_boys_name ? `Delivery Boy: ${row.delivery_boys_name}` : '');
  }
  if (row.delivery_at || row.delivery_date || row.delivery_status) {
    pushEvent(row.delivery_status || 'Delivered', row.delivery_at || row.delivery_date, row.delivery_remark);
  }
  row.tracking_history = history;
  row.current_status = row.current_status || history[history.length - 1]?.status || 'Booked';

  let objv = new RawView(res);
  objv.prepare({ status: 200, message: "Tracking details fetched successfully!", data: [row] });
  objv.execute();
}

export class Client {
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

	// delivery-add fix patch: benign GET handler (add-delivery page polls this on init; GET has no body)
	public deliveryNewGet(req: Request, res: Response, next: NextFunction) {
		let objv = new RawView(res);
		objv.prepare({ status: 1, message: "No data", data: [] });
		objv.execute();
	}

  public saveDeliverydata(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("delivery data", sdata);
    // delivery_date NULL-safe patch: empty date/time -> NULL (MySQL strict mode rejects '')
    const dval = (v: any) => (v === undefined || v === null || String(v).trim() === '') ? 'NULL' : "'" + String(v).replace(/'/g, "''") + "'";
    if (!sdata.tracking_number || String(sdata.tracking_number).trim() === '') {
      let objv = new RawView(res);
      objv.prepare({ status: 0, message: "Tracking Number is required. Please select a shipment." });
      objv.execute();
      return;
    }
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawNonQuery(req, res);
        objs.nonqrysql = `INSERT INTO delivery (iduser, tracking_number, origin, booked_on, destination, shipper, forwarding_no, forwarding_by, delivery_date, delivery_time, received_by, relation, mobile_number, remark, landline_number, consignee_name, status) VALUES ( '${sessdata.id}', '${sdata.tracking_number}', '${sdata.origin}', ${dval(sdata.booked_on)}, '${sdata.destination}', '${sdata.shipper}', '${sdata.forwarding_no}', '${sdata.forwarding_by}', ${dval(sdata.delivery_date)}, ${dval(sdata.delivery_time)}, '${sdata.received_by}', '${sdata.relation}', '${sdata.mobile_number}', '${sdata.remark}', '${sdata.landline_number}', '${sdata.consignee_name}', '${sdata.status}')`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Delivery Create Successfully!" });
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

  public updateDeliverydata(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data.form;
    let nId = req.body.data.nId;
    console.log("delivery data", sdata);
    // delivery_date NULL-safe patch: empty date/time -> NULL (MySQL strict mode rejects '')
    const dval = (v: any) => (v === undefined || v === null || String(v).trim() === '') ? 'NULL' : "'" + String(v).replace(/'/g, "''") + "'";
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawNonQuery(req, res);
        objs.nonqrysql = `UPDATE delivery SET tracking_number='${sdata.tracking_number}', origin='${sdata.origin}', booked_on=${dval(sdata.booked_on)}, destination='${sdata.destination}', shipper='${sdata.shipper}', forwarding_no='${sdata.forwarding_no}', forwarding_by='${sdata.forwarding_by}', delivery_date=${dval(sdata.delivery_date)}, delivery_time=${dval(sdata.delivery_time)}, received_by='${sdata.received_by}', relation='${sdata.relation}', mobile_number='${sdata.mobile_number}', remark='${sdata.remark}', landline_number='${sdata.landline_number}', consignee_name='${sdata.consignee_name}', status='${sdata.status}' WHERE id='${nId}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Delivery Update Successfully!" });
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
  public editData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM client WHERE id='${sdata}'`;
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

  public getDeliveryData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM delivery WHERE iduser='${sessdata.id}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Get Successfully!", data: result, });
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

  public getDeliveryDataDetails(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM delivery WHERE id='${sdata}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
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

  public deleteDelivery(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body;
    console.log(sdata.data)
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `DELETE FROM delivery WHERE id='${sdata.data}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Delete Successfully!" });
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

  public getDataTracking(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body;
    console.log(sdata.data)
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT s.type, s.awb_no, s.booking_date, m.origin, s.destinations AS destination, s.consignor_name, m.forwarding_number, m.forwarding_by FROM shipment2 s LEFT JOIN manifest_to_forward m ON s.awb_no = m.tracking_number WHERE s.iduser='${sessdata.id}' AND s.awb_no='${sdata.data}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Delete Successfully!", data: result });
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

  public editDataShipment(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM shipment2 WHERE id='${sdata}'`;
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

  public getDeliveryStatus(req: Request, res: Response, next: NextFunction) {
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = "SELECT `status`, `tracking_number` FROM delivery WHERE iduser='" + sessdata.id + "'  ORDER BY `tracking_number` DESC LIMIT 10";
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Get Successfully!", data: result, });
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

  public getEditValuemanifest(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM manifests WHERE id='${sdata}'`;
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

  // vendor-add fix patch: last vendor id endpoint (frontend expects raw string like "VD000004")
  public getLastVendorId(req: Request, res: Response, next: NextFunction) {
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT vendor_id FROM vander ORDER BY id DESC LIMIT 1`;
        objs.prepare();
        objs.execute((err: any, result: any) => {
          if (err == 1 && result && result.length > 0 && result[0].vendor_id) {
            res.send(String(result[0].vendor_id));
          } else {
            res.send("VD000000");
          }
        });
      } else {
        res.send("VD000000");
      }
    });
  }

  public editDataVendor(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    // vendor-add fix patch: add page calls editData(null); return a benign row so res.data[0].id does not crash the component
    if (sdata === null || sdata === undefined || sdata === "null" || sdata === "undefined" || sdata === "") {
      let objv0 = new RawView(res);
      objv0.prepare({ status: 1, message: "No id provided", data: [{}] });
      objv0.execute();
      return;
    }
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM vander WHERE id='${sdata}'`;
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

  public getShipemntdata(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT * FROM shipment2 WHERE id='${sdata}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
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

  public getSepmentDataDetails(req: Request, res: Response, next: NextFunction) {
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT 
    s.id AS shipment_id,
    s.awb_no,
    s.ref_no,
    s.client,
    s.origin_city,
    s.mobile_no,
    s.actual_weight,
    s.created_at AS shipment_created_at,
    s.pickup_point,
    s.destinations,
    s.consignor_name,
    s.state,
    s.country,
    s.pin_code,

    m.id AS manifest_id,
    m.manifest_number,
    m.forwarding_number,
    m.forwarding_by,
    m.status AS manifest_status,
    m.driver_name,
    m.vehicle_number,
    m.created_at AS manifest_created_at,

    b.destination,
    b.branch,
    b.vendor,
    b.status AS branch_status,

    d.track_status AS drs_tracking_status

FROM shipment2 s
LEFT JOIN manifest_to_forward m ON s.awb_no = m.tracking_number 
LEFT JOIN manifest_to_branch b ON s.awb_no = b.tracking_number
LEFT JOIN drs_tracking_manifest_status d ON s.awb_no = d.tracking_number`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Data Get Successfully!", data: result });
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

  public updateVendorData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `UPDATE vander SET vandor_name='${sdata.data.vandor_name}', vander_description='${sdata.data.vander_description}', vander_address='${sdata.data.vander_address}', vander_address2='${sdata.data.vander_address2}', mobile_no='${sdata.data.mobile_no}', city='${sdata.data.city}', pincode='${sdata.data.pincode}',gst_no='${sdata.data.gst_no}',email='${sdata.data.email}',bank_name='${sdata.data.bank_name}',account_name='${sdata.data.account_name}',ifsc_code='${sdata.data.ifsc_code}',branch='${sdata.data.branch}',country='${sdata.data.country}',state='${sdata.data.state}',contact_person='${sdata.data.contact_person}',bank_city='${sdata.data.bank_city}',bank_state='${sdata.data.bank_state}',bank_country='${sdata.data.bank_country}',bank_pincode='${sdata.data.bank_pincode}',bank_email='${sdata.data.bank_email}',account_number='${sdata.data.account_number}' WHERE id='${sdata.id}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({
              status: error,
              message: "Vendor Update Successfully!",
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

  public updateShipment(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    console.log("awb_no", sdata.data.awb_no);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        const d = sdata.data || {};
        // sanitize: empty/invalid numerics -> NULL, booleans -> 0/1, escape quotes
        const nval = (v: any) => (v === '' || v === undefined || v === null || isNaN(Number(v))) ? 'NULL' : v;
        const sval = (v: any) => (v === undefined || v === null) ? '' : String(v).replace(/'/g, "''");
        const vw = (d.volumetric_weight === true || d.volumetric_weight === 'true') ? 1 : 0;
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `UPDATE shipment2 SET 
          awb_no = ${d.awb_no ? '\'' + String(d.awb_no).replace(/'/g, "''") + '\'' : 'NULL'},
          ref_no = '${sval(d.ref_no)}',
          booking_date = '${sval(d.booking_date).slice(0, 10)}',
          client = '${sval(d.client)}',
          billing_service = '${sval(d.billing_service)}',
          indent_no = '${sval(d.indent_no)}',
          pickup_point = '${sval(d.pickup_point)}',
          consignor_name = '${sval(d.consignor_name)}',
          company_name = '${sval(d.company_name)}',
          origin_city = '${sval(d.origin_city)}',
          state = '${sval(d.state)}',
          country = '${sval(d.country)}',
          pin_code = '${sval(d.pin_code)}',
          mobile_no = '${sval(d.mobile_no)}',
          alt_mobile_no = '${sval(d.alt_mobile_no)}',
          email_id = '${sval(d.email_id)}',
          gstin = '${sval(d.gstin)}',
          aadhaar_no = '${sval(d.aadhaar_no)}',
          warehousing_receipt_no = '${sval(d.warehousing_receipt_no)}',
          challan_no = '${sval(d.challan_no)}',
          delivery_no = '${sval(d.delivery_no)}',
          po_no = '${sval(d.po_no)}',
          volumetric_weight = ${vw},
          pkgs = ${nval(d.pkgs)},
          actual_weight = ${nval(d.actual_weight)},
          weight_unit = '${sval(d.weight_unit)}',
          length = ${nval(d.length)},
          width = ${nval(d.width)},
          height = ${nval(d.height)},
          divisor = ${nval(d.divisor)},
          remark = '${sval(d.remark)}',
          type = '${sval(d.type)}',
          final_volumetric_weight = ${nval(d.final_volumetric_weight)}
        WHERE id = '${sdata.id}' AND iduser = '${sessdata.id}'
          `;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Shipment Update Successfully!" });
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

  public saveShipment(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("saveShipment", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        // validation: AWB / Tracking Number is mandatory
        const awbVal = (sdata && sdata.awb_no) ? String(sdata.awb_no).trim() : '';
        if (!awbVal) {
          let objv = new RawView(res);
          objv.prepare({ status: 0, message: "AWB / Tracking Number is required. Please fill the booking form before saving." });
          objv.execute();
          return;
        }
        // sanitize: empty/invalid numerics -> NULL, booleans -> 0/1, escape quotes
        const nval = (v: any) => (v === '' || v === undefined || v === null || isNaN(Number(v))) ? 'NULL' : v;
        const sval = (v: any) => (v === undefined || v === null) ? '' : String(v).replace(/'/g, "''");
        const vw = (sdata.volumetric_weight === true || sdata.volumetric_weight === 'true') ? 1 : 0;
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `INSERT INTO shipment2 (iduser, awb_no, ref_no, booking_date, client, billing_service, indent_no, pickup_point, consignor_name, company_name, origin_city, state, country, pin_code, mobile_no, alt_mobile_no, email_id, gstin, aadhaar_no, warehousing_receipt_no, challan_no, delivery_no, po_no, volumetric_weight, pkgs, actual_weight, weight_unit, length, width, height, divisor, final_volumetric_weight, remark, type) VALUES ('${sessdata.id}', ${sdata.awb_no ? '\'' + String(sdata.awb_no).replace(/'/g, "''") + '\'' : 'NULL'}, '${sval(sdata.ref_no)}', '${sval(sdata.booking_date).slice(0, 10)}', '${sval(sdata.client)}', '${sval(sdata.billing_service)}', '${sval(sdata.indent_no)}', '${sval(sdata.pickup_point)}', '${sval(sdata.consignor_name)}', '${sval(sdata.company_name)}', '${sval(sdata.origin_city)}', '${sval(sdata.state)}', '${sval(sdata.country)}', '${sval(sdata.pin_code)}', '${sval(sdata.mobile_no)}', '${sval(sdata.alt_mobile_no)}', '${sval(sdata.email_id)}', '${sval(sdata.gstin)}', '${sval(sdata.aadhaar_no)}', '${sval(sdata.warehousing_receipt_no)}', '${sval(sdata.challan_no)}', '${sval(sdata.delivery_no)}', '${sval(sdata.po_no)}', ${vw}, ${nval(sdata.pkgs)}, ${nval(sdata.actual_weight)}, '${sval(sdata.weight_unit)}', ${nval(sdata.length)}, ${nval(sdata.width)}, ${nval(sdata.height)}, ${nval(sdata.divisor)}, ${nval(sdata.final_volumetric_weight)}, '${sval(sdata.remark)}', '${sval(sdata.type)}')`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Shipment Saved Successfully!" });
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

  public editClient(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    // console.log("value", sdata, sdata.value);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `UPDATE client SET
  client_name='${sdata.data.client_name}',
  client_description='${sdata.data.client_description}',
  client_address='${sdata.data.client_address}',
  client_address2='${sdata.data.client_address2}',
  mobile_no='${sdata.data.mobile_no}',
  city='${sdata.data.city}',
  pincode='${sdata.data.pincode}',
  gst_no='${sdata.data.gst_no}',
  email='${sdata.data.email}',
  bank_name='${sdata.data.bank_name}',
  account_name='${sdata.data.account_name}',
  ifsc_code='${sdata.data.ifsc_code}',
  account_number='${sdata.data.account_number}',
  bank_city='${sdata.data.bank_city}',
  bank_country='${sdata.data.bank_country}',
  bank_email='${sdata.data.bank_email}',
  bank_pincode='${sdata.data.bank_pincode}',
  bank_state='${sdata.data.bank_state}',
  country='${sdata.data.country}',
  state='${sdata.data.state}',
  alias_name='${sdata.data.alias_name}',
  branch_name='${sdata.data.branch_name}',
  billing_company_name='${sdata.data.billing_company_name}',
  billing_company_address='${sdata.data.billing_company_address}'
WHERE id='${sdata.id}';
`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({
              status: error,
              message: "Client Update Successfully!",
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

  public saveSearch(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error != 1) {
        let objv = new Res406(res);
        objv.prepare("No seesion found!");
        objv.execute();
        return;
      }

      const trackingNumber = String(sdata?.trackingNumber ?? '').trim().replace(/'/g, "''");
      if (!trackingNumber) {
        let objv = new RawView(res);
        objv.prepare({ status: 400, message: "Tracking number is required.", data: [] });
        objv.execute();
        return;
      }

      // Branch/child users share parent account shipments
      const userIds = [sessdata.id, sessdata.idparent, sessdata.idaccount]
        .filter((id: any) => id !== null && id !== undefined && id !== '')
        .map((id: any) => `'${String(id).replace(/'/g, "''")}'`);
      const uniqueUserIds = [...new Set(userIds)].join(',');

      let objs = new ModelRawQuery(req, res);
      objs.qrysql = `
        SELECT
          s.awb_no AS tracking_number,
          COALESCE(c.client_name, s.client, s.company_name) AS client_name,
          s.pickup_point,
          COALESCE(s.services, s.billing_service) AS service_type,
          COALESCE(c.client_address, s.company_name, '') AS client_address,
          COALESCE(c.city, s.origin_city) AS client_city,
          COALESCE(c.state, s.state) AS client_state,
          COALESCE(c.country, s.country) AS client_country,
          COALESCE(c.pincode, s.pin_code) AS client_pin_code,
          COALESCE(c.mobile_no, s.mobile_no) AS client_mobile,
          COALESCE(c.email, s.email_id) AS client_email,
          s.booking_date,
          s.ref_no,
          s.po_no,
          s.indent_no,
          s.pkgs AS packages,
          s.actual_weight,
          s.volumetric_weight,
          s.final_volumetric_weight,
          s.weight_unit,
          s.type,
          s.consignor_name AS consignee_name,
          COALESCE(s.destinations, CONCAT_WS(', ', NULLIF(s.pickup_point,''), NULLIF(s.state,''), NULLIF(s.country,''), NULLIF(s.pin_code,''))) AS consignee_address,
          s.origin_city AS consignee_city,
          s.state AS consignee_state,
          s.country AS consignee_country,
          s.pin_code AS consignee_pin_code,
          s.mobile_no AS consignee_mobile,
          s.email_id AS consignee_email,
          s.origin_city AS origin,
          COALESCE(mb.destination, s.origin_city) AS destination,
          COALESCE(mf.manifest_number, mb.manifest_number) AS manifest_number,
          COALESCE(mf.date, mb.date) AS manifest_date,
          COALESCE(mf.forwarding_by, mb.forwarding_by) AS forwarding_by,
          COALESCE(mf.forwarding_number, mb.forwarding_number) AS forwarding_number,
          COALESCE(mb.branch, '') AS branch,
          COALESCE(mf.status, mb.status) AS manifest_status,
          COALESCE(mf.vehicle_number, mb.vehicle_number) AS vehicle_number,
          COALESCE(mf.driver_name, mb.driver_name) AS driver_name,
          COALESCE(mf.driver_contact, mb.driver_contact) AS driver_contact,
          d.delivery_date,
          d.delivery_time,
          d.received_by,
          d.relation,
          d.mobile_number AS receiver_mobile,
          d.status AS delivery_status,
          COALESCE(dts.track_status, dm.shipment_status) AS drs_status,
          dm.drs_sheet_no,
          dm.drs_sheet_date,
          dm.delivery_boys_name,
          dm.delivery_boys_contact,
          COALESCE(
            d.status,
            dts.track_status,
            dm.shipment_status,
            mf.status,
            mb.status,
            'Booked'
          ) AS current_status,
          COALESCE(v.vandor_name, mb.vendor, mf.forwarding_by) AS vendor_name,
          v.vander_description,
          v.vander_address,
          v.contact_person,
          v.email AS vendor_email,
          s.remark AS shipment_remark,
          COALESCE(mf.remarks, mb.remarks) AS manifest_remark,
          d.remark AS delivery_remark,
          COALESCE(u.username, CAST(s.iduser AS CHAR)) AS created_by,
          'Booking' AS module,
          DATE(s.created_at) AS created_date,
          TIME(s.created_at) AS created_time,
          COALESCE(uu.username, u.username, CAST(s.iduser AS CHAR)) AS updated_by,
          CASE
            WHEN d.id IS NOT NULL THEN 'Delivery'
            WHEN dm.id IS NOT NULL OR dts.id IS NOT NULL THEN 'DRS Manifest'
            WHEN mf.id IS NOT NULL THEN 'Manifest to Forwarder'
            WHEN mb.id IS NOT NULL THEN 'Manifest to Branch'
            ELSE 'Booking'
          END AS updated_module,
          DATE(COALESCE(d.updated_at, dm.updated_at, mf.updated_at, mb.updated_at, s.updated_at, s.created_at)) AS updated_date,
          TIME(COALESCE(d.updated_at, dm.updated_at, mf.updated_at, mb.updated_at, s.updated_at, s.created_at)) AS updated_time,
          s.created_at AS booked_at,
          COALESCE(mf.created_at, mf.date) AS forward_manifest_at,
          COALESCE(mb.created_at, mb.date) AS branch_manifest_at,
          dm.created_at AS drs_at,
          d.created_at AS delivery_at
        FROM shipment2 s
        LEFT JOIN client c ON (c.client_name = s.client)
        LEFT JOIN users u ON u.id = s.iduser
        LEFT JOIN users uu ON uu.id = s.iduser
        LEFT JOIN manifest_to_forward mf ON mf.tracking_number = s.awb_no
        LEFT JOIN manifest_to_branch mb ON mb.tracking_number = s.awb_no
        LEFT JOIN delivery d ON d.tracking_number = s.awb_no
        LEFT JOIN vander v ON (v.vandor_name = mb.vendor OR v.vandor_name = mf.forwarding_by)
        LEFT JOIN drs_tracking_numbers dtn ON dtn.tracking_number = s.awb_no
        LEFT JOIN drs_manifest dm ON dm.id = dtn.manifest_id
        LEFT JOIN drs_tracking_manifest_status dts ON dts.tracking_number = s.awb_no
        WHERE s.awb_no = '${trackingNumber}'
          AND s.iduser IN (${uniqueUserIds})
        LIMIT 1
      `;
      objs.prepare();
      objs.execute((error: any, result: any) => {
        if (error != 1) {
          // Fallback without optional columns that may not exist on older schemas
          console.log("saveSearch primary query failed:", result?.sqlMessage);
          const fallback = new ModelRawQuery(req, res);
          fallback.qrysql = `
            SELECT
              s.awb_no AS tracking_number,
              COALESCE(c.client_name, s.client, s.company_name) AS client_name,
              s.pickup_point,
              s.billing_service AS service_type,
              COALESCE(c.client_address, s.company_name, '') AS client_address,
              COALESCE(c.city, s.origin_city) AS client_city,
              COALESCE(c.state, s.state) AS client_state,
              COALESCE(c.country, s.country) AS client_country,
              COALESCE(c.pincode, s.pin_code) AS client_pin_code,
              COALESCE(c.mobile_no, s.mobile_no) AS client_mobile,
              COALESCE(c.email, s.email_id) AS client_email,
              s.booking_date,
              s.ref_no,
              s.po_no,
              s.indent_no,
              s.pkgs AS packages,
              s.actual_weight,
              s.volumetric_weight,
              s.weight_unit,
              s.type,
              s.consignor_name AS consignee_name,
              COALESCE(s.destinations, s.pickup_point) AS consignee_address,
              s.origin_city AS consignee_city,
              s.state AS consignee_state,
              s.country AS consignee_country,
              s.pin_code AS consignee_pin_code,
              s.mobile_no AS consignee_mobile,
              s.email_id AS consignee_email,
              s.origin_city AS origin,
              COALESCE(mb.destination, s.origin_city) AS destination,
              COALESCE(mf.manifest_number, mb.manifest_number) AS manifest_number,
              COALESCE(mf.date, mb.date) AS manifest_date,
              COALESCE(mf.forwarding_by, mb.forwarding_by) AS forwarding_by,
              COALESCE(mf.forwarding_number, mb.forwarding_number) AS forwarding_number,
              mb.branch,
              COALESCE(mf.status, mb.status) AS manifest_status,
              COALESCE(mf.vehicle_number, mb.vehicle_number) AS vehicle_number,
              COALESCE(mf.driver_name, mb.driver_name) AS driver_name,
              COALESCE(mf.driver_contact, mb.driver_contact) AS driver_contact,
              d.delivery_date,
              d.delivery_time,
              d.received_by,
              d.relation,
              d.mobile_number AS receiver_mobile,
              d.status AS delivery_status,
              COALESCE(d.status, mf.status, mb.status, 'Booked') AS current_status,
              COALESCE(v.vandor_name, mb.vendor, mf.forwarding_by) AS vendor_name,
              v.vander_description,
              v.vander_address,
              v.contact_person,
              v.email AS vendor_email,
              s.remark AS shipment_remark,
              COALESCE(mf.remarks, mb.remarks) AS manifest_remark,
              d.remark AS delivery_remark,
              COALESCE(u.username, CAST(s.iduser AS CHAR)) AS created_by,
              'Booking' AS module,
              DATE(s.created_at) AS created_date,
              TIME(s.created_at) AS created_time,
              COALESCE(u.username, CAST(s.iduser AS CHAR)) AS updated_by,
              'Booking' AS updated_module,
              DATE(COALESCE(s.updated_at, s.created_at)) AS updated_date,
              TIME(COALESCE(s.updated_at, s.created_at)) AS updated_time,
              s.created_at AS booked_at,
              mf.created_at AS forward_manifest_at,
              mb.created_at AS branch_manifest_at,
              d.created_at AS delivery_at
            FROM shipment2 s
            LEFT JOIN client c ON (c.client_name = s.client)
            LEFT JOIN users u ON u.id = s.iduser
            LEFT JOIN manifest_to_forward mf ON mf.tracking_number = s.awb_no
            LEFT JOIN manifest_to_branch mb ON mb.tracking_number = s.awb_no
            LEFT JOIN delivery d ON d.tracking_number = s.awb_no
            LEFT JOIN vander v ON (v.vandor_name = mb.vendor OR v.vandor_name = mf.forwarding_by)
            WHERE s.awb_no = '${trackingNumber}'
              AND s.iduser IN (${uniqueUserIds})
            LIMIT 1
          `;
          fallback.prepare();
          fallback.execute((err2: any, result2: any) => {
            respondTrackingSearch(res, err2, result2);
          });
          return;
        }
        respondTrackingSearch(res, error, result);
      });
    });
  }

  public saveBranchData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `INSERT INTO branch (iduser,username, password, branch_name, branch_description, branch_address, branch_address2, mobile_no, city, pincode, gst_no, email, bank_name, account_name, ifsc_code, account_number, bank_city, bank_state, bank_country, bank_pincode, bank_email, country, state, contact_person, branch) VALUES ('${sessdata.id}', '${sdata.user_name}', '${sdata.password}', '${sdata.branch_name}', '${sdata.branch_description}', '${sdata.branch_address}', '${sdata.branch_address2}', '${sdata.mobile_no}', '${sdata.city}', '${sdata.pincode}', '${sdata.gst_no}', '${sdata.email}', '${sdata.bank_name}', '${sdata.account_name}', '${sdata.ifsc_code}', '${sdata.account_number}', '${sdata.bank_city}', '${sdata.bank_state}', '${sdata.bank_country}', '${sdata.bank_pincode}', '${sdata.bank_email}', '${sdata.country}', '${sdata.state}', '${sdata.contact_person}', '${sdata.branch}')`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          let insertId = result.insertId
          if (error == 1) {
            let objs = new ModelRawQuery(req, res);
            let menu: any = JSON.stringify([{ "label": "Workspace", "icon": "home", "link": "/dashboard", "isActive": false }, { "label": "Users & Permissions", "icon": "users", "link": "/team/team", "isActive": false }, { "label": "Client", "icon": "user", "link": "/client/client", "isActive": false }, { "label": "Branch", "icon": "calendar", "link": "/branch/branch", "isActive": false }, { "label": "Vendor", "icon": "users", "link": "/vander/vander", "isActive": false }, { "label": "Booking Master", "icon": "calendar", "isActive": false, "subItems": [{ "label": "Booking", "link": "/shipment/add", "isActive": false }, { "label": "Booking Import", "link": "/shipment/import", "isActive": false }, { "label": "Booking Report", "link": "/shipment/shipment", "isActive": false }, { "label": "Booking Update", "link": "/shipment/update", "isActive": false }] }, { "label": "Manifest Master", "icon": "file-text", "isActive": false, "subItems": [{ "label": "Manifest to Forworder", "link": "/manifests/manifests", "isActive": false }, { "label": "Manifest to Branch", "link": "/manifests/manifest-to-branch", "isActive": false }, { "label": "Manifest DRS", "link": "/manifests/manifest-to-drs", "isActive": false }] }, { "label": "Delivery Master", "icon": "truck", "isActive": false, "subItems": [{ "label": "Delivery", "link": "/delivery/add", "isActive": false }, { "label": "Delivery Import", "link": "/delivery/delivery-import", "isActive": false }, { "label": "Delivery Report", "link": "/delivery/delivery-update", "isActive": false }, { "label": "Delivery Update", "link": "/delivery/delivery-update", "isActive": false }] }, { "label": "Report", "icon": "bar-chart-2", "isActive": false, "subItems": [{ "label": "Pickup Report", "link": "/report/picup-report", "isActive": false }, { "label": "MIS Report", "link": "/report/mis-report", "isActive": false }, { "label": "Status Report", "link": "/report/status-report", "isActive": false }] }, { "label": "Print", "icon": "printer", "isActive": false, "subItems": [{ "label": "Receipt Report Print", "link": "/report/pickup-report-print", "isActive": false }, { "label": "MIS Report Print", "link": "/report/mis-report-print", "isActive": false }, { "label": "DRS Print", "link": "/report/drs-report", "isActive": false }] }, { "label": "Views", "icon": "eye", "link": "/report/deliveries", "isActive": false }]);
            console.log("menu", menu)
            objs.qrysql = `INSERT INTO users (idparent, username, password, type, menu, idbranch) VALUES ('${sessdata.id}', '${sdata.user_name}', '${sdata.password}', 4, '${menu}', '${insertId}')`;
            objs.prepare();
            objs.execute((error: any, result: any) => {
              if (error == 1) {
                let objv = new RawView(res);
                objv.prepare({ status: error, message: "Branch Data Saved Successfully!" });
                objv.execute();
              } else {
                let objv = new RawView(res);
                objv.prepare({ status: error, message: "Something went wrong!" });
                objv.execute();
              }
            });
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

  public updateBranchData(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `UPDATE branch SET username='${sdata.data.user_name}', password='${sdata.data.password}', branch_name='${sdata.data.branch_name}', branch_description='${sdata.data.branch_description}', branch_address='${sdata.data.branch_address}', branch_address2='${sdata.data.branch_address2}', mobile_no='${sdata.data.mobile_no}', city='${sdata.data.city}', pincode='${sdata.data.pincode}', gst_no='${sdata.data.gst_no}', email='${sdata.data.email}', bank_name='${sdata.data.bank_name}', account_name='${sdata.data.account_name}', ifsc_code='${sdata.data.ifsc_code}', account_number='${sdata.data.account_number}', bank_city='${sdata.data.bank_city}', bank_state='${sdata.data.bank_state}', bank_country='${sdata.data.bank_country}', bank_pincode='${sdata.data.bank_pincode}', bank_email='${sdata.data.bank_email}', country='${sdata.data.country}', state='${sdata.data.state}', contact_person='${sdata.data.contact_person}', branch='${sdata.data.branch}' WHERE id='${sdata.id}' AND iduser='${sessdata.id}' `;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let userUpdate = new ModelRawQuery(req, res);
            userUpdate.qrysql = `UPDATE users SET username='${sdata.data.user_name}', password='${sdata.data.password}' WHERE idbranch='${sdata.id}' AND type='4'`;
            userUpdate.prepare();
            userUpdate.execute((userError: any, userResult: any) => {
              if (userError == 1) {
                let objv = new RawView(res);
                objv.prepare({ status: error, message: "Branch Data Updated Successfully!" });
                objv.execute();
              } else {
                let objv = new RawView(res);
                objv.prepare({ status: 500, message: "Branch updated but login sync failed!" });
                objv.execute();
              }
            });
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

  public editDataBranch(req: Request, res: Response, next: NextFunction) {
    let sdata = req.body.data;
    console.log("value", sdata);
    let session = new SessionManagment(req, res, next);
    session.GetSession((error: any, sessdata: any) => {
      if (error == 1) {
        let objs = new ModelRawQuery(req, res);
        objs.qrysql = `SELECT u.id AS uid, b.id, b.username, b.password, b.branch_name, b.branch_description, b.branch_address, b.branch_address2, b.mobile_no, b.city, b.pincode, b.gst_no, b.email, b.bank_name, b.account_name, b.ifsc_code, b.account_number, b.bank_city, b.bank_state, b.bank_country, b.bank_pincode, b.bank_email, b.country, b.state, b.contact_person, branch FROM branch b INNER JOIN users u ON  b.id=u.idbranch WHERE b.id='${sdata}'`;
        objs.prepare();
        objs.execute((error: any, result: any) => {
          if (error == 1) {
            let objv = new RawView(res);
            objv.prepare({ status: error, message: "Branch Data Updated Successfully!", data: result });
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
