import React, { createContext, useState, useContext, useEffect } from 'react';
import { wishlistAPI } from '../services/api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    } else {
      setWishlist([]);
    }
  }, [isAuthenticated]);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const response = await wishlistAPI.getWishlist();
      const wishlistData = response.data.data || response.data;
      setWishlist(Array.isArray(wishlistData) ? wishlistData : []);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
      setWishlist([]);
    }
    setLoading(false);
  };

  const addToWishlist = async (productId) => {
    try {
      await wishlistAPI.addToWishlist(productId);
      await fetchWishlist();
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      throw error;
    }
  };

  const removeFromWishlist = async (itemId) => {
    try {
      await wishlistAPI.removeFromWishlist(itemId);
      await fetchWishlist();
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      throw error;
    }
  };

  const isInWishlist = (productId) => {
    return Array.isArray(wishlist) && wishlist.some((item) => item.product_id === productId);
  };

  const getWishlistItemId = (productId) => {
    if (!Array.isArray(wishlist)) return null;
    const item = wishlist.find((item) => item.product_id === productId);
    return item ? item.id : null;
  };

  const value = {
    wishlist,
    loading,
    fetchWishlist,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    getWishlistItemId,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};
