import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[90vh] text-center px-4 bg-gradient-to-br from-slate-50 to-slate-200">
      <div className="max-w-3xl space-y-6">
        <span className="text-sm font-semibold tracking-wider text-indigo-600 uppercase">
          Welcome to my world
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight">
          สวัสดีครับ, ผมชื่อ <br />
          <span className="text-indigo-600">สันดุษิต พุ่มปรีดา</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
          Creative Full Stack Developer ผู้หลงใหลในการสร้างสรรค์นวัตกรรมเว็บ
          และการแก้ปัญหาด้วยโค้ดที่สวยงามและมีประสิทธิภาพ
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link 
            href="/portfolio" 
            className="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition shadow-lg hover:shadow-xl"
          >
            ดูผลงานของผม
          </Link>
          <Link 
            href="/contact" 
            className="px-8 py-3 bg-white text-indigo-600 border border-indigo-200 rounded-full font-semibold hover:bg-slate-50 transition shadow-sm"
          >
            ติดต่อร่วมงาน
          </Link>
        </div>
      </div>
    </section>
  );
}