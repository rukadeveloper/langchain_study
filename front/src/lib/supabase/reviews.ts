import { createClient } from './client';
import type { Review, CreateReviewInput } from '@/types';

export const getReviews = async () => {
  const supabase = createClient();

  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Review[];
};

export const getProductReviews = async (productName: string) => {
  const supabase = createClient();

  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('product_name', productName)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Review[];
};

export const createReview = async (input: CreateReviewInput) => {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('User not authenticated');

  const { data, error } = await supabase.from('reviews').insert([
    {
      user_id: user.id,
      product_name: input.product_name,
      title: input.title,
      content: input.content,
      rating: input.rating,
      source: input.source || 'manual',
    },
  ]);

  if (error) throw error;
  return data;
};

export const updateReview = async (
  id: string,
  input: Partial<CreateReviewInput>
) => {
  const supabase = createClient();

  const { data, error } = await supabase
    .from('reviews')
    .update({
      ...input,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id);

  if (error) throw error;
  return data;
};

export const deleteReview = async (id: string) => {
  const supabase = createClient();

  const { data, error } = await supabase.from('reviews').delete().eq('id', id);

  if (error) throw error;
  return data;
};

export const getReviewStats = async (productName: string) => {
  const reviews = await getProductReviews(productName);

  if (reviews.length === 0) {
    return {
      totalReviews: 0,
      averageRating: 0,
      ratingDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    };
  }

  const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let totalRating = 0;

  reviews.forEach((review) => {
    totalRating += review.rating;
    ratingDistribution[review.rating as keyof typeof ratingDistribution]++;
  });

  return {
    totalReviews: reviews.length,
    averageRating: (totalRating / reviews.length).toFixed(2),
    ratingDistribution,
  };
};
