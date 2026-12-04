/*
SQLyog Community v13.1.9 (64 bit)
MySQL - 10.4.24-MariaDB : Database - rvtracks
*********************************************************************
*/

/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
CREATE DATABASE /*!32312 IF NOT EXISTS*/`rvtracks` /*!40100 DEFAULT CHARACTER SET utf8mb4 */;

USE `rvtracks`;

/*Table structure for table `branch` */

DROP TABLE IF EXISTS `branch`;

CREATE TABLE `branch` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` int(11) DEFAULT NULL,
  `branch_name` varchar(255) DEFAULT NULL,
  `branch_description` varchar(500) DEFAULT NULL,
  `branch_address` varchar(255) DEFAULT NULL,
  `branch_address2` varchar(255) DEFAULT NULL,
  `mobile_no` varchar(20) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `pincode` varchar(10) DEFAULT NULL,
  `gst_no` varchar(20) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `bank_name` varchar(255) DEFAULT NULL,
  `account_name` varchar(255) DEFAULT NULL,
  `ifsc_code` varchar(11) DEFAULT NULL,
  `account_number` varchar(50) DEFAULT NULL,
  `bank_city` varchar(100) DEFAULT NULL,
  `bank_state` varchar(100) DEFAULT NULL,
  `bank_country` varchar(100) DEFAULT NULL,
  `bank_pincode` varchar(10) DEFAULT NULL,
  `bank_email` varchar(255) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `contact_person` varchar(255) DEFAULT NULL,
  `branch` varchar(244) DEFAULT NULL,
  `username` varchar(222) DEFAULT NULL,
  `password` varchar(222) DEFAULT NULL,
  `idbranch` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4;

/*Data for the table `branch` */

insert  into `branch`(`id`,`iduser`,`branch_name`,`branch_description`,`branch_address`,`branch_address2`,`mobile_no`,`city`,`pincode`,`gst_no`,`email`,`bank_name`,`account_name`,`ifsc_code`,`account_number`,`bank_city`,`bank_state`,`bank_country`,`bank_pincode`,`bank_email`,`country`,`state`,`contact_person`,`branch`,`username`,`password`,`idbranch`) values 
(4,2,'Baskhari','Baskhari','noida','Baskhari','01234123456','Chennai','224122','Baskhari','shivam.gventure@gmail.com','BOB','Baskhari HDFC','SBIN0000448','51832002522555','Baskhari','Uttar Pradesh','India','224155','','India','Tamil Nadu','shivam kumar','Baskhari','Baskhari Branch','1234567',NULL),
(5,2,'akbarpur_1234','akbarpur_1234','akbarpur_1234','akbarpur_1234','01234123456','Chennai','224122','','shivam.gventure@gmail.com','akbarpur_1234','akbarpur_1234','akbarpur_12','akbarpur_1234','','','','','','India','Tamil Nadu','akbarpur_1234','akbarpur_1234','akbarpur_1234','akbarpur_1234',NULL);

/*Table structure for table `client` */

DROP TABLE IF EXISTS `client`;

CREATE TABLE `client` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` int(11) NOT NULL,
  `client_name` varchar(255) NOT NULL,
  `client_description` text DEFAULT NULL,
  `client_address` varchar(255) NOT NULL,
  `client_address2` varchar(255) DEFAULT NULL,
  `mobile_no` varchar(20) NOT NULL,
  `city` varchar(100) NOT NULL,
  `pincode` varchar(10) NOT NULL,
  `gst_no` varchar(20) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `bank_name` varchar(255) NOT NULL,
  `account_name` varchar(255) NOT NULL,
  `ifsc_code` varchar(20) NOT NULL,
  `account_number` varchar(255) DEFAULT NULL,
  `bank_city` varchar(255) DEFAULT NULL,
  `bank_country` varchar(255) DEFAULT NULL,
  `bank_email` varchar(255) DEFAULT NULL,
  `bank_pincode` varchar(20) DEFAULT NULL,
  `bank_state` varchar(255) DEFAULT NULL,
  `country` varchar(255) DEFAULT NULL,
  `state` varchar(255) DEFAULT NULL,
  `alias_name` varchar(255) DEFAULT NULL,
  `branch_name` varchar(255) DEFAULT NULL,
  `billing_company_name` varchar(255) DEFAULT NULL,
  `billing_company_address` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4;

/*Data for the table `client` */

insert  into `client`(`id`,`iduser`,`client_name`,`client_description`,`client_address`,`client_address2`,`mobile_no`,`city`,`pincode`,`gst_no`,`email`,`bank_name`,`account_name`,`ifsc_code`,`account_number`,`bank_city`,`bank_country`,`bank_email`,`bank_pincode`,`bank_state`,`country`,`state`,`alias_name`,`branch_name`,`billing_company_name`,`billing_company_address`) values 
(1,2,'Amit International','abp','noida','delhi','8876678333','akbarpur','224122','22AAAAA0000A1Z5','s@gmail.com','PNB','Shivam','AAAA0123456','42352345234','noida','asdfasdf','sdf@gmf.c','4234234','adfadsf','fasdf','adaf','','','',''),
(2,2,'rohit','rohit','akabapr pur','kanpur','8765456882','AKBARPUR','224122','22AAAAA0000A1Z5','shivam@gmail.com','PNB','98765456700','AAAA0123456',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL),
(3,11,'Amit International ','Amit International ','Dargarh','Dargarh','8765823851','Bashkhari','224155','','bb@gmail.com','','','','','','','','','','India','UP','Amit International ','Bashkhari','Amit International ','');

/*Table structure for table `delivery` */

DROP TABLE IF EXISTS `delivery`;

