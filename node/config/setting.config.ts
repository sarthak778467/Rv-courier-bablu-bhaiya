'use strict';
export class Setting {
    KEY = "/etc/httpd/conf/ca.key";
    CERT = "/etc/httpd/conf/ca.crt";
    HTTPS = false;
    PORT = 4220;
    DOMAIN = "0.0.0.0";
}

export class DataBaseConfig {
    HOST = "localhost";
    USER = "rvapp";
    PASS = "RvApp_2026!";
    NAME = "rvtracks";
    PORT = "3306";
}

export class VoiceServer {
    TYPE = "none";
    HOST = "127.0.0.1";
    USER = "";
    PASS = "ClueCon";
    NAME = "agentstraining";
    PORT = "8021";
    IVR = "";
    CALLERID = '9145806758';
    GATEWAY_PREFIX = '31425366*';
    GATEWAY_NAME = 'flowroute';
}

export class API { }

export class UploadDirectory {
    public UPLOADSDIR = '/root/svm-courier/svm-courier--main/node/uploads/bookingfile/';
    public UPLOADSDTMFDIR = '/root/svm-courier/svm-courier--main/angular/src/assets/audiofiles/';
    public UPLOADSVOICEDIR = '/root/svm-courier/svm-courier--main/angular/src/assets/audiofiles/';
    public SETTINGDIR = '/root/svm-courier/svm-courier--main/angular/src/assets/audiofiles/';
    public IMGUPLOADSDIR ='/root/svm-courier/svm-courier--main/angular/src/assets/images/image/';
    public COMPANYDOCS ='/root/svm-courier/svm-courier--main/angular/src/assets/companydocs/';
}

export class downloadUrl {
    public MYSQLDIR = '/root/svm-courier/svm-courier--main/downloads/';
}

export class AssetsPath {
    public SAMPLECSV = "/root/svm-courier/svm-courier--main/node/assets/"
}

export const sipDomain = 'http://app.nexcon.com/';
export const sipDomainwithouthttp = 'app.nexcon.com';
