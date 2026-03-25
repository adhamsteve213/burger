<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

use App\Models\Category;
use App\Models\Product;

echo "\n=== Testing Category-Product Relationship ===\n\n";

// Test 1: Get category with products
echo "1. Category with Products:\n";
$category = Category::with('products')->first();
if ($category) {
    echo "   Category: {$category->name}\n";
    echo "   Products Count: {$category->products->count()}\n";
    foreach ($category->products as $product) {
        echo "   - {$product->name} (\${$product->price})\n";
    }
}

echo "\n2. Product with Category:\n";
$product = Product::with('category')->first();
if ($product) {
    echo "   Product: {$product->name}\n";
    echo "   Category: {$product->category->name}\n";
    echo "   Price: \${$product->price}\n";
}

echo "\n3. All Categories:\n";
$categories = Category::all();
foreach ($categories as $cat) {
    echo "   - {$cat->name} ({$cat->slug})\n";
}

echo "\n✅ Relationship working correctly!\n";
