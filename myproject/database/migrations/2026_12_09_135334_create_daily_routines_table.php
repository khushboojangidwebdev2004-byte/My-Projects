<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('daily_routines', function (Blueprint $table) {
            $table->id();

            // Basic Details
            $table->string('title');
            $table->text('description')->nullable();

            // Category
            $table->string('category', 50);

            // Time
            $table->time('start_time');
            $table->time('end_time');

            // Priority: low, medium, high
            $table->string('priority', 20)->default('medium');

            // Repeat Schedule
            // once, daily, weekly, monthly, custom
            $table->string('repeat_type', 20)->default('daily');

            // Example: ["Monday", "Wednesday", "Friday"]
            $table->json('repeat_days')->nullable();

            $table->unsignedSmallInteger('repeat_interval')->default(1);

            // Date Range
            $table->date('start_date');
            $table->date('end_date')->nullable();

            // Active / Inactive
            $table->boolean('is_active')->default(true);

            // Display Order
            $table->unsignedInteger('sort_order')->default(0);

            $table->timestamps();

            $table->index('is_active');
            $table->index(['start_date', 'end_date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('daily_routines');
    }
};
