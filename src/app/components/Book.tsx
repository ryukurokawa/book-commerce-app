"use client";

import Image from "next/image";
import React, { memo, useState } from "react";
import { BookType } from "../types/types";
import { useRouter } from "next/navigation";
import Link from "next/link";

type BookProps = {
  book: BookType;
  user: any;
  isPurchased: boolean;
};

const Book = memo(({ book, user, isPurchased }: BookProps) => {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const startCheckout = async () => {
    try {
      setIsLoading(true);
      setError(null);

      if (!book?.id || !book?.title || typeof book?.price === 'undefined') {
        throw new Error("商品情報が不完全です");
      }

      const requestData = {
        bookId: book.id,
        title: book.title,
        price: book.price,
        userId: user?.id || null,
      };

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Request failed with status ${response.status}`);
      }

      const data = await response.json();

      if (!data.checkout_url) {
        throw new Error("決済URLの取得に失敗しました");
      }

      window.location.href = data.checkout_url;
    } catch (err) {
      console.error("Checkout error:", err);
      alert(err instanceof Error ? err.message : "決済の準備中にエラーが発生しました");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchaseClick = () => {
    if (!isPurchased) {
      setShowModal(true);
    }
  };

  const handlePurchaseConfirm = () => {
    if (!user) {
      setShowModal(false);
      router.push("/login");
      return;
    }
    startCheckout();
  };

  return (
    <div className="relative flex flex-col items-center m-4">
      <div
        onClick={handlePurchaseClick}
        className="cursor-pointer shadow-2xl duration-300 hover:translate-y-1 hover:shadow-none"
      >
        <div className="relative w-[450px] h-[300px]">
          <Image
            priority
            src={book.thumbnail.url}
            alt={book.title || "本の表紙画像"}
            fill
            sizes="450px"
            className="rounded-t-md object-cover"
          />
        </div>
        <div className="px-4 py-4 bg-slate-100 rounded-b-md">
          <h2 className="text-lg font-semibold">{book.title}</h2>
          <p className="mt-2 text-md text-slate-700">値段：{book.price}円</p>
          {isPurchased && (
            <Link
              href={`/book/${book.id}`}
              className="mt-2 inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              詳細を見る
            </Link>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            className="absolute inset-0 bg-black opacity-50"
            onClick={() => !isLoading && setShowModal(false)}
          ></div>
          <div className="bg-white p-8 rounded-lg z-50 relative">
            <h3 className="text-xl mb-4">本を購入しますか？</h3>
            <div className="flex justify-end gap-4">
              <button
                onClick={handlePurchaseConfirm}
                disabled={isLoading}
                className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded ${isLoading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
              >
                {isLoading ? "処理中..." : "購入する"}
              </button>
              <button
                onClick={() => !isLoading && setShowModal(false)}
                disabled={isLoading}
                className={`bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded ${isLoading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
              >
                キャンセル
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default Book;