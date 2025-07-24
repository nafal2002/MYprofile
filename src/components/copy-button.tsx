
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Check, Mail } from 'lucide-react';

type CopyButtonProps = {
  textToCopy: string;
};

export function CopyButton({ textToCopy }: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setIsCopied(true);
      toast({
        title: 'Disalin!',
        description: 'Alamat email telah disalin ke papan klip.',
      });
      setTimeout(() => setIsCopied(false), 2000); // Reset icon after 2 seconds
    } catch (err) {
      console.error('Gagal menyalin teks: ', err);
      toast({
        variant: 'destructive',
        title: 'Oops!',
        description: 'Gagal menyalin alamat email.',
      });
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={handleCopy}
      className="transition-all duration-300 hover:scale-110 hover:bg-accent/20"
      aria-label="Salin alamat email"
    >
      {isCopied ? (
        <Check className="h-5 w-5 text-green-500" />
      ) : (
        <Mail className="h-5 w-5" />
      )}
    </Button>
  );
}

    