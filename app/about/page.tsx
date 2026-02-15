export default function About() {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* รูปจำลอง */}
        <div className="relative h-96 w-full bg-slate-200 rounded-2xl overflow-hidden shadow-2xl">
           <img 
             src="https://placehold.co/600x800/2563eb/white?text=Sandusit+Profile" 
             alt="Sandusit Profile" 
             className="object-cover w-full h-full"
           />
        </div>

        {/* เนื้อหา */}
        <div>
          <h2 className="text-4xl font-bold mb-6 text-slate-900">เกี่ยวกับผม</h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            ผมเริ่มต้นเขียนโค้ดจากการตั้งคำถามว่า "สิ่งนี้ทำงานอย่างไร?" 
            จนกลายมาเป็นอาชีพที่ผมรักในปัจจุบัน ด้วยประสบการณ์กว่า 5 ปี 
            ในการพัฒนา Web Application ผมมุ่งมั่นที่จะส่งมอบงานที่มีคุณภาพสูงสุด 
            ทั้งในด้าน UX/UI และ Performance
          </p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-2xl text-indigo-600">5+</h3>
              <p className="text-sm text-slate-500">Years Experience</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-2xl text-indigo-600">50+</h3>
              <p className="text-sm text-slate-500">Projects Done</p>
            </div>
          </div>

          <h3 className="text-xl font-bold mb-4">Tech Stack</h3>
          <div className="flex flex-wrap gap-2">
            {["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "MongoDB", "Docker"].map((tech) => (
              <span key={tech} className="px-3 py-1 bg-slate-200 text-slate-700 rounded-full text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}