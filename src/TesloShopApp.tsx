import type { PropsWithChildren } from 'react';
import { RouterProvider } from 'react-router';
import { appRouter } from './app.router';
import { QueryClientProvider, QueryClient, useQuery } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from 'sonner';
import { CustomFullScreenLoading } from './components/custom/CustomFullScreenLoading';
import { useAuthStore } from './auth/store/auth.store';

const queryClient = new QueryClient();

const CheckAuthProvider = ({ children }: PropsWithChildren) => {
  const { checkAuthStatus } = useAuthStore();

  const { isLoading } = useQuery({
    queryKey: ['auth'],
    queryFn: checkAuthStatus,
    retry: false,
    // Ejecuta la petición al servidor automáticamente cada cierto tiempo, sin que el usuario tenga que hacer nada.
    refetchInterval: 1000 * 60 * 1.5,
    // Cada vez que el usuario vuelve a poner el foco en la pestaña de tu aplicación (por ejemplo, después de haber estado en Twitter o en otra ventana), la query se dispara de nuevo.
    refetchOnWindowFocus: true,
  });

  if (isLoading) return <CustomFullScreenLoading />;

  return children;
};

export const TesloShopApp = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <CheckAuthProvider>
        <RouterProvider router={appRouter} />
      </CheckAuthProvider>
      {/* The rest of your application */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};
