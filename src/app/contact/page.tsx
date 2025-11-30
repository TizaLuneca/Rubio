export default function ContactPage() {
  return (
    <section className="w-full py-20 px-6 bg-gray-50">
      <div
        className="max-w-4xl mx-auto rounded-3xl p-10 md:p-14 shadow-2xl text-center
        bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-700 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-6 drop-shadow-lg">
          My Contact
        </h1>

        
        <div className="flex justify-center mb-12">
          <div className="w-32 h-1 bg-white/70 rounded-full"></div>
        </div>

        
        <div className="grid gap-8 md:grid-cols-2">

          
          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 text-center transition-transform border border-white/40">
            <img
              src="/email.jpg"
              alt="Email Icon"
              className="w-16 h-16 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-pink-600 mb-1">Email</h3>
            <p className="text-sm">tizalunecarubio@gmail.com</p>
          </div>

          
          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 text-center transition-transform border border-white/40">
            <img
              src="/cp.png"
              alt="Phone Icon"
              className="w-16 h-16 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-purple-600 mb-1">Phone</h3>
            <p className="text-sm">09274909516</p>
          </div>

          
          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 text-center transition-transform border border-white/40">
            <img
              src="/facebook.jpg"
              alt="Facebook Icon"
              className="w-16 h-16 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-blue-600 mb-1">Facebook</h3>
            <p className="text-sm">Tiza Wardell Rubio</p>
          </div>

         
          <div className="bg-white text-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 text-center transition-transform border border-white/40">
            <img
              src="/instagram.jpg"
              alt="Instagram Icon"
              className="w-16 h-16 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-pink-500 mb-1">Instagram</h3>
            <p className="text-sm">Tiza Wardell</p>
          </div>

        </div>
      </div>
    </section>
  );
}
