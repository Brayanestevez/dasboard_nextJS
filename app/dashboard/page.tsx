import React from "react";
import Logo from "../components/Logo";
import { FaFileInvoice, FaHome, FaPowerOff, FaUsers } from "react-icons/fa";

const Page = () => {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <aside className="w-full flex-none md:w-64 bg-slate-700 flex flex-col">
        {/* Logo */}
        <div className="flex h-20 flex-col px-3 py-4 md:px-4">
          <div className="w-32 text-white md:w-40">
            <Logo />
          </div>
        </div>

        {/* Menú */}
        <div className="flex flex-col flex-1 px-3 space-y-2">
          <a
            href="/dashboard"
            className="flex h-[48px] items-center gap-2 rounded-md px-3 py-2 text-lg font-bold text-white bg-slate-500 hover:bg-slate-600"
          >
            <FaHome className="w-6" />
            <p className="hidden md:block">Dashboard</p>
          </a>

          <a
            href="/invoices"
            className="flex h-[48px] items-center gap-2 rounded-md px-3 py-2 text-lg font-bold text-white bg-slate-500 hover:bg-slate-600"
          >
            <FaFileInvoice className="w-6" />
            <p className="hidden md:block">Invoices</p>
          </a>

          <a
            href="/costumers"
            className="flex h-[48px] items-center gap-2 rounded-md px-3 py-2 text-lg font-bold text-white bg-slate-500 hover:bg-slate-600"
          >
            <FaUsers className="w-6" />
            <p className="hidden md:block">Customers</p>
          </a>

          {/* Logout al fondo */}
          <a
            href="/logout"
            className="flex h-[48px] items-center gap-2 rounded-md px-3 py-2 text-lg font-bold text-white bg-slate-500 hover:bg-slate-600 mt-auto mb-4"
          >
            <FaPowerOff className="w-6" />
            <p className="hidden md:block">Logout</p>
          </a>
        </div>
      </aside>
    </div>
  );
};

export default Page;
