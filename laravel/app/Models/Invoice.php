<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    protected $table = 'invoices';

    protected $fillable = [
        'user_id',
        'ip_address',
        'invoice_data',
        'type',
        'parent_id',
    ];

    public function setInvoiceDataAttribute($value): void
    {
        if (is_array($value)) {
            unset($value['logo']);
            $this->attributes['invoice_data'] = json_encode($value);
        } else {
            $this->attributes['invoice_data'] = $value;
        }
    }

    public function getInvoiceDataAttribute($value)
    {
        return json_decode($value);
    }
}
