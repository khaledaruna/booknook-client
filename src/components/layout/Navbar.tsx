"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, Menu, UserRound, LogOut } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const publicLinks = [
  { label: "Home", href: "/" },
  { label: "All Books", href: "/books" },
];

const authLinks = [
  { label: "Add Book", href: "/add-book" },
  { label: "My Books", href: "/my-books" },
  { label: "My Borrows", href: "/my-borrows" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);

  const user = session?.user;
  const visibleLinks = user ? [...publicLinks, ...authLinks] : publicLinks;

  async function handleLogout() {
    try {
      await authClient.signOut();
      toast.success("You have logged out");
      setOpen(false);
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Could not log out");
    }
  }

  const navLinks = (
    <>
      {visibleLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => setOpen(false)}
          className={`text-sm font-medium transition hover:text-primary ${
            pathname === link.href
              ? "font-semibold text-primary"
              : "text-muted-foreground"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm ring-1 ring-primary/20 transition-transform duration-300 group-hover:scale-105">
            <BookOpen size={21} strokeWidth={2.2} />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#c87955] ring-2 ring-background" />
          </span>
          <span className="font-serif text-2xl font-bold tracking-tight text-[#193729] dark:text-stone-100">
            Book<span className="text-[#c87955]">Nook</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          {isPending ? null : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm font-medium hover:bg-muted">
                <UserRound size={17} />
                {user.name || "My Account"}
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <DropdownMenuItem render={<Link href="/profile" />}>
                  My Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2" size={16} />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" nativeButton={false} render={<Link href="/login" />}>
                  Login
                </Button>
                <Button nativeButton={false} render={<Link href="/register" />}>
                  Register
                </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border bg-background hover:bg-accent"
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </SheetTrigger>

            <SheetContent side="right" className="w-72 px-6">
              <div className="mt-10 flex flex-col gap-5">
                {navLinks}

                <div className="border-t pt-5 flex flex-col gap-4">
                  {user ? (
                    <>
                      <Link
                        href="/profile"
                        onClick={() => setOpen(false)}
                        className="text-sm font-medium text-foreground hover:text-primary"
                      >
                        My Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="text-left text-sm font-medium text-destructive"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        onClick={() => setOpen(false)}
                        className="text-sm font-medium text-foreground hover:text-primary"
                      >
                        Login
                      </Link>
                      <Link
                        href="/register"
                        onClick={() => setOpen(false)}
                        className="text-sm font-medium text-primary"
                      >
                        Register
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}