const projects = [
  { title: "E-Commerce Platform", category: "Web App", img: "https://placehold.co/600x400/1e293b/white?text=E-Shop" },
  { title: "Financial Dashboard", category: "Data Viz", img: "https://placehold.co/600x400/334155/white?text=FinTech" },
  { title: "Travel Booking", category: "Mobile App", img: "https://placehold.co/600x400/475569/white?text=Travel+App" },
  { title: "Restaurant POS", category: "System", img: "https://placehold.co/600x400/64748b/white?text=POS+System" },
  { title: "Corporate Identity", category: "Branding", img: "https://placehold.co/600x400/94a3b8/white?text=Branding" },
  { title: "Social Media API", category: "Backend", img: "https://placehold.co/600x400/cbd5e1/white?text=API+Service" },
];

export default function Portfolio() {
  return (
    <div className="container mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">ผลงานที่ผ่านมา</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
            <div className="relative overflow-hidden">
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-semibold border border-white px-4 py-2 rounded-full">View Details</span>
              </div>
            </div>
            <div className="p-6">
              <span className="text-indigo-600 text-sm font-semibold uppercase tracking-wider">{project.category}</span>
              <h3 className="text-xl font-bold mt-2 text-slate-800">{project.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}