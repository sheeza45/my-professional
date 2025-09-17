"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full text-center">
        {/* Profile Picture */}
        <Image
          src="/profile.jpg" // 👉 is image ko "public/profile.jpg" me save karo
          alt="Sheeza Fatima"
          width={120}
          height={120}
          className="rounded-full mx-auto shadow-md"
        />

        {/* Name and Title */}
        <h1 className="text-3xl font-bold mt-4 text-gray-800">Sheeza Fatima</h1>
        <p className="text-gray-600">Frontend Developer | Next.js Enthusiast</p>

        {/* About Section */}
        <p className="mt-4 text-gray-500 leading-relaxed">
          Passionate about building modern, responsive, and user-friendly
          websites using <strong>Next.js</strong> and <strong>Tailwind CSS</strong>.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <a
            href="mailto:sheezafatima@example.com"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow transition"
          >
            Email Me
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg shadow transition"
          >
            LinkedIn
          </a>
        </div>

        {/* Footer */}
        <footer className="mt-6 text-sm text-gray-400">
          © {new Date().getFullYear()} Sheeza Fatima. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
