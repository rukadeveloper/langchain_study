import { type NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request,
    });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    );
                },
            },
        }
    );

    // This refreshes a user's session in case they have logged in with a third-party provider.
    // Don't remove this, otherwise users won't be able to refresh their sessions from third-party providers.
    const {
        data: { user },
    } = await supabase.auth.getUser();

    // Protected routes - redirect to login if not authenticated
    const protectedRoutes = ['/dashboard', '/reviews_parser', '/news_parser'];
    const isProtectedRoute = protectedRoutes.some((route) =>
        request.nextUrl.pathname.startsWith(route)
    );

    if (isProtectedRoute && !user) {
        // Redirect to login if accessing protected route without authentication
        const loginUrl = request.nextUrl.clone();
        loginUrl.pathname = '/login';
        return NextResponse.redirect(loginUrl);
    }

    // Redirect to reviews_parser if trying to access login page while authenticated
    if (request.nextUrl.pathname === '/login' && user) {
        const reviewsUrl = request.nextUrl.clone();
        reviewsUrl.pathname = '/reviews_parser';
        return NextResponse.redirect(reviewsUrl);
    }

    return supabaseResponse;
}
