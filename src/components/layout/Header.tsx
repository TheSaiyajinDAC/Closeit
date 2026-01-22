import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useWallet } from '@/hooks/useWallet';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { ChevronDown, Menu, X } from 'lucide-react';
import { LanguageSelector } from '@/components/LanguageSelector';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getActiveChains } from '@/lib/chains';

export function Header() {
  const location = useLocation();
  const { isConnected, address, chain, connect, disconnect, switchChain, formatAddress } = useWallet();
  const { t } = useI18n();
  const activeChains = getActiveChains();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/ritual', label: t('nav.ritual') },
    { path: '/quest', label: t('nav.quest') },
    { path: '/leaderboard', label: t('nav.leaderboard') },
    { path: '/mint', label: t('nav.mint') },
    { path: '/burn', label: t('nav.burn') },
    { path: '/cofounder', label: t('nav.cofounder') },
    { path: '/treasury', label: t('nav.treasury') },
    { path: '/profile', label: t('nav.profile') },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/50"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 sm:gap-3">
              <span className="text-xl sm:text-2xl">🚪</span>
              <div className="flex flex-col">
                <span className="font-display text-xs sm:text-sm tracking-wider text-primary">PRIMUM TEMPUS</span>
                <span className="text-[8px] sm:text-[10px] text-muted-foreground tracking-widest hidden sm:block">CLOSE THE DOOR</span>
              </div>
            </Link>

            {/* Desktop Navigation - Dropdown Menu */}
            <nav className="hidden md:flex items-center gap-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2 font-display tracking-wider">
                    <span>Navigation</span>
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center" className="bg-card border-border w-48">
                  {navLinks.map(({ path, label }) => (
                    <DropdownMenuItem key={path} asChild>
                      <Link
                        to={path}
                        className={cn(
                          'w-full cursor-pointer font-body',
                          location.pathname === path && 'text-primary bg-primary/10'
                        )}
                      >
                        {label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>

            {/* Wallet Connection, Language & Mobile Menu Toggle */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Selector */}
              <LanguageSelector />

              {isConnected && chain && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 chain-badge px-2 sm:px-3">
                      <span>{chain.icon}</span>
                      <span className="hidden sm:inline">{chain.shortName}</span>
                      <ChevronDown className="w-3 h-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-card border-border">
                    {activeChains.map((c) => (
                      <DropdownMenuItem
                        key={c.id}
                        onClick={() => switchChain(c.id)}
                        className={cn(
                          'gap-2 cursor-pointer',
                          c.id === chain.id && 'bg-primary/10 text-primary'
                        )}
                      >
                        <span>{c.icon}</span>
                        <span>{c.name}</span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {isConnected ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="font-mono text-xs px-2 sm:px-3">
                      {formatAddress(address)}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-card border-border">
                    <DropdownMenuItem asChild>
                      <Link to="/profile">{t('nav.profile')}</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={disconnect} className="text-destructive">
                      {t('common.disconnect')}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" className="font-display tracking-wider text-xs sm:text-sm px-2 sm:px-4">
                      <span className="hidden sm:inline">{t('common.connect_wallet')}</span>
                      <span className="sm:hidden">Connect</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-card border-border w-64">
                    <div className="p-2 text-xs text-muted-foreground border-b border-border mb-2">
                      Select a chain to connect
                    </div>
                    {activeChains.map((c) => (
                      <DropdownMenuItem
                        key={c.id}
                        onClick={() => connect(c.id)}
                        className="gap-2 cursor-pointer"
                      >
                        <span>{c.icon}</span>
                        <span>{c.name}</span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-14 bottom-0 w-64 bg-card border-l border-border/50 p-6"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map(({ path, label }) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'px-4 py-3 font-display text-sm tracking-wider transition-colors border border-transparent',
                      location.pathname === path
                        ? 'text-primary bg-primary/10 border-primary/30'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/20'
                    )}
                  >
                    {label}
                  </Link>
                ))}
              </div>

              {/* Mobile Decorative Element */}
              <div className="mt-8 pt-8 border-t border-border/30 text-center">
                <p className="font-script text-xs italic text-muted-foreground">
                  "The door awaits..."
                </p>
                <span className="text-2xl mt-2 block">🚪</span>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


                  <DropdownMenuTrigger asChild>

                    <Button variant="outline" size="sm" className="font-mono text-xs px-2 sm:px-3">

                      {formatAddress(address)}

                    </Button>

                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="bg-card border-border">

                    <DropdownMenuItem asChild>

                      <Link to="/profile">{t('nav.profile')}</Link>

                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={disconnect} className="text-destructive">

                      {t('common.disconnect')}

                    </DropdownMenuItem>

                  </DropdownMenuContent>

                </DropdownMenu>

              ) : (

                <DropdownMenu>

                  <DropdownMenuTrigger asChild>

                    <Button size="sm" className="font-display tracking-wider text-xs sm:text-sm px-2 sm:px-4">

                      <span className="hidden sm:inline">{t('common.connect_wallet')}</span>

                      <span className="sm:hidden">Connect</span>

                    </Button>

                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="bg-card border-border w-64">

                    <div className="p-2 text-xs text-muted-foreground border-b border-border mb-2">

                      Select a chain to connect

                    </div>

                    {activeChains.map((c) => (

                      <DropdownMenuItem

                        key={c.id}

                        onClick={() => connect(c.id)}

                        className="gap-2 cursor-pointer"

                      >

                        <span>{c.icon}</span>

                        <span>{c.name}</span>

                      </DropdownMenuItem>

                    ))}

                  </DropdownMenuContent>

                </DropdownMenu>

              )}



              {/* Mobile Menu Toggle */}

              <Button

                variant="ghost"

                size="sm"

                className="md:hidden p-2"

                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}

              >

                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}

              </Button>

            </div>

          </div>

        </div>

      </motion.header>



      {/* Mobile Menu Overlay */}

      <AnimatePresence>

        {mobileMenuOpen && (

          <motion.div

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            exit={{ opacity: 0 }}

            className="fixed inset-0 z-40 md:hidden"

          >

            {/* Backdrop */}

            <motion.div

              initial={{ opacity: 0 }}

              animate={{ opacity: 1 }}

              exit={{ opacity: 0 }}

              className="absolute inset-0 bg-background/80 backdrop-blur-sm"

              onClick={() => setMobileMenuOpen(false)}

            />

            

            {/* Menu Panel */}

            <motion.nav

              initial={{ x: '100%' }}

              animate={{ x: 0 }}

              exit={{ x: '100%' }}

              transition={{ type: 'spring', damping: 25, stiffness: 200 }}

              className="absolute right-0 top-14 bottom-0 w-64 bg-card border-l border-border/50 p-6"

            >

              <div className="flex flex-col gap-2">

                {navLinks.map(({ path, label }) => (

                  <Link

                    key={path}

                    to={path}

                    onClick={() => setMobileMenuOpen(false)}

                    className={cn(

                      'px-4 py-3 font-display text-sm tracking-wider transition-colors border border-transparent',

                      location.pathname === path

                        ? 'text-primary bg-primary/10 border-primary/30'

                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/20'

                    )}

                  >

                    {label}

                  </Link>

                ))}

              </div>



              {/* Mobile Decorative Element */}

              <div className="mt-8 pt-8 border-t border-border/30 text-center">

                <p className="font-script text-xs italic text-muted-foreground">

                  "The door awaits..."

                </p>

                <span className="text-2xl mt-2 block">🚪</span>

              </div>

            </motion.nav>

          </motion.div>

        )}

      </AnimatePresence>

    </>

  );

}


