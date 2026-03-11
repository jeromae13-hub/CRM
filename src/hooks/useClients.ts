import { useState, useEffect } from 'react';
import { Client } from '../types/client';

const STORAGE_KEY = 'coffee_crm_clients';

export function useClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setClients(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse clients from local storage', e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
    }
  }, [clients, isLoaded]);

  const addClient = (newClient: Omit<Client, 'id'>) => {
    const client: Client = {
      ...newClient,
      id: crypto.randomUUID(),
    };
    setClients((prev) => [...prev, client]);
  };

  const updateClient = (id: string, updatedFields: Partial<Omit<Client, 'id'>>) => {
    setClients((prev) =>
      prev.map((client) =>
        client.id === id ? { ...client, ...updatedFields } : client
      )
    );
  };

  const deleteClient = (id: string) => {
    setClients((prev) => prev.filter((client) => client.id !== id));
  };

  return { clients, addClient, updateClient, deleteClient, isLoaded };
}
