"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function Success() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (!isRedirecting) {
      const timer = setTimeout(() => {
        setIsRedirecting(true);
        router.push("/");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [router, isRedirecting]);

  return (
    <div className="flex items-center justify-center bg-gray-100 min-h-[calc(100vh-100px)] mt-20">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full mx-4">
        <div className="text-center">
          <div className="mb-6">
            <svg
              className="w-16 h-16 text-green-500 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            ご購入ありがとうございます！
          </h1>
          <p className="text-gray-600 mb-6">
            ご購入いただいた内容の詳細は、登録されたメールアドレスに送信されます。
          </p>
          <div className="space-y-4">
            <Link
              href="/profile"
              className="block w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-300"
            >
              購入した本を見る
            </Link>
            <Link
              href="/"
              className="block w-full bg-gray-500 text-white py-2 px-4 rounded hover:bg-gray-600 transition duration-300"
            >
              ホームに戻る
            </Link>
          </div>
          {isRedirecting && (
            <p className="mt-4 text-sm text-gray-500">
              まもなくホームページに移動します...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}