
import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Search, ArrowRight, Check, ChevronRight, UploadCloud, 
  Globe, Star, Home, Disc, BarChart2, Settings, LogOut, ChevronLeft,
  Plus, Music, Trash2, Edit2, CreditCard, Lock
} from 'lucide-react';
import { Release, User, ViewState, UploadFormData, PLATFORMS_LIST, Track } from './types';
import { Button, Input, Select, Checkbox, Card, Badge, FileDropZone, ThemeToggle } from './components/ui';

// --- MOCK DATA ---
const MOCK_RELEASES: Release[] = [
  {
    id: '1',
    title: 'Neon Nights',
    artist: 'The Midnight Kids',
    type: 'Single',
    releaseDate: '2024-01-20',
    status: 'distributed',
    platforms: ['spotify', 'apple', 'deezer'],
    tracks: [],
    genre: 'Synthpop',
    coverArtUrl: 'https://picsum.photos/400/400?random=10',
    stats: { streams: 12400, revenue: 45.20 }
  },
  {
    id: '2',
    title: 'Deep Focus Vol. 1',
    artist: 'LoFi Beats',
    type: 'Album',
    releaseDate: '2024-02-14',
    status: 'processing',
    platforms: ['spotify', 'apple', 'youtube'],
    tracks: [],
    genre: 'Lo-Fi',
    coverArtUrl: 'https://picsum.photos/400/400?random=11',
    stats: { streams: 0, revenue: 0 }
  }
];

