export default function Contact() {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Contact Info (Left) */}
        <div className="bg-indigo-900 text-white p-10 md:w-2/5 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-6">ติดต่อเรา</h2>
            <p className="text-indigo-200 mb-8">
              หากคุณมีโปรเจคที่น่าสนใจ หรือต้องการปรึกษาพูดคุย ยินดีให้บริการครับ
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-2xl">📧</span>
                <span>sandusit@example.com</span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-2xl">📞</span>
                <span>081-234-5678</span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-2xl">📍</span>
                <span>Bangkok, Thailand</span>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-indigo-700">
            <p className="text-sm text-indigo-300">© 2024 Sandusit P.</p>
          </div>
        </div>

        {/* Contact Form (Right) */}
        <div className="p-10 md:w-3/5">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">ชื่อของคุณ</label>
              <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" placeholder="ระบุชื่อ" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">อีเมล</label>
              <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" placeholder="sample@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">ข้อความ</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition" placeholder="เล่ารายละเอียดโปรเจคของคุณ..."></textarea>
            </div>
            <button className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition shadow-lg">
              ส่งข้อความ
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}