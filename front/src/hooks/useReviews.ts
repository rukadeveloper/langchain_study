'use client';

import { useState, useEffect } from 'react';
import {
  getReviews,
  getProductReviews,
  createReview,
  deleteReview,
  getReviewStats,
} from '@/lib/supabase/reviews';
import type { Review, CreateReviewInput } from '@/types';

export const useReviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReviews = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getReviews();
      setReviews(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProductReviews = async (productName: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getProductReviews(productName);
      setReviews(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addReview = async (input: CreateReviewInput) => {
    setIsLoading(true);
    setError(null);
    try {
      await createReview(input);
      await fetchReviews();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const removeReview = async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await deleteReview(id);
      await fetchReviews();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async (productName: string) => {
    try {
      return await getReviewStats(productName);
    } catch (err: any) {
      setError(err.message);
      return null;
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return {
    reviews,
    isLoading,
    error,
    fetchReviews,
    fetchProductReviews,
    addReview,
    removeReview,
    fetchStats,
  };
};
