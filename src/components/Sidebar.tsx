"use client";

import React from "react";
import { LayoutDashboard, UserPlus, Coffee } from "lucide-react";

interface SidebarProps {
  currentView: "dashboard" | "addClient";
  onNavigate: (view: "dashboard" | "addClient") => void;
}

export default function Sidebar({ currentView, onNavigate }: SidebarProps) {
  return (
    <div className="w-64 bg-indigo-900 border-r border-indigo-800 text-white flex-shrink-0 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center border-b border-indigo-800">
        <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center mr-3 shadow-lg">
          <Coffee className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tight text-white">RoastCRM</h1>
          <p className="text-indigo-300 text-xs font-medium">B2B Wholesale</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4">
        <button
          onClick={() => onNavigate("dashboard")}
          className={`w-full flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all ${
            currentView === "dashboard"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/50"
              : "text-indigo-200 hover:bg-indigo-800/50 hover:text-white"
          }`}
        >
          <LayoutDashboard className={`w-5 h-5 mr-3 ${currentView === "dashboard" ? "text-white" : "text-indigo-400"}`} />
          Πίνακας Ελέγχου
        </button>

        <button
          onClick={() => onNavigate("addClient")}
          className={`w-full flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all ${
            currentView === "addClient"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/50"
              : "text-indigo-200 hover:bg-indigo-800/50 hover:text-white"
          }`}
        >
          <UserPlus className={`w-5 h-5 mr-3 ${currentView === "addClient" ? "text-white" : "text-indigo-400"}`} />
          Νέος Πελάτης
        </button>
      </nav>

      <div className="p-6 border-t border-indigo-800 text-center">
        <p className="text-xs text-indigo-400 font-medium">© {new Date().getFullYear()} RoastCRM</p>
      </div>
    </div>
  );
}
