import { createContext, useContext } from 'react';

export type Language = 'en' | 'es' | 'de' | 'fr' | 'pt';

export const LANGUAGES: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
];

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.ritual': 'The Ritual',
    'nav.quest': 'The Quest',
    'nav.mint': 'Mint',
    'nav.burn': 'Burn',
    'nav.treasury': 'Treasury',
    'nav.profile': 'Profile',
    'nav.leaderboard': 'Leaderboard',
    'nav.cofounder': 'Co-Founder',
    
    // Common
    'common.connect_wallet': 'Connect Wallet',
    'common.disconnect': 'Disconnect',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.confirm': 'Confirm',
    'common.continue': 'Continue',
    'common.close': 'Close',
    'common.copy': 'Copy',
    'common.copied': 'Copied!',
    
    // Landing
    'landing.title': 'Primum Tempus',
    'landing.subtitle': 'The First Time',
    'landing.description': 'A ceremonial ritual economy spanning eleven chains. Commit to the three-day ritual, sign your oath each day, and earn your place among the initiated.',
    'landing.enter_ritual': 'Enter The Ritual',
    'landing.learn_more': 'Learn More',
    'landing.begin_ritual': 'Begin Your Ritual',
    'landing.view_vault': 'View The Vault',
    'landing.scroll': 'Scroll',
    'landing.three_day_ritual': 'THE THREE-DAY RITUAL',
    'landing.three_day_desc': 'Each day you must return within 24 hours to sign your commitment. Miss a window, and you must begin anew.',
    'landing.day': 'Day',
    'landing.day1_title': 'The First Oath',
    'landing.day1_desc': 'Connect your wallet and sign your first commitment to the ritual.',
    'landing.day2_title': 'The Continuation',
    'landing.day2_desc': 'Return within 24 hours to prove your dedication persists.',
    'landing.day3_title': 'The Completion',
    'landing.day3_desc': 'Your final signature seals your commitment. The door closes.',
    'landing.eleven_chains': 'ELEVEN CHAINS, ONE RITUAL',
    'landing.chains_desc': 'Choose your chain. The door opens on all paths.',
    
    // Ritual
    'ritual.title': 'The Chamber',
    'ritual.start': 'Begin The Ritual',
    'ritual.sign': 'Close The Door',
    'ritual.day': 'Day',
    'ritual.complete': 'Complete',
    'ritual.pending': 'Pending',
    'ritual.locked': 'Locked',
    'ritual.failed': 'Failed',
    'ritual.waiting': 'Waiting',
    'ritual.next_sign_in': 'Next sign in',
    'ritual.completed': 'Ritual Complete!',
    'ritual.mint_nft': 'Mint Your NFT',
    'ritual.connect_wallet': 'Connect Your Wallet',
    'ritual.connect_desc': 'You must connect a wallet to enter The Chamber',
    'ritual.progress_awaits': 'Your ritual progress awaits',
    'ritual.begin_journey': 'The three-day journey begins with a single commitment. Are you ready to close the door?',
    'ritual.start_ritual': 'Start Ritual',
    'ritual.once_begun': 'Once begun, the door must close within three days...',
    'ritual.current_day': 'Current Day',
    'ritual.of': 'of',
    'ritual.time_remaining': 'TIME REMAINING TO CLOSE THE DOOR',
    'ritual.miss_window': 'Miss this window and the door remains open...',
    'ritual.door_closed': 'The Door Is Closed!',
    'ritual.completed_desc': 'You have completed the three-day ritual. Your commitment is sealed.',
    'ritual.claim_seal': 'Claim Your Seal',
    'ritual.door_remained_open': 'The Door Remained Open',
    'ritual.missed_window': 'You missed the ritual window. The journey must begin anew.',
    'ritual.start_new': 'Start New Ritual',
    
    // Burn
    'burn.title': 'The Release',
    'burn.description': 'Burn your NFT to claim $RITUAL rewards',
    'burn.select_nft': 'Select NFT to Burn',
    'burn.confirm_burn': 'Confirm Burn',
    'burn.type_release': 'Type RELEASE to confirm',
    'burn.burn_nft': 'Burn NFT',
    'burn.success': 'NFT Released!',
    'burn.rewards_claimed': 'Rewards Claimed',
    'burn.no_nfts': 'No NFTs to Burn',
    'burn.complete_first': 'Complete the ritual and mint your NFT first.',
    'burn.og_unlocked': 'OG Status Unlocked!',
    
    // Profile
    'profile.title': 'Your Status',
    'profile.ritual_attempts': 'Ritual Attempts',
    'profile.nfts_earned': 'NFTs Earned',
    'profile.referrals': 'Referrals',
    'profile.total_earned': 'Total Earned',
    'profile.referral_program': 'Referral Program',
    'profile.referral_reward': 'Earn 50 $RITUAL for each successful referral',
    'profile.your_code': 'Your Referral Code',
    'profile.share_link': 'Share Link',
    'profile.pending_rewards': 'Pending',
    'profile.claim_rewards': 'Claim Rewards',
    'profile.unlock_referrals': 'Unlock Referrals',
    'profile.unlock_desc': 'Complete your ritual to earn OG status and unlock the referral program.',
    'profile.your_nfts': 'Your NFTs',
    'profile.achievements': 'Achievements',
    
    // Leaderboard
    'leaderboard.title': 'Hall of Guardians',
    'leaderboard.description': 'Top ritual performers ranked by streaks and rewards',
    'leaderboard.rank': 'Rank',
    'leaderboard.participant': 'Participant',
    'leaderboard.streak': 'Streak',
    'leaderboard.earned': 'Earned',
    
    // Achievements
    'achievements.title': 'Achievements',
    'achievements.unlocked': 'Unlocked',
    'achievements.locked': 'Locked',
    'achievements.progress': 'Progress',
    'achievements.unlocked_at': 'Unlocked {date}',
    'achievements.achievement_unlocked': 'Achievement Unlocked!',
    'achievements.new_achievement': 'New Achievement',
    
    // Roles
    'role.visitor': 'Visitor',
    'role.participant': 'Participant',
    'role.og': 'OG',
    'role.cofounder': 'Co-Founder',
    'role.team': 'Team',
    
    // Treasury
    'treasury.title': 'THE VAULT',
    'treasury.subtitle': 'Unified treasury across all chains',
    'treasury.total_value': 'Total Treasury Value',
    'treasury.across_chains': 'Across {count} active chains',
    'treasury.distribution': 'Distribution Breakdown',
    'treasury.chain_balances': 'Chain Balances',
    'treasury.recent_payouts': 'Recent Payouts',
    'treasury.type': 'Type',
    'treasury.amount': 'Amount',
    'treasury.wallet': 'Wallet',
    'treasury.time': 'Time',
    'treasury.transparency': 'All treasury movements are recorded on-chain. Transparency is sacred.',
    
    // Footer
    'footer.rights': 'All rights reserved',
    'footer.terms': 'Terms',
    'footer.privacy': 'Privacy',
  },
  es: {
    // Navigation
    'nav.ritual': 'El Ritual',
    'nav.quest': 'La Búsqueda',
    'nav.mint': 'Acuñar',
    'nav.burn': 'Quemar',
    'nav.treasury': 'Tesorería',
    'nav.profile': 'Perfil',
    'nav.leaderboard': 'Clasificación',
    'nav.cofounder': 'Co-Fundador',
    
    // Common
    'common.connect_wallet': 'Conectar Billetera',
    'common.disconnect': 'Desconectar',
    'common.loading': 'Cargando...',
    'common.error': 'Error',
    'common.success': 'Éxito',
    'common.cancel': 'Cancelar',
    'common.confirm': 'Confirmar',
    'common.continue': 'Continuar',
    'common.close': 'Cerrar',
    'common.copy': 'Copiar',
    'common.copied': '¡Copiado!',
    
    // Landing
    'landing.title': 'Primum Tempus',
    'landing.subtitle': 'La Primera Vez',
    'landing.description': 'Una economía ritual ceremonial que abarca once cadenas. Comprométete con el ritual de tres días, firma tu juramento cada día y gana tu lugar entre los iniciados.',
    'landing.enter_ritual': 'Entrar al Ritual',
    'landing.learn_more': 'Más Información',
    'landing.begin_ritual': 'Comienza Tu Ritual',
    'landing.view_vault': 'Ver La Bóveda',
    'landing.scroll': 'Desplazar',
    'landing.three_day_ritual': 'EL RITUAL DE TRES DÍAS',
    'landing.three_day_desc': 'Cada día debes regresar dentro de 24 horas para firmar tu compromiso. Pierde una ventana y debes comenzar de nuevo.',
    'landing.day': 'Día',
    'landing.day1_title': 'El Primer Juramento',
    'landing.day1_desc': 'Conecta tu billetera y firma tu primer compromiso con el ritual.',
    'landing.day2_title': 'La Continuación',
    'landing.day2_desc': 'Regresa dentro de 24 horas para demostrar que tu dedicación persiste.',
    'landing.day3_title': 'La Finalización',
    'landing.day3_desc': 'Tu firma final sella tu compromiso. La puerta se cierra.',
    'landing.eleven_chains': 'ONCE CADENAS, UN RITUAL',
    'landing.chains_desc': 'Elige tu cadena. La puerta se abre en todos los caminos.',
    
    // Ritual
    'ritual.title': 'La Cámara',
    'ritual.start': 'Comenzar El Ritual',
    'ritual.sign': 'Cerrar La Puerta',
    'ritual.day': 'Día',
    'ritual.complete': 'Completo',
    'ritual.pending': 'Pendiente',
    'ritual.locked': 'Bloqueado',
    'ritual.failed': 'Fallido',
    'ritual.waiting': 'Esperando',
    'ritual.next_sign_in': 'Próxima firma en',
    'ritual.completed': '¡Ritual Completado!',
    'ritual.mint_nft': 'Acuñar tu NFT',
    'ritual.connect_wallet': 'Conecta Tu Billetera',
    'ritual.connect_desc': 'Debes conectar una billetera para entrar a La Cámara',
    'ritual.progress_awaits': 'Tu progreso ritual te espera',
    'ritual.begin_journey': 'El viaje de tres días comienza con un solo compromiso. ¿Estás listo para cerrar la puerta?',
    'ritual.start_ritual': 'Iniciar Ritual',
    'ritual.once_begun': 'Una vez comenzado, la puerta debe cerrarse en tres días...',
    'ritual.current_day': 'Día Actual',
    'ritual.of': 'de',
    'ritual.time_remaining': 'TIEMPO RESTANTE PARA CERRAR LA PUERTA',
    'ritual.miss_window': 'Pierde esta ventana y la puerta permanece abierta...',
    'ritual.door_closed': '¡La Puerta Está Cerrada!',
    'ritual.completed_desc': 'Has completado el ritual de tres días. Tu compromiso está sellado.',
    'ritual.claim_seal': 'Reclama Tu Sello',
    'ritual.door_remained_open': 'La Puerta Permaneció Abierta',
    'ritual.missed_window': 'Perdiste la ventana del ritual. El viaje debe comenzar de nuevo.',
    'ritual.start_new': 'Iniciar Nuevo Ritual',
    
    // Burn
    'burn.title': 'La Liberación',
    'burn.description': 'Quema tu NFT para reclamar recompensas $RITUAL',
    'burn.select_nft': 'Seleccionar NFT para Quemar',
    'burn.confirm_burn': 'Confirmar Quema',
    'burn.type_release': 'Escribe RELEASE para confirmar',
    'burn.burn_nft': 'Quemar NFT',
    'burn.success': '¡NFT Liberado!',
    'burn.rewards_claimed': 'Recompensas Reclamadas',
    'burn.no_nfts': 'No hay NFTs para Quemar',
    'burn.complete_first': 'Completa el ritual y acuña tu NFT primero.',
    'burn.og_unlocked': '¡Estado OG Desbloqueado!',
    
    // Profile
    'profile.title': 'Tu Estado',
    'profile.ritual_attempts': 'Intentos de Ritual',
    'profile.nfts_earned': 'NFTs Ganados',
    'profile.referrals': 'Referencias',
    'profile.total_earned': 'Total Ganado',
    'profile.referral_program': 'Programa de Referidos',
    'profile.referral_reward': 'Gana 50 $RITUAL por cada referido exitoso',
    'profile.your_code': 'Tu Código de Referido',
    'profile.share_link': 'Enlace para Compartir',
    'profile.pending_rewards': 'Pendiente',
    'profile.claim_rewards': 'Reclamar Recompensas',
    'profile.unlock_referrals': 'Desbloquear Referidos',
    'profile.unlock_desc': 'Completa tu ritual para obtener el estado OG y desbloquear el programa de referidos.',
    'profile.your_nfts': 'Tus NFTs',
    'profile.achievements': 'Logros',
    
    // Leaderboard
    'leaderboard.title': 'Salón de Guardianes',
    'leaderboard.description': 'Mejores participantes clasificados por rachas y recompensas',
    'leaderboard.rank': 'Rango',
    'leaderboard.participant': 'Participante',
    'leaderboard.streak': 'Racha',
    'leaderboard.earned': 'Ganado',
    
    // Achievements
    'achievements.title': 'Logros',
    'achievements.unlocked': 'Desbloqueado',
    'achievements.locked': 'Bloqueado',
    'achievements.progress': 'Progreso',
    'achievements.unlocked_at': 'Desbloqueado {date}',
    'achievements.achievement_unlocked': '¡Logro Desbloqueado!',
    'achievements.new_achievement': 'Nuevo Logro',
    
    // Roles
    'role.visitor': 'Visitante',
    'role.participant': 'Participante',
    'role.og': 'OG',
    'role.cofounder': 'Co-Fundador',
    'role.team': 'Equipo',
    
    // Treasury
    'treasury.title': 'LA BÓVEDA',
    'treasury.subtitle': 'Tesorería unificada en todas las cadenas',
    'treasury.total_value': 'Valor Total de la Tesorería',
    'treasury.across_chains': 'En {count} cadenas activas',
    'treasury.distribution': 'Desglose de Distribución',
    'treasury.chain_balances': 'Saldos de Cadenas',
    'treasury.recent_payouts': 'Pagos Recientes',
    'treasury.type': 'Tipo',
    'treasury.amount': 'Cantidad',
    'treasury.wallet': 'Billetera',
    'treasury.time': 'Tiempo',
    'treasury.transparency': 'Todos los movimientos de la tesorería se registran en cadena. La transparencia es sagrada.',
    
    // Footer
    'footer.rights': 'Todos los derechos reservados',
    'footer.terms': 'Términos',
    'footer.privacy': 'Privacidad',
  },
  de: {
    // Navigation
    'nav.ritual': 'Das Ritual',
    'nav.quest': 'Die Quest',
    'nav.mint': 'Prägen',
    'nav.burn': 'Verbrennen',
    'nav.treasury': 'Schatzkammer',
    'nav.profile': 'Profil',
    'nav.leaderboard': 'Rangliste',
    'nav.cofounder': 'Mitgründer',
    
    // Common
    'common.connect_wallet': 'Wallet Verbinden',
    'common.disconnect': 'Trennen',
    'common.loading': 'Laden...',
    'common.error': 'Fehler',
    'common.success': 'Erfolg',
    'common.cancel': 'Abbrechen',
    'common.confirm': 'Bestätigen',
    'common.continue': 'Weiter',
    'common.close': 'Schließen',
    'common.copy': 'Kopieren',
    'common.copied': 'Kopiert!',
    
    // Landing
    'landing.title': 'Primum Tempus',
    'landing.subtitle': 'Das Erste Mal',
    'landing.description': 'Ein 3-tägiges Ritual der Hingabe. Unterschreibe jeden Tag. Verdiene deinen Platz.',
    'landing.enter_ritual': 'Ritual Betreten',
    'landing.learn_more': 'Mehr Erfahren',
    
    // Ritual
    'ritual.title': 'Die Kammer',
    'ritual.start': 'Ritual Beginnen',
    'ritual.sign': 'Die Tür Schließen',
    'ritual.day': 'Tag',
    'ritual.complete': 'Abgeschlossen',
    'ritual.pending': 'Ausstehend',
    'ritual.locked': 'Gesperrt',
    'ritual.failed': 'Fehlgeschlagen',
    'ritual.waiting': 'Warten',
    'ritual.next_sign_in': 'Nächste Unterschrift in',
    'ritual.completed': 'Ritual Abgeschlossen!',
    'ritual.mint_nft': 'NFT Prägen',
    
    // Burn
    'burn.title': 'Die Freigabe',
    'burn.description': 'Verbrenne dein NFT um $RITUAL Belohnungen zu erhalten',
    'burn.select_nft': 'NFT zum Verbrennen auswählen',
    'burn.confirm_burn': 'Verbrennung Bestätigen',
    'burn.type_release': 'Gib RELEASE ein zur Bestätigung',
    'burn.burn_nft': 'NFT Verbrennen',
    'burn.success': 'NFT Freigegeben!',
    'burn.rewards_claimed': 'Belohnungen Erhalten',
    'burn.no_nfts': 'Keine NFTs zum Verbrennen',
    'burn.complete_first': 'Schließe das Ritual ab und präge zuerst dein NFT.',
    'burn.og_unlocked': 'OG Status Freigeschaltet!',
    
    // Profile
    'profile.title': 'Dein Status',
    'profile.ritual_attempts': 'Ritualversuche',
    'profile.nfts_earned': 'Verdiente NFTs',
    'profile.referrals': 'Empfehlungen',
    'profile.total_earned': 'Gesamt Verdient',
    'profile.referral_program': 'Empfehlungsprogramm',
    'profile.referral_reward': 'Verdiene 50 $RITUAL für jede erfolgreiche Empfehlung',
    'profile.your_code': 'Dein Empfehlungscode',
    'profile.share_link': 'Link Teilen',
    'profile.pending_rewards': 'Ausstehend',
    'profile.claim_rewards': 'Belohnungen Einfordern',
    'profile.unlock_referrals': 'Empfehlungen Freischalten',
    'profile.unlock_desc': 'Schließe dein Ritual ab um OG Status zu erhalten und das Empfehlungsprogramm freizuschalten.',
    'profile.your_nfts': 'Deine NFTs',
    'profile.achievements': 'Erfolge',
    
    // Leaderboard
    'leaderboard.title': 'Halle der Wächter',
    'leaderboard.description': 'Top Ritual-Teilnehmer nach Serien und Belohnungen',
    'leaderboard.rank': 'Rang',
    'leaderboard.participant': 'Teilnehmer',
    'leaderboard.streak': 'Serie',
    'leaderboard.earned': 'Verdient',
    
    // Achievements
    'achievements.title': 'Erfolge',
    'achievements.unlocked': 'Freigeschaltet',
    'achievements.locked': 'Gesperrt',
    'achievements.progress': 'Fortschritt',
    
    // Roles
    'role.visitor': 'Besucher',
    'role.participant': 'Teilnehmer',
    'role.og': 'OG',
    'role.cofounder': 'Mitgründer',
    'role.team': 'Team',
    
    // Treasury
    'treasury.title': 'Gemeinschaftskasse',
    'treasury.total_value': 'Gesamtwert',
    'treasury.distributed': 'Verteilt',
    'treasury.pending': 'Ausstehende Verteilung',
    
    // Footer
    'footer.rights': 'Alle Rechte vorbehalten',
    'footer.terms': 'Bedingungen',
    'footer.privacy': 'Datenschutz',
  },
  fr: {
    // Navigation
    'nav.ritual': 'Le Rituel',
    'nav.quest': 'La Quête',
    'nav.mint': 'Frapper',
    'nav.burn': 'Brûler',
    'nav.treasury': 'Trésorerie',
    'nav.profile': 'Profil',
    'nav.leaderboard': 'Classement',
    'nav.cofounder': 'Co-Fondateur',
    
    // Common
    'common.connect_wallet': 'Connecter Portefeuille',
    'common.disconnect': 'Déconnecter',
    'common.loading': 'Chargement...',
    'common.error': 'Erreur',
    'common.success': 'Succès',
    'common.cancel': 'Annuler',
    'common.confirm': 'Confirmer',
    'common.continue': 'Continuer',
    'common.close': 'Fermer',
    'common.copy': 'Copier',
    'common.copied': 'Copié!',
    
    // Landing
    'landing.title': 'Primum Tempus',
    'landing.subtitle': 'La Première Fois',
    'landing.description': 'Un rituel de 3 jours d\'engagement. Signez chaque jour. Gagnez votre place.',
    'landing.enter_ritual': 'Entrer le Rituel',
    'landing.learn_more': 'En Savoir Plus',
    
    // Ritual
    'ritual.title': 'La Chambre',
    'ritual.start': 'Commencer Le Rituel',
    'ritual.sign': 'Fermer La Porte',
    'ritual.day': 'Jour',
    'ritual.complete': 'Terminé',
    'ritual.pending': 'En Attente',
    'ritual.locked': 'Verrouillé',
    'ritual.failed': 'Échoué',
    'ritual.waiting': 'En Attente',
    'ritual.next_sign_in': 'Prochaine signature dans',
    'ritual.completed': 'Rituel Terminé!',
    'ritual.mint_nft': 'Frapper Votre NFT',
    
    // Burn
    'burn.title': 'La Libération',
    'burn.description': 'Brûlez votre NFT pour réclamer des récompenses $RITUAL',
    'burn.select_nft': 'Sélectionner NFT à Brûler',
    'burn.confirm_burn': 'Confirmer la Combustion',
    'burn.type_release': 'Tapez RELEASE pour confirmer',
    'burn.burn_nft': 'Brûler NFT',
    'burn.success': 'NFT Libéré!',
    'burn.rewards_claimed': 'Récompenses Réclamées',
    'burn.no_nfts': 'Pas de NFTs à Brûler',
    'burn.complete_first': 'Terminez le rituel et frappez d\'abord votre NFT.',
    'burn.og_unlocked': 'Statut OG Débloqué!',
    
    // Profile
    'profile.title': 'Votre Statut',
    'profile.ritual_attempts': 'Tentatives de Rituel',
    'profile.nfts_earned': 'NFTs Gagnés',
    'profile.referrals': 'Parrainages',
    'profile.total_earned': 'Total Gagné',
    'profile.referral_program': 'Programme de Parrainage',
    'profile.referral_reward': 'Gagnez 50 $RITUAL pour chaque parrainage réussi',
    'profile.your_code': 'Votre Code de Parrainage',
    'profile.share_link': 'Lien de Partage',
    'profile.pending_rewards': 'En Attente',
    'profile.claim_rewards': 'Réclamer Récompenses',
    'profile.unlock_referrals': 'Débloquer Parrainages',
    'profile.unlock_desc': 'Terminez votre rituel pour obtenir le statut OG et débloquer le programme de parrainage.',
    'profile.your_nfts': 'Vos NFTs',
    'profile.achievements': 'Réalisations',
    
    // Leaderboard
    'leaderboard.title': 'Salle des Gardiens',
    'leaderboard.description': 'Meilleurs participants classés par séries et récompenses',
    'leaderboard.rank': 'Rang',
    'leaderboard.participant': 'Participant',
    'leaderboard.streak': 'Série',
    'leaderboard.earned': 'Gagné',
    
    // Achievements
    'achievements.title': 'Réalisations',
    'achievements.unlocked': 'Débloqué',
    'achievements.locked': 'Verrouillé',
    'achievements.progress': 'Progrès',
    
    // Roles
    'role.visitor': 'Visiteur',
    'role.participant': 'Participant',
    'role.og': 'OG',
    'role.cofounder': 'Co-Fondateur',
    'role.team': 'Équipe',
    
    // Treasury
    'treasury.title': 'Trésorerie Communautaire',
    'treasury.total_value': 'Valeur Totale',
    'treasury.distributed': 'Distribué',
    'treasury.pending': 'Distribution en Attente',
    
    // Footer
    'footer.rights': 'Tous droits réservés',
    'footer.terms': 'Conditions',
    'footer.privacy': 'Confidentialité',
  },
  pt: {
    // Navigation
    'nav.ritual': 'O Ritual',
    'nav.quest': 'A Missão',
    'nav.mint': 'Cunhar',
    'nav.burn': 'Queimar',
    'nav.treasury': 'Tesouraria',
    'nav.profile': 'Perfil',
    'nav.leaderboard': 'Ranking',
    'nav.cofounder': 'Co-Fundador',
    
    // Common
    'common.connect_wallet': 'Conectar Carteira',
    'common.disconnect': 'Desconectar',
    'common.loading': 'Carregando...',
    'common.error': 'Erro',
    'common.success': 'Sucesso',
    'common.cancel': 'Cancelar',
    'common.confirm': 'Confirmar',
    'common.continue': 'Continuar',
    'common.close': 'Fechar',
    'common.copy': 'Copiar',
    'common.copied': 'Copiado!',
    
    // Landing
    'landing.title': 'Primum Tempus',
    'landing.subtitle': 'A Primeira Vez',
    'landing.description': 'Um ritual de 3 dias de compromisso. Assine cada dia. Ganhe seu lugar.',
    'landing.enter_ritual': 'Entrar no Ritual',
    'landing.learn_more': 'Saiba Mais',
    
    // Ritual
    'ritual.title': 'A Câmara',
    'ritual.start': 'Iniciar O Ritual',
    'ritual.sign': 'Fechar A Porta',
    'ritual.day': 'Dia',
    'ritual.complete': 'Completo',
    'ritual.pending': 'Pendente',
    'ritual.locked': 'Bloqueado',
    'ritual.failed': 'Falhou',
    'ritual.waiting': 'Aguardando',
    'ritual.next_sign_in': 'Próxima assinatura em',
    'ritual.completed': 'Ritual Completo!',
    'ritual.mint_nft': 'Cunhar Seu NFT',
    
    // Burn
    'burn.title': 'A Liberação',
    'burn.description': 'Queime seu NFT para reivindicar recompensas $RITUAL',
    'burn.select_nft': 'Selecionar NFT para Queimar',
    'burn.confirm_burn': 'Confirmar Queima',
    'burn.type_release': 'Digite RELEASE para confirmar',
    'burn.burn_nft': 'Queimar NFT',
    'burn.success': 'NFT Liberado!',
    'burn.rewards_claimed': 'Recompensas Reivindicadas',
    'burn.no_nfts': 'Nenhum NFT para Queimar',
    'burn.complete_first': 'Complete o ritual e cunhe seu NFT primeiro.',
    'burn.og_unlocked': 'Status OG Desbloqueado!',
    
    // Profile
    'profile.title': 'Seu Status',
    'profile.ritual_attempts': 'Tentativas de Ritual',
    'profile.nfts_earned': 'NFTs Ganhos',
    'profile.referrals': 'Indicações',
    'profile.total_earned': 'Total Ganho',
    'profile.referral_program': 'Programa de Indicação',
    'profile.referral_reward': 'Ganhe 50 $RITUAL para cada indicação bem-sucedida',
    'profile.your_code': 'Seu Código de Indicação',
    'profile.share_link': 'Link para Compartilhar',
    'profile.pending_rewards': 'Pendente',
    'profile.claim_rewards': 'Reivindicar Recompensas',
    'profile.unlock_referrals': 'Desbloquear Indicações',
    'profile.unlock_desc': 'Complete seu ritual para obter o status OG e desbloquear o programa de indicação.',
    'profile.your_nfts': 'Seus NFTs',
    'profile.achievements': 'Conquistas',
    
    // Leaderboard
    'leaderboard.title': 'Salão dos Guardiões',
    'leaderboard.description': 'Melhores participantes classificados por sequências e recompensas',
    'leaderboard.rank': 'Posição',
    'leaderboard.participant': 'Participante',
    'leaderboard.streak': 'Sequência',
    'leaderboard.earned': 'Ganho',
    
    // Achievements
    'achievements.title': 'Conquistas',
    'achievements.unlocked': 'Desbloqueado',
    'achievements.locked': 'Bloqueado',
    'achievements.progress': 'Progresso',
    
    // Roles
    'role.visitor': 'Visitante',
    'role.participant': 'Participante',
    'role.og': 'OG',
    'role.cofounder': 'Co-Fundador',
    'role.team': 'Equipe',
    
    // Treasury
    'treasury.title': 'Tesouraria Comunitária',
    'treasury.total_value': 'Valor Total',
    'treasury.distributed': 'Distribuído',
    'treasury.pending': 'Distribuição Pendente',
    
    // Footer
    'footer.rights': 'Todos os direitos reservados',
    'footer.terms': 'Termos',
    'footer.privacy': 'Privacidade',
  },
};

export interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const I18nContext = createContext<I18nContextType | null>(null);

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}

    'common.success': 'Erfolg',

    'common.cancel': 'Abbrechen',

    'common.confirm': 'Bestätigen',

    'common.continue': 'Weiter',

    'common.close': 'Schließen',

    'common.copy': 'Kopieren',

    'common.copied': 'Kopiert!',

    

    // Landing

    'landing.title': 'Primum Tempus',

    'landing.subtitle': 'Das Erste Mal',

    'landing.description': 'Ein 3-tägiges Ritual der Hingabe. Unterschreibe jeden Tag. Verdiene deinen Platz.',

    'landing.enter_ritual': 'Ritual Betreten',

    'landing.learn_more': 'Mehr Erfahren',

    

    // Ritual

    'ritual.title': 'Die Kammer',

    'ritual.start': 'Ritual Beginnen',

    'ritual.sign': 'Die Tür Schließen',

    'ritual.day': 'Tag',

    'ritual.complete': 'Abgeschlossen',

    'ritual.pending': 'Ausstehend',

    'ritual.locked': 'Gesperrt',

    'ritual.failed': 'Fehlgeschlagen',

    'ritual.waiting': 'Warten',

    'ritual.next_sign_in': 'Nächste Unterschrift in',

    'ritual.completed': 'Ritual Abgeschlossen!',

    'ritual.mint_nft': 'NFT Prägen',

    

    // Burn

    'burn.title': 'Die Freigabe',

    'burn.description': 'Verbrenne dein NFT um $RITUAL Belohnungen zu erhalten',

    'burn.select_nft': 'NFT zum Verbrennen auswählen',

    'burn.confirm_burn': 'Verbrennung Bestätigen',

    'burn.type_release': 'Gib RELEASE ein zur Bestätigung',

    'burn.burn_nft': 'NFT Verbrennen',

    'burn.success': 'NFT Freigegeben!',

    'burn.rewards_claimed': 'Belohnungen Erhalten',

    'burn.no_nfts': 'Keine NFTs zum Verbrennen',

    'burn.complete_first': 'Schließe das Ritual ab und präge zuerst dein NFT.',

    'burn.og_unlocked': 'OG Status Freigeschaltet!',

    

    // Profile

    'profile.title': 'Dein Status',

    'profile.ritual_attempts': 'Ritualversuche',

    'profile.nfts_earned': 'Verdiente NFTs',

    'profile.referrals': 'Empfehlungen',

    'profile.total_earned': 'Gesamt Verdient',

    'profile.referral_program': 'Empfehlungsprogramm',

    'profile.referral_reward': 'Verdiene 50 $RITUAL für jede erfolgreiche Empfehlung',

    'profile.your_code': 'Dein Empfehlungscode',

    'profile.share_link': 'Link Teilen',

    'profile.pending_rewards': 'Ausstehend',

    'profile.claim_rewards': 'Belohnungen Einfordern',

    'profile.unlock_referrals': 'Empfehlungen Freischalten',

    'profile.unlock_desc': 'Schließe dein Ritual ab um OG Status zu erhalten und das Empfehlungsprogramm freizuschalten.',

    'profile.your_nfts': 'Deine NFTs',

    'profile.achievements': 'Erfolge',

    

    // Leaderboard

    'leaderboard.title': 'Halle der Wächter',

    'leaderboard.description': 'Top Ritual-Teilnehmer nach Serien und Belohnungen',

    'leaderboard.rank': 'Rang',

    'leaderboard.participant': 'Teilnehmer',

    'leaderboard.streak': 'Serie',

    'leaderboard.earned': 'Verdient',

    

    // Achievements

    'achievements.title': 'Erfolge',

    'achievements.unlocked': 'Freigeschaltet',

    'achievements.locked': 'Gesperrt',

    'achievements.progress': 'Fortschritt',

    

    // Roles

    'role.visitor': 'Besucher',

    'role.participant': 'Teilnehmer',

    'role.og': 'OG',

    'role.cofounder': 'Mitgründer',

    'role.team': 'Team',

    

    // Treasury

    'treasury.title': 'Gemeinschaftskasse',

    'treasury.total_value': 'Gesamtwert',

    'treasury.distributed': 'Verteilt',

    'treasury.pending': 'Ausstehende Verteilung',

    

    // Footer

    'footer.rights': 'Alle Rechte vorbehalten',

    'footer.terms': 'Bedingungen',

    'footer.privacy': 'Datenschutz',

  },

  fr: {

    // Navigation

    'nav.ritual': 'Le Rituel',

    'nav.mint': 'Frapper',

    'nav.burn': 'Brûler',

    'nav.treasury': 'Trésorerie',

    'nav.profile': 'Profil',

    'nav.leaderboard': 'Classement',

    'nav.cofounder': 'Co-Fondateur',

    

    // Common

    'common.connect_wallet': 'Connecter Portefeuille',

    'common.disconnect': 'Déconnecter',

    'common.loading': 'Chargement...',

    'common.error': 'Erreur',

    'common.success': 'Succès',

    'common.cancel': 'Annuler',

    'common.confirm': 'Confirmer',

    'common.continue': 'Continuer',

    'common.close': 'Fermer',

    'common.copy': 'Copier',

    'common.copied': 'Copié!',

    

    // Landing

    'landing.title': 'Primum Tempus',

    'landing.subtitle': 'La Première Fois',

    'landing.description': 'Un rituel de 3 jours d\'engagement. Signez chaque jour. Gagnez votre place.',

    'landing.enter_ritual': 'Entrer le Rituel',

    'landing.learn_more': 'En Savoir Plus',

    

    // Ritual

    'ritual.title': 'La Chambre',

    'ritual.start': 'Commencer Le Rituel',

    'ritual.sign': 'Fermer La Porte',

    'ritual.day': 'Jour',

    'ritual.complete': 'Terminé',

    'ritual.pending': 'En Attente',

    'ritual.locked': 'Verrouillé',

    'ritual.failed': 'Échoué',

    'ritual.waiting': 'En Attente',

    'ritual.next_sign_in': 'Prochaine signature dans',

    'ritual.completed': 'Rituel Terminé!',

    'ritual.mint_nft': 'Frapper Votre NFT',

    

    // Burn

    'burn.title': 'La Libération',

    'burn.description': 'Brûlez votre NFT pour réclamer des récompenses $RITUAL',

    'burn.select_nft': 'Sélectionner NFT à Brûler',

    'burn.confirm_burn': 'Confirmer la Combustion',

    'burn.type_release': 'Tapez RELEASE pour confirmer',

    'burn.burn_nft': 'Brûler NFT',

    'burn.success': 'NFT Libéré!',

    'burn.rewards_claimed': 'Récompenses Réclamées',

    'burn.no_nfts': 'Pas de NFTs à Brûler',

    'burn.complete_first': 'Terminez le rituel et frappez d\'abord votre NFT.',

    'burn.og_unlocked': 'Statut OG Débloqué!',

    

    // Profile

    'profile.title': 'Votre Statut',

    'profile.ritual_attempts': 'Tentatives de Rituel',

    'profile.nfts_earned': 'NFTs Gagnés',

    'profile.referrals': 'Parrainages',

    'profile.total_earned': 'Total Gagné',

    'profile.referral_program': 'Programme de Parrainage',

    'profile.referral_reward': 'Gagnez 50 $RITUAL pour chaque parrainage réussi',

    'profile.your_code': 'Votre Code de Parrainage',

    'profile.share_link': 'Lien de Partage',

    'profile.pending_rewards': 'En Attente',

    'profile.claim_rewards': 'Réclamer Récompenses',

    'profile.unlock_referrals': 'Débloquer Parrainages',

    'profile.unlock_desc': 'Terminez votre rituel pour obtenir le statut OG et débloquer le programme de parrainage.',

    'profile.your_nfts': 'Vos NFTs',

    'profile.achievements': 'Réalisations',

    

    // Leaderboard

    'leaderboard.title': 'Salle des Gardiens',

    'leaderboard.description': 'Meilleurs participants classés par séries et récompenses',

    'leaderboard.rank': 'Rang',

    'leaderboard.participant': 'Participant',

    'leaderboard.streak': 'Série',

    'leaderboard.earned': 'Gagné',

    

    // Achievements

    'achievements.title': 'Réalisations',

    'achievements.unlocked': 'Débloqué',

    'achievements.locked': 'Verrouillé',

    'achievements.progress': 'Progrès',

    

    // Roles

    'role.visitor': 'Visiteur',

    'role.participant': 'Participant',

    'role.og': 'OG',

    'role.cofounder': 'Co-Fondateur',

    'role.team': 'Équipe',

    

    // Treasury

    'treasury.title': 'Trésorerie Communautaire',

    'treasury.total_value': 'Valeur Totale',

    'treasury.distributed': 'Distribué',

    'treasury.pending': 'Distribution en Attente',

    

    // Footer

    'footer.rights': 'Tous droits réservés',

    'footer.terms': 'Conditions',

    'footer.privacy': 'Confidentialité',

  },

  pt: {

    // Navigation

    'nav.ritual': 'O Ritual',

    'nav.mint': 'Cunhar',

    'nav.burn': 'Queimar',

    'nav.treasury': 'Tesouraria',

    'nav.profile': 'Perfil',

    'nav.leaderboard': 'Ranking',

    'nav.cofounder': 'Co-Fundador',

    

    // Common

    'common.connect_wallet': 'Conectar Carteira',

    'common.disconnect': 'Desconectar',

    'common.loading': 'Carregando...',

    'common.error': 'Erro',

    'common.success': 'Sucesso',

    'common.cancel': 'Cancelar',

    'common.confirm': 'Confirmar',

    'common.continue': 'Continuar',

    'common.close': 'Fechar',

    'common.copy': 'Copiar',

    'common.copied': 'Copiado!',

    

    // Landing

    'landing.title': 'Primum Tempus',

    'landing.subtitle': 'A Primeira Vez',

    'landing.description': 'Um ritual de 3 dias de compromisso. Assine cada dia. Ganhe seu lugar.',

    'landing.enter_ritual': 'Entrar no Ritual',

    'landing.learn_more': 'Saiba Mais',

    

    // Ritual

    'ritual.title': 'A Câmara',

    'ritual.start': 'Iniciar O Ritual',

    'ritual.sign': 'Fechar A Porta',

    'ritual.day': 'Dia',

    'ritual.complete': 'Completo',

    'ritual.pending': 'Pendente',

    'ritual.locked': 'Bloqueado',

    'ritual.failed': 'Falhou',

    'ritual.waiting': 'Aguardando',

    'ritual.next_sign_in': 'Próxima assinatura em',

    'ritual.completed': 'Ritual Completo!',

    'ritual.mint_nft': 'Cunhar Seu NFT',

    

    // Burn

    'burn.title': 'A Liberação',

    'burn.description': 'Queime seu NFT para reivindicar recompensas $RITUAL',

    'burn.select_nft': 'Selecionar NFT para Queimar',

    'burn.confirm_burn': 'Confirmar Queima',

    'burn.type_release': 'Digite RELEASE para confirmar',

    'burn.burn_nft': 'Queimar NFT',

    'burn.success': 'NFT Liberado!',

    'burn.rewards_claimed': 'Recompensas Reivindicadas',

    'burn.no_nfts': 'Nenhum NFT para Queimar',

    'burn.complete_first': 'Complete o ritual e cunhe seu NFT primeiro.',

    'burn.og_unlocked': 'Status OG Desbloqueado!',

    

    // Profile

    'profile.title': 'Seu Status',

    'profile.ritual_attempts': 'Tentativas de Ritual',

    'profile.nfts_earned': 'NFTs Ganhos',

    'profile.referrals': 'Indicações',

    'profile.total_earned': 'Total Ganho',

    'profile.referral_program': 'Programa de Indicação',

    'profile.referral_reward': 'Ganhe 50 $RITUAL para cada indicação bem-sucedida',

    'profile.your_code': 'Seu Código de Indicação',

    'profile.share_link': 'Link para Compartilhar',

    'profile.pending_rewards': 'Pendente',

    'profile.claim_rewards': 'Reivindicar Recompensas',

    'profile.unlock_referrals': 'Desbloquear Indicações',

    'profile.unlock_desc': 'Complete seu ritual para obter o status OG e desbloquear o programa de indicação.',

    'profile.your_nfts': 'Seus NFTs',

    'profile.achievements': 'Conquistas',

    

    // Leaderboard

    'leaderboard.title': 'Salão dos Guardiões',

    'leaderboard.description': 'Melhores participantes classificados por sequências e recompensas',

    'leaderboard.rank': 'Posição',

    'leaderboard.participant': 'Participante',

    'leaderboard.streak': 'Sequência',

    'leaderboard.earned': 'Ganho',

    

    // Achievements

    'achievements.title': 'Conquistas',

    'achievements.unlocked': 'Desbloqueado',

    'achievements.locked': 'Bloqueado',

    'achievements.progress': 'Progresso',

    

    // Roles

    'role.visitor': 'Visitante',

    'role.participant': 'Participante',

    'role.og': 'OG',

    'role.cofounder': 'Co-Fundador',

    'role.team': 'Equipe',

    

    // Treasury

    'treasury.title': 'Tesouraria Comunitária',

    'treasury.total_value': 'Valor Total',

    'treasury.distributed': 'Distribuído',

    'treasury.pending': 'Distribuição Pendente',

    

    // Footer

    'footer.rights': 'Todos os direitos reservados',

    'footer.terms': 'Termos',

    'footer.privacy': 'Privacidade',

  },

};



export interface I18nContextType {

  language: Language;

  setLanguage: (lang: Language) => void;

  t: (key: string) => string;

}



export const I18nContext = createContext<I18nContextType | null>(null);



export function useI18n() {

  const context = useContext(I18nContext);

  if (!context) {

    throw new Error('useI18n must be used within an I18nProvider');

  }

  return context;

}


