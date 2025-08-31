import Navbar from '@/components/ui/Navbar';

export default function VaultPage() {
  return (
    <div className="min-h-screen bg-pirateBlack text-white">
      <Navbar />
      <main className="flex flex-col items-center justify-center py-20 px-4">
        <h2 className="font-pirate text-3xl text-cyanGlow mb-6">Family Vault</h2>
        <p className="text-lg text-purpleGlow mb-4 max-w-xl text-center">
          Private space for family-only oral history uploads. Invite family members to access your vault and preserve your heritage securely.
        </p>
        <form className="bg-chestBrown p-8 rounded-xl shadow-chest flex flex-col gap-4 w-96">
          <input type="text" placeholder="Vault Name" className="p-2 rounded bg-pirateBlack text-white border border-cyanGlow" />
          <input type="file" className="p-2 rounded bg-pirateBlack text-white border border-cyanGlow" />
          <input type="email" placeholder="Invite Family (email)" className="p-2 rounded bg-pirateBlack text-white border border-cyanGlow" />
          <button className="bg-cyanGlow text-pirateBlack font-bold py-2 rounded hover:bg-purpleGlow hover:text-goldAccent transition">Upload & Invite</button>
        </form>
      </main>
    </div>
  );
}
