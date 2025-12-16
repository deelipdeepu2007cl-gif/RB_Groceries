'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminHomePage() {
    const router = useRouter();

    useEffect(() => {
        router.push('/dashboard');
    }, [router]);

    return (
        <div style={{ padding: '40px', textAlign: 'center' }}>
            <h1>Redirecting to Dashboard...</h1>
        </div>
    );
}
