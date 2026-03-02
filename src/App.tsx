import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Lock, 
  ArrowRight, 
  CheckCircle2, 
  Coins, 
  Zap,
  Copy,
  Check,
  ExternalLink,
  Bitcoin,
  CircleDollarSign,
  Gem,
  LogOut,
  DollarSign
} from 'lucide-react';

const PaymentBox = ({ crypto, logo: Logo, instruction, address }: { crypto: string, logo: any, instruction: string, address: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center backdrop-blur-sm transition-all hover:border-sky-500/30 hover:bg-white/[0.07]"
    >
      <div className="w-16 h-16 bg-sky-500/10 rounded-full flex items-center justify-center mb-4 border border-sky-500/20">
        <Logo className="w-8 h-8 text-sky-500" />
      </div>
      <h3 className="text-xl font-display font-bold mb-2">{crypto}</h3>
      <p className="text-xs text-white/50 mb-6 leading-relaxed">
        {instruction}
      </p>
      <button 
        onClick={handleCopy}
        className="w-full bg-black/40 border border-white/5 rounded-xl p-3 flex items-center justify-between gap-3 group hover:bg-black/60 transition-all cursor-pointer relative"
      >
        <code className="text-[10px] text-white/70 break-all font-mono text-left">{address}</code>
        <div className="text-white/30 group-hover:text-sky-500 transition-colors flex-shrink-0">
          {copied ? <Check className="w-3.5 h-3.5 text-sky-500" /> : <Copy className="w-3.5 h-3.5" />}
        </div>
        {copied && (
          <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-sky-500 text-black text-[10px] font-bold px-2 py-1 rounded shadow-lg animate-bounce">
            Copied!
          </span>
        )}
      </button>
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-sky-500/30 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-black fill-current" />
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase italic font-display">Lumina</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <a href="#" className="hover:text-white transition-colors">Buy CVV</a>
          <a href="#" className="hover:text-white transition-colors">Dumps pin</a>
          <a href="#" className="hover:text-white transition-colors">Dumps No PIN</a>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-sky-500/10 border border-sky-500/20 rounded-full">
            <DollarSign className="w-4 h-4 text-sky-500" />
            <span className="text-sm font-bold text-white/90">0.00</span>
          </div>
          
          <button 
            title="Logout"
            className="p-2 text-white/60 hover:text-sky-500 transition-colors rounded-full hover:bg-white/5"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </nav>

      <main className="relative pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-500/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
        </div>

        {/* Hero Section */}
        <div className="text-center mb-24 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-500 text-xs font-bold uppercase tracking-widest mb-6">
              <Shield className="w-3 h-3" />
              Premium Access Guaranteed
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-8">
              Unlock <span className="italic text-sky-500 underline decoration-white/10 underline-offset-8">Exclusive</span> Access.
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
              Maximize your subscription with our elite digital tools. Join thousands of professionals who have already elevated their workflow.
            </p>
          </motion.div>
        </div>

        {/* Payment Methods */}
        <section id="payment" className="relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Secure Payment Methods</h2>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-500 text-[10px] font-bold uppercase tracking-widest mb-4">
              Minimum deposit <DollarSign className="w-2.5 h-2.5 inline-block -mt-0.5" /> 20 USD
            </div>
            <p className="text-white/50">Choose your preferred cryptocurrency to complete your subscription.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <PaymentBox 
              crypto="Bitcoin" 
              logo={Bitcoin} 
              instruction="Please send exactly 0.00082 BTC to the unique wallet address displayed below."
              address="bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"
            />
            <PaymentBox 
              crypto="Ethereum" 
              logo={Gem} 
              instruction="Please send exactly 0.015 ETH to the unique wallet address displayed below."
              address="0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
            />
            <PaymentBox 
              crypto="Litecoin" 
              logo={CircleDollarSign} 
              instruction="Please send exactly 0.65 LTC to the unique wallet address displayed below."
              address="LQL9p7yS78Z6yZ6yZ6yZ6yZ6yZ6yZ6yZ6y"
            />
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-sky-500/5 border border-sky-500/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-sky-500/20 rounded-full flex items-center justify-center">
                <Lock className="w-5 h-5 text-sky-500" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Payment Verification</h4>
                <p className="text-xs text-white/40">Transactions are typically verified within 10-20 minutes.</p>
              </div>
            </div>
            <button className="text-xs font-bold uppercase tracking-widest text-sky-500 hover:underline">
              Need help with payment?
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-32 border-t border-white/5 py-12 px-6 md:px-12 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-sky-500" />
            <span className="text-sm font-bold tracking-tighter uppercase italic font-display">Lumina Premium</span>
          </div>
          
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>

          <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">
            © 2026 Lumina Digital Services. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
