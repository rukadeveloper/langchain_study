import { createClient } from '@/lib/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');
    const error = searchParams.get('error');

    if (error) {
        // Redirect to login with error message
        return NextResponse.redirect(
            new URL(`/login?error=${encodeURIComponent(error)}`, request.url)
        );
    }

    if (code) {
        const supabase = await createClient();
        const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);

        if (exchangeError) {
            // Redirect to login with error message
            return NextResponse.redirect(
                new URL(
                    `/login?error=${encodeURIComponent(exchangeError.message)}`,
                    request.url
                )
            );
        }

        // Redirect to reviews_parser on success
        return NextResponse.redirect(new URL('/reviews_parser', request.url));
    }

    // Redirect to login if no code or error
    return NextResponse.redirect(new URL('/login', request.url));
}
