import { createClient } from './client';

const mockReviews = [
  {
    product_name: '매우 만족스러운 상품',
    title: '정말 좋습니다!',
    content: '품질이 좋고 배송도 빨라요. 강력 추천합니다.',
    rating: 5,
    source: 'manual',
  },
  {
    product_name: '괜찮은 상품',
    title: '기대 이상입니다',
    content: '가격대비 좋은 품질입니다. 다시 구매하고 싶어요.',
    rating: 4,
    source: 'manual',
  },
  {
    product_name: '평범한 상품',
    title: '보통입니다',
    content: '특별한 점은 없지만 나쁘지도 않습니다.',
    rating: 3,
    source: 'manual',
  },
  {
    product_name: '좋은 구매 경험',
    title: '추천합니다',
    content: '친절한 고객서비스와 빠른 배송이 마음에 들어요.',
    rating: 5,
    source: 'manual',
  },
  {
    product_name: '개선이 필요합니다',
    title: '조금 아쉬워요',
    content: '좋은 상품이지만 조금 더 개선되면 좋을 것 같습니다.',
    rating: 3,
    source: 'manual',
  },
  {
    product_name: '우수한 제품',
    title: '완벽한 선택',
    content: '모든 것이 완벽합니다. 기대를 초과했습니다.',
    rating: 5,
    source: 'manual',
  },
  {
    product_name: '재구매 상품',
    title: '계속 구매하고 있습니다',
    content: '품질이 일정하고 신뢰할 수 있어서 자주 구매합니다.',
    rating: 4,
    source: 'manual',
  },
  {
    product_name: '실망스러운 상품',
    title: '기대보다 못했어요',
    content: '광고와 달라서 좀 실망했습니다. 개선이 필요합니다.',
    rating: 2,
    source: 'manual',
  },
];

export const seedReviews = async () => {
  try {
    const supabase = createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User not authenticated');
    }

    const reviewsWithUserId = mockReviews.map((review) => ({
      ...review,
      user_id: user.id,
    }));

    const { data, error } = await supabase
      .from('reviews')
      .insert(reviewsWithUserId);

    if (error) {
      throw error;
    }

    console.log('✅ 리뷰 데이터 추가 완료:', data);
    return data;
  } catch (error) {
    console.error('❌ 리뷰 데이터 추가 실패:', error);
    throw error;
  }
};
