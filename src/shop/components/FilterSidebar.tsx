import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useSearchParams } from 'react-router';

const sizes = [
  { id: 'xs', label: 'XS' },
  { id: 's', label: 'S' },
  { id: 'm', label: 'M' },
  { id: 'l', label: 'L' },
  { id: 'xl', label: 'XL' },
  { id: 'xxl', label: 'XXL' },
] as const;

interface Price {
  id: string;
  label: string;
}

const prices: Price[] = [
  {
    id: 'any',
    label: 'Cualquier precio',
  },
  {
    id: '0-50',
    label: '$0-$50',
  },
  {
    id: '50-100',
    label: '$50-$100',
  },
  {
    id: '100-200',
    label: '$100-$200',
  },
  {
    id: '200~',
    label: '$200+',
  },
];

export const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentSizes = searchParams.get('sizes')?.split('-').filter(Boolean) || [];
  const currentPrice = searchParams.get('price') || 'any';

  const handleSizeChange = (newSize: (typeof sizes)[number]['id']) => {
    const newSizes = currentSizes.includes(newSize)
      ? currentSizes.filter((size) => size !== newSize)
      : [...currentSizes.filter((size) => size !== ''), newSize];

    // Cambio pagina para que regrese al principio al cambira la talla
    searchParams.set('page', '1');
    searchParams.set('sizes', newSizes.join('-'));
    setSearchParams(searchParams);
  };
  const handlePriceChange = (price: string) => {
    searchParams.set('page', '1');
    searchParams.set('price', price);
    setSearchParams(searchParams);
  };

  return (
    <div className="w-64 space-y-6">
      <div>
        <h3 className="font-semibold text-lg mb-4">Filtros</h3>
      </div>

      {/* Sizes */}
      <div className="space-y-4">
        <h4 className="font-medium">Tallas</h4>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <Button
              key={size.id}
              variant={currentSizes.includes(size.id) ? 'default' : 'outline'}
              //variant="outline"
              size="sm"
              className="h-8"
              // Deberia validar mas global la talla
              onClick={() => handleSizeChange(size.id)}
            >
              {size.label}
            </Button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div className="space-y-4">
        <h4 className="font-medium">Precio</h4>
        <RadioGroup defaultValue="" className="space-y-3">
          {prices.map((price) => (
            <div key={`price-${price.id}`} className="flex items-center space-x-2">
              <RadioGroupItem
                value={price.id}
                id={price.id}
                checked={currentPrice === price.id}
                onClick={() => handlePriceChange(price.id)}
              />
              <Label htmlFor="priceAny" className="text-sm cursor-pointer">
                {price.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
};
