export default function EducationPage() {
  return (
    <section className="w-full py-20 px-6 bg-gray-50">
      <div
        className="max-w-4xl mx-auto rounded-3xl p-10 md:p-14 shadow-xl text-center 
        bg-gradient-to-r from-teal-400 via-cyan-500 to-purple-600 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-6 drop-shadow-lg">
          My Education
        </h1>

       
        <div className="mt-8 flex justify-center">
          <div className="w-32 h-1 bg-white/70 rounded-full"></div>
        </div>

       
        <div className="mt-12 grid gap-8 md:grid-cols-3">

         
          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg border border-white/40 hover:scale-105 transition-transform text-center">
            <img
              src="/elementary.jpg"
              alt="Elementary School"
              className="w-20 h-20 mx-auto mb-4 rounded-xl shadow"
            />
            <h3 className="text-xl font-bold mb-2 text-teal-600">Hobo Elementary School</h3>
            <p className="text-sm leading-relaxed">
              2017 – 2018
            </p>
          </div>

         
          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg border border-white/40 hover:scale-105 transition-transform text-center">
            <img
              src="/high.jpg"
              alt="Hobo National High School"
              className="w-20 h-20 mx-auto mb-4 rounded-xl shadow"
            />
            <h3 className="text-xl font-bold mb-2 text-cyan-600">Hobo National High School</h3>
            <p className="text-sm leading-relaxed">
              Computer System Servicing <br />
              2023 – 2024
            </p>
          </div>

          
          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg border border-white/40 hover:scale-105 transition-transform text-center">
            <img
              src="/ncf.jpg"
              alt="Naga College Foundation"
              className="w-20 h-20 mx-auto mb-4 rounded-xl shadow"
            />
            <h3 className="text-xl font-bold mb-2 text-purple-600">Naga College Foundation</h3>
            <p className="text-sm leading-relaxed">
              Bachelor of Science in Information Technology <br />
              2025 – 2026
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
