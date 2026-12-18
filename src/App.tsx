import { BrowserRouter } from 'react-router-dom';
import { SplashScreen } from '@/components/brand/SplashScreen';
import { AppLayout } from '@/layouts/AppLayout';
import { AppRoutes } from '@/routes/AppRoutes';
import { AppProvider } from '@/services/appContext';

export function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <SplashScreen />
        <AppLayout>
          <AppRoutes />
        </AppLayout>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
