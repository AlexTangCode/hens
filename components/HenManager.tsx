
import React, { useState } from 'react';
import { Hen } from '../types';
import { Trash2, UserPlus, X } from 'lucide-react';

interface HenManagerProps {
  hens: Hen[];
  onDelete: (id: string) => void;
  onAdd: (name: string, breed: string) => void;
}

const HenManager: React.FC<HenManagerProps> = ({ hens, onDelete, onAdd }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [breed, setBreed] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && breed) {
      onAdd(name, breed);
      setName('');
      setBreed('');
      setIsAdding(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-amber-100">
        <h2 className="text-xl font-bold text-gray-800">Manage Flock</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-orange-500 text-white p-2 rounded-full shadow-lg hover:bg-orange-600 transition-colors"
        >
          <UserPlus size={24} />
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-3xl shadow-xl border-2 border-orange-200 animate-in fade-in slide-in-from-top-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800">New Hen</h3>
            <button onClick={() => setIsAdding(false)}><X className="text-gray-400" /></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Hen's Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Penny"
                className="w-full border-2 border-amber-50 rounded-xl px-4 py-2 focus:border-orange-300 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Breed</label>
              <input 
                type="text" 
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="e.g. Silkies"
                className="w-full border-2 border-amber-50 rounded-xl px-4 py-2 focus:border-orange-300 outline-none"
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-orange-600 active:scale-95 transition-all"
            >
              Add to Coop
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {hens.map(hen => (
          <div key={hen.id} className="bg-white p-3 rounded-2xl flex items-center gap-4 shadow-sm border border-amber-50 group">
            <img src={hen.avatar_url} className="w-14 h-14 rounded-full object-cover border-2 border-amber-50" />
            <div className="flex-1">
              <h4 className="font-bold text-gray-800">{hen.name}</h4>
              <p className="text-xs text-gray-400">{hen.breed}</p>
            </div>
            <button 
              onClick={() => onDelete(hen.id)}
              className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HenManager;
