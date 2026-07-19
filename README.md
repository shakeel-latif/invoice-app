# Invoice App

Laravel 11 API + AngularJS frontend for creating quotations, receipts, and invoices (with PDF download / email).

## Requirements

- PHP 8.2+ (XAMPP PHP is fine)
- MySQL (database: `invoice`)
- Composer

## Setup

```bash
# Import schema/data (if needed)
mysql -u root invoice < invoice.sql

# Backend
cd laravel
composer install
cp .env.example .env   # or use existing .env
php artisan key:generate
php artisan jwt:secret
php artisan serve --host=127.0.0.1 --port=8000
```

```bash
# Frontend (separate terminal)
cd angularjs
php -S 127.0.0.1:8080
```

Open: http://127.0.0.1:8080

## Demo login

After first setup, demo credentials are:

- Email: `demo@invoice.local`
- Password: `password`

Or register by logging in with any new email/password (auto-creates account).

## Stack

- Backend: Laravel 11, JWT auth, DomPDF, MySQL
- Frontend: AngularJS 1.x, UI Router, Bootstrap
