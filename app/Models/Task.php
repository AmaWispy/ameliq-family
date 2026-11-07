<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $fillable = [
        'user_id',
        'due_date',
        'due_time',
        'title',
        'description',
        'is_completed',
        'is_heavy',
        'color',
    ];

    public const COLORS = ['red', 'blue', 'yellow', 'purple', 'emerald', 'black', 'pink', 'teal', 'indigo', 'brown'];

    protected function casts(): array
    {
        return [
            'due_date' => 'date',
            'is_completed' => 'boolean',
            'is_heavy' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
