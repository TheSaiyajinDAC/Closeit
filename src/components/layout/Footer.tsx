import { Link } from 'react-router-dom';
import { getActiveChains } from '@/lib/chains';

export function Footer() {
  const activeChains = getActiveChains();

  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🚪</span>
              <div className="flex flex-col">
                <span className="font-display text-lg tracking-wider text-primary">PRIMUM TEMPUS</span>
                <span className="text-xs text-muted-foreground tracking-widest">CLOSE THE DOOR</span>
              </div>
            </div>
            <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-md">
              A ceremonial ritual economy built across eleven chains. Commit to the three-day ritual, 
              prove your dedication, and earn your place among the initiated.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-sm tracking-wider text-primary mb-4">NAVIGATION</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link></li>
              <li><Link to="/ritual" className="text-sm text-muted-foreground hover:text-foreground transition-colors">The Chamber</Link></li>
              <li><Link to="/quest" className="text-sm text-muted-foreground hover:text-foreground transition-colors">The Quest</Link></li>
              <li><Link to="/mint" className="text-sm text-muted-foreground hover:text-foreground transition-colors">The Seal</Link></li>
              <li><Link to="/burn" className="text-sm text-muted-foreground hover:text-foreground transition-colors">The Release</Link></li>
              <li><Link to="/treasury" className="text-sm text-muted-foreground hover:text-foreground transition-colors">The Vault</Link></li>
            </ul>
          </div>

          {/* Chains */}
          <div>
            <h4 className="font-display text-sm tracking-wider text-primary mb-4">CHAINS</h4>
            <div className="flex flex-wrap gap-2">
              {activeChains.slice(0, 8).map((chain) => (
                <span key={chain.id} className="text-lg" title={chain.name}>
                  {chain.icon}
                </span>
              ))}
              <span className="text-xs text-muted-foreground self-center">+{activeChains.length - 8} more</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground font-script italic">
            "In the beginning was the ritual, and the ritual was with time..."
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Primum Tempus. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

              <li><Link to="/treasury" className="text-sm text-muted-foreground hover:text-foreground transition-colors">The Vault</Link></li>

            </ul>

          </div>



          {/* Chains */}

          <div>

            <h4 className="font-display text-sm tracking-wider text-primary mb-4">CHAINS</h4>

            <div className="flex flex-wrap gap-2">

              {activeChains.slice(0, 8).map((chain) => (

                <span key={chain.id} className="text-lg" title={chain.name}>

                  {chain.icon}

                </span>

              ))}

              <span className="text-xs text-muted-foreground self-center">+{activeChains.length - 8} more</span>

            </div>

          </div>

        </div>



        {/* Bottom */}

        <div className="mt-12 pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-xs text-muted-foreground font-script italic">

            "In the beginning was the ritual, and the ritual was with time..."

          </p>

          <p className="text-xs text-muted-foreground">

            © {new Date().getFullYear()} Primum Tempus. All rights reserved.

          </p>

        </div>

      </div>

    </footer>

  );

}


