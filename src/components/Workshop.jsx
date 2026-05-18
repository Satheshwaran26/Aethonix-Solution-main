import workshop1 from '../assets/workshop/workshop-1.jpg';
import workshop2 from '../assets/workshop/workshop-2.jpg';
import workshop3 from '../assets/workshop/workshop-3.jpg';
import workshopImg from '../assets/workshop/workshop.jpg';
import student1 from '../assets/workshop/student-1.jpg';
import student2 from '../assets/workshop/student-2.jpg';
import student3 from '../assets/workshop/student-3.jpg';
import student4 from '../assets/workshop/student-4.jpg';

const Workshop = () => {
    const images = [
        workshopImg, workshop1, workshop2, workshop3, 
        student1, student2, student3, student4
    ];

    // Double the images for seamless looping
    const displayImages = [...images, ...images];

    return (
        <section id="workshop" className="py-24 bg-white dark:bg-[#000] transition-colors duration-500 overflow-hidden">
            <div className="px-6 mb-10 text-center">
                <h4 className="text-[#ffbc0d] font-bold tracking-[0.3em] uppercase text-xs mb-4">Hands-on Experience</h4>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
                    Brainobots <span className="text-[#ffbc0d]">Workshop</span>
                </h2>
                <div className="h-1.5 w-24 bg-[#ffbc0d] mx-auto rounded-full" />
            </div>

            {/* Infinite Horizontal Scroller */}
            <div className="relative w-full flex overflow-hidden group">
                <div className="flex animate-scroll whitespace-nowrap py-10">
                    {displayImages.map((img, index) => (
                        <div 
                            key={index} 
                            className="inline-block w-[300px] md:w-[450px] aspect-[4/5] mx-4 rounded-[2rem] overflow-hidden border-4 border-slate-100 dark:border-white/5 shadow-xl transition-all duration-500 hover:scale-105 hover:border-[#ffbc0d]/50"
                        >
                            <img 
                                src={img} 
                                alt={`Workshop ${index}`} 
                                className="w-full h-full object-cover pointer-events-none"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-scroll {
                    display: flex;
                    width: max-content;
                    animation: scroll 40s linear infinite;
                }
                .group:hover .animate-scroll {
                    animation-play-state: paused;
                }
            `}</style>

            <div className="px-6 text-center">
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
                    Our immersive workshops bridge the gap between theory and practice, 
                    empowering the next generation with real-world <span className="text-slate-900 dark:text-white font-bold">Robotics & IoT</span> skills.
                </p>
            </div>
        </section>
    );
};


export default Workshop;