// --- APP COMPONENT ---

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [releases, setReleases] = useState<Release[]>(MOCK_RELEASES);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Dark Mode State
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode class to root div
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogin = (email: string) => {
    // Mock user login - set hasPaymentMethod to false to demonstrate flow
    setUser({ 
      email, 
      name: email.split('@')[0], 
      earnings: 1245.50,
      hasPaymentMethod: false 
    });
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
  };

  const handleUploadComplete = (newRelease: Release) => {
    setReleases([newRelease, ...releases]);
    setView('dashboard');
  };

  const handleUploadClick = () => {
    if (!user) {
      setView('login');
      return;
    }
    if (!user.hasPaymentMethod) {
      setView('billing');
      return;
    }
    setView('upload');
  };

  const handleBillingComplete = () => {
    if (user) {
      setUser({ ...user, hasPaymentMethod: true });
      setView('upload');
    }
  };

  // --- NAVBAR ---
  const Navbar = () => (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-[#000000]/80 backdrop-blur-md border-b border-[#D5D5D7] dark:border-[#38383A] h-[60px] flex items-center justify-between px-6 md:px-12 transition-all">
      {/* Left: Logo */}
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => user ? setView('dashboard') : setView('landing')}
      >
        <span className="text-[20px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">Distribilly</span>
      </div>

      {/* Center: Menu (Desktop) */}
      <div className="hidden md:flex items-center gap-8">
        {['Home', 'Pricing', 'Upload', 'Help'].map((item) => (
          <button 
            key={item} 
            onClick={() => {
              if (item === 'Upload') handleUploadClick();
              else if (item === 'Home') setView(user ? 'dashboard' : 'landing');
              else if (item === 'Pricing') setView('landing'); // Simplified for now
              else setView('landing');
            }}
            className="text-[15px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0071E3] dark:hover:text-[#0A84FF] transition-colors"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Right: Auth Buttons & Theme Toggle (Desktop) */}
      <div className="hidden md:flex items-center gap-4">
        <ThemeToggle isDark={darkMode} toggle={() => setDarkMode(!darkMode)} />
        
        {user ? (
          <div className="flex items-center gap-4">
             <span className="text-[#1D1D1F] dark:text-[#F5F5F7] text-sm font-medium">{user.name}</span>
             <Button variant="ghost" size="sm" onClick={handleLogout} className="text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7]">Log Out</Button>
          </div>
        ) : (
          <>
            <Button variant="outline" size="sm" onClick={() => setView('login')}>Login</Button>
            <Button variant="primary" size="sm" onClick={() => setView('signup')}>Sign Up</Button>
          </>
        )}
      </div>

      {/* Mobile Menu Toggle */}
      <div className="flex items-center gap-4 md:hidden">
        <ThemeToggle isDark={darkMode} toggle={() => setDarkMode(!darkMode)} />
        <button className="text-[#1D1D1F] dark:text-[#F5F5F7]" onClick={() => setMobileMenuOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Fullscreen Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-white dark:bg-[#000000] flex flex-col p-6 animate-fade-in">
          <div className="flex justify-between items-center mb-8">
            <span className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">Distribilly</span>
            <button onClick={() => setMobileMenuOpen(false)}><X className="w-6 h-6 text-[#1D1D1F] dark:text-[#F5F5F7]" /></button>
          </div>
          <div className="flex flex-col gap-6 text-xl font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
            <button onClick={() => { setView(user ? 'dashboard' : 'landing'); setMobileMenuOpen(false); }} className="text-left">Home</button>
            <button onClick={() => { setView('landing'); setMobileMenuOpen(false); }} className="text-left">Pricing</button>
            <button onClick={() => { 
              handleUploadClick(); 
              setMobileMenuOpen(false); 
            }} className="text-left">Upload</button>
            <button onClick={() => { setView('landing'); setMobileMenuOpen(false); }} className="text-left">Help</button>
          </div>
          <div className="mt-auto flex flex-col gap-4">
             {user ? (
               <Button onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>Log Out</Button>
             ) : (
               <>
                 <Button variant="outline" onClick={() => { setView('login'); setMobileMenuOpen(false); }}>Login</Button>
                 <Button onClick={() => { setView('signup'); setMobileMenuOpen(false); }}>Sign Up</Button>
               </>
             )}
          </div>
        </div>
      )}
    </nav>
  );

  return (
    <div className={`min-h-screen w-full bg-[#FFFFFF] dark:bg-[#000000] text-[#1D1D1F] dark:text-[#F5F5F7] flex flex-col font-sans transition-colors duration-300`}>
      <Navbar />

      <main className="flex-1 w-full mx-auto">
        {view === 'landing' && <LandingView onGetStarted={() => setView('signup')} onSeePricing={() => {}} />}
        {(view === 'login' || view === 'signup') && (
           <AuthView mode={view} onLogin={handleLogin} onSwitchMode={() => setView(view === 'login' ? 'signup' : 'login')} />
        )}
        
        {view === 'dashboard' && user && (
           <DashboardView 
             user={user} 
             releases={releases} 
             onNewRelease={handleUploadClick} 
             onLogout={handleLogout}
           />
        )}

        {view === 'billing' && user && (
          <BillingSetupView 
            onComplete={handleBillingComplete}
            onCancel={() => setView('dashboard')}
          />
        )}

        {view === 'upload' && (
           <UploadView 
             onCancel={() => setView('dashboard')} 
             onComplete={handleUploadComplete} 
           />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-[#000000] border-t border-[#D5D5D7] dark:border-[#38383A] py-16 px-6 md:px-12 transition-colors duration-300">
         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
               <h3 className="text-lg font-bold">Distribilly</h3>
               <p className="text-sm text-[#86868B] dark:text-[#98989D]">Music distribution for independent artists.</p>
            </div>
            <div>
               <h4 className="font-semibold mb-4 text-sm">Product</h4>
               <ul className="space-y-3 text-sm text-[#86868B] dark:text-[#98989D]">
                 <li className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] cursor-pointer" onClick={handleUploadClick}>Upload</li>
                 <li className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] cursor-pointer" onClick={() => setView('landing')}>Pricing</li>
                 <li className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] cursor-pointer" onClick={() => setView('landing')}>Features</li>
               </ul>
            </div>
            <div>
               <h4 className="font-semibold mb-4 text-sm">Support</h4>
               <ul className="space-y-3 text-sm text-[#86868B] dark:text-[#98989D]">
                 <li className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] cursor-pointer">Help Center</li>
                 <li className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] cursor-pointer">Contact Us</li>
                 <li className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] cursor-pointer">Blog</li>
               </ul>
            </div>
            <div>
               <h4 className="font-semibold mb-4 text-sm">Legal</h4>
               <ul className="space-y-3 text-sm text-[#86868B] dark:text-[#98989D]">
                 <li className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] cursor-pointer">Terms</li>
                 <li className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] cursor-pointer">Privacy</li>
                 <li className="hover:text-[#0071E3] dark:hover:text-[#0A84FF] cursor-pointer">DMCA</li>
               </ul>
            </div>
         </div>
         <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-[#F5F5F7] dark:border-[#1C1C1E] text-center text-xs text-[#A1A1A6] dark:text-[#636366]">
            <p>© 2025 Distribilly. All rights reserved.</p>
         </div>
      </footer>
    </div>
  );
}

// --- LANDING VIEW ---

