"use client";

import React from "react";
import { Client } from "@/types/client";
import { Edit2, Trash2, Phone, User, TrendingUp, TrendingDown, Calendar, Store, Coffee } from "lucide-react";

interface ClientListProps {
  clients: Client[];
  onEdit: (client: Client) => void;
  onDelete: (id: string) => void;
}

export default function ClientList({ clients, onEdit, onDelete }: ClientListProps) {
  if (clients.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-16 bg-white rounded-2xl shadow-sm border border-gray-100 text-center animate-in fade-in duration-500">
        <Store className="w-16 h-16 text-gray-300 mb-4" />
        <h3 className="text-xl font-bold text-gray-800 mb-2">Δεν υπάρχουν πελάτες</h3>
        <p className="text-gray-500 max-w-sm">
          Δεν έχετε προσθέσει κανέναν πελάτη ακόμα. Πατήστε το κουμπί &quot;Νέος Πελάτης&quot; για να ξεκινήσετε.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {clients.map((client) => {
        const priceDifferencePerKilo = client.competitionOffer.finalPrice - client.myOffer.finalPrice;
        const totalMonthlyDifference = priceDifferencePerKilo * client.exactKilos;
        const isProfit = totalMonthlyDifference >= 0;

        return (
          <div key={client.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 overflow-hidden group">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {client.storeName}
                  </h3>
                  <p className="text-sm font-medium text-gray-500 flex items-center mt-1">
                    <Coffee className="w-4 h-4 mr-1 text-gray-400" /> {client.coffeeBrand || "Άγνωστη Μάρκα"}
                  </p>
                </div>
                <div className={`px-2.5 py-1 text-xs font-extrabold rounded-lg ${
                  client.tier === 'S' || client.tier === 'A' ? 'bg-amber-100 text-amber-800' :
                  client.tier === 'B' || client.tier === 'C' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  Tier {client.tier}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <User className="w-4 h-4 mr-2 text-indigo-400" />
                  <span className="truncate">{client.owner || client.storeManager || "Χωρίς Όνομα"}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2 text-indigo-400" />
                  <span>{client.phone || "Χωρίς Τηλέφωνο"}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="w-4 h-4 mr-2 text-indigo-400" />
                  <span>{new Date(client.lastVisitDate).toLocaleDateString('el-GR')}</span>
                </div>
              </div>

              <div className={`p-4 rounded-xl mb-6 ${isProfit ? 'bg-emerald-50' : 'bg-red-50'}`}>
                <div className="flex justify-between items-center mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 border-b pb-2">
                  <span>Διαφορα / kg:</span>
                  <span className={isProfit ? 'text-emerald-600' : 'text-red-600'}>
                    {isProfit ? '+' : ''}{priceDifferencePerKilo.toFixed(2)} €
                  </span>
                </div>
                <div className="flex justify-between items-center mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  <span>Μηνιαιο Οφελος</span>
                  <span>{client.exactKilos} kg</span>
                </div>
                <div className="flex items-end justify-between">
                  <div className={`text-2xl font-extrabold flex items-center ${isProfit ? 'text-emerald-600' : 'text-red-600'}`}>
                    {isProfit ? <TrendingUp className="w-6 h-6 mr-2" /> : <TrendingDown className="w-6 h-6 mr-2" />}
                    {isProfit ? '+' : ''}{totalMonthlyDifference.toFixed(0)} €
                  </div>
                </div>
              </div>

            </div>
            
            <div className="border-t border-gray-100 bg-gray-50 px-6 py-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-xs text-gray-400 font-medium">Ενημερώθηκε πρόσφατα</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => onEdit(client)}
                  className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors tooltip"
                  title="Επεξεργασία"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Είστε σίγουροι ότι θέλετε να διαγράψετε αυτόν τον πελάτη;')) {
                      onDelete(client.id);
                    }
                  }}
                  className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors tooltip"
                  title="Διαγραφή"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
