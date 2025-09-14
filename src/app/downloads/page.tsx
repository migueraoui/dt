import Image from "next/image";
import Link from "next/link";

export default function Downloads() {
  return (
    <div className="font-sans flex flex-col items-center justify-center min-h-screen p-8 pb-20 gap-8 sm:p-20">
      <main className="flex flex-col gap-6 items-center text-center max-w-2xl">
        <h1 className="text-3xl font-bold sm:text-4xl">Download Domino Table</h1>
        
        <p className="text-lg">
          An app to add scores in domino game. Don't need to remember or fight - just enjoy the game!
        </p>
        
        <div className="mt-8">
          <a
            href="/dominoTableV8A.apk"
            download
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-lg h-14 px-8"
          >
            Download Domino Table
          </a>
          <p className="mt-2 text-sm text-gray-500">© MigrDev</p>
        </div>
      </main>
      
      <footer className="mt-auto pt-8">
        <Link 
          href="/"
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
        >
          ← Back to Home
        </Link>
      </footer>
    </div>
  );
}