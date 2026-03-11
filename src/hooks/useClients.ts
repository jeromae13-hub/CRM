"use client";

import { useState, useEffect } from "react";
import { Client } from "@/types/client";

export function useClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("crm_clients");
      if (stored) {
        // eslint-disable-next-line
        setClients(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load clients", e);
    }
    setIsLoaded(true);
  }, []);

  const saveClients = (newClients: Client[]) => {
    setClients(newClients);
    try {
      localStorage.setItem("crm_clients", JSON.stringify(newClients));
    } catch (e) {
      console.error("Failed to save clients", e);
    }
  };

  const addClient = (clientProto: Omit<Client, "id">) => {
    const newClient: Client = { ...clientProto, id: crypto.randomUUID() };
    saveClients([...clients, newClient]);
  };

  const updateClient = (id: string, updatedData: Partial<Client>) => {
    saveClients(
      clients.map((c) => (c.id === id ? { ...c, ...updatedData } : c))
    );
  };

  const deleteClient = (id: string) => {
    saveClients(clients.filter((c) => c.id !== id));
  };

  return {
    clients,
    isLoaded,
    addClient,
    updateClient,
    deleteClient,
  };
}
