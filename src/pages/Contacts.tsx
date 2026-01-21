import React, { useState } from 'react';
import { Plus, Trash2, Phone, User } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

export const Contacts = () => {
  // Mock data - in real app this would come from Supabase
  const [contacts, setContacts] = useState<Contact[]>([
    { id: '1', name: 'Mom', relation: 'Parent', phone: '+1234567890' },
    { id: '2', name: 'John Doe', relation: 'Partner', phone: '+1987654321' },
  ]);

  const handleDelete = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  return (
    <div className="p-4 pb-24">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Emergency Contacts</h1>
        <button className="w-10 h-10 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-3">
        {contacts.map((contact) => (
          <div key={contact.id} className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                <User className="w-6 h-6 text-zinc-400" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-white">{contact.name}</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{contact.relation} • {contact.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a 
                href={`tel:${contact.phone}`}
                className="p-2 rounded-full bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button 
                onClick={() => handleDelete(contact.id)}
                className="p-2 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {contacts.length === 0 && (
          <div className="text-center py-12 text-zinc-500">
            <p>No emergency contacts added yet.</p>
            <p className="text-sm">Add trusted people to notify them in emergencies.</p>
          </div>
        )}
      </div>
    </div>
  );
};
