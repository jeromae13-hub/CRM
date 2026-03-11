"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import ClientList from "@/components/ClientList";
import ClientForm from "@/components/ClientForm";
import { useClients } from "@/hooks/useClients";
import { Client } from "@/types/client";
import { Coffee } from "lucide-react";

export default function Home() {
  const { clients, addClient, updateClient, deleteClient, isLoaded } = useClients();
  const [currentView, setCurrentView] = useState<"dashboard" | "addClient">("dashboard");
  const [clientToEdit, setClientToEdit] = useState<Client | undefined>(undefined);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center animate-pulse">
          <Coffee className="w-12 h-12 text-indigo-500 mb-4" />
          <p className="text-gray-500 font-medium tracking-wide text-sm">Φόρτωση δεδομένων...</p>
        </div>
      </div>
    );
  }

  const handleNavigate = (view: "dashboard" | "addClient") => {
    setCurrentView(view);
    if (view === "addClient") {
      setClientToEdit(undefined); // Reset edit state when manually navigating to Add Client
    }
  };

  const handleEdit = (client: Client) => {
    setClientToEdit(client);
    setCurrentView("addClient");
  };

  const handleSave = (clientData: Omit<Client, "id">) => {
    if (clientToEdit) {
      updateClient(clientToEdit.id, clientData);
    } else {
      addClient(clientData);
    }
    setCurrentView("dashboard");
    setClientToEdit(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex text-gray-900">
      <Sidebar currentView={currentView} onNavigate={handleNavigate} />
      
      <main className="flex-1 overflow-x-hidden overflow-y-auto w-full">
        <div className="max-w-[1400px] mx-auto py-8 px-8 xl:px-12">
          
          <header className="mb-8 animate-in fade-in duration-500">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {currentView === "dashboard" ? "Πίνακας Ελέγχου" : "Διαχείριση Πελάτη"}
            </h1>
            <p className="text-gray-500 mt-2 font-medium">
              {currentView === "dashboard" 
                ? "Συνολική εικόνα του πελατολογίου και της κερδοφορίας σας."
                : "Συμπληρώστε τα στοιχεία της προσφοράς σας."}
            </p>
          </header>

          <div className="pb-12">
            {currentView === "dashboard" ? (
              <ClientList 
                clients={clients} 
                onEdit={handleEdit} 
                onDelete={deleteClient} 
              />
            ) : (
              <ClientForm 
                initialData={clientToEdit}
                onSave={handleSave}
                onCancel={() => {
                  setCurrentView("dashboard");
                  setClientToEdit(undefined);
                }}
              />
            )}
          </div>
          
        </div>
      </main>
    </div>
  );
}
