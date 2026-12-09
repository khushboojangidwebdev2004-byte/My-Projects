<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('routine_logs', function (Blueprint $table) {
            $table->id();

            $table->foreignId('routine_id')
                ->constrained('daily_routines')
                ->cascadeOnDelete();

            // Routine Date
            $table->date('routine_date');

            // pending, completed, skipped
            $table->string('status', 20)->default('pending');

            // Completion Date & Time
            $table->dateTime('completed_at')->nullable();

            // Notes
            $table->text('notes')->nullable();

            $table->timestamps();

            // Prevent Duplicate Daily Logs
            $table->unique(
                ['routine_id', 'routine_date'],
                'routine_logs_routine_date_unique'
            );

            $table->index(['routine_date', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('routine_logs');
    }
};
