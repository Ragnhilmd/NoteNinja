"use client"
import * as React from 'react'
import LoadPublicNote from '@/components/public-load-notes';
import Link from 'next/link';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default function ClassNotesPage({ params }: PageProps) {
    const { slug } =  React.use(params);  

    return (
        <div className="min-h-screen flex flex-col relative">
            <Link 
                href="/login" 
                className="absolute top-4 right-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
                Login
            </Link>
            <div className="flex-1 flex flex-col items-center justify-center">
                <div className="my-8">
                    <LoadPublicNote slug={slug} />
                </div>
            </div>
        </div>
    );
}