<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'username' => 'testuser',
            'phone' => '1234567890',
            'address' => '123 Test St, Test City',
            'password' => bcrypt('password'),
            'role' => 'user' // Ensure to hash the password

        ]);
            User::factory()->create([
            'name' => 'Test User123',
            'email' => 'test123@example.com',
            'username' => 'testuser123',
            'phone' => '0987654321',
            'address' => '456 Test Ave, Test City',
            'password' => bcrypt('password'),
            'role' => 'admin' // Ensure to hash the password

        ]);
    }
}
