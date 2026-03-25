<?php

namespace App\Http\Controllers;

use App\Models\Wishlist;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class WishlistController extends Controller
{
    /**
     * Get user's wishlist
     */
    public function index(Request $request)
    {
        try {
            $wishlist = Wishlist::with('product.category')
                ->where('user_id', $request->user()->id)
                ->get();

            return response()->json([
                'success' => true,
                'data' => $wishlist
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch wishlist',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Add product to wishlist
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'product_id' => 'required|exists:products,id',
            ]);

            $wishlistItem = Wishlist::firstOrCreate([
                'user_id' => $request->user()->id,
                'product_id' => $validated['product_id']
            ]);

            $wishlistItem->load('product');

            return response()->json([
                'success' => true,
                'message' => 'Product added to wishlist',
                'data' => $wishlistItem
            ], 201);

        } catch (ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to add to wishlist',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove item from wishlist
     */
    public function destroy(Request $request, $id)
    {
        try {
            $wishlistItem = Wishlist::where('id', $id)
                ->where('user_id', $request->user()->id)
                ->firstOrFail();

            $wishlistItem->delete();

            return response()->json([
                'success' => true,
                'message' => 'Item removed from wishlist'
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to remove item',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
