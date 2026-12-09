<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('routine_reminders', function (Blueprint $table) {
            $table->id();

            $table->foreignId('routine_id')
                ->constrained('daily_routines')
                ->cascadeOnDelete();

            // Reminder Time
            $table->time('reminder_time')->nullable();

            // 5, 10, 15, 30 minutes before
            $table->unsignedSmallInteger('minutes_before')->default(0);

            // Reminder ON / OFF
            $table->boolean('is_enabled')->default(true);

            // Last Reminder Sent
            $table->dateTime('last_sent_at')->nullable();

            $table->timestamps();

            $table->index(['routine_id', 'is_enabled']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('routine_reminders');
    }
};
