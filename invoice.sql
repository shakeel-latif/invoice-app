-- phpMyAdmin SQL Dump
-- version 4.1.14
-- http://www.phpmyadmin.net
--
-- Host: 127.0.0.1
-- Generation Time: Jan 29, 2017 at 12:25 PM
-- Server version: 5.6.17
-- PHP Version: 5.5.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;

--
-- Database: `invoice`
--

-- --------------------------------------------------------

--
-- Table structure for table `invoices`
--

CREATE TABLE IF NOT EXISTS `invoices` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL,
  `ip_address` varchar(45) NOT NULL,
  `invoice_data` text NOT NULL,
  `type` varchar(20) NOT NULL,
  `parent_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`)
) ENGINE=InnoDB  DEFAULT CHARSET=latin1 AUTO_INCREMENT=55 ;

--
-- Dumping data for table `invoices`
--

INSERT INTO `invoices` (`id`, `user_id`, `ip_address`, `invoice_data`, `type`, `parent_id`, `created_at`, `updated_at`) VALUES
(50, NULL, '::1', '{"docType":"Quotation","number":"12121","from":"kkjk","billTo":"kkjkk","date":"2017-01-23T19:00:00.000Z","dueDate":"2017-01-24T19:00:00.000Z","balance":"0","subTotal":"0","discount":"0","discountType":"percent","tax":"0","taxType":"percent","shipping":"0","total":"0","amountPaid":"0","items":[{"quantity":"1","description":"","unitCost":"0","amount":"0","$hashKey":"object:624"}],"notes":"jkkjkjk","terms":"kkhkhk","title":"Invoice","billKey":"Bill To","fromKey":"From","dateKey":"Date","dueDateKey":"Due Date","balanceKey":"Balance","itemDescription":"Description","itemQuantity":"Quantity","itemRate":"Rate","itemAmount":"Amount","shippingKey":"Shipping","taxKey":"Tax","discountKey":"Discounts","subTotalKey":"Subtotal","amountPaidKey":"Amount Paid","totalKey":"Total","notesKey":"Notes","termsKey":"Terms","date1":"Jan 24, 2017","dueDate1":"Jan 25, 2017","file":"http:\\/\\/localhost\\/invoice\\/laravel\\/uploaded_files\\/invoice_logos\\/1485632020_1485632020239.jpeg"}', 'Quotation', 0, '2017-01-28 14:33:40', '2017-01-28 14:46:41'),
(51, NULL, '', '{"docType":"Quotation","number":"12121","from":"kkjk","billTo":"kkjkk","date":"2017-01-23T19:00:00.000Z","dueDate":"2017-01-24T19:00:00.000Z","balance":"0","subTotal":"0","discount":"0","discountType":"percent","tax":"0","taxType":"percent","shipping":"0","total":"0","amountPaid":"0","items":[{"quantity":"1","description":"","unitCost":"0","amount":"0","$hashKey":"object:486"}],"notes":"jkkjkjk","terms":"kkhkhk","title":"Invoice","billKey":"Bill To","fromKey":"From","dateKey":"Date","dueDateKey":"Due Date","balanceKey":"Balance","itemDescription":"Description","itemQuantity":"Quantity","itemRate":"Rate","itemAmount":"Amount","shippingKey":"Shipping","taxKey":"Tax","discountKey":"Discounts","subTotalKey":"Subtotal","amountPaidKey":"Amount Paid","totalKey":"Total","notesKey":"Notes","termsKey":"Terms","date1":"Jan 24, 2017","dueDate1":"Jan 25, 2017","file":"http:\\/\\/localhost\\/invoice\\/laravel\\/uploaded_files\\/invoice_logos\\/1485632020_1485632020239.jpeg"}', 'Receipt', 50, '2017-01-28 14:34:11', '2017-01-28 14:34:20'),
(52, NULL, '', '{"docType":"Invoice","number":"12121","from":"kkjk","billTo":"kkjkk","date":"2017-01-23T19:00:00.000Z","dueDate":"2017-01-24T19:00:00.000Z","balance":"0","subTotal":"0","discount":"0","discountType":"percent","tax":"0","taxType":"percent","shipping":"0","total":"0","amountPaid":"0","items":[{"quantity":"1","description":"","unitCost":"0","amount":"0","$hashKey":"object:555"}],"notes":"jkkjkjk","terms":"kkhkhk","title":"Invoice","billKey":"Bill To","fromKey":"From","dateKey":"Date","dueDateKey":"Due Date","balanceKey":"Balance","itemDescription":"Description","itemQuantity":"Quantity","itemRate":"Rate","itemAmount":"Amount","shippingKey":"Shipping","taxKey":"Tax","discountKey":"Discounts","subTotalKey":"Subtotal","amountPaidKey":"Amount Paid","totalKey":"Total","notesKey":"Notes","termsKey":"Terms","date1":"Jan 24, 2017","dueDate1":"Jan 25, 2017","file":"http:\\/\\/localhost\\/invoice\\/laravel\\/uploaded_files\\/invoice_logos\\/1485632020_1485632020239.jpeg"}', 'Invoice', 51, '2017-01-28 14:34:32', '2017-01-28 14:46:18'),
(53, NULL, '', '{"docType":"Receipt","number":"12121","from":"kkjk","billTo":"kkjkk","date":"2017-01-23T19:00:00.000Z","dueDate":"2017-01-24T19:00:00.000Z","balance":"0","subTotal":"0","discount":"0","discountType":"percent","tax":"0","taxType":"percent","shipping":"0","total":"0","amountPaid":"0","items":[{"quantity":"1","description":"","unitCost":"0","amount":"0","$hashKey":"object:624"}],"notes":"jkkjkjk","terms":"kkhkhk","title":"Invoice","billKey":"Bill To","fromKey":"From","dateKey":"Date","dueDateKey":"Due Date","balanceKey":"Balance","itemDescription":"Description","itemQuantity":"Quantity","itemRate":"Rate","itemAmount":"Amount","shippingKey":"Shipping","taxKey":"Tax","discountKey":"Discounts","subTotalKey":"Subtotal","amountPaidKey":"Amount Paid","totalKey":"Total","notesKey":"Notes","termsKey":"Terms","date1":"Jan 24, 2017","dueDate1":"Jan 25, 2017","file":"http:\\/\\/localhost\\/invoice\\/laravel\\/uploaded_files\\/invoice_logos\\/1485632020_1485632020239.jpeg"}', 'Receipt', 50, '2017-01-28 14:47:07', '2017-01-28 14:47:07'),
(54, NULL, '', '{"docType":"Invoice","number":"12121","from":"kkjk","billTo":"kkjkk","date":"2017-01-23T19:00:00.000Z","dueDate":"2017-01-24T19:00:00.000Z","balance":"0","subTotal":"0","discount":"0","discountType":"percent","tax":"0","taxType":"percent","shipping":"0","total":"0","amountPaid":"0","items":[{"quantity":"1","description":"","unitCost":"0","amount":"0","$hashKey":"object:121"}],"notes":"jkkjkjk","terms":"kkhkhk","title":"Invoice","billKey":"Bill To","fromKey":"From","dateKey":"Date","dueDateKey":"Due Date","balanceKey":"Balance","itemDescription":"Description","itemQuantity":"Quantity","itemRate":"Rate","itemAmount":"Amount","shippingKey":"Shipping","taxKey":"Tax","discountKey":"Discounts","subTotalKey":"Subtotal","amountPaidKey":"Amount Paid","totalKey":"Total","notesKey":"Notes","termsKey":"Terms","date1":"Jan 24, 2017","dueDate1":"Jan 25, 2017","file":"http:\\/\\/localhost\\/invoice\\/laravel\\/uploaded_files\\/invoice_logos\\/1485683290_1485683290014.jpeg"}', 'Invoice', 53, '2017-01-28 14:47:16', '2017-01-29 04:48:10');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE IF NOT EXISTS `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(100) NOT NULL,
  `password` varchar(100) NOT NULL,
  `logo` text,
  `confirm_token` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `is_active` tinyint(4) NOT NULL,
  `password_reset_token` varchar(100) DEFAULT NULL,
  `is_verified` tinyint(4) NOT NULL,
  `business_name` varchar(50) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` varchar(250) DEFAULT NULL,
  `footer` text,
  `terms_conditions` text,
  PRIMARY KEY (`id`),
  KEY `business_name` (`business_name`),
  KEY `phone` (`phone`)
) ENGINE=InnoDB  DEFAULT CHARSET=latin1 AUTO_INCREMENT=7 ;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `logo`, `confirm_token`, `created_at`, `updated_at`, `is_active`, `password_reset_token`, `is_verified`, `business_name`, `phone`, `address`, `footer`, `terms_conditions`) VALUES
(1, 'shakeel.latif@hashehouse.com', '$2y$10$vROLHglaMnG6gtxBzp7XY.gOY7Cykz6JENi6m2HPQqCFwHJoRQIbm', NULL, 'bMjbzfeAbtrWP/jVYN6oMvDd5iX5FuVsXkNl1PK/qCw=', '2016-11-05 05:47:23', '2016-12-24 02:21:13', 0, 'UQhXjke3pFp1iOQlDCqEffVikbvO5t+AomL8WQAEJP4=', 0, 'Business', '123456789', 'some address', 'might be a footer', 'terms and conditions'),
(6, 'shakeel@gmail.com', '$2y$10$iY4f19cWzPJ1pfnsEpKY2efOR/UiL898Astz911VIxGDx33b2PgHu', 'http://localhost/invoice/laravel/uploaded_files/invoice_logos/1483547869_1483547869903.jpeg', 'ktbMA1YIamUAcS/Q+6KG9veoa5h/afEiN2a4WGUIfwI=', '2016-11-05 03:16:41', '2017-01-04 11:37:49', 0, NULL, 0, 'Business', '34 56789111', 'some address', '<p>might be a footer with updated values</p>\r\n', '<p>terms and conditions with updated values...</p>\r\n');

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
