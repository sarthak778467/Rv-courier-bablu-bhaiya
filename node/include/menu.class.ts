import { Request, Response, NextFunction } from "express";
import { SessionManagment } from "../lib/model/Session";
import { ModelRawQuery } from "../lib/model/RawQuery";
import { ModelRawNonQuery } from "../lib/model/RawNonQuery";
import { RawView } from "../lib/view/RawView";
import { Res406 } from "../lib/view/406";
/* import md5 from 'md5'; */
import { ModelOtherUpload } from '../lib/model/ModelOthersUpload';


export class Menu {
    constructor() { }

    public getUserMenu(req: Request, res: Response, next: NextFunction) {
        let session = new SessionManagment(req, res, next);
        session.GetSession((error: any, sessdata: any) => {
            if (error == 1) {
                const userId = (req.body && req.body.data && req.body.data.userId)
                    ? req.body.data.userId
                    : sessdata.id;
                console.log("userId:::::::", userId);
                let obj = new ModelRawQuery(req, res);
                obj.qrysql = `SELECT menu FROM users WHERE id = ${userId}`;
                obj.prepare();
                obj.execute((error: number, result: any) => {
                    if (error == 1 && result.length > 0 && result[0].menu) {
                        let objv = new RawView(res);
                        objv.prepare({ error: 0, message: "Menu fetched successfully", data: JSON.parse(result[0].menu) });
                        objv.execute();
                    } else {
                        // default menu fallback patch: user has no menu yet -> return admin's menu as editable template
                        let objd = new ModelRawQuery(req, res);
                        objd.qrysql = `SELECT menu FROM users WHERE menu IS NOT NULL AND menu != '' ORDER BY type DESC, id ASC LIMIT 1`;
                        objd.prepare();
                        objd.execute((derr: number, dres: any) => {
                            let objv = new RawView(res);
                            if (derr == 1 && dres.length > 0 && dres[0].menu) {
                                objv.prepare({ error: 0, message: "Default menu fetched successfully", data: JSON.parse(dres[0].menu) });
                            } else {
                                objv.prepare({ error: 0, message: "Default menu fetched successfully", data: [] });
                            }
                            objv.execute();
                        });
                    }
                });
            } else {
                let objv = new RawView(res);
                objv.prepare({ error: 1, message: "Session error" });
                objv.execute();
            }
        });
    }

    public updateUserMenu(req: Request, res: Response, next: NextFunction) {
        const userId = req.body.data.userId;
        const menuJson = (() => { // menu sanitize patch: null link/icon crashes sidebar (toLowerCase of null)
            const arr = req.body.data.menu || [];
            arr.forEach((mItem: any) => {
                const subs = mItem.subItems || [];
                if (!mItem.link) mItem.link = (subs.length && subs[0].link) ? subs[0].link : "#";
                if (!mItem.icon) mItem.icon = "home";
                subs.forEach((sm: any) => { if (!sm.link) sm.link = "#"; });
            });
            return JSON.stringify(arr);
        })();
        console.log("menuJson:::::::", menuJson);
        let session = new SessionManagment(req, res, next);

        session.GetSession((error: any, sessdata: any) => {
            if (error == 1) {
                let obj = new ModelRawNonQuery(req, res);
                obj.nonqrysql = `UPDATE users SET menu = '${menuJson}' WHERE id = ${userId}`;
                obj.prepare();
                obj.execute((error: number) => {
                    if (error == 1) {
                        let objv = new RawView(res);
                        objv.prepare({ error: 0, message: "Menu updated successfully" });
                        objv.execute();
                    } else {
                        let objv = new RawView(res);
                        objv.prepare({ error: 1, message: "Error updating menu" });
                        objv.execute();
                    }
                });
            } else {
                let objv = new RawView(res);
                objv.prepare({ error: 1, message: "Session error" });
                objv.execute();
            }
        });
    }

    public getMenu(req: Request, res: Response, next: NextFunction) {
        console.log("Menu:::::::", req.params.userId);
        let session = new SessionManagment(req, res, next);

        session.GetSession((error: any, sessdata: any) => {
            if (error == 1) {
                let obj = new ModelRawQuery(req, res);
                obj.qrysql = `
                    SELECT m.id as menu_id, m.label as menu_label, m.icon as menu_icon, m.link as menu_link,
                           sm.id as sub_id, sm.label as sub_label, sm.link as sub_link
                    FROM menu m
                    LEFT JOIN sub_menu sm ON m.id = sm.menu_id
                    ORDER BY m.id, sm.id
                `;
                obj.prepare();
                obj.execute((error: number, result: any) => {
                    if (error == 1) {
                        // Transform flat result -> nested structure
                        const menuMap: any = {};

                        result.forEach((row: any) => {
                            if (!menuMap[row.menu_id]) {
                                menuMap[row.menu_id] = {
                                    label: row.menu_label,
                                    icon: row.menu_icon,
                                    ...(row.menu_link ? { link: row.menu_link } : {}),
                                    subItems: []
                                };
                            }

                            if (row.sub_id) {
                                menuMap[row.menu_id].subItems.push({
                                    label: row.sub_label,
                                    link: row.sub_link
                                });
                            }
                        });

                        // Convert map → array
                        const finalMenu = Object.values(menuMap).map((item: any) => {
                            // if no subItems exist, remove the property
                            if (item.subItems.length === 0) {
                                delete item.subItems;
                            }
                            return item;
                        });

                        let objv = new RawView(res);
                        objv.prepare({ error: 0, message: "Menu fetched successfully", data: finalMenu });
                        objv.execute();
                    } else {
                        let objv = new RawView(res);
                        objv.prepare({ error: 1, message: "Error fetching menu" });
                        objv.execute();
                    }
                });
            } else {
                let objv = new RawView(res);
                objv.prepare({ error: 1, message: "Error fetching menu" });
                objv.execute();
            }
        });
    }









}