import * as mod from '@/hooks/useAddToCart';

export function useCartAdder() {
  const hook = mod.useAddToCart ?? mod.default;
  const adder = hook();
  return (product) => {
    if (typeof adder === 'function') return adder(product);
    if (adder?.addToCart) return adder.addToCart(product);
    if (adder?.add) return adder.add(product);
    if (adder?.mutate) return adder.mutate(product);
  };
}
