"use client"; // ต้องใส่เพราะเรามีการใช้ usePathname เพื่อเช็คหน้าปัจจุบัน

import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname(); // ดึง url ปัจจุบันมาเช็คเพื่อทำ Active Menu

  // กำหนดรายการเมนู 5 หน้า
  const menuItems = [
    { name: "หน้าแรก", path: "/" },
    { name: "เกี่ยวกับเรา", path: "/about" },
    { name: "บริการ", path: "/services" },
    { name: "ผลงาน", path: "/portfolio" },
    { name: "ติดต่อเรา", path: "/contact" },
  ];

  return (
    <nav className="bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">MyWebsite</h1>
        <ul className="flex space-x-6">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={`hover:text-yellow-400 transition-colors ${
                    isActive ? "text-yellow-400 font-bold border-b-2 border-yellow-400" : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;