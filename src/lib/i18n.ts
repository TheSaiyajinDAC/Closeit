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
    'landing.description': 'A 3-day ritual of commitment. Sign each day. Earn your place.',
    'landing.enter_ritual': 'Enter The Ritual',
    'landing.learn_more': 'Learn More',
    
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
    
    // Roles
    'role.visitor': 'Visitor',
    'role.participant': 'Participant',
    'role.og': 'OG',
    'role.cofounder': 'Co-Founder',
    'role.team': 'Team',
    
    // Treasury
    'treasury.title': 'Community Treasury',
    'treasury.total_value': 'Total Value',
    'treasury.distributed': 'Distributed',
    'treasury.pending': 'Pending Distribution',
    
    // Footer
    'footer.rights': 'All rights reserved',
    'footer.terms': 'Terms',
    'footer.privacy': 'Privacy',
  },
  es: {
    // Navigation
    'nav.ritual': 'El Ritual',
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
    'landing.description': 'Un ritual de 3 días de compromiso. Firma cada día. Gana tu lugar.',
    'landing.enter_ritual': 'Entrar al Ritual',
    'landing.learn_more': 'Más Información',
    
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
    
    // Roles
    'role.visitor': 'Visitante',
    'role.participant': 'Participante',
    'role.og': 'OG',
    'role.cofounder': 'Co-Fundador',
    'role.team': 'Equipo',
    
    // Treasury
    'treasury.title': 'Tesorería Comunitaria',
    'treasury.total_value': 'Valor Total',
    'treasury.distributed': 'Distribuido',
    'treasury.pending': 'Distribución Pendiente',
    
    // Footer
    'footer.rights': 'Todos los derechos reservados',
    'footer.terms': 'Términos',
    'footer.privacy': 'Privacidad',
  },
  de: {
    // Navigation
    'nav.ritual': 'Das Ritual',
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
