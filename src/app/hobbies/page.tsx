export default function HobbiesPage() {
  return (
    <section className="w-full py-20 px-6 bg-gray-50">
      <div
        className="max-w-4xl mx-auto rounded-3xl p-10 md:p-14 shadow-xl text-center
        bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-6 drop-shadow-lg">
          My Hobbies
        </h1>

       
        <div className="flex justify-center mb-12">
          <div className="w-32 h-1 bg-white/70 rounded-full"></div>
        </div>

       
        <div className="grid gap-8 md:grid-cols-3">

          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform border border-white/40 text-center">
            <img
              src="/music.jpg"
              alt="Listening to music"
              className="w-20 h-20 mx-auto mb-4 rounded-xl shadow"
            />
            <h3 className="text-xl font-bold text-purple-600 mb-2">Listening to Music</h3>
            <p className="text-sm leading-relaxed">
              It helps me relax, clear my mind, and escape stress even for a moment. 
            </p>
          </div>

          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform border border-white/40 text-center">
            <img
              src="/watching.jpg"
              alt="Watching K-drama"
              className="w-20 h-20 mx-auto mb-4 rounded-xl shadow"
            />
            <h3 className="text-xl font-bold text-blue-600 mb-2">Watching K-Drama</h3>
            <p className="text-sm leading-relaxed">
              They help me unwind, make me feel inspired, and give me a break from everyday stress. 
              Each episode feels like a little escape.
            </p>
          </div>

          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform border border-white/40 text-center">
            <img
              src="/travel.png"
              alt="Travel"
              className="w-20 h-20 mx-auto mb-4 rounded-xl shadow"
            />
            <h3 className="text-xl font-bold text-pink-600 mb-2">Travel</h3>
            <p className="text-sm leading-relaxed">
              I love exploring new places and discovering beautiful scenery. Traveling refreshes my mind 
              and gives me new perspectives.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
