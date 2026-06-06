'use client';

import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import type { User, AuthContextType } from '@/types';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const supabase = createClient();

    // Check if user is already logged in on mount
    useEffect(() => {
        const checkUser = async () => {
            try {
                const {
                    data: { user },
                } = await supabase.auth.getUser();

                if (user) {
                    setUser({
                        id: user.id,
                        email: user.email || '',
                        user_metadata: user.user_metadata,
                    });
                }
            } catch (error) {
                console.error('Error checking auth status:', error);
            } finally {
                setIsLoading(false);
            }
        };

        checkUser();

        // Listen for auth changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
            if (session?.user) {
                setUser({
                    id: session.user.id,
                    email: session.user.email || '',
                    user_metadata: session.user.user_metadata,
                });
            } else {
                setUser(null);
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const signIn = useCallback(
        async (email: string, password: string) => {
            setIsLoading(true);
            try {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });

                if (error) {
                    throw error;
                }

                if (data.user) {
                    setUser({
                        id: data.user.id,
                        email: data.user.email || '',
                        user_metadata: data.user.user_metadata,
                    });
                    router.push('/reviews_parser');
                }
            } finally {
                setIsLoading(false);
            }
        },
        [supabase, router]
    );

    const signInWithSSO = useCallback(
        async (provider: 'google' | 'github') => {
            setIsLoading(true);
            try {
                const { data, error } = await supabase.auth.signInWithOAuth({
                    provider,
                    options: {
                        redirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`,
                    },
                });

                if (error) {
                    throw error;
                }
            } catch (err) {
                console.error(`SSO login error:`, err);
                setIsLoading(false);
            }
        },
        [supabase]
    );

    const signOut = useCallback(async () => {
        setIsLoading(true);
        try {
            const { error } = await supabase.auth.signOut();
            if (error) {
                throw error;
            }
            setUser(null);
            router.push('/login');
        } finally {
            setIsLoading(false);
        }
    }, [supabase, router]);

    const value: AuthContextType = {
        user,
        isLoading,
        signIn,
        signInWithSSO,
        signOut,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
