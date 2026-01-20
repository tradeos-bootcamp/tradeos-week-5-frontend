import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/app/providers/ThemeProvider';
import { ReduxProvider } from '@/app/providers/ReduxProvider';
import { AppRoutes } from '@/routes/AppRoutes';
import '@/styles/globals.css';

const queryClient = new QueryClient();

function App() {
  return (
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <ReduxProvider>
          <ThemeProvider defaultTheme="dark" storageKey="tradeos-ui-theme">
            <AppRoutes />
            <Toaster />
          </ThemeProvider>
        </ReduxProvider>
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App;
