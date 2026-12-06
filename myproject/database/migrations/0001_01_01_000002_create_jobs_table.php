
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Jobs Table
        Schema::create('jobs', function (Blueprint $table) {
            $table->id();

            $table->string('queue', 100)->index();

            $table->longText('payload');

            $table->unsignedSmallInteger('attempts');

            $table->unsignedInteger('reserved_at')->nullable();

            $table->unsignedInteger('available_at');

            $table->unsignedInteger('created_at');
        });

        // Job Batches Table
        Schema::create('job_batches', function (Blueprint $table) {
            $table->string('id', 100)->primary();

            $table->string('name');

            $table->integer('total_jobs');

            $table->integer('pending_jobs');

            $table->integer('failed_jobs');

            $table->longText('failed_job_ids');

            $table->mediumText('options')->nullable();

            $table->integer('cancelled_at')->nullable();

            $table->integer('created_at');

            $table->integer('finished_at')->nullable();
        });

        // Failed Jobs Table
        Schema::create('failed_jobs', function (Blueprint $table) {
            $table->id();

            $table->string('uuid', 191)->unique();

            $table->text('connection');

            $table->text('queue');

            $table->longText('payload');

            $table->longText('exception');

            $table->timestamp('failed_at')->useCurrent();

            // Composite index removed to avoid MySQL index length error.
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('failed_jobs');

        Schema::dropIfExists('job_batches');

        Schema::dropIfExists('jobs');
    }
};
