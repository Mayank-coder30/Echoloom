"use client";
import { useState } from 'react';

const userFaqs = [
  {
    q: 'How do I start learning a language?',
    a: 'Go to the Learn section, pick a course, and begin your pirate adventure! Progress is tracked and you earn rewards as you learn.'
  },
  {
    q: 'Can I upload my own stories?',
    a: 'Yes! Sign up, go to the Stories or Vault section, and upload your text, audio, or documents. Your contributions help preserve culture.'
  },
  {
    q: 'Is EchoLoom free to use?',
    a: 'Absolutely! All learning and archive features are free for everyone. Some advanced features may require special access.'
  }
];

const leaderFaqs = [
  {
    q: 'How can I get my community involved?',
    a: 'Invite elders, storytellers, and youth to join EchoLoom. You can create a Family Vault or request admin access for your region.'
  },
  {
    q: 'How is authenticity verified?',
    a: 'Elder-reviewers and admins review uploads for authenticity. Verified stories are marked and featured in the archive.'
  },
  {
    q: 'Can I request special features for my community?',
    a: 'Yes! Contact us through the Creator’s Corner to request custom features, vaults, or learning modules for your community.'
  }
];

export default function FaqSection() {
  const [tab, setTab] = useState('users');
  const [open, setOpen] = useState(null);
  const faqs = tab === 'users' ? userFaqs : leaderFaqs;

  return (
    <section className="w-full max-w-4xl mx-auto mb-20 p-10 rounded-3xl border-2 border-[#ece7df] bg-white/95 shadow-md animate-fadeIn delay-700">
      <h2 className="font-tarif-bold text-3xl text-[#e7a6b6] mb-8 text-center">Frequently Asked Questions</h2>
      <div className="flex justify-center mb-8 gap-4">
        <button
          className={`px-6 py-2 rounded-full font-bold border-2 transition-all text-lg ${tab === 'users' ? 'bg-[#b6d6e7] text-[#232323] border-[#b6d6e7]' : 'bg-white text-[#b6d6e7] border-[#b6d6e7] hover:bg-[#b6d6e7]/20'}`}
          onClick={() => { setTab('users'); setOpen(null); }}
        >
          For Users
        </button>
        <button
          className={`px-6 py-2 rounded-full font-bold border-2 transition-all text-lg ${tab === 'leaders' ? 'bg-[#f5e6b2] text-[#232323] border-[#f5e6b2]' : 'bg-white text-[#f5e6b2] border-[#f5e6b2] hover:bg-[#f5e6b2]/20'}`}
          onClick={() => { setTab('leaders'); setOpen(null); }}
        >
          For Community Leaders
        </button>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i}>
            <button
              className={`w-full text-left px-6 py-4 rounded-xl font-tarif-bold text-lg border-2 transition-all flex items-center justify-between ${open === i ? 'bg-[#e7a6b6]/10 border-[#e7a6b6] text-[#e7a6b6]' : 'bg-white border-[#ece7df] text-[#232323] hover:bg-[#b6d6e7]/10 hover:border-[#b6d6e7]'}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {faq.q}
              <span className="ml-4 text-2xl">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && (
              <div className="px-8 py-4 text-[#232323] bg-[#f9f6f1] rounded-b-xl border-l-4 border-[#e7a6b6] animate-fadeIn">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