const LandingView = ({ onGetStarted, onSeePricing }: { onGetStarted: () => void, onSeePricing: () => void }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div className="min-h-[80vh] flex flex-col justify-center items-center text-center px-6 py-20 bg-white dark:bg-[#000000]">
        <h1 className="text-5xl md:text-[64px] font-bold leading-tight mb-6 max-w-4xl tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
          Distribute Your Music Everywhere
        </h1>
        <h2 className="text-xl md:text-[24px] font-normal text-[#86868B] dark:text-[#98989D] mb-12 max-w-2xl leading-relaxed">
          Upload once. Get on 150+ stores. Keep 100% of your earnings.
        </h2>
        
        <div className="flex flex-col md:flex-row gap-4 mb-16">
           <Button size="lg" onClick={onGetStarted} className="min-w-[180px]">
             Start Free Month
           </Button>
           <Button variant="outline" size="lg" onClick={onSeePricing} className="min-w-[180px]">
             View Pricing
           </Button>
        </div>

        <p className="text-sm text-[#86868B] dark:text-[#98989D]">Join 1M+ independent artists</p>
      </div>

      {/* Features */}
      <section className="bg-[#F5F5F7] dark:bg-[#1C1C1E] py-24 px-6 md:px-12">
         <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-[40px] font-semibold text-center mb-16 tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">Why Choose Distribilly</h2>
            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { icon: UploadCloud, title: 'Simple Upload', text: 'Drag and drop your music. Fill in the details. Done in minutes.' },
                 { icon: Globe, title: 'On Every Store', text: 'Spotify, Apple Music, TikTok, YouTube, Amazon, Pandora, and 140+ more.' },
                 { icon: Star, title: 'You Keep It All', text: '100% of your royalties. No commissions. No hidden fees. Ever.' }
               ].map((f, i) => (
                  <Card key={i} className="text-center hover:shadow-lg transition-shadow border-none shadow-sm">
                     <div className="w-12 h-12 mx-auto mb-6 text-[#0071E3] dark:text-[#0A84FF]">
                        <f.icon className="w-full h-full" strokeWidth={1.5} />
                     </div>
                     <h3 className="text-xl font-semibold mb-3 text-[#1D1D1F] dark:text-[#F5F5F7]">{f.title}</h3>
                     <p className="text-[#86868B] dark:text-[#98989D] leading-relaxed">{f.text}</p>
                  </Card>
               ))}
            </div>
         </div>
      </section>

      {/* How It Works */}
      <section className="bg-white dark:bg-[#000000] py-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
           <h2 className="text-3xl md:text-[40px] font-semibold text-center mb-20 tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">Three Steps to Success</h2>
           
           <div className="grid md:grid-cols-3 gap-12 relative">
              {[
                { step: 1, title: 'Upload Your Music', text: 'Add your cover, upload audio, enter metadata.' },
                { step: 2, title: 'Choose Platforms', text: 'Pick which stores you want. Or select all.' },
                { step: 3, title: 'Get Paid', text: 'Go live. Track earnings. Get paid 100%.' }
              ].map((s, i) => (
                <div key={i} className="flex flex-col items-center text-center relative z-10 group">
                   <div className="w-16 h-16 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                     {s.step}
                   </div>
                   <h3 className="text-xl font-semibold mb-3 text-[#1D1D1F] dark:text-[#F5F5F7]">{s.title}</h3>
                   <p className="text-[#86868B] dark:text-[#98989D] text-sm leading-relaxed max-w-[200px]">{s.text}</p>
                </div>
              ))}
              
              {/* Connector Lines */}
              <div className="hidden md:block absolute top-8 left-[20%] right-[20%] h-0.5 bg-[#F5F5F7] dark:bg-[#1C1C1E] z-0">
                 <div className="w-full h-full bg-gradient-to-r from-transparent via-[#D5D5D7] dark:via-[#38383A] to-transparent opacity-50"></div>
              </div>
           </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-[#F5F5F7] dark:bg-[#1C1C1E] py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
           <div className="mb-16">
              <h2 className="text-3xl md:text-[40px] font-semibold mb-4 tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">One Simple Plan</h2>
              <p className="text-lg text-[#86868B] dark:text-[#98989D]">Everything you need to succeed.</p>
           </div>
           
           <div className="flex justify-center">
              {/* Single Pricing Card */}
              <Card className="flex flex-col w-full max-w-lg border-2 border-[#0071E3] dark:border-[#0A84FF] relative shadow-lg">
                 <div className="absolute top-4 right-4 bg-[#0071E3] dark:bg-[#0A84FF] text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                    1 Month Free
                 </div>
                 <div className="mb-6 p-6 pb-0">
                    <h3 className="text-2xl font-bold mb-2 text-[#1D1D1F] dark:text-[#F5F5F7]">Unlimited Access</h3>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">$9.99</span>
                      <span className="text-[#86868B] dark:text-[#98989D]">/year</span>
                    </div>
                    <p className="text-[#0071E3] dark:text-[#0A84FF] text-sm mt-2 font-medium">First month is on us.</p>
                 </div>
                 <div className="px-8 pb-8 flex-1">
                   <ul className="space-y-4 mb-8 text-left">
                     {['Unlimited uploads', '150+ stores', 'Keep 100% earnings', 'Advanced Stats', 'Priority Support', 'Daily Trend Reports'].map(i => (
                       <li key={i} className="flex items-center gap-3 text-[#1D1D1F] dark:text-[#F5F5F7] text-sm">
                          <div className="w-5 h-5 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] flex items-center justify-center text-white flex-shrink-0"><Check className="w-3 h-3" /></div>
                          {i}
                       </li>
                     ))}
                   </ul>
                   <Button variant="primary" className="w-full" onClick={onGetStarted}>Start Your Free Month</Button>
                   <p className="text-xs text-[#86868B] dark:text-[#98989D] mt-4">Cancel anytime.</p>
                 </div>
              </Card>
           </div>
        </div>
      </section>
    </div>
  );
};

