"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";

import { apiRequest } from "@/lib/api-client";
import { useSession } from "@/lib/auth-client";

type BorrowRecord = {
  _id: string;
  bookId: string;
  bookTitle: string;
  bookImage: string;
  userEmail: string;
  userName?: string;
  borrowDate: string;
  returnDate: string;
  returned: boolean;
  createdAt: string;
};

type BorrowsApiResponse = {
  success: boolean;
  message: string;
  data: BorrowRecord[];
};

type ApiResponse = {
  success: boolean;
  message: string;
};

function formatDate(date: string) {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function MyBorrowsPage() {
  const { data: session, isPending } = useSession();

  const [borrows, setBorrows] = useState<BorrowRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchBorrows = useCallback(async (signal?: AbortSignal) => {
    try {
      setError("");

      const response = await apiRequest<BorrowsApiResponse>("/borrows", {
        authenticated: true,
        signal,
      });

      setBorrows(response.data);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your borrowed books."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    fetchBorrows(controller.signal);

    return () => controller.abort();
  }, [session, isPending, fetchBorrows]);

  const handleReturn = async (borrowId: string) => {
    try {
      setActionLoadingId(borrowId);

      const response = await apiRequest<ApiResponse>(
        `/borrows/${borrowId}`,
        {
          method: "DELETE",
          authenticated: true,
        }
      );

      if (!response.success) {
        throw new Error(response.message || "Failed to return the book.");
      }

      setBorrows((currentBorrows) =>
        currentBorrows.map((record) =>
          record._id === borrowId
            ? { ...record, returned: true }
            : record
        )
      );

      toast.success(response.message || "Book returned successfully.");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong while returning the book."
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  if (isPending || loading) {
    return (
        <div
        className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-background"
        role="status"
      >
        <LoaderCircle className="h-10 w-10 animate-spin text-primary" />

        <p className="text-sm font-medium text-muted-foreground">
          Loading your borrowed books...
        </p>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center bg-background px-4 text-center">
        <div className="mb-5 rounded-full bg-muted p-5 text-primary">
          <BookOpen size={36} />
        </div>

        <h1 className="text-2xl font-bold text-foreground">
          Your Borrowing History
        </h1>

        <p className="mt-3 max-w-md text-muted-foreground">
          Please log in to see the books you have borrowed and manage your
          returns.
        </p>

        <Link
          href="/login"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-[#bd7656] hover:text-white"
        >
          Log In
          <ArrowRight size={18} />
        </Link>
      </section>
    );
  }

  const activeBorrows = borrows.filter((record) => !record.returned).length;
  const returnedBorrows = borrows.filter((record) => record.returned).length;

  return (
    <main className="min-h-screen bg-background px-4 py-12 text-foreground sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Page Heading */}
        <div className="mb-9">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#bd7656] dark:text-[#d98a64]">
            BookNook Library
          </span>

          <h1 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            My Borrowed Books
          </h1>

          <p className="mt-3 max-w-xl text-muted-foreground">
            Keep track of your reading journey, check return dates, and manage
            your borrowed books.
          </p>
        </div>

        {/* Summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm">
            <div className="rounded-full bg-muted p-3 text-primary">
              <BookOpen size={24} />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Currently Borrowed
              </p>
              <p className="text-2xl font-bold text-foreground">
                {activeBorrows}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm">
            <div className="rounded-full bg-muted p-3 text-[#bd7656] dark:text-[#d98a64]">
              <CheckCircle2 size={24} />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Books Returned</p>
              <p className="text-2xl font-bold text-foreground">
                {returnedBorrows}
              </p>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
            <p className="text-sm text-rose-700 dark:text-rose-300">{error}</p>

            <button
              type="button"
              onClick={() => {
                setLoading(true);
                fetchBorrows();
              }}
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-rose-700 hover:underline dark:text-rose-300"
            >
              <RotateCcw size={15} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!error && borrows.length === 0 && (
          <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center text-card-foreground shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-muted text-primary">
              <BookOpen size={30} />
            </div>

            <h2 className="text-xl font-bold text-foreground">
              No borrowed books yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
              Your reading journey starts here. Explore our collection and
              borrow your first book.
            </p>

            <Link
              href="/books"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:bg-[#bd7656] hover:text-white"
            >
              Explore Books
              <ArrowRight size={18} />
            </Link>
          </div>
        )}

        {/* Borrowed Books */}
        {borrows.length > 0 && (
          <div className="space-y-4">
            {borrows.map((record) => {
              const isReturning = actionLoadingId === record._id;

              return (
                <article
                  key={record._id}
                  className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:p-5"
                >
                  {/* Book Cover */}
                  <div className="h-36 w-28 shrink-0 overflow-hidden rounded-lg bg-muted">
                    {record.bookImage ? (
                      <img
                        src={record.bookImage}
                        alt={record.bookTitle || "Book cover"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-primary">
                        <BookOpen size={32} />
                      </div>
                    )}
                  </div>

                  {/* Book Information */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          record.returned
                            ? "bg-muted text-muted-foreground"
                            : "bg-[#bd7656]/15 text-[#a76142] dark:text-[#d98a64]"
                        }`}
                      >
                        {record.returned ? "Returned" : "Currently Borrowed"}
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-foreground sm:text-xl">
                      {record.bookTitle || "Unknown Book"}
                    </h2>

                    <p className="mt-1 text-sm text-muted-foreground">
                      Borrowed by {record.userName || session.user.name}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CalendarDays
                          size={16}
                          className="text-[#bd7656] dark:text-[#d98a64]"
                        />
                        <span>
                          Borrowed: {formatDate(record.borrowDate)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock
                          size={16}
                          className="text-[#bd7656] dark:text-[#d98a64]"
                        />
                        <span>
                          Due date: {formatDate(record.returnDate)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Return Action */}
                  <div className="shrink-0 sm:self-center">
                    {record.returned ? (
                      <span className="inline-flex items-center gap-2 rounded-lg bg-muted px-4 py-3 text-sm font-semibold text-primary">
                        <CheckCircle2 size={17} />
                        Returned
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleReturn(record._id)}
                        disabled={isReturning}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-[#bd7656] hover:text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        {isReturning ? (
                          <>
                            <LoaderCircle size={17} className="animate-spin" />
                            Returning...
                          </>
                        ) : (
                          <>
                            <RotateCcw size={17} />
                            Return Book
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}