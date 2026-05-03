import Link from "next/link";
import { SignInButton, UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

export default async function NavBar() {
  const { userId } = await auth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0e17]/80 backdrop-blur-md border-b border-gray-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-extrabold text-xl text-white">
          <div className="w-9 h-9 rounded-md bg-gradient-to-br from-[#2f8d46] to-[#00bfa5] flex items-center justify-center text-lg text-white font-extrabold">
            I
          </div>
          <span>Inspira</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">Home</Link>
          <Link href="/articles" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">Articles</Link>
          <Link href="/practice" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">Practice</Link>
          <Link href="/editor" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">Compiler</Link>
          {userId && (
            <Link href="/dashboard" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">Dashboard</Link>
          )}
        </div>
        <div className="flex items-center gap-4">
          {!userId ? (
            <SignInButton mode="modal">
              <button className="bg-gradient-to-br from-[#2f8d46] to-[#4caf50] hover:from-[#4caf50] hover:to-[#00bfa5] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md transition-all">
                Login
              </button>
            </SignInButton>
          ) : (
            <UserButton />
          )}
        </div>
      </div>
    </nav>
  );
}
