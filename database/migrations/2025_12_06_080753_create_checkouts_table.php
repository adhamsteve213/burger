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
        // Checkout process uses orders table directly
        // This migration is kept for compatibility
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Nothing to drop
    }
};
