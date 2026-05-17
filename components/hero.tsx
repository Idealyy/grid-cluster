import Image from "next/image";
import img from "@/styles/front.png";
// import img2 from "../assets/eni2.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent to-primary text-white overflow-hidden font-[Nunito,sans-serif]">
      {/* Blobs flous en arrière-plan */}
      <div className="absolute -top-32 -left-32 w-lg h-132 bg-[oklch(var(--primary)_/_0.35)] rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 -right-32 w-128 h-132 bg-[oklch(var(--accent)_/_0.35)] rounded-full blur-3xl animate-blob animation-delay-4000"></div>

      {/* Image de fond "fusionnée" */}
      <div className="absolute inset-0 overflow-hidden h-full">
        <Image
          src={img}
          alt="Université ENI"
          fill
          priority
          // className="object-cover opacity-40 blur-[1px] scale-80 translate-48 translate-y-1 rounded-l-full"
          className="opacity-100 blur-[1.5px] scale-100  "
        />
        {/* dégradé flou pour adoucir les bords */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-primary/40 to-white/10 backdrop-blur-[0px]" />
      </div>

      <div className="relative max-w-7xl mx-8 translate-y-12 h-150">
        <div className="grid md:grid-cols-2 gap-12 items-center h-full">
          {/* Texte */}
          <div className="animate-fade-in-up -translate-y-12 ">
            <h2 className="relative font-sans text-4xl md:text-5xl lg:text-6xl font-extrabold px-4 py-4 mb-4  leading-tight rounded-2xl text-[#edf1ec]">
              École Nationale d'Informatique
              {/* <span className="absolute inset-x-0 bottom-0 h-[90px] w-128  bg-gradient-to-r from-[#4e954a]/10 to-[#8be08a]/30 rounded-full" /> */}
            </h2>

            <p className="text-xl md:text-xl ps-2  text-white/90 mb-30 leading-relaxed font-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.3)]">
              <span className="border-b-5 border-eni-700">
                École Ingénieuse
              </span>
              , La pépinière des élites informaticiennes
            </p>

            <div className="flex gap-4 animate-fade-in-up delay-400 -translate-y-12 ">
              <a
                href="/formation"
                className="px-8 py-3 font-semibold rounded-3xl bg-eni-700 text-white  backdrop-blur-lg hover:shadow-[4px_4px_10px_rgba(150,170,255,0.4),_-4px_-4px_10px_rgba(255,255,255,0.9)] transition-all transform hover:-translate-y-0.5"
              >
                Découvrir les formations
              </a>
              <a
                href="#actualite"
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-3xl backdrop-blur-md hover:bg-white/10 hover:shadow-[4px_4px_10px_rgba(150,170,255,0.4),_-4px_-4px_10px_rgba(255,255,255,0.9)] transition-all"
              >
                Actualités
              </a>
            </div>
          </div>
          {/* <div>
            <Image
              src={img2}
              alt="Université ENI"
              priority
              className="object-cover  rounded-full "
            />
          </div> */}
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 15s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }

        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease forwards;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        .delay-500 {
          animation-delay: 0.5s;
        }

        @keyframes bounce-smooth {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        .animate-bounce-smooth {
          animation: bounce-smooth 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