CREATE TABLE `delivery` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` int(11) DEFAULT NULL,
  `tracking_number` varchar(50) NOT NULL,
  `booked_on` date DEFAULT NULL,
  `origin` varchar(100) DEFAULT NULL,
  `destination` varchar(100) DEFAULT NULL,
  `consignee_name` varchar(100) DEFAULT NULL,
  `shipper` varchar(100) DEFAULT NULL,
  `forwarding_no` varchar(100) DEFAULT NULL,
  `forwarding_by` varchar(100) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `delivery_date` date DEFAULT NULL,
  `delivery_time` time DEFAULT NULL,
  `received_by` varchar(100) DEFAULT NULL,
  `relation` varchar(100) DEFAULT NULL,
  `mobile_number` varchar(15) DEFAULT NULL,
  `landline_number` varchar(15) DEFAULT NULL,
  `remark` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4;

/*Data for the table `delivery` */

insert  into `delivery`(`id`,`iduser`,`tracking_number`,`booked_on`,`origin`,`destination`,`consignee_name`,`shipper`,`forwarding_no`,`forwarding_by`,`status`,`delivery_date`,`delivery_time`,`received_by`,`relation`,`mobile_number`,`landline_number`,`remark`,`created_at`,`updated_at`) values 
(1,2,'ER12345','2025-05-25','OR1234','OR1234','OR1234','OR1234','OR1234','OR1234','Delivered','2026-02-15','12:09:00','dhreej','Good','8765838539','123422331','yes','2026-02-15 14:58:14','2026-02-15 15:05:41'),
(7,2,'2100021','2025-05-24','OR1234','OR1234','OR1234','OR1234','OR1234','OR1234','Delivered','2026-02-14','01:00:00','NNN','asdfas','12341233','6243535234','NO','2026-02-15 15:11:03','2026-02-15 15:30:26'),
(8,2,'2100102','2026-02-13','akbarpur','Haryana, India, 121001',NULL,'shivam','Z6485452585','DTDC',NULL,'2026-02-13','22:43:00','shivam','shivam','56765465','63463456','yes','0000-00-00 00:00:00','2026-02-15 15:32:39');

/*Table structure for table `drs_manifest` */

DROP TABLE IF EXISTS `drs_manifest`;

CREATE TABLE `drs_manifest` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` int(11) DEFAULT NULL,
  `manifest_number` varchar(20) NOT NULL,
  `origin` varchar(100) NOT NULL,
  `drs_sheet_date` date NOT NULL,
  `drs_sheet_no` varchar(20) NOT NULL,
  `delivery_boys_name` varchar(100) NOT NULL,
  `delivery_boys_contact` varchar(15) NOT NULL,
  `shipment_status` enum('Pending','In Transit','Delivered','Cancelled','Returned','Lost','Damaged') DEFAULT 'Pending',
  `tracking_number` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `manifest_number` (`manifest_number`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4;

/*Data for the table `drs_manifest` */

insert  into `drs_manifest`(`id`,`iduser`,`manifest_number`,`origin`,`drs_sheet_date`,`drs_sheet_no`,`delivery_boys_name`,`delivery_boys_contact`,`shipment_status`,`tracking_number`,`created_at`,`updated_at`) values 
(1,2,'MF2506287112','shivam','0000-00-00','2432352','shivam','654676556','',NULL,'2025-06-28 19:41:57','2025-06-28 19:41:57'),
(2,2,'MF2506294042','sss','2025-06-29','asdfasdf','dfasdf','asdfas','Returned',NULL,'2025-06-29 11:08:01','2025-06-29 11:08:01'),
(3,2,'MF2507053497','org12345','2025-07-10','DRS1221221','naina','9877668889','Delivered','undefined','2025-07-05 01:42:16','2025-07-05 01:42:16'),
(4,2,'MF2507052100','1234','2025-07-10','drs1233444','naina','867676','Delivered','2100025.2100023','2025-07-05 01:46:09','2025-07-05 14:02:02');

/*Table structure for table `drs_tracking_numbers` */

DROP TABLE IF EXISTS `drs_tracking_numbers`;

CREATE TABLE `drs_tracking_numbers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` int(11) DEFAULT NULL,
  `manifest_id` int(11) NOT NULL,
  `tracking_number` varchar(50) NOT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_tracking_manifest` (`tracking_number`,`manifest_id`),
  KEY `manifest_id` (`manifest_id`),
  CONSTRAINT `drs_tracking_numbers_ibfk_1` FOREIGN KEY (`manifest_id`) REFERENCES `drs_manifest` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4;

/*Data for the table `drs_tracking_numbers` */

insert  into `drs_tracking_numbers`(`id`,`iduser`,`manifest_id`,`tracking_number`,`status`,`created_at`) values 
(2,2,2,'2100025','Active','2025-07-05 09:00:24'),
(3,2,3,'1234','Active','2025-07-05 09:00:41');

/*Table structure for table `manifest_to_branch` */

DROP TABLE IF EXISTS `manifest_to_branch`;

CREATE TABLE `manifest_to_branch` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` int(11) DEFAULT NULL,
  `tracking_number` varchar(100) DEFAULT NULL,
  `reference_number` varchar(100) DEFAULT NULL,
  `origin` varchar(100) NOT NULL,
  `manifest_number` varchar(100) NOT NULL,
  `date` date NOT NULL,
  `forwarding_number` varchar(100) DEFAULT NULL,
  `forwarding_by` varchar(100) DEFAULT NULL,
  `destination` enum('Vendor','Branch') DEFAULT 'Vendor',
  `branch` varchar(100) DEFAULT NULL,
  `vendor` varchar(100) DEFAULT NULL,
  `status` enum('Pending','In Transit','Completed') NOT NULL,
  `remarks` text DEFAULT NULL,
  `driver_contact` varchar(10) NOT NULL,
  `vehicle_number` varchar(100) NOT NULL,
  `driver_name` varchar(100) NOT NULL,
  `consignee_name` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4;

/*Data for the table `manifest_to_branch` */

insert  into `manifest_to_branch`(`id`,`iduser`,`tracking_number`,`reference_number`,`origin`,`manifest_number`,`date`,`forwarding_number`,`forwarding_by`,`destination`,`branch`,`vendor`,`status`,`remarks`,`driver_contact`,`vehicle_number`,`driver_name`,`consignee_name`,`created_at`,`updated_at`) values 
(1,2,'2100101','MF2602141347','Bashkari','MF2602141347','2026-02-10','','','Vendor','akbarpur_1234','vendor-1','In Transit','Yes','876522222','up451122','Navin shivam','Kiren Automations','2026-02-14 12:59:15','2026-02-15 20:22:15');

/*Table structure for table `manifest_to_forward` */

DROP TABLE IF EXISTS `manifest_to_forward`;

CREATE TABLE `manifest_to_forward` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` int(11) DEFAULT NULL,
  `tracking_number` varchar(120) DEFAULT NULL,
  `reference_number` varchar(100) DEFAULT NULL,
  `manifest_number` varchar(100) DEFAULT NULL,
  `consignee_name` varchar(100) DEFAULT NULL,
  `origin` varchar(100) DEFAULT NULL,
  `date` date DEFAULT NULL,
  `forwarding_number` varchar(100) DEFAULT NULL,
  `forwarding_by` varchar(100) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `remarks` text DEFAULT NULL,
  `driver_contact` varchar(25) DEFAULT NULL,
  `vehicle_number` varchar(100) DEFAULT NULL,
  `driver_name` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_mtf_iduser` (`iduser`),
  KEY `idx_mtf_manifest_number` (`manifest_number`),
  KEY `idx_mtf_reference_number` (`reference_number`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4;

/*Data for the table `manifest_to_forward` */

insert  into `manifest_to_forward`(`id`,`iduser`,`tracking_number`,`reference_number`,`manifest_number`,`consignee_name`,`origin`,`date`,`forwarding_number`,`forwarding_by`,`status`,`remarks`,`driver_contact`,`vehicle_number`,`driver_name`,`created_at`,`updated_at`) values 
(1,2,'2100110','MF2602130948','MF2602130948','shivam','akbarpur','2026-02-09','MF2602130948','forword11111','In Transit','Yes','MF2602130948','up45Q1234','shivam1111111','2026-02-13 20:52:43','2026-02-14 10:59:37'),
(2,2,'2100102','MF2602145075','MF2602145075','Kiran Automation','akbarpur','2026-02-14','Z6485452585','DTDC','In Transit','In Transit','Yes','','','2026-02-14 12:12:01','2026-02-16 09:54:43');

/*Table structure for table `session` */

DROP TABLE IF EXISTS `session`;

CREATE TABLE `session` (
  `idsession` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `id` int(11) NOT NULL,
  `idaccount` int(11) DEFAULT NULL,
  `type` int(11) DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
  `name` varchar(50) DEFAULT NULL,
  `fullname` varchar(50) DEFAULT NULL,
  `password` varchar(50) DEFAULT NULL,
  `email` varchar(145) DEFAULT NULL,
  `contact` varchar(100) DEFAULT NULL,
  `minutes` int(11) DEFAULT NULL,
  `company` varchar(100) DEFAULT NULL,
  `authkey` varchar(50) DEFAULT NULL,
  `timestamp` timestamp NULL DEFAULT NULL,
  `balance` decimal(20,0) DEFAULT NULL,
  `licensed` tinyint(1) DEFAULT 0,
  `lastlogin` datetime DEFAULT NULL,
  `agentgroupid` int(11) DEFAULT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  `is_deleted` tinyint(1) DEFAULT 0,
  `plan` varchar(50) DEFAULT NULL,
  `idparent` int(11) DEFAULT 0,
  `sessionType` tinyint(4) DEFAULT 0 COMMENT '0="Panel", 1="Apikey"''',
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `status` varchar(50) DEFAULT '0',
  `phoneno` varchar(15) DEFAULT NULL,
  PRIMARY KEY (`idsession`)
) ENGINE=InnoDB AUTO_INCREMENT=102 DEFAULT CHARSET=latin1;

/*Data for the table `session` */

insert  into `session`(`idsession`,`id`,`idaccount`,`type`,`username`,`name`,`fullname`,`password`,`email`,`contact`,`minutes`,`company`,`authkey`,`timestamp`,`balance`,`licensed`,`lastlogin`,`agentgroupid`,`profile_image`,`created_at`,`updated_at`,`is_deleted`,`plan`,`idparent`,`sessionType`,`first_name`,`last_name`,`status`,`phoneno`) values 
(9,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'4e02e5c05b2cb06dfbbaca6b8bfa65e4',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-03-23 20:56:41',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(10,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'231743bbdac9c72cd8b8557a0d089888',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-03-24 11:36:04',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(11,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'113cef6e79f9278609f2acfc476b86e0',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-03 09:11:01',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(12,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'5aba2fabe9e41fc8ed3c2c5512f2008e',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-03 11:54:33',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(13,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'399d86bc754a8dc73b3059248a18a52b',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-04 08:32:35',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(14,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'3a28b1a01adbfd63949b0cd200d86564',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-07 17:14:34',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(15,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'1f375984d312de05c86c3888d701e9fe',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-07 21:52:10',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(16,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'cbeef9ba796ab018ed2c0c2b9573e711',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-08 19:08:11',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(17,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'cc5fb61aa0694a0bb6fbaf1274b1c0a7',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-09 17:16:58',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(18,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'89cf91eaada3629356384d0010f465bc',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-10 13:38:33',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(19,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'e2d0617da794ab3da4619d7ade25dbf3',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-12 17:05:26',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(20,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'684dc071867f6c41524369d3abab0d26',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-14 17:35:33',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(21,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'9bdc0235b22ff9bdf68a3e7ba22685f0',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-18 14:35:07',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(22,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'64e8927507bbd68aa56b62db90cc2999',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-23 23:55:40',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(24,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'0a56b861e22426569ad277ee5e0db725',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-26 00:54:23',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(25,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'c5ebda788bd31d58bd34b50b137c9c85',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-26 02:34:31',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(26,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'227e910a27160abf429906a3a639f87b',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-26 02:40:01',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(27,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'11c38284d68f370769610e43d4913dff',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-26 02:40:44',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(29,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'6b5cf348b293917dbb43cd6c52319ad3',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-26 10:29:14',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(30,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'8bc440cc976490bfadb47bc60c132708',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-26 11:47:07',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(31,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'d9083ecba9c48eeab1c93c35a6b53fc2',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-04-28 10:41:53',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(32,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'9d12c5186f510a5431fc8e78f100b0a3',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-01 22:44:50',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(33,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'6b9b5c6873a8a3aa7ea1411b9cb5c66d',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-03 09:16:15',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(34,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'32196b7146790363e845e5ca7bf83f83',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-03 14:28:54',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(35,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'487358a8e2a012ac88ee7bad1855aaf9',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-10 16:17:21',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(36,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'13c2bad5c08bb5f979116ac4854e0034',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-11 12:11:01',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(38,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'95fd3a16857e9acf69c753215102eeed',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-14 11:21:04',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(39,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'8d155fe1ef612d80c1f449586b3c4ec0',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-18 12:04:46',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(40,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'4f149bba76c48ba2f15856861a86eb98',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-20 12:27:13',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(41,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'6c96e0212157dd308fb063e7af97bb1d',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-22 11:46:47',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(42,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'b95ae55c1ff08c1fd70ed9a85210ecbd',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-24 12:55:57',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(43,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'7bc1b3b705ce319bee290698b1197538',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-26 11:33:14',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(44,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'87d2f440551a5f2a0a83c709dd3317f3',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-26 16:34:26',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(45,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'f8791f0d94a7bd28e32346262d258a13',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-28 08:32:43',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(46,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'71eecd30bcb0180bbd92c7e9e1084465',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-29 08:34:48',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(47,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'579a9be550d711a6f7fbc1dc3f8a1608',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-05-29 10:53:57',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(48,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'ce9a836524027e9a49acb3681b21b5db',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-01 12:52:09',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(49,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'e36d61180000f93644d9ac637fbcaf11',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-03 11:11:32',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(50,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'192e4d14e8e7f21bbdac386b71cee600',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-05 11:57:36',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(51,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'512cb01467a359bb33fd63d2c888a8cc',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-06 22:21:21',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(52,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'255d9841b84cc2ee96b3804aa7e00896',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-12 12:49:37',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(53,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'4355b454738905cf4ee80bde7c0ca56a',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-14 11:46:49',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(54,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'34aa4f3ea3d9d99349c1f47dc2177a0a',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-15 12:18:57',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(55,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'362e8b7a6f833c75ea561621e26fb5c7',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-17 22:55:17',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(56,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'8ee01aa049ca142832ea4d787a7c684c',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-18 10:08:47',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(59,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'4ab90e8ce8e276440e6069fe7cbef165',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-19 10:07:29',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(60,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'ac85c47bbe9aa23bfc99b90005a28ba4',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-19 10:18:31',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(61,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'13e2afed5cfd2c2d4f29176c77dca866',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-19 12:46:03',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(62,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'67373b13d3cd5a36acad4ecb15a5e9d7',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-19 22:17:38',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(63,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'f8feaa18c8b681ab907285173a66639b',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-21 11:16:47',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(64,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'30091766e3e56e86c93c3562aa9e4d3e',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-24 22:17:18',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(65,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'3d9a9afbe24e8672fccc7d46459bfa83',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-25 15:19:31',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(66,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'a5d623382f9c7be9d1ca3cf664e9ed47',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-26 16:28:46',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(68,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'d376200f51c9202fdfb9d0f03befca59',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-06-27 23:44:52',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(69,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'20d34af95a852229c17b2eb112a14ec8',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-07-01 09:15:41',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(70,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'3fbe7cda359e35e3de6273f734e6566d',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-07-02 22:57:33',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(72,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'3671eaab045bf3b543814f9c52a9978e',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-07-05 08:54:16',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(76,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'70daf5daa3350d091c6dbbff54978603',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-07-19 17:04:14',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(77,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'dc9e2605b277621937cb6c745a03d6f0',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-07-21 09:09:04',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(78,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'0fa28908219f57309f03e804c98249ba',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-07-21 19:01:20',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(79,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'9bc18a33cdbd8651a8a98ae0086f6ba4',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-08-11 09:21:32',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(80,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'717f08f2465c522cde75566de3fd89fb',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-08-20 09:33:56',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(81,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'dc9e2605b277621937cb6c745a03d6f0',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-08-21 09:03:42',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(82,9,0,4,'shivam',NULL,NULL,'akbarpur','shivam@gmail.com',NULL,NULL,NULL,'8dea37bbce697a07da8e9724626162d3',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-08-21 09:13:39',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(83,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'84694d08025662dbc9dd80f646130668',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-08-21 09:25:10',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(85,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'1444d5c990e00993e4b85834943be4e2',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2025-09-02 18:43:46',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(86,9,0,4,'shivam',NULL,NULL,'akbarpur','shivam@gmail.com',NULL,NULL,NULL,'2d936bb50991cd373513dd03e7429b66',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-02-07 16:22:26',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(87,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'877fccc54cbef7c6dff18ca31f6ffce9',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-02-08 12:57:22',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(88,11,0,4,'bashkhari',NULL,NULL,'bashkhari',NULL,NULL,NULL,NULL,'fb3fd89a7a8094e7aa145581e32ac422',NULL,10,0,NULL,NULL,NULL,'2026-02-08 13:16:49',NULL,0,NULL,2,0,NULL,NULL,'0',NULL),
(89,11,0,4,'bashkhari',NULL,NULL,'bashkhari',NULL,NULL,NULL,NULL,'16b2dd63cf185096f589dd4e0ba8c9ec',NULL,10,0,NULL,NULL,NULL,'2026-02-10 09:09:23',NULL,0,NULL,2,0,NULL,NULL,'0',NULL),
(91,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'fb78210c42a68faa297593263ef5564c',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-02-11 09:15:53',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(92,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'bfdbad7860140a30e0e229620a99c27e',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-02-13 20:15:36',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(93,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'6430bffdba4ac2b83fd00a8b75212809',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-02-13 20:15:56',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(94,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'1db102ded6ff9f6dd8fc3f52ec87e8fb',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-02-13 22:22:18',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(95,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'34fefeb0f1227da485e158d00e5492e7',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-02-14 22:45:56',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(96,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'0c8d2ab9118a185ba6236c3b699777d5',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-02-14 22:46:10',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(97,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'758880df30f865b53bea975e8f4549c9',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-02-15 20:43:49',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(98,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'e4cd169fbc4ac499ae65c33715cad3a3',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-02-28 18:20:00',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL),
(99,2,0,3,'admin',NULL,NULL,'admin','shivam@gmail.com',NULL,NULL,NULL,'998a61f25824d991663db5d7dd414644',NULL,10,0,NULL,NULL,'Screenshot 2024-10-05 at 10_1728398966356.42','2026-03-14 14:20:50',NULL,0,NULL,NULL,0,NULL,NULL,'0',NULL);

/*Table structure for table `shipment2` */

DROP TABLE IF EXISTS `shipment2`;

CREATE TABLE `shipment2` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` int(11) DEFAULT NULL,
  `awb_no` varchar(50) DEFAULT NULL,
  `ref_no` varchar(50) DEFAULT NULL,
  `booking_date` date DEFAULT NULL,
  `client` varchar(100) DEFAULT NULL,
  `billing_service` varchar(50) DEFAULT NULL,
  `indent_no` varchar(50) DEFAULT NULL,
  `pickup_point` varchar(100) DEFAULT NULL,
  `consignor_name` varchar(100) DEFAULT NULL,
  `company_name` varchar(100) DEFAULT NULL,
  `origin_city` varchar(100) DEFAULT NULL,
  `state` varchar(50) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `pin_code` varchar(10) DEFAULT NULL,
  `mobile_no` varchar(15) DEFAULT NULL,
  `alt_mobile_no` varchar(15) DEFAULT NULL,
  `email_id` varchar(100) DEFAULT NULL,
  `gstin` varchar(20) DEFAULT NULL,
  `aadhaar_no` varchar(20) DEFAULT NULL,
  `warehousing_receipt_no` varchar(50) DEFAULT NULL,
  `challan_no` varchar(50) DEFAULT NULL,
  `delivery_no` varchar(50) DEFAULT NULL,
  `po_no` varchar(50) DEFAULT NULL,
  `volumetric_weight` tinyint(1) DEFAULT NULL,
  `pkgs` int(11) DEFAULT NULL,
  `actual_weight` decimal(10,2) DEFAULT NULL,
  `weight_unit` varchar(10) DEFAULT NULL,
  `length` decimal(10,2) DEFAULT NULL,
  `width` decimal(10,2) DEFAULT NULL,
  `height` decimal(10,2) DEFAULT NULL,
  `divisor` decimal(10,2) DEFAULT NULL,
  `final_volumetric_weight` decimal(10,2) DEFAULT NULL,
  `remark` text DEFAULT NULL,
  `services` varchar(100) DEFAULT NULL,
  `consignor_address1` varchar(250) DEFAULT NULL,
  `consignor_address2` varchar(250) DEFAULT NULL,
  `landmark` varchar(250) DEFAULT NULL,
  `destinations` varchar(250) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `type` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `awb_no` (`awb_no`)
) ENGINE=InnoDB AUTO_INCREMENT=53 DEFAULT CHARSET=utf8mb4;

/*Data for the table `shipment2` */

insert  into `shipment2`(`id`,`iduser`,`awb_no`,`ref_no`,`booking_date`,`client`,`billing_service`,`indent_no`,`pickup_point`,`consignor_name`,`company_name`,`origin_city`,`state`,`country`,`pin_code`,`mobile_no`,`alt_mobile_no`,`email_id`,`gstin`,`aadhaar_no`,`warehousing_receipt_no`,`challan_no`,`delivery_no`,`po_no`,`volumetric_weight`,`pkgs`,`actual_weight`,`weight_unit`,`length`,`width`,`height`,`divisor`,`final_volumetric_weight`,`remark`,`services`,`consignor_address1`,`consignor_address2`,`landmark`,`destinations`,`created_at`,`type`) values 
(51,2,'2100102','','2026-02-14','Amit International','Surface','','akbarpur','Kiran Automation','Faridabad Industrial Area','Haryana','Haryana','India','121001','8765455111','','','','','','','','',1,1,8.00,'KG',15.00,12.00,12.00,4000.00,0.54,'Yes',NULL,NULL,NULL,NULL,NULL,'2026-02-14 12:07:39','Document'),
(52,2,'2100101','2100101','2026-02-15','rohit','Surface','','AKBARPUR','Rohit Kirani Store','noida','Noida','Tamil Nadu','India','224122','01234123456','','shivam.gventure@gmail.com','GST112211','123412341234','in12312','','','2100101',0,0,0.00,'KG',0.00,0.00,0.00,1.00,0.00,'Yes',NULL,NULL,NULL,NULL,NULL,'2026-02-15 19:38:19','Other');

/*Table structure for table `task` */

DROP TABLE IF EXISTS `task`;

CREATE TABLE `task` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` int(11) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `decripations` text DEFAULT NULL,
  `priority` enum('Low','Medium','High') DEFAULT 'Medium',
  `status` enum('Good','Bad','Pending') DEFAULT 'Pending',
  `startDate` date DEFAULT NULL,
  `deadline` date DEFAULT NULL,
  `relatedTo` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4;

/*Data for the table `task` */

insert  into `task`(`id`,`iduser`,`subject`,`decripations`,`priority`,`status`,`startDate`,`deadline`,`relatedTo`) values 
(1,0,'shivam',NULL,'Medium','Bad',NULL,'2024-10-16',''),
(2,0,'asdfgh','','High','Bad','2024-10-02','2024-10-09',''),
(3,2,'task 1','iti','Medium','Good','2024-10-02','2024-10-09','trtr');

/*Table structure for table `team_member` */

DROP TABLE IF EXISTS `team_member`;

CREATE TABLE `team_member` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `idaccount` int(11) DEFAULT 0,
  `iduser` int(11) DEFAULT 0,
  `username` varchar(110) DEFAULT NULL,
  `password` varchar(110) DEFAULT NULL,
  `type` tinyint(3) DEFAULT NULL,
  `firstName` varchar(50) DEFAULT NULL,
  `lastName` varchar(50) DEFAULT NULL,
  `email` varchar(50) DEFAULT NULL,
  `mobileNo` varchar(20) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `country` varchar(50) DEFAULT NULL,
  `state` varchar(50) DEFAULT NULL,
  `city` varchar(50) DEFAULT NULL,
  `role` varchar(50) DEFAULT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4;

/*Data for the table `team_member` */

insert  into `team_member`(`id`,`idaccount`,`iduser`,`username`,`password`,`type`,`firstName`,`lastName`,`email`,`mobileNo`,`address`,`country`,`state`,`city`,`role`,`profile_image`) values 
(8,0,2,'shivam','shivam111',2,'shivam','kumar','shivam@gmail.com','876438764','shivvam','India','Select state','Select city','2','undefined'),
(9,0,2,'ravi','ravi',2,'ravi','ravi','ravi@gmail.com','8456467357','ravi','India','','','2','undefined'),
(10,0,2,'fsdfad','fgsdf',2,'dd','dsd','ds@g.g','563456334','fgsdf','India','','','2','undefined'),
(11,0,2,'','',0,'','','','','','','','','','undefined'),
(12,0,2,'','',0,'','','','','','','','','','undefined'),
(13,0,2,'rohit','rohit',0,'rohit','kumar','rohit@gmail.com','877654567','abp','India','Select state','Select city','','undefined'),
(14,0,2,'prince','prince',0,'prince','kumar','prince@gmail.com','876545656','akbarpur','1','4','18','','undefined');

/*Table structure for table `users` */

DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `idaccount` int(11) DEFAULT 0,
  `idparent` int(11) DEFAULT NULL,
  `idbranch` int(11) DEFAULT NULL,
  `menu` text DEFAULT NULL,
  `username` varchar(110) DEFAULT NULL,
  `password` varchar(110) DEFAULT NULL,
  `type` tinyint(1) DEFAULT 3,
  `role` text DEFAULT NULL,
  `firstname` varchar(50) DEFAULT NULL,
  `lastname` varchar(50) DEFAULT NULL,
  `email` varchar(145) DEFAULT NULL,
  `contact` varchar(12) DEFAULT NULL,
  `gender` varchar(10) DEFAULT NULL,
  `city` varchar(25) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `balance` double(6,2) DEFAULT 10.00,
  `user_type` int(11) DEFAULT NULL,
  `company` varchar(110) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `payment_type` varchar(30) DEFAULT NULL,
  `company_name` text DEFAULT NULL,
  `credit_limit` double(12,6) DEFAULT 0.000000,
  `threshold_balance` double(6,2) DEFAULT 0.00,
  `billing_rate` double(12,6) DEFAULT 0.000000,
  `otp_verification` varchar(30) DEFAULT NULL,
  `status` enum('0','1') DEFAULT '0',
  `country` varchar(20) DEFAULT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `skill` varchar(255) DEFAULT NULL,
  `phone_number` varchar(15) DEFAULT NULL,
  `call_broadcast` tinyint(1) DEFAULT NULL,
  `report_password` text DEFAULT NULL,
  `multiple_login` enum('Y','N') DEFAULT NULL,
  `dnd` enum('Y','N') DEFAULT NULL,
  `data_encryption` enum('Y','N') DEFAULT NULL,
  `number_masking` enum('Y','N') DEFAULT NULL,
  `text_masking` enum('Y','N') DEFAULT NULL,
  `ip_authentication` enum('Y','N') DEFAULT NULL,
  `daily_upload_limit` int(11) DEFAULT NULL,
  `website` varchar(50) DEFAULT NULL,
  `expiry` datetime DEFAULT NULL,
  `plan` varchar(20) DEFAULT NULL,
  `credit` varchar(20) DEFAULT NULL,
  `payment_date` datetime DEFAULT NULL,
  `payment_refrence` varchar(20) DEFAULT NULL,
  `transaction_no` varchar(20) DEFAULT NULL,
  `postal_code` int(11) DEFAULT NULL,
  `remark` varchar(20) DEFAULT NULL,
  `master_parent` varchar(55) DEFAULT NULL,
  `resource_allocation_type` varchar(50) DEFAULT NULL,
  `campain_type` text DEFAULT NULL,
  `did_count` int(11) unsigned NOT NULL DEFAULT 0,
  `is_deleted` enum('0','1') DEFAULT '0',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  `is_active` enum('0','1') DEFAULT '0',
  `cost` varchar(100) DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `state` varchar(255) DEFAULT NULL,
  `bank_name` varchar(50) DEFAULT NULL,
  `account_number` varchar(50) DEFAULT NULL,
  `account_name` varchar(50) DEFAULT NULL,
  `ifsc_code` varchar(111) DEFAULT NULL,
  `bank_city` varchar(111) DEFAULT NULL,
  `bank_state` varchar(111) DEFAULT NULL,
  `bank_country` varchar(111) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  KEY `FK_users` (`idaccount`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=latin1;

/*Data for the table `users` */

insert  into `users`(`id`,`idaccount`,`idparent`,`idbranch`,`menu`,`username`,`password`,`type`,`role`,`firstname`,`lastname`,`email`,`contact`,`gender`,`city`,`address`,`balance`,`user_type`,`company`,`description`,`payment_type`,`company_name`,`credit_limit`,`threshold_balance`,`billing_rate`,`otp_verification`,`status`,`country`,`profile_image`,`skill`,`phone_number`,`call_broadcast`,`report_password`,`multiple_login`,`dnd`,`data_encryption`,`number_masking`,`text_masking`,`ip_authentication`,`daily_upload_limit`,`website`,`expiry`,`plan`,`credit`,`payment_date`,`payment_refrence`,`transaction_no`,`postal_code`,`remark`,`master_parent`,`resource_allocation_type`,`campain_type`,`did_count`,`is_deleted`,`created_at`,`updated_at`,`is_active`,`cost`,`logo`,`state`,`bank_name`,`account_number`,`account_name`,`ifsc_code`,`bank_city`,`bank_state`,`bank_country`) values 
(2,0,NULL,NULL,'[{\"label\":\"Workspace\",\"icon\":\"home\",\"link\":\"/dashboard\",\"isActive\":true},{\"label\":\"Users & Permissions\",\"icon\":\"users\",\"link\":\"/team/team\",\"isActive\":true},{\"label\":\"Client\",\"icon\":\"user\",\"link\":\"/client/client\",\"isActive\":true},{\"label\":\"Branch\",\"icon\":\"calendar\",\"link\":\"/branch/branch\",\"isActive\":true},{\"label\":\"Vendor\",\"icon\":\"users\",\"link\":\"/vander/vander\",\"isActive\":true},{\"label\":\"Booking Master\",\"icon\":\"calendar\",\"subItems\":[{\"label\":\"Booking\",\"link\":\"/shipment/add\",\"isActive\":true},{\"label\":\"Booking Import\",\"link\":\"/shipment/import\",\"isActive\":true},{\"label\":\"Booking Report\",\"link\":\"/shipment/shipment\",\"isActive\":true},{\"label\":\"Booking Update\",\"link\":\"/shipment/update\",\"isActive\":true}]},{\"label\":\"Manifest Master\",\"icon\":\"file-text\",\"subItems\":[{\"label\":\"Manifest to Forworder\",\"link\":\"/manifests/manifest-to-forworder\",\"isActive\":true},{\"label\":\"Manifest to Branch\",\"link\":\"/manifests/manifest-to-branch\",\"isActive\":true},{\"label\":\"Manifest DRS\",\"link\":\"manifests/manifest-to-drs\",\"isActive\":true}]},{\"label\":\"Delivery Master\",\"icon\":\"truck\",\"subItems\":[{\"label\":\"Delivery\",\"link\":\"/delivery/add\",\"isActive\":true},{\"label\":\"Delivery Import\",\"link\":\"/delivery/delivery-import\",\"isActive\":true},{\"label\":\"Delivery Report\",\"link\":\"/delivery/delivery-report\",\"isActive\":true},{\"label\":\"Delivery Update\",\"link\":\"/delivery/delivery-update\",\"isActive\":true}]},{\"label\":\"Report\",\"icon\":\"bar-chart-2\",\"subItems\":[{\"label\":\"Pickup Report\",\"link\":\"/report/picup-report\",\"isActive\":true},{\"label\":\"MIS Report\",\"link\":\"/report/mis-report\",\"isActive\":true},{\"label\":\"Status Report\",\"link\":\"/report/status-report\",\"isActive\":true}]},{\"label\":\"Print\",\"icon\":\"printer\",\"subItems\":[{\"label\":\"Receipt Report Print\",\"link\":\"/report/pickup-report-print\",\"isActive\":true},{\"label\":\"MIS Report Print\",\"link\":\"/report/mis-report-print\",\"isActive\":true},{\"label\":\"DRS Print\",\"link\":\"/report/drs-report\",\"isActive\":true}],\"isActive\":true},{\"label\":\"Views\",\"icon\":\"eye\",\"link\":\"/report/deliveries\",\"isActive\":true}]','admin','admin',3,NULL,'shivam','agrahari','shivam@gmail.com','8765838539',NULL,NULL,'undefined',10.00,NULL,NULL,NULL,NULL,NULL,0.000000,0.00,0.000000,NULL,'0','undefined','Screenshot 2024-10-05 at 10_1728398966356.42',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'0','2024-09-30 10:51:39',NULL,'0',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL),
(3,0,NULL,NULL,NULL,'ravi1','ravi',2,'[{\"value\":1,\"label\":\"admin | log enter | can add log enter\"},{\"value\":2,\"label\":\"admin | log enter | can change log enter\"},{\"value\":15,\"label\":\"apps | delivery | can delete delivery\"}]','ravi','ravi','ravi@gmail.com','8765434567',NULL,'61','ravi',10.00,NULL,NULL,NULL,NULL,NULL,0.000000,0.00,0.000000,NULL,'0','1','undefined',NULL,'765456776587',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'0','2025-03-24 09:27:20',NULL,'0',NULL,NULL,'14',NULL,NULL,NULL,NULL,NULL,NULL,NULL),
(4,0,NULL,NULL,NULL,'fsdfad','fgsdf',2,'[{\"value\":1,\"label\":\"admin | log enter | can add log enter\"},{\"value\":2,\"label\":\"admin | log enter | can change log enter\"}]','dd','dsd','ds@g.g',NULL,NULL,'69','noida',10.00,NULL,NULL,NULL,NULL,NULL,0.000000,0.00,0.000000,NULL,'0','1','undefined',NULL,'8765838539',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'0','2025-03-24 09:29:15',NULL,'0',NULL,NULL,'17',NULL,NULL,NULL,NULL,NULL,NULL,NULL),
(5,0,NULL,NULL,NULL,'','',0,NULL,'','','',NULL,NULL,NULL,NULL,10.00,NULL,NULL,NULL,NULL,NULL,0.000000,0.00,0.000000,NULL,'0',NULL,'undefined',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'0','2025-04-14 17:44:03',NULL,'0',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL),
(9,0,NULL,NULL,'[{\"label\":\"Workspace\",\"icon\":\"home\",\"link\":\"/dashboard\",\"isActive\":true},{\"label\":\"Users & Permissions\",\"icon\":\"users\",\"link\":\"/team/team\",\"isActive\":true},{\"label\":\"Client\",\"icon\":\"user\",\"link\":\"/client/client\",\"isActive\":true},{\"label\":\"Branch\",\"icon\":\"calendar\",\"link\":\"/branch/branch\",\"isActive\":true},{\"label\":\"Vendor\",\"icon\":\"users\",\"link\":\"/vander/vander\",\"isActive\":true},{\"label\":\"Booking Master\",\"icon\":\"calendar\",\"subItems\":[{\"label\":\"Booking\",\"link\":\"/shipment/add\",\"isActive\":true},{\"label\":\"Booking Import\",\"link\":\"/shipment/import\",\"isActive\":true},{\"label\":\"Booking Report\",\"link\":\"/shipment/shipment\",\"isActive\":true},{\"label\":\"Booking Update\",\"link\":\"/shipment/update\",\"isActive\":true}]},{\"label\":\"Manifest Master\",\"icon\":\"file-text\",\"subItems\":[{\"label\":\"Manifest to Forworder\",\"link\":\"/manifest/manifest\",\"isActive\":true},{\"label\":\"Manifest to Branch\",\"link\":\"/manifest/manifest-branch\",\"isActive\":true},{\"label\":\"Manifest DRS\",\"link\":\"/manifest/manifest-drs\",\"isActive\":true}]},{\"label\":\"Delivery Master\",\"icon\":\"truck\",\"subItems\":[{\"label\":\"Delivery\",\"link\":\"/delivery/add\",\"isActive\":true},{\"label\":\"Delivery Import\",\"link\":\"/delivery/delivery-import\",\"isActive\":true},{\"label\":\"Delivery Report\",\"link\":\"/delivery/delivery-report\",\"isActive\":true},{\"label\":\"Delivery Update\",\"link\":\"/delivery/delivery-update\",\"isActive\":true}]},{\"label\":\"Report\",\"icon\":\"bar-chart-2\",\"subItems\":[{\"label\":\"Pickup Report\",\"link\":\"/report/picup-report\",\"isActive\":true},{\"label\":\"MIS Report\",\"link\":\"/report/mis-report\",\"isActive\":true},{\"label\":\"Status Report\",\"link\":\"/report/status-report\",\"isActive\":true}]},{\"label\":\"Print\",\"icon\":\"printer\",\"subItems\":[{\"label\":\"Receipt Report Print\",\"link\":\"/report/pickup-report-print\",\"isActive\":true},{\"label\":\"MIS Report Print\",\"link\":\"/report/mis-report-print\",\"isActive\":true},{\"label\":\"DRS Print\",\"link\":\"/report/drs-report\",\"isActive\":true}],\"isActive\":true},{\"label\":\"Views\",\"icon\":\"eye\",\"link\":\"/report/deliveries\",\"isActive\":true}]','shivam','akbarpur',4,NULL,'shivam','agrahari','shivam@gmail.com','8765838539',NULL,NULL,'undefined',10.00,NULL,NULL,NULL,NULL,NULL,0.000000,0.00,0.000000,NULL,'0','undefined','Screenshot 2024-10-05 at 10_1728398966356.42',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'0','2024-09-30 10:51:39',NULL,'0',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL),
(10,0,2,5,'[{\"label\":\"Workspace\",\"icon\":\"home\",\"link\":\"/dashboard\",\"isActive\":false},{\"label\":\"Users & Permissions\",\"icon\":\"users\",\"link\":\"/team/team\",\"isActive\":false},{\"label\":\"Client\",\"icon\":\"user\",\"link\":\"/client/client\",\"isActive\":false},{\"label\":\"Branch\",\"icon\":\"calendar\",\"link\":\"/branch/branch\",\"isActive\":false},{\"label\":\"Vendor\",\"icon\":\"users\",\"link\":\"/vander/vander\",\"isActive\":false},{\"label\":\"Booking Master\",\"icon\":\"calendar\",\"isActive\":false,\"subItems\":[{\"label\":\"Booking\",\"link\":\"/shipment/add\",\"isActive\":false},{\"label\":\"Booking Import\",\"link\":\"/shipment/import\",\"isActive\":false},{\"label\":\"Booking Report\",\"link\":\"/shipment/shipment\",\"isActive\":false},{\"label\":\"Booking Update\",\"link\":\"/shipment/update\",\"isActive\":false}]},{\"label\":\"Manifest Master\",\"icon\":\"file-text\",\"isActive\":false,\"subItems\":[{\"label\":\"Manifest to Forworder\",\"link\":\"/manifest/manifest\",\"isActive\":false},{\"label\":\"Manifest to Branch\",\"link\":\"/manifest/manifest-branch\",\"isActive\":false},{\"label\":\"Manifest DRS\",\"link\":\"/manifest/manifest-drs\",\"isActive\":false}]},{\"label\":\"Delivery Master\",\"icon\":\"truck\",\"isActive\":false,\"subItems\":[{\"label\":\"Delivery\",\"link\":\"/delivery/add\",\"isActive\":false},{\"label\":\"Delivery Import\",\"link\":\"/delivery/delivery-import\",\"isActive\":false},{\"label\":\"Delivery Report\",\"link\":\"/delivery/delivery-report\",\"isActive\":false},{\"label\":\"Delivery Update\",\"link\":\"/delivery/delivery-update\",\"isActive\":false}]},{\"label\":\"Report\",\"icon\":\"bar-chart-2\",\"isActive\":false,\"subItems\":[{\"label\":\"Pickup Report\",\"link\":\"/report/picup-report\",\"isActive\":false},{\"label\":\"MIS Report\",\"link\":\"/report/mis-report\",\"isActive\":false},{\"label\":\"Status Report\",\"link\":\"/report/status-report\",\"isActive\":false}]},{\"label\":\"Print\",\"icon\":\"printer\",\"isActive\":false,\"subItems\":[{\"label\":\"Receipt Report Print\",\"link\":\"/report/pickup-report-print\",\"isActive\":false},{\"label\":\"MIS Report Print\",\"link\":\"/report/mis-report-print\",\"isActive\":false},{\"label\":\"DRS Print\",\"link\":\"/report/drs-report\",\"isActive\":false}]},{\"label\":\"Views\",\"icon\":\"eye\",\"link\":\"/report/deliveries\",\"isActive\":false}]','akbarpur_1234','akbarpur_1234',4,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,10.00,NULL,NULL,NULL,NULL,NULL,0.000000,0.00,0.000000,NULL,'0',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'0','2026-02-08 13:12:19',NULL,'0',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL),
(11,0,2,4,'[{\"label\":\"Workspace\",\"icon\":\"home\",\"link\":\"/dashboard\",\"isActive\":true},{\"label\":\"Users & Permissions\",\"icon\":\"users\",\"link\":\"/team/team\",\"isActive\":true},{\"label\":\"Client\",\"icon\":\"user\",\"link\":\"/client/client\",\"isActive\":true},{\"label\":\"Branch\",\"icon\":\"calendar\",\"link\":\"/branch/branch\",\"isActive\":false},{\"label\":\"Vendor\",\"icon\":\"users\",\"link\":\"/vander/vander\",\"isActive\":true},{\"label\":\"Booking Master\",\"icon\":\"calendar\",\"isActive\":true,\"subItems\":[{\"label\":\"Booking\",\"link\":\"/shipment/add\",\"isActive\":true},{\"label\":\"Booking Import\",\"link\":\"/shipment/import\",\"isActive\":true},{\"label\":\"Booking Report\",\"link\":\"/shipment/shipment\",\"isActive\":true},{\"label\":\"Booking Update\",\"link\":\"/shipment/update\",\"isActive\":true}]},{\"label\":\"Manifest Master\",\"icon\":\"file-text\",\"isActive\":true,\"subItems\":[{\"label\":\"Manifest to Forworder\",\"link\":\"/manifest/manifest\",\"isActive\":true},{\"label\":\"Manifest to Branch\",\"link\":\"/manifest/manifest-branch\",\"isActive\":true},{\"label\":\"Manifest DRS\",\"link\":\"/manifest/manifest-drs\",\"isActive\":true}]},{\"label\":\"Delivery Master\",\"icon\":\"truck\",\"isActive\":true,\"subItems\":[{\"label\":\"Delivery\",\"link\":\"/delivery/add\",\"isActive\":true},{\"label\":\"Delivery Import\",\"link\":\"/delivery/delivery-import\",\"isActive\":true},{\"label\":\"Delivery Report\",\"link\":\"/delivery/delivery-report\",\"isActive\":true},{\"label\":\"Delivery Update\",\"link\":\"/delivery/delivery-update\",\"isActive\":true}]},{\"label\":\"Report\",\"icon\":\"bar-chart-2\",\"isActive\":true,\"subItems\":[{\"label\":\"Pickup Report\",\"link\":\"/report/picup-report\",\"isActive\":true},{\"label\":\"MIS Report\",\"link\":\"/report/mis-report\",\"isActive\":true},{\"label\":\"Status Report\",\"link\":\"/report/status-report\",\"isActive\":true}]},{\"label\":\"Print\",\"icon\":\"printer\",\"isActive\":true,\"subItems\":[{\"label\":\"Receipt Report Print\",\"link\":\"/report/pickup-report-print\",\"isActive\":true},{\"label\":\"MIS Report Print\",\"link\":\"/report/mis-report-print\",\"isActive\":true},{\"label\":\"DRS Print\",\"link\":\"/report/drs-report\",\"isActive\":true}]},{\"label\":\"Views\",\"icon\":\"eye\",\"link\":\"/report/deliveries\",\"isActive\":true}]','bashkhari','bashkhari',4,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,10.00,NULL,NULL,NULL,NULL,NULL,0.000000,0.00,0.000000,NULL,'0',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,0,'0','2026-02-08 13:13:40',NULL,'0',NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL);

/*Table structure for table `vander` */

DROP TABLE IF EXISTS `vander`;

CREATE TABLE `vander` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `iduser` int(11) NOT NULL,
  `vandor_name` varchar(255) NOT NULL,
  `vander_description` text DEFAULT NULL,
  `vander_address` varchar(255) NOT NULL,
  `vander_address2` varchar(255) DEFAULT NULL,
  `mobile_no` varchar(20) NOT NULL,
  `city` varchar(100) NOT NULL,
  `pincode` varchar(10) NOT NULL,
  `gst_no` varchar(20) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `bank_name` varchar(255) NOT NULL,
  `account_name` varchar(255) NOT NULL,
  `ifsc_code` varchar(20) NOT NULL,
  `branch` varchar(100) DEFAULT NULL,
  `contact_person` varchar(100) NOT NULL,
  `country` varchar(100) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `account_number` varchar(50) NOT NULL,
  `bank_city` varchar(100) DEFAULT NULL,
  `bank_state` varchar(100) DEFAULT NULL,
  `bank_country` varchar(100) DEFAULT NULL,
  `bank_pincode` varchar(10) DEFAULT NULL,
  `bank_email` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4;

/*Data for the table `vander` */

insert  into `vander`(`id`,`iduser`,`vandor_name`,`vander_description`,`vander_address`,`vander_address2`,`mobile_no`,`city`,`pincode`,`gst_no`,`email`,`bank_name`,`account_name`,`ifsc_code`,`branch`,`contact_person`,`country`,`state`,`account_number`,`bank_city`,`bank_state`,`bank_country`,`bank_pincode`,`bank_email`) values 
(1,2,'vendor-1','QWERTY','WERT','ERT','543456543234','DTDC','DTDC','DTDC','DTDC@gmai.com','DTDC','DTDC','DTDC',NULL,'',NULL,NULL,'',NULL,NULL,NULL,NULL,NULL),
(2,2,'vendor-2','sdfghgf','wdfghgf','wsdfgfd','9876543456','sdfgfd','sdfd','sdfds','er@g.b','e','e','we',NULL,'',NULL,NULL,'',NULL,NULL,NULL,NULL,NULL),
(3,2,'vendor-3','shivam vender','shivam vender','shivam vender','8765456787','akbapur','224122','kyteddrftgh','shivam@gmal.com','PND','kjhfdsdfgh','654567',NULL,'',NULL,NULL,'',NULL,NULL,NULL,NULL,NULL),
(4,2,'vendor-4','rohit','rohit','rohit','8765434567','akbarpur','22311','iuj','ss@g.aomc','jjjj','jjj','jjjj',NULL,'',NULL,NULL,'',NULL,NULL,NULL,NULL,NULL);

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
