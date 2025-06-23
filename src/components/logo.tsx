import { Box } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 text-lg font-bold text-primary">
      <Box className="h-6 w-6" />
      <span>StockSync</span>
    </div>
  );
}
