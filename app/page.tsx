"use client";
import { useState } from 'react';

export default function Home() {
  // États pour la gestion des disponibilités
  const [dispos, setDispos] = useState<string[]>([]);
  const [currentJour, setCurrentJour] = useState("Lundi");
  const [currentHeure, setCurrentHeure] = useState("7h");
  const [currentMin, setCurrentMin] = useState("00");
  
  // États pour le formulaire
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  // Ajouter un créneau à la liste
  const ajouterDispo = () => {
    const nouvelleDispo = `${currentJour} à ${currentHeure}${currentMin}`;
    if (!dispos.includes(nouvelleDispo)) {
      setDispos([...dispos, nouvelleDispo]);
    }
  };

  // Supprimer un créneau
  const supprimerDispo = (index: number) => {
    setDispos(dispos.filter((_, i) => i !== index));
  };

  // Envoi du formulaire vers l'API
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.currentTarget);
    const data = {
      ...Object.fromEntries(formData),
      disponibilites: JSON.stringify(dispos) // On envoie les dispos sous forme de texte JSON
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen w-screen flex items-center justify-center bg-gray-200 p-2 md:p-4 font-sans text-white overflow-x-hidden">
      <div 
        className="relative w-[96%] min-h-[90vh] rounded-[2rem] overflow-hidden shadow-2xl bg-cover bg-center p-10 md:p-16 border-4 border-white/10" 
        style={{ 

          backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/salon.png')" 
        }}
      >
        
        <h1 className="text-3xl font-bold mb-10 tracking-wider">CONTACTEZ L'AGENCE</h1>

        {status === 'success' ? (
          <div className="bg-white/10 backdrop-blur-md p-10 rounded-3xl text-center border border-white/20 animate-pulse">
            <h2 className="text-2xl font-bold mb-2 text-[#FFB11B]">MERCI !</h2>
            <p>Votre demande a bien été enregistrée dans la base de données.</p>
            <button onClick={() => setStatus('idle')} className="mt-6 text-sm underline opacity-70 hover:opacity-100">Envoyer un autre message</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* --- COLONNE GAUCHE : COORDONNÉES --- */}
            <div className="space-y-6">
              <h2 className="text-sm font-extrabold tracking-[0.2em] uppercase opacity-90">Vos coordonnées</h2>
              
              <div className="flex gap-8 items-center text-sm font-medium">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="radio" name="civilite" value="Mme" required className="w-4 h-4 accent-white cursor-pointer" /> 
                  <span className="group-hover:text-[#FFB11B] transition-colors">Mme</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="radio" name="civilite" value="M" className="w-4 h-4 accent-white cursor-pointer" /> 
                  <span className="group-hover:text-[#FFB11B] transition-colors">M</span>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input name="nom" placeholder="Nom" required className="w-full p-3 px-6 rounded-full bg-white text-gray-800 outline-none focus:ring-2 focus:ring-[#FFB11B]" />
                <input name="prenom" placeholder="Prénom" required className="w-full p-3 px-6 rounded-full bg-white text-gray-800 outline-none focus:ring-2 focus:ring-[#FFB11B]" />
              </div>

              <input name="email" type="email" placeholder="Adresse mail" required className="w-full p-3 px-6 rounded-full bg-white text-gray-800 outline-none focus:ring-2 focus:ring-[#FFB11B]" />
              <input name="telephone" type="tel" placeholder="Téléphone" required className="w-full p-3 px-6 rounded-full bg-white text-gray-800 outline-none focus:ring-2 focus:ring-[#FFB11B]" />

              {/* DISPONIBILITÉS VISITE */}
              <div className="space-y-4 pt-4">
                <h2 className="text-sm font-extrabold tracking-[0.2em] uppercase opacity-90">Disponibilités pour une visite</h2>
                <div className="flex flex-wrap gap-2 items-center">
                  <select value={currentJour} onChange={(e) => setCurrentJour(e.target.value)} className="p-3 px-5 rounded-full bg-white text-gray-500 outline-none flex-grow">
                    <option>Lundi</option><option>Mardi</option><option>Mercredi</option><option>Jeudi</option><option>Vendredi</option>
                  </select>
                  <select value={currentHeure} onChange={(e) => setCurrentHeure(e.target.value)} className="p-3 rounded-full bg-white text-gray-500 outline-none w-20 text-center">
                    {Array.from({length: 13}, (_, i) => i + 8).map(h => <option key={h} value={`${h}h`}>{h}h</option>)}
                  </select>
                  <select value={currentMin} onChange={(e) => setCurrentMin(e.target.value)} className="p-3 rounded-full bg-white text-gray-500 outline-none w-20 text-center">
                    <option value="00">00</option><option value="15">15</option><option value="30">30</option><option value="45">45</option>
                  </select>
                  <button type="button" onClick={ajouterDispo} className="bg-[#3A148C] hover:bg-[#2a0e66] text-[10px] font-bold px-6 py-4 rounded-full uppercase transition-all shadow-lg active:scale-95">
                    Ajouter Dispo
                  </button>
                </div>
                
                {/* Liste des badges de dispos */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {dispos.map((d, i) => (
                    <div key={i} className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-xs border border-white/20 shadow-sm animate-in slide-in-from-left-2">
                      {d} <button type="button" onClick={() => supprimerDispo(i)} className="text-lg leading-none hover:text-[#FFB11B]">×</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* --- COLONNE DROITE : MESSAGE --- */}
            <div className="flex flex-col h-full space-y-6">
              <h2 className="text-sm font-extrabold tracking-[0.2em] uppercase opacity-90">Votre message</h2>
              
              <div className="flex flex-wrap gap-4 text-[11px] font-bold">
                <label className="flex items-center gap-2 cursor-pointer hover:text-[#FFB11B] transition-colors">
                  <input type="radio" name="objetDemande" value="Visite" required className="accent-white" /> Demande de visite
                </label>
                <label className="flex items-center gap-2 cursor-pointer hover:text-[#FFB11B] transition-colors">
                  <input type="radio" name="objetDemande" value="Rappel" className="accent-white" /> Être rappelé.e
                </label>
                <label className="flex items-center gap-2 cursor-pointer hover:text-[#FFB11B] transition-colors">
                  <input type="radio" name="objetDemande" value="Photos" className="accent-white" /> Plus de photos
                </label>
              </div>

              <textarea 
                name="message" 
                placeholder="Votre message" 
                required 
                className="w-full flex-grow p-6 rounded-[2.5rem] bg-white text-gray-800 outline-none focus:ring-4 focus:ring-[#FFB11B]/30 min-h-[180px] transition-all"
              />

              <div className="flex justify-end pt-2">
                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="bg-[#FFB11B] hover:bg-[#e59f18] text-white px-16 py-4 rounded-full font-black text-lg hover:shadow-[0_0_30px_rgba(255,177,27,0.4)] active:scale-95 transition-all uppercase tracking-widest disabled:bg-gray-400"
                >
                  {status === 'loading' ? 'Envoi...' : 'Envoyer'}
                </button>
              </div>
              {status === 'error' && <p className="text-red-300 text-xs text-right font-bold uppercase">Erreur de connexion avec le serveur.</p>}
            </div>

          </form>
        )}
      </div>
    </main>
  );
}