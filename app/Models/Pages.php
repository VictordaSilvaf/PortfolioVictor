<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pages extends Model
{
    /** @use HasFactory<\Database\Factories\PagesFactory> */
    use HasFactory;

    protected $fillable = [
        'slug',
        'title',
        'content',
        'published',
    ];

    protected $casts = [
        'content' => 'array',
        'published' => 'boolean',
    ];

    public function scopeBySlug($query, string $slug)
    {
        return $query->where('slug', $slug);
    }
}
