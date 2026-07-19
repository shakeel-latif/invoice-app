<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use PHPOpenSourceSaver\JWTAuth\Contracts\JWTSubject;

class User extends Authenticatable implements JWTSubject
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'business_name',
        'email',
        'logo',
        'password',
        'phone',
        'address',
        'footer',
        'terms_conditions',
        'confirm_token',
        'password_reset_token',
        'is_active',
        'is_verified',
    ];

    protected $hidden = [
        'password',
        'remember_token',
        'confirm_token',
        'password_reset_token',
    ];

    public static array $loginRules = [
        'email' => 'required|email',
        'password' => 'required',
    ];

    public static array $forgetEmail = [
        'email' => 'required|email',
    ];

    public static array $passwordReset = [
        'password' => 'required|min:6|max:50',
        'confirm_password' => 'required|same:password',
    ];

    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    public function getJWTCustomClaims(): array
    {
        return [];
    }

    public function scopeEdit($query, int $id)
    {
        return $query->select(
            'logo as file',
            'business_name',
            'phone',
            'address',
            'footer',
            'terms_conditions'
        )->where('id', $id);
    }

    public function getNameAttribute(): string
    {
        return $this->business_name ?: 'Dear User';
    }
}
