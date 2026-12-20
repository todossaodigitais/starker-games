import { Navigate, Route, Routes } from 'react-router-dom';
import { SuperAdminPage } from '@/admin/SuperAdminPage';
import { CommunityFriendsPage } from '@/community/CommunityFriendsPage';
import { RoomsLobbyPage } from '@/online/RoomsLobbyPage';
import { GameCollectionPage } from '@/pages/GameCollectionPage';
import { GamePlayPage } from '@/pages/GamePlayPage';
import { GamesCatalogPage } from '@/pages/GamesCatalogPage';
import { HomePage } from '@/pages/HomePage';
import { InstitutionalPortalPage } from '@/pages/InstitutionalPortalPage';
import { NotificationsPage } from '@/notifications/NotificationsPage';
import { StarkerPremiumPage } from '@/premium/StarkerPremiumPage';
import { ProfileProgressionPage } from '@/profile/ProfileProgressionPage';
import { StarkerSecurityPage } from '@/security/StarkerSecurityPage';
import { SettingsFullPage } from '@/settings/SettingsFullPage';
import { StarkerStorePage } from '@/store/StarkerStorePage';
import { StarkerArenaPage } from '@/tournaments/StarkerArenaPage';
import { StarkerWalletPage } from '@/wallet/StarkerWalletPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/jogos" element={<GamesCatalogPage />} />
      <Route path="/jogos/:collectionId" element={<GameCollectionPage />} />
      <Route path="/jogar/:slug" element={<GamePlayPage />} />
      <Route path="/salas" element={<RoomsLobbyPage />} />
      <Route path="/amigos" element={<CommunityFriendsPage />} />
      <Route path="/torneios" element={<StarkerArenaPage />} />
      <Route path="/loja" element={<StarkerStorePage />} />
      <Route path="/carteira" element={<StarkerWalletPage />} />
      <Route path="/perfil" element={<ProfileProgressionPage />} />
      <Route path="/notificacoes" element={<NotificationsPage />} />
      <Route path="/configuracoes" element={<SettingsFullPage />} />
      <Route path="/premium" element={<StarkerPremiumPage />} />
      <Route path="/seguranca" element={<StarkerSecurityPage />} />
      <Route path="/institucional" element={<InstitutionalPortalPage />} />
      <Route path="/admin" element={<SuperAdminPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