// --- AUTH VIEW ---

const AuthView = ({ mode, onLogin, onSwitchMode }: { mode: 'login' | 'signup', onLogin: (email: string) => void, onSwitchMode: () => void }) => {
  return (
    <div className="min-h-[calc(100vh-60px)] flex flex-col items-center justify-center px-4 py-12 bg-white dark:bg-[#000000] animate-fade-in">
       <div className="w-full max-w-[400px]">
          <div className="text-center mb-10">
             <span className="text-3xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">Distribilly</span>
          </div>

          <div className="mb-8 text-center">
             <h1 className="text-2xl font-bold mb-2 text-[#1D1D1F] dark:text-[#F5F5F7]">{mode === 'login' ? 'Sign In' : 'Create Account'}</h1>
             <p className="text-sm text-[#86868B] dark:text-[#98989D]">
               {mode === 'login' ? 'Welcome back to your dashboard.' : 'Start your 1-month free trial today.'}
             </p>
          </div>

          <div className="space-y-5">
             {mode === 'signup' && (
               <Input label="Artist Name" placeholder="Your stage name" />
             )}
             
             <Input label="Email" type="email" placeholder="you@example.com" />
             
             <div>
                <Input label={mode === 'signup' ? "Create Password" : "Password"} type="password" placeholder="••••••••" />
                {mode === 'login' && (
                  <div className="flex justify-end mt-2">
                     <button className="text-xs text-[#0071E3] dark:text-[#0A84FF] hover:underline font-medium">Forgot password?</button>
                  </div>
                )}
             </div>

             {mode === 'signup' && (
               <>
                 <Input label="Confirm Password" type="password" placeholder="••••••••" />
                 <Checkbox checked={false} onChange={() => {}} label={<span className="text-sm text-[#86868B] dark:text-[#98989D]">I agree to <span className="text-[#0071E3] dark:text-[#0A84FF]">Terms</span></span>} />
               </>
             )}

             <Button 
               className="w-full" 
               size="lg"
               onClick={() => onLogin('user@example.com')}
             >
               {mode === 'login' ? 'Sign In' : 'Create Account'}
             </Button>

             <div className="relative py-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#F5F5F7] dark:border-[#1C1C1E]"></div></div>
                <div className="relative flex justify-center"><span className="px-4 bg-white dark:bg-[#000000] text-sm text-[#A1A1A6] dark:text-[#636366]">or</span></div>
             </div>

             <div className="space-y-3">
                <Button variant="outline" className="w-full justify-center text-sm font-normal">Continue with Spotify</Button>
                <Button variant="outline" className="w-full justify-center text-sm font-normal">Continue with Google</Button>
             </div>

             <div className="text-center pt-6">
                <button onClick={onSwitchMode} className="text-sm text-[#1D1D1F] dark:text-[#F5F5F7]">
                   {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                   <span className="text-[#0071E3] dark:text-[#0A84FF] font-medium">{mode === 'login' ? 'Sign Up' : 'Sign In'}</span>
                </button>
             </div>
          </div>
       </div>
    </div>
  );
};

// --- BILLING VIEW ---

const BillingSetupView = ({ onComplete, onCancel }: { onComplete: () => void, onCancel: () => void }) => {
  return (
    <div className="min-h-[calc(100vh-60px)] flex flex-col items-center justify-center px-4 py-12 bg-[#F5F5F7] dark:bg-[#000000] animate-fade-in">
      <div className="w-full max-w-[500px] space-y-6">
        <Button variant="ghost" onClick={onCancel} className="mb-2 text-[#86868B] dark:text-[#98989D]">
          <ChevronLeft className="w-4 h-4 mr-2" /> Back to Dashboard
        </Button>
        
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">Start Your Free Trial</h1>
          <p className="text-[#86868B] dark:text-[#98989D]">Enter your payment details to enable uploading. You won't be charged until your trial ends.</p>
        </div>

        <Card className="p-8 shadow-lg">
          <div className="flex items-center justify-between mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/50">
            <div>
              <p className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Unlimited Annual Plan</p>
              <p className="text-xs text-[#86868B] dark:text-[#98989D]">1 Month Free • Then $9.99/year</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">$0.00</p>
              <p className="text-xs text-[#86868B] dark:text-[#98989D]">Due today</p>
            </div>
          </div>

          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onComplete(); }}>
            <Input label="Cardholder Name" placeholder="John Doe" required />
            
            <div>
              <Input 
                label="Card Number" 
                placeholder="0000 0000 0000 0000" 
                required 
                // icon={<CreditCard className="w-4 h-4" />} // Assuming Input could take icon, simplifies here
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input label="Expiry Date" placeholder="MM/YY" required />
              <Input label="CVC" placeholder="123" required />
            </div>

            <Input label="Billing Zip Code" placeholder="12345" required />

            <div className="pt-4">
              <Button type="submit" className="w-full" size="lg">
                <Lock className="w-4 h-4 mr-2" /> Start Trial & Enable Uploads
              </Button>
            </div>
            
            <p className="text-xs text-center text-[#86868B] dark:text-[#98989D] mt-4">
              By continuing, you authorize Distribilly to charge $9.99/year after your 1-month trial ends. Cancel anytime in Settings.
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
};

