<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Burgers',
                'slug' => 'burgers',
                'description' => 'Delicious beef, chicken, and veggie burgers',
                'is_active' => true,
            ],
            [
                'name' => 'Sides',
                'slug' => 'sides',
                'description' => 'Fries, onion rings, and more',
                'is_active' => true,
            ],
            [
                'name' => 'Drinks',
                'slug' => 'drinks',
                'description' => 'Soft drinks, shakes, and beverages',
                'is_active' => true,
            ],
            [
                'name' => 'Desserts',
                'slug' => 'desserts',
                'description' => 'Sweet treats and ice cream',
                'is_active' => true,
            ],
        ];

        foreach ($categories as $categoryData) {
            Category::create($categoryData);
        }

        // Create sample products for each category
        $burgerCategory = Category::where('slug', 'burgers')->first();
        Product::create([
            'name' => 'Classic Burger',
            'description' => 'Beef patty with lettuce, tomato, and cheese',
            'price' => 8.99,
            'category_id' => $burgerCategory->id,
            'in_stock' => true,
        ]);

        Product::create([
            'name' => 'Chicken Burger',
            'description' => 'Grilled chicken breast with special sauce',
            'price' => 7.99,
            'category_id' => $burgerCategory->id,
            'in_stock' => true,
        ]);

        $sidesCategory = Category::where('slug', 'sides')->first();
        Product::create([
            'name' => 'French Fries',
            'description' => 'Crispy golden fries',
            'price' => 3.99,
            'category_id' => $sidesCategory->id,
            'in_stock' => true,
        ]);
    }
}
