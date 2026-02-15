const services = [
  {
    title: "Web Development",
    desc: "สร้างเว็บไซต์ด้วยเทคโนโลยีใหม่ล่าสุด รองรับ SEO และทำงานได้รวดเร็ว",
    icon: "💻"
  },
  {
    title: "Mobile Application",
    desc: "พัฒนาแอปพลิเคชันทั้ง iOS และ Android ด้วย Cross-platform Technology",
    icon: "📱"
  },
  {
    title: "UI/UX Design",
    desc: "ออกแบบประสบการณ์ผู้ใช้ที่สวยงาม ใช้งานง่าย และตอบโจทย์ธุรกิจ",
    icon: "🎨"
  },
  {
    title: "IT Consulting",
    desc: "ให้คำปรึกษาด้านโครงสร้างระบบ และการเลือกใช้เทคโนโลยีที่เหมาะสม",
    icon: "wikis"
  },
];

export default function Services() {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">บริการของผม</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          พร้อมสนับสนุนธุรกิจของคุณด้วยโซลูชันทางเทคโนโลยีที่ครบวงจร
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((item, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100 group">
            <div className="text-4xl mb-4 bg-indigo-50 w-16 h-16 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">{item.title}</h3>
            <p className="text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}