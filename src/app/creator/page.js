import Navbar from '@/components/ui/Navbar';

export default function CreatorPage() {
  return (
    <div className="min-h-screen bg-pirateBlack text-white">
      <Navbar />
      <main className="flex flex-col items-center justify-center py-20 px-4">
        <h2 className="font-pirate text-3xl text-cyanGlow mb-6">Creator’s Corner</h2>
        <p className="text-lg text-purpleGlow mb-4 max-w-xl text-center">
          Researchers and filmmakers can request licensing rights to use stories and materials from the EchoLoom archive. Submit your request below.
        </p>
        <form className="bg-chestBrown p-8 rounded-xl shadow-chest flex flex-col gap-4 w-96">
          <input type="text" placeholder="Name" className="p-2 rounded bg-pirateBlack text-white border border-cyanGlow" />
          <input type="email" placeholder="Email" className="p-2 rounded bg-pirateBlack text-white border border-cyanGlow" />
          <textarea placeholder="Describe your project..." className="p-2 rounded bg-pirateBlack text-white border border-cyanGlow" rows={4} />
          <button className="bg-cyanGlow text-pirateBlack font-bold py-2 rounded hover:bg-purpleGlow hover:text-goldAccent transition">Request Rights</button>
        </form>
      </main>
    </div>
  );
}
