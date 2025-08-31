import Navbar from '@/components/ui/Navbar';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-pirateBlack text-white">
      <Navbar />
      <main className="flex flex-col items-center justify-center py-20 px-4">
        <h2 className="font-pirate text-3xl text-cyanGlow mb-6">Sign Up</h2>
        <form className="bg-chestBrown p-8 rounded-xl shadow-chest flex flex-col gap-4 w-80">
          <input type="text" placeholder="Name" className="p-2 rounded bg-pirateBlack text-white border border-cyanGlow" />
          <input type="email" placeholder="Email" className="p-2 rounded bg-pirateBlack text-white border border-cyanGlow" />
          <input type="password" placeholder="Password" className="p-2 rounded bg-pirateBlack text-white border border-cyanGlow" />
          <button className="bg-cyanGlow text-pirateBlack font-bold py-2 rounded hover:bg-purpleGlow hover:text-goldAccent transition">Sign Up</button>
        </form>
      </main>
    </div>
  );
}
