export default function AboutPage() {
  return (
    <section className="w-full py-20 px-6 md:px-20 bg-blue-50">
      <div
        className="max-w-4xl mx-auto rounded-3xl p-10 md:p-14 shadow-2xl text-center
          bg-gradient-to-tr from-blue-200 via-purple-200 to-pink-200 text-gray-800"
      >
        <h1 className="text-5xl font-extrabold mb-6 tracking-wide drop-shadow-lg">
          About Me
        </h1>

        <p className="text-lg md:text-xl leading-relaxed opacity-95">
          I’m Tiza Luneca Rubio, and I’m currently pursuing a Bachelor of Science in Information Technology. I chose this course because I am inspired by the things I see online how people create and develop amazing projects using technology and I want to learn how to do the same.
        </p>

       
        <div className="mt-10 flex justify-center">
          <div className="w-40 h-1 rounded-full bg-white/70"></div>
        </div>
      </div>
    </section>
  );
}
