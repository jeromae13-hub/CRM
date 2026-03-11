"use client";

import React, { useState, useEffect } from "react";
import { Client, FinancialOffer } from "@/types/client";
import { Save, X, Calculator, Store, User, Phone, Tag, Scale, Calendar, FileText } from "lucide-react";

interface ClientFormProps {
  initialData?: Client;
  onSave: (clientData: Omit<Client, "id">) => void;
  onCancel: () => void;
}

export default function ClientForm({ initialData, onSave, onCancel }: ClientFormProps) {
  const [formData, setFormData] = useState<Omit<Client, "id">>({
    storeName: "",
    vat: "",
    phone: "",
    storeManager: "",
    owner: "",
    coffeeBrand: "",
    tier: "C",
    kilosRange: "0-500",
    exactKilos: 100,
    lastVisitDate: new Date().toISOString().split("T")[0],
    comments: "",
    competitionOffer: { wholesalePrice: 0, discountPercentage: 0, finalPrice: 0 },
    myOffer: { wholesalePrice: 0, discountPercentage: 0, finalPrice: 0 },
  });

  useEffect(() => {
    if (initialData) {
      // eslint-disable-next-line
      setFormData(initialData);
    }
  }, [initialData]);

  useEffect(() => {
    const compFinal = formData.competitionOffer.wholesalePrice * (1 - (formData.competitionOffer.discountPercentage / 100));
    const myFinal = formData.myOffer.wholesalePrice * (1 - (formData.myOffer.discountPercentage / 100));

    // Ensure we only update state if values actually changed to prevent infinite loops,
    // although setState with the same primitive values won't re-render, it's good practice.
    if (
      compFinal !== formData.competitionOffer.finalPrice ||
      myFinal !== formData.myOffer.finalPrice
    ) {
      // eslint-disable-next-line
      setFormData((prev) => ({
        ...prev,
        competitionOffer: { ...prev.competitionOffer, finalPrice: parseFloat(compFinal.toFixed(2)) },
        myOffer: { ...prev.myOffer, finalPrice: parseFloat(myFinal.toFixed(2)) },
      }));
    }
  }, [
    formData.competitionOffer.wholesalePrice,
    formData.competitionOffer.discountPercentage,
    formData.myOffer.wholesalePrice,
    formData.myOffer.discountPercentage,
    formData.competitionOffer.finalPrice,
    formData.myOffer.finalPrice
  ]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleOfferChange = (offerType: "competitionOffer" | "myOffer", field: keyof FinancialOffer, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [offerType]: {
        ...prev[offerType],
        [field]: parseFloat(value) || 0,
      },
    }));
  };

  const compFinalPrice = formData.competitionOffer.finalPrice;
  const myFinalPrice = formData.myOffer.finalPrice;
  const priceDifferencePerKilo = compFinalPrice - myFinalPrice;
  const totalMonthlyDifference = priceDifferencePerKilo * formData.exactKilos;
  const isProfit = totalMonthlyDifference >= 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-7xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            {initialData ? "Επεξεργασία Πελάτη" : "Προσθήκη Νέου Πελάτη"}
          </h2>
          <p className="text-gray-500 mt-1">Συμπληρώστε τα στοιχεία και δείτε τη συγκριτική ανάλυση κέρδους.</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            <X className="w-4 h-4 mr-2" /> Ακύρωση
          </button>
          <button
            type="submit"
            className="flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            <Save className="w-4 h-4 mr-2" /> Αποθήκευση
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Column: Basic Information */}
        <div className="xl:col-span-2 space-y-8">
          
          {/* Card 1: Store & Contact Details */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex items-center">
              <Store className="w-5 h-5 text-indigo-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-800">Στοιχεία Καταστήματος</h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ονομασία (Επωνυμία Καταστήματος) *</label>
                <input
                  required type="text" name="storeName" value={formData.storeName} onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
                  placeholder="π.χ. Coffee Lab"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ΑΦΜ / Εταιρεία</label>
                <input
                  type="text" name="vat" value={formData.vat} onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
                  placeholder="ΑΦΜ"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <User className="w-4 h-4 mr-1 text-gray-400" /> Ιδιοκτήτης
                </label>
                <input
                  type="text" name="owner" value={formData.owner} onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <User className="w-4 h-4 mr-1 text-gray-400" /> Υπεύθυνος Καταστήματος
                </label>
                <input
                  type="text" name="storeManager" value={formData.storeManager} onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <Phone className="w-4 h-4 mr-1 text-gray-400" /> Τηλέφωνο
                </label>
                <input
                  type="tel" name="phone" value={formData.phone} onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <Calendar className="w-4 h-4 mr-1 text-gray-400" /> Τελευταία Επίσκεψη
                </label>
                <input
                  type="date" name="lastVisitDate" value={formData.lastVisitDate} onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
                />
              </div>

            </div>
          </div>

          {/* Card 2: Coffee Profiling */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex items-center">
              <Tag className="w-5 h-5 text-indigo-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-800">Προφίλ Καφέ (Coffee Profiling)</h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Μάρκα Καφέ</label>
                <input
                  type="text" name="coffeeBrand" value={formData.coffeeBrand} onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Κατηγορία (Tier)</label>
                <select
                  name="tier" value={formData.tier} onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none bg-white"
                >
                  <option value="S">S - Top Επίπεδο</option>
                  <option value="A">A - Πολύ Καλό</option>
                  <option value="B">B - Καλό</option>
                  <option value="C">C - Μέτριο</option>
                  <option value="D">D - Χαμηλό</option>
                  <option value="E">E - Πολύ Χαμηλό</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <Scale className="w-4 h-4 mr-1 text-gray-400" /> Κιλά / Μήνα
                </label>
                <select
                  name="kilosRange" value={formData.kilosRange} onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none bg-white"
                >
                  <option value="0-500">0 - 500 kg</option>
                  <option value="500-1000">500 - 1000 kg</option>
                  <option value="1000-2000">1000 - 2000 kg</option>
                  <option value="2000-3000">2000 - 3000 kg</option>
                  <option value="3000+">3000+ kg</option>
                </select>
              </div>
            </div>
          </div>

          {/* Card 3: Notes */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100 flex items-center">
              <FileText className="w-5 h-5 text-indigo-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-800">Σχόλια / Σημειώσεις</h3>
            </div>
            <div className="p-6">
              <textarea
                name="comments" value={formData.comments} onChange={handleChange} rows={3}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none resize-none"
                placeholder="Εισάγετε σημειώσεις για τη συνάντηση, ιδιαιτερότητες του πελάτη, κ.λπ."
              />
            </div>
          </div>

        </div>

        {/* Right Column: Financial Comparison Tool (The Core Tool) */}
        <div className="xl:col-span-1">
          <div className="bg-white rounded-2xl shadow-xl border border-indigo-50 overflow-hidden sticky top-6">
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 px-6 py-5 flex items-center text-white">
              <Calculator className="w-6 h-6 mr-3 text-indigo-200" />
              <h3 className="text-xl font-bold">Οικονομική Πρόταση</h3>
            </div>
            
            <div className="p-6 space-y-6">
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Ακριβή Κιλά Καφέ / Μήνα (Για Υπολογισμό)</label>
                <div className="relative">
                  <input
                    type="number" name="exactKilos" value={formData.exactKilos} onChange={handleNumberChange} min={0}
                    className="w-full px-4 py-3 rounded-lg border-2 border-indigo-100 focus:ring-0 focus:border-indigo-500 text-lg font-bold text-gray-800 transition-colors outline-none pr-12"
                  />
                  <span className="absolute right-4 top-3.5 text-gray-400 font-medium">kg</span>
                </div>
              </div>

              {/* Competition Column */}
              <div className="bg-red-50/40 border border-red-100 rounded-xl p-5">
                <h4 className="text-red-800 font-bold mb-4 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                  Ανταγωνισμός (Τρέχουσα)
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Χονδρική Τιμή / kg</label>
                    <div className="relative">
                      <input
                        type="number" value={formData.competitionOffer.wholesalePrice || ''} onChange={(e) => handleOfferChange("competitionOffer", "wholesalePrice", e.target.value)} step="0.01" min="0"
                        className="w-full px-3 py-2 rounded border border-gray-200 focus:border-red-400 outline-none pr-8 bg-white"
                      />
                      <span className="absolute right-3 top-2.5 text-gray-400 text-sm">€</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Έκπτωση %</label>
                    <div className="relative">
                      <input
                        type="number" value={formData.competitionOffer.discountPercentage || ''} onChange={(e) => handleOfferChange("competitionOffer", "discountPercentage", e.target.value)} step="0.1" min="0" max="100"
                        className="w-full px-3 py-2 rounded border border-gray-200 focus:border-red-400 outline-none pr-8 bg-white"
                      />
                      <span className="absolute right-3 top-2.5 text-gray-400 text-sm">%</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-red-100 flex justify-between items-center">
                    <span className="font-semibold text-gray-700">Τελική Τιμή:</span>
                    <span className="text-xl font-bold text-red-600">{formData.competitionOffer.finalPrice.toFixed(2)} €</span>
                  </div>
                </div>
              </div>

              {/* My Offer Column */}
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-5 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-100 rounded-bl-full -mr-8 -mt-8 z-0"></div>
                <h4 className="text-emerald-800 font-bold mb-4 flex items-center relative z-10">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
                  Δική μου Πρόταση
                </h4>
                <div className="space-y-4 relative z-10">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Χονδρική Τιμή / kg</label>
                    <div className="relative">
                      <input
                        type="number" value={formData.myOffer.wholesalePrice || ''} onChange={(e) => handleOfferChange("myOffer", "wholesalePrice", e.target.value)} step="0.01" min="0"
                        className="w-full px-3 py-2 rounded border border-emerald-200 focus:border-emerald-500 outline-none pr-8 bg-white shadow-sm"
                      />
                      <span className="absolute right-3 top-2.5 text-gray-400 text-sm">€</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Έκπτωση %</label>
                    <div className="relative">
                      <input
                        type="number" value={formData.myOffer.discountPercentage || ''} onChange={(e) => handleOfferChange("myOffer", "discountPercentage", e.target.value)} step="0.1" min="0" max="100"
                        className="w-full px-3 py-2 rounded border border-emerald-200 focus:border-emerald-500 outline-none pr-8 bg-white shadow-sm"
                      />
                      <span className="absolute right-3 top-2.5 text-gray-400 text-sm">%</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-emerald-100 flex justify-between items-center bg-emerald-100/30 p-2 rounded px-3 -mx-3">
                    <span className="font-semibold text-gray-800">Τελική Τιμή:</span>
                    <span className="text-xl font-extrabold text-emerald-700">{formData.myOffer.finalPrice.toFixed(2)} €</span>
                  </div>
                </div>
              </div>

              {/* Monthly Profit / Loss Difference */}
              <div className={`mt-6 rounded-2xl p-5 border-2 shadow-sm ${
                isProfit ? 'bg-emerald-50 border-emerald-400' : 'bg-red-50 border-red-400'
              }`}>
                <div className={`space-y-3 mb-4 text-sm border-b pb-4 ${isProfit ? 'border-emerald-200' : 'border-red-200'}`}>
                  <div className="flex justify-between items-center text-gray-700">
                    <span className="font-semibold uppercase tracking-wider text-xs text-gray-500">ΔΙΑΦΟΡΑ ΑΝΑ ΚΙΛΟ:</span>
                    <span className={`font-bold ${isProfit ? 'text-emerald-600' : 'text-red-600'}`}>
                      {isProfit ? '+' : ''}{priceDifferencePerKilo.toFixed(2)} €
                    </span>
                  </div>
                </div>
                <div className="text-center">
                  <span className={`block text-sm font-bold uppercase tracking-wider mb-1 ${isProfit ? 'text-emerald-700' : 'text-red-700'}`}>
                    ΔΙΑΦΟΡΑ / ΟΦΕΛΟΣ ΠΕΛΑΤΗ
                  </span>
                  <div className={`text-4xl font-extrabold ${isProfit ? 'text-emerald-600' : 'text-red-600'}`}>
                    {isProfit ? '+' : ''}{totalMonthlyDifference.toFixed(2)} €
                  </div>
                  <p className="text-xs text-gray-500 mt-2 font-medium">
                    ΣΥΝΟΛΙΚΗ ΔΙΑΦΟΡΑ ΑΝΑ ΜΗΝΑ ({formData.exactKilos} κιλά)
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </form>
  );
}
