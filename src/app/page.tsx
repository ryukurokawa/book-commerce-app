import Book from "./components/Book";
import { BookType } from "./types/types";
import { getAllBooks } from "./lib/microcms/client";
import { getServerSession } from "next-auth";
import { authOptions } from "./lib/next-auth/options";

export default async function Home() {
  const session = await getServerSession(authOptions);
  const user = session?.user;
  const { contents } = await getAllBooks();

  return (
    <>
      <main className="flex flex-wrap justify-center items-center md:mt-20 mt-20">
        <h2 className="text-center w-full font-bold text-3xl mb-2">
          Book Commerce
        </h2>
        {contents.map((book: BookType) => (
          <Book
            key={book.id}
            book={book}
            user={user || null}
            isPurchased={false}
          />
        ))}
      </main>
    </>
  );
}