import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer bg-[#1d3328] text-white py-16">
      <div className="container mx-auto px-4 pt-6 pb-4">
        <div className="footer-grid grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm ring-1 ring-primary/20 transition-transform duration-300 group-hover:scale-105">
                <BookOpen size={21} strokeWidth={2.2} />
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#c87955] ring-2 ring-[#c87955]" />
              </span>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Book<span className="text-[#c87955]">Nook</span>
              </span>
            </Link>
            <p className="footer-description text-[#c1cec3] text-xs leading-relaxed mt-4 max-w-sm">
              Your digital sanctuary for discovering, lending, and managing community book collections seamlessly. Read more, share knowledge, and connect with fellow book lovers.
            </p>
          </div>

        <div>
          <h2>Contact</h2>
          <address className="footer-links">
            <a href="mailto:khaledaruna06@gmail.com">khaledaruna06@gmail.com</a>
            <a href="tel:+8801825079881">+880 1825079881</a>
            <span>Dhaka, Bangladesh</span>
          </address>
        </div>

        <div>
          <h2>Follow the shelf</h2>
          <div className="social-links" aria-label="Social media links">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v2H6v4h3v7h4v-7h3.5l.5-4h-4V9c0-.7.3-1 1-1Z" /></svg>
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6ZM18.5 6.8a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z" clipRule="evenodd" /></svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22H17l-4.9-6.4L6.5 22H3.4l7.2-8.3L2.8 2h6.4l4.4 5.8L18.9 2Zm-1.1 17.9h1.7L8.3 4H6.5l11.3 15.9Z" /></svg>
            </a>
          </div>
        </div>

        </div>

        <div className="footer-bottom">

            <p>KhaledaRuna © {new Date().getFullYear()} Booknook | Made for readers, by readers</p>
         

        </div>
      </div>
    </footer>
  );
}