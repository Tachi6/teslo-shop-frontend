import { CustomPagination } from '@/components/custom/CustomPagination';
import type { Gender } from '@/interfaces/product.interface';
import { CustomJumbotron } from '@/shop/components/CustomJumbotron';
import { ProductsGrid } from '@/shop/components/ProductsGrid';
import { useProducts } from '@/shop/hooks/useProducts';
import { useParams } from 'react-router';
import { HomePage } from '../home/HomePage';

const GENDERS: Record<Gender, string> = {
  men: 'Hombres',
  women: 'Mujeres',
  kid: 'Niños',
  unisex: 'Unisex',
};

export const GenderPage = () => {
  const { gender } = useParams();
  const { data } = useProducts();

  const genderLabel = GENDERS[gender as Gender];

  if (!genderLabel) return <HomePage />;

  return (
    <>
      <>
        <CustomJumbotron title={`Productos para ${genderLabel}`} />

        <ProductsGrid products={data?.products || []} />

        <CustomPagination totalPages={data?.pages || 0} />
      </>
    </>
  );
};
