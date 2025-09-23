import Book from "./components/Book"
import { getAllBooks } from "./lib/microcms/client";
import { BookType } from "./types/types";
import { getServerSession } from "next-auth";
import { authOptions } from "./lib/next-auth/options";

export default async function Home() {
  try {
    const response = await getAllBooks();
    const session = await getServerSession(authOptions);

    console.log("Books data from MicroCMS:", response);

    return (
      <main className="flex flex-wrap justify-center items-center md:mt-32 mt-20">
        <h2 className="text-center w-full font-bold text-3xl mb-2">
          Book Commerce
        </h2>
        {response.contents?.map((book: BookType) => (
          <Book
            key={book.id}
            book={book}
            user={session?.user || null}
            isPurchased={false}
          />
        ))}
      </main>
    );
  } catch (error) {
    console.error("Error in Home component:", error);
    return (
      <div className="text-center py-10">
        <p className="text-red-500">データの取得に失敗しました。</p>
        <p className="text-sm text-gray-500 mt-2">
          {error instanceof Error ? error.message : "Unknown error"}
        </p>
      </div>
    );
  }
}