// --- DASHBOARD VIEW ---

const DashboardView = ({ user, releases, onNewRelease, onLogout }: { user: User, releases: Release[], onNewRelease: () => void, onLogout: () => void }) => {
  return (
    <div className="flex min-h-[calc(100vh-60px)] bg-[#F5F5F7] dark:bg-[#000000]">
       {/* Sidebar (Desktop) */}
       <aside className="hidden lg:flex flex-col w-[240px] bg-white dark:bg-[#1C1C1E] border-r border-[#D5D5D7] dark:border-[#38383A] p-6 h-[calc(100vh-60px)] sticky top-[60px]">
          <div className="space-y-1 flex-1">
            {[
              { name: 'Dashboard', icon: Home, active: true },
              { name: 'Upload New', icon: UploadCloud, action: onNewRelease },
              { name: 'Releases', icon: Disc },
              { name: 'Statistics', icon: BarChart2 },
              { name: 'Settings', icon: Settings },
            ].map((item) => (
               <button 
                 key={item.name} 
                 onClick={item.action}
                 className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] font-medium transition-colors ${item.active ? 'bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#0071E3] dark:text-[#0A84FF]' : 'text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-[#F5F5F7] dark:hover:bg-[#2C2C2E]'}`}
               >
                  <item.icon className={`w-4 h-4 ${item.active ? 'text-[#0071E3] dark:text-[#0A84FF]' : 'text-[#86868B] dark:text-[#98989D]'}`} />
                  {item.name}
               </button>
            ))}
          </div>
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] font-medium text-[#86868B] dark:text-[#98989D] hover:bg-[#F5F5F7] dark:hover:bg-[#2C2C2E] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] transition-colors"
          >
             <LogOut className="w-4 h-4" />
             Log Out
          </button>
       </aside>

       {/* Main Content */}
       <div className="flex-1 p-6 md:p-12 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">Hello, {user.name}</h1>
                <p className="text-sm text-[#86868B] dark:text-[#98989D]">Here's what's happening with your music.</p>
              </div>
              {!user.hasPaymentMethod && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex items-center gap-4 max-w-md">
                   <div className="flex-1">
                      <p className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Trial not active</p>
                      <p className="text-xs text-[#86868B] dark:text-[#98989D]">Start your 1-month free trial to begin uploading.</p>
                   </div>
                   <Button size="sm" onClick={onNewRelease}>Activate</Button>
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
               {[
                 { label: 'Total Streams', value: '45.2K' },
                 { label: 'Estimated Earnings', value: '$1,245' },
                 { label: 'Active Releases', value: '12' },
               ].map((stat, i) => (
                 <Card key={i} className="p-6">
                    <p className="text-sm font-medium text-[#86868B] dark:text-[#98989D] mb-2">{stat.label}</p>
                    <p className="text-3xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">{stat.value}</p>
                 </Card>
               ))}
            </div>

            {/* Releases Section */}
            <div>
               <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">Your Releases</h2>
                  <Button variant="ghost" size="sm" className="text-[#0071E3] dark:text-[#0A84FF]">View All</Button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {releases.map((release) => (
                     <Card key={release.id} className="group cursor-pointer hover:shadow-md transition-all">
                        <div className="flex items-start gap-4">
                           <div className="w-20 h-20 rounded-lg bg-[#F5F5F7] dark:bg-[#2C2C2E] overflow-hidden shadow-sm flex-shrink-0">
                              <img src={release.coverArtUrl} alt={release.title} className="w-full h-full object-cover" />
                           </div>
                           <div className="flex-1 min-w-0 py-1">
                              <h3 className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate text-base mb-1">{release.title}</h3>
                              <p className="text-sm text-[#86868B] dark:text-[#98989D] truncate mb-2">{release.artist}</p>
                              <Badge color={release.status === 'distributed' ? 'green' : release.status === 'processing' ? 'gray' : 'blue'}>
                                 {release.status === 'distributed' ? 'Live' : release.status === 'processing' ? 'Processing' : 'Scheduled'}
                              </Badge>
                           </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-[#F5F5F7] dark:border-[#2C2C2E] flex justify-between items-center">
                           <span className="text-xs font-medium text-[#86868B] dark:text-[#98989D]">Released {release.releaseDate}</span>
                           <span className="text-xs font-semibold text-[#0071E3] dark:text-[#0A84FF] group-hover:underline">Manage</span>
                        </div>
                     </Card>
                  ))}
               </div>
            </div>
          </div>
       </div>
    </div>
  );
};

// --- UPLOAD VIEW (WIZARD) ---

const UploadView = ({ onCancel, onComplete }: { onCancel: () => void, onComplete: (r: Release) => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UploadFormData>({
    type: 'Single',
    title: '',
    artist: '',
    featuredArtists: [],
    genre: '',
    language: 'English',
    releaseDate: new Date().toISOString().split('T')[0],
    description: '',
    coverArt: null,
    isExplicit: false,
    tracks: [{ id: '1', title: '', artist: '', songwriters: [], audioFile: null }],
    selectedPlatforms: PLATFORMS_LIST.reduce((acc, p) => ({ ...acc, [p.id]: true }), {}),
    addOns: { lyrics: false, canvas: false, mastering: false, pitching: false }
  });

  const [expandedTrackId, setExpandedTrackId] = useState<string | null>('1');

  const updateField = (field: keyof UploadFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateTrack = (id: string, field: keyof Track, value: any) => {
     setFormData(prev => ({
        ...prev,
        tracks: prev.tracks.map(t => t.id === id ? { ...t, [field]: value } : t)
     }));
  };

  const addTrack = () => {
    const newId = (formData.tracks.length + 1).toString();
    setFormData(prev => ({
       ...prev,
       tracks: [...prev.tracks, { id: newId, title: '', artist: prev.artist, songwriters: [], audioFile: null }]
    }));
    setExpandedTrackId(newId);
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  // --- WIZARD STEPS ---

  return (
    <div className="min-h-screen bg-[#FFFFFF] dark:bg-[#000000] flex flex-col transition-colors duration-300">
       {/* Header */}
       <div className="bg-white dark:bg-[#1C1C1E] border-b border-[#D5D5D7] dark:border-[#38383A] py-6 px-6 md:px-12 sticky top-0 z-40">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
             <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" onClick={onCancel} className="hidden md:flex">
                   <ChevronLeft className="w-5 h-5 mr-1" /> Back
                </Button>
                <h1 className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">Upload Release</h1>
             </div>
             
             {/* Progress Steps */}
             <div className="flex items-center gap-2 md:gap-4">
                {[1, 2, 3, 4].map(s => (
                   <div key={s} className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step === s ? 'bg-[#0071E3] dark:bg-[#0A84FF] text-white' : step > s ? 'bg-[#E1F0FF] dark:bg-[#0A84FF]/20 text-[#0071E3] dark:text-[#0A84FF]' : 'bg-[#F5F5F7] dark:bg-[#2C2C2E] text-[#86868B] dark:text-[#98989D]'}`}>
                         {step > s ? <Check className="w-4 h-4" /> : s}
                      </div>
                      {s < 4 && <div className={`w-4 md:w-8 h-0.5 mx-1 md:mx-2 ${step > s ? 'bg-[#0071E3] dark:bg-[#0A84FF]' : 'bg-[#F5F5F7] dark:bg-[#2C2C2E]'}`} />}
                   </div>
                ))}
             </div>
          </div>
       </div>

       <div className="flex-1 overflow-y-auto py-10 px-6">
          <div className="max-w-2xl mx-auto animate-fade-in">
             
             {/* STEP 1: DETAILS */}
             {step === 1 && (
                <div className="space-y-8">
                   <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">Release Details</h2>
                      <p className="text-[#86868B] dark:text-[#98989D] mt-2">Let's start with the basics.</p>
                   </div>

                   <Card className="space-y-6">
                      <div>
                         <label className="block text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">Release Type</label>
                         <div className="flex gap-4">
                            {['Single', 'EP', 'Album'].map(type => (
                               <div 
                                 key={type}
                                 onClick={() => updateField('type', type)}
                                 className={`flex-1 py-3 px-4 rounded-lg border text-center font-medium cursor-pointer transition-all ${formData.type === type ? 'border-[#0071E3] dark:border-[#0A84FF] bg-[#0071E3]/5 dark:bg-[#0A84FF]/10 text-[#0071E3] dark:text-[#0A84FF]' : 'border-[#D5D5D7] dark:border-[#38383A] text-[#86868B] dark:text-[#98989D] hover:border-[#A1A1A6] dark:hover:border-[#636366]'}`}
                               >
                                  {type}
                               </div>
                            ))}
                         </div>
                      </div>

                      <div className="space-y-5">
                         <Input 
                           label="Artist Name" 
                           placeholder="Your artist name" 
                           value={formData.artist} 
                           onChange={e => {
                              updateField('artist', e.target.value);
                              setFormData(prev => ({ ...prev, tracks: prev.tracks.map(t => ({...t, artist: e.target.value})) }));
                           }}
                         />
                         <Input 
                           label="Release Title" 
                           placeholder="Album or single title" 
                           value={formData.title} 
                           onChange={e => updateField('title', e.target.value)} 
                         />
                      </div>

                      <div>
                         <label className="block text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">Cover Art</label>
                         <FileDropZone 
                           accept="image/*"
                           label="Drag cover art here"
                           subLabel="3000x3000px JPG/PNG"
                           file={formData.coverArt}
                           onFileSelect={f => updateField('coverArt', f)}
                         />
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                         <Input 
                           label="Release Date" 
                           type="date" 
                           value={formData.releaseDate} 
                           onChange={e => updateField('releaseDate', e.target.value)} 
                         />
                         <Select label="Genre" value={formData.genre} onChange={e => updateField('genre', e.target.value)}>
                            <option value="">Select genre...</option>
                            <option value="Pop">Pop</option>
                            <option value="Hip-Hop">Hip-Hop</option>
                            <option value="Rock">Rock</option>
                            <option value="Electronic">Electronic</option>
                         </Select>
                      </div>

                      <Checkbox 
                        checked={formData.isExplicit} 
                        onChange={c => updateField('isExplicit', c)} 
                        label="Contains explicit content?" 
                      />
                   </Card>
                </div>
             )}

             {/* STEP 2: TRACKS */}
             {step === 2 && (
                <div className="space-y-8">
                   <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">Your Tracks</h2>
                      <p className="text-[#86868B] dark:text-[#98989D] mt-2">Upload audio and add metadata for each track.</p>
                   </div>

                   <Card className="space-y-4">
                      {formData.tracks.map((track, index) => (
                         <div key={track.id} className="border border-[#D5D5D7] dark:border-[#38383A] rounded-xl overflow-hidden">
                            <div 
                              className="flex items-center justify-between p-4 bg-[#F5F5F7]/50 dark:bg-[#2C2C2E]/50 cursor-pointer hover:bg-[#F5F5F7] dark:hover:bg-[#2C2C2E]"
                              onClick={() => setExpandedTrackId(expandedTrackId === track.id ? null : track.id)}
                            >
                               <div className="flex items-center gap-3">
                                  <div className="w-6 h-6 rounded-full bg-[#0071E3] dark:bg-[#0A84FF] text-white flex items-center justify-center text-xs font-bold">{index + 1}</div>
                                  <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">{track.title || 'Untitled Track'}</span>
                               </div>
                               <ChevronRight className={`w-5 h-5 text-[#86868B] dark:text-[#98989D] transition-transform ${expandedTrackId === track.id ? 'rotate-90' : ''}`} />
                            </div>
                            
                            {expandedTrackId === track.id && (
                               <div className="p-6 border-t border-[#D5D5D7] dark:border-[#38383A] space-y-6 bg-white dark:bg-[#1C1C1E] animate-fade-in">
                                  
                                  {/* Audio File Upload */}
                                  <div>
                                    <label className="block text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">Audio File</label>
                                    <FileDropZone 
                                      accept="audio/*"
                                      label="Upload Audio File"
                                      subLabel="WAV, MP3, FLAC (Max 200MB)"
                                      icon={Music}
                                      file={track.audioFile}
                                      onFileSelect={(f) => updateTrack(track.id, 'audioFile', f)}
                                    />
                                  </div>

                                  <div className="border-t border-[#F5F5F7] dark:border-[#2C2C2E] my-4"></div>

                                  <Input 
                                    label="Song Title" 
                                    placeholder="Enter title"
                                    value={track.title}
                                    onChange={e => updateTrack(track.id, 'title', e.target.value)}
                                  />
                                  <div className="grid grid-cols-2 gap-5">
                                     <Input 
                                       label="Artist" 
                                       value={track.artist}
                                       onChange={e => updateTrack(track.id, 'artist', e.target.value)}
                                     />
                                     <Input 
                                       label="Preview Time" 
                                       placeholder="0:00"
                                       subLabel="Required if > 1:16"
                                       value={track.previewStartTime || ''}
                                       onChange={e => updateTrack(track.id, 'previewStartTime', e.target.value)}
                                     />
                                  </div>
                               </div>
                            )}
                         </div>
                      ))}
                      
                      {formData.type !== 'Single' && (
                         <Button variant="outline" className="w-full border-dashed" onClick={addTrack} icon={<Plus className="w-4 h-4" />}>
                            Add Another Track
                         </Button>
                      )}
                   </Card>
                </div>
             )}

             {/* STEP 3: PLATFORMS */}
             {step === 3 && (
                <div className="space-y-8">
                   <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">Select Stores</h2>
                      <p className="text-[#86868B] dark:text-[#98989D] mt-2">Where do you want your music distributed?</p>
                   </div>

                   <Card>
                      <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#F5F5F7] dark:border-[#2C2C2E]">
                         <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Stores</span>
                         <button 
                           className="text-sm text-[#0071E3] dark:text-[#0A84FF] font-medium hover:underline"
                           onClick={() => updateField('selectedPlatforms', PLATFORMS_LIST.reduce((acc, p) => ({ ...acc, [p.id]: true }), {}))}
                         >
                           Select All
                         </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         {PLATFORMS_LIST.map(platform => (
                            <label 
                              key={platform.id}
                              className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${formData.selectedPlatforms[platform.id] ? 'border-[#0071E3] dark:border-[#0A84FF] bg-[#0071E3]/5 dark:bg-[#0A84FF]/10' : 'border-[#D5D5D7] dark:border-[#38383A] hover:border-[#A1A1A6] dark:hover:border-[#636366]'}`}
                            >
                               <Checkbox 
                                 checked={!!formData.selectedPlatforms[platform.id]} 
                                 onChange={c => updateField('selectedPlatforms', { ...formData.selectedPlatforms, [platform.id]: c })}
                               />
                               <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">{platform.name}</span>
                            </label>
                         ))}
                      </div>
                   </Card>
                </div>
             )}

             {/* STEP 4: REVIEW */}
             {step === 4 && (
                <div className="space-y-8">
                   <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">Review Release</h2>
                      <p className="text-[#86868B] dark:text-[#98989D] mt-2">Double check everything before submitting.</p>
                   </div>

                   <Card className="space-y-6">
                      <div className="flex items-start gap-6 pb-6 border-b border-[#F5F5F7] dark:border-[#2C2C2E]">
                         <div className="w-32 h-32 rounded-lg bg-[#F5F5F7] dark:bg-[#2C2C2E] flex-shrink-0 border border-[#D5D5D7] dark:border-[#38383A]">
                            {formData.coverArt && (
                               <img 
                                 src={URL.createObjectURL(formData.coverArt)} 
                                 className="w-full h-full object-cover rounded-lg" 
                               />
                            )}
                         </div>
                         <div className="flex-1">
                            <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">{formData.title || 'Untitled'}</h3>
                            <p className="text-[#86868B] dark:text-[#98989D]">{formData.artist || 'Unknown Artist'}</p>
                            <div className="flex gap-2 mt-3">
                               <Badge color="blue">{formData.type}</Badge>
                               <Badge color="gray">{formData.genre}</Badge>
                            </div>
                            <p className="text-sm text-[#86868B] dark:text-[#98989D] mt-3">Releasing: {formData.releaseDate}</p>
                         </div>
                         <Button variant="ghost" size="sm" onClick={() => setStep(1)}><Edit2 className="w-4 h-4" /></Button>
                      </div>

                      <div className="flex justify-between items-center pb-6 border-b border-[#F5F5F7] dark:border-[#2C2C2E]">
                         <div>
                            <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] block">{formData.tracks.length} Tracks</span>
                            <span className="text-sm text-[#86868B] dark:text-[#98989D]">{formData.tracks.map(t => t.title).join(', ')}</span>
                         </div>
                         <Button variant="ghost" size="sm" onClick={() => setStep(2)}><Edit2 className="w-4 h-4" /></Button>
                      </div>

                      <div className="flex justify-between items-center">
                         <div>
                            <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] block">{Object.values(formData.selectedPlatforms).filter(Boolean).length} Stores</span>
                            <span className="text-sm text-[#86868B] dark:text-[#98989D]">Spotify, Apple Music, and more...</span>
                         </div>
                         <Button variant="ghost" size="sm" onClick={() => setStep(3)}><Edit2 className="w-4 h-4" /></Button>
                      </div>
                   </Card>
                </div>
             )}

             {/* Navigation Actions */}
             <div className="mt-10 flex justify-between items-center">
                {step > 1 ? (
                   <Button variant="outline" onClick={prevStep}>Back</Button>
                ) : (
                   <Button variant="ghost" onClick={onCancel} className="text-[#86868B] dark:text-[#98989D]">Cancel</Button>
                )}
                
                {step < 4 ? (
                   <Button variant="primary" onClick={nextStep} className="px-8">
                      Next Step <ArrowRight className="w-4 h-4 ml-2" />
                   </Button>
                ) : (
                   <Button variant="primary" onClick={() => onComplete({
                      id: Date.now().toString(),
                      title: formData.title,
                      artist: formData.artist,
                      type: formData.type,
                      releaseDate: formData.releaseDate,
                      status: 'processing',
                      platforms: Object.entries(formData.selectedPlatforms).filter(([_,v]) => v).map(([k]) => k),
                      genre: formData.genre,
                      tracks: formData.tracks,
                      coverArtUrl: formData.coverArt ? URL.createObjectURL(formData.coverArt) : undefined,
                      stats: { streams: 0, revenue: 0 }
                   })} className="px-8">
                      Submit Release
                   </Button>
                )}
             </div>

          </div>
       </div>
    </div>
  );
};
