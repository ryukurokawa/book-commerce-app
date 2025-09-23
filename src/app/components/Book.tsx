"use client";

import Image from "next/image";
import React, { memo, useState } from "react";
import { BookType } from "../types/types";
import { useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";

type BookProps = {
  book: BookType;
  user: any;
  isPurchased: boolean;
};

const Book = memo(({ book, user, isPurchased }: BookProps) => {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  const startCheckout = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: book.id,
          title: book.title,
          price: book.price,
          userId: user?.id,
        }),
      });

      const responseData = await response.json();

      if (responseData.checkout_url) {
        window.location.href = responseData.checkout_url;
      } else {
        throw new Error("Failed to get checkout URL");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert("決済の準備中にエラーが発生しました");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchaseClick = () => {
    if (!isPurchased) {
      setShowModal(true);
    } else {
      alert("この本は購入済みです");
    }
  };

  const handlePurchaseConfirm = async () => {
    if (!session) {
      setShowModal(false);
      await signIn("github");
      return;
    }
    startCheckout();
  };

  return (
    <div className="flex flex-col items-center m-4">
      <div
        onClick={handlePurchaseClick}
        className="cursor-pointer shadow-2xl duration-300 hover:translate-y-1 hover:shadow-none"
      >
        <div className="relative w-[450px] h-[300px]">
          <Image
            priority
            src={book.thumbnail.url}
            alt={book.title || "本の表紙"}
            fill
            sizes="450px"
            className="rounded-t-md object-cover"
          />
        </div>
        <div className="px-4 py-4 bg-slate-100 rounded-b-md">
          <h2 className="text-lg font-semibold">{book.title}</h2>
          <p className="mt-2 text-md text-slate-700">値段：{book.price}円</p>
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