import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getProductByIdAction } from '../actions/get-product-by-id.action';
import type { Product } from '@/interfaces/product.interface';
import { createUpdateProductAction } from '../actions/create-update-product.action';

export const useProduct = (id: string) => {
  const queryCLient = useQueryClient();

  // Siuempre se monta automaticamente
  const query = useQuery({
    queryKey: ['product', { id }],
    queryFn: () => getProductByIdAction(id),
    retry: false,
    staleTime: 1000 * 60 * 5,
    // Si es false, la consulta se queda "congelada" y no se disparará hasta que la condición cambie a verdadera.
    enabled: !!id,
  });

  // No se llama instantaneamente cuando el hook se monta
  const mutation = useMutation({
    // Ya recibe el producto y se lo pasa a la funcion
    mutationFn: createUpdateProductAction,
    // Tb recibe el producto, dentro de aqui se puede invalidad cache, actualizar queryData...
    onSuccess: (product: Product) => {
      // Asi evito que tanstacjk cargue de su cache y no me renderice los nuevos cambios, fuerza la nueva peticion
      queryCLient.invalidateQueries({ queryKey: ['products'] });
      queryCLient.invalidateQueries({ queryKey: ['product', { id: product.id }] });
      // Aqui actualizo el queryData, aqui cuando vuelvo a entrar me vito otra peticion http para calcular la data, la asigno antes
      queryCLient.setQueryData(['products', { id: product.id }], product);
      console.log('OK', product);
    },
  });

  return {
    ...query,
    mutation,
  };
};
