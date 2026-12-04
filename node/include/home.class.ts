import { Request, Response, NextFunction } from "express";
import { ModelOtherUpload } from "../lib/model/ModelOthersUpload";
import { ModelRawNonQuery } from "../lib/model/RawNonQuery";
import { ModelRawQuery } from "../lib/model/RawQuery";
import { SessionManagment } from "../lib/model/Session";
import { Res406 } from "../lib/view/406";
import { RawView } from "../lib/view/RawView";
import { start } from "repl";
import { ModelCsvUpload } from "../lib/model/ModelCsvUpload";

export class Home {

    constructor() { }


    public track(req: Request, res: Response, next: NextFunction) {
        const sdata = req.body?.data ?? req.body ?? {};
        let trackingNumber = (sdata?.trackingNumber ?? req.query.trackingNumber ?? "").toString().trim();
        if (!trackingNumber) {
            let objv = new RawView(res);
            objv.prepare({ status: 0, message: "Tracking number is required.", data: [] });
            objv.execute();
            return;
        }

        let objs = new ModelRawQuery(req, res);
        objs.qrysql = [
            "SELECT",
            "s.awb_no AS tracking_number, s.client AS client_name, s.pickup_point, s.services AS service_type,",
            "s.consignor_address1 AS client_address, s.origin_city AS client_city, s.state AS client_state, s.country AS client_country, s.pin_code AS client_pin_code, s.mobile_no AS client_mobile, s.email_id AS client_email, s.booking_date,",
            "s.consignor_name AS consignee_name, s.destinations AS consignee_address, s.origin_city AS consignee_city, s.state AS consignee_state, s.country AS consignee_country, s.pin_code AS consignee_pin_code, s.mobile_no AS consignee_mobile, s.email_id AS consignee_email, s.type,",
            "mb.manifest_number, mb.date AS manifest_date, mb.forwarding_by, mb.forwarding_number, mb.destination, mb.branch, mb.status AS manifest_status,",
            "mb.vehicle_number, mb.driver_name, mb.driver_contact,",
            "d.delivery_date, d.delivery_time, d.received_by, d.relation, d.mobile_number AS receiver_mobile, d.status AS delivery_status,",
            "v.vandor_name AS vendor_name, v.vander_description, v.vander_address, v.contact_person, v.email AS vendor_email,",
            "s.remark AS shipment_remark, mb.remarks AS manifest_remark, d.remark AS delivery_remark",
            "FROM shipment2 s",
            "LEFT JOIN manifest_to_branch mb ON s.awb_no = mb.tracking_number",
            "LEFT JOIN manifest_to_forward mf ON s.awb_no = mf.tracking_number",
            "LEFT JOIN delivery d ON s.awb_no = d.tracking_number",
            "LEFT JOIN vander v ON mb.vendor = v.vandor_name",
            "WHERE s.awb_no = '" + trackingNumber.replace(/'/g, "''") + "' LIMIT 1"
        ].join(" ");

        objs.prepare();
        objs.execute((error: any, result: any) => {
            if (error == 1) {
                let objv = new RawView(res);
                objv.prepare({ status: error, message: "data get Successfully!", data: result });
                objv.execute();
            } else {
                let objv = new RawView(res);
                objv.prepare({ status: error, message: "Something went wrong!" });
                objv.execute();
            }
        });

    }


    public contactSave(req: Request, res: Response, next: NextFunction) {
        const sdata = req.body?.data ?? req.body ?? {};
        const name = (sdata.name ?? '').toString().trim().replace(/'/g, "''").slice(0, 200);
        const email = (sdata.email ?? '').toString().trim().replace(/'/g, "''").slice(0, 200);
        const phone = (sdata.phone ?? '').toString().trim().replace(/'/g, "''").slice(0, 50);
        const message = (sdata.message ?? '').toString().trim().replace(/'/g, "''").slice(0, 2000);
        if (!name || !email || !message) {
            let objv = new RawView(res);
            objv.prepare({ status: 0, message: "Name, email and message are required.", data: [] });
            objv.execute();
            return;
        }
        let objs = new ModelRawNonQuery(req, res);
        objs.nonqrysql = "INSERT INTO contact_messages (name, email, phone, message) VALUES ('" + name + "', '" + email + "', '" + phone + "', '" + message + "')";
        objs.prepare();
        objs.execute((error: any, result: any) => {
            let objv = new RawView(res);
            if (error == 1) {
                objv.prepare({ status: 1, message: "Thank you! Your message has been received. Our support team will get back to you soon." });
            } else {
                objv.prepare({ status: 0, message: "Could not save your message right now. Please try again later." });
            }
            objv.execute();
        });
    }

}


