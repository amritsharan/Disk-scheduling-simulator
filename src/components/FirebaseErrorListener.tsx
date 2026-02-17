
'use client';

import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import type { FirestorePermissionError } from '@/firebase/errors';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handleError = (error: FirestorePermissionError) => {
      // The custom error provides a rich context object.
      // We can display this to the developer in a toast.
      toast({
        variant: 'destructive',
        title: 'Firestore Permission Error',
        description: (
          <div className="mt-4">
            <p className="text-sm">Your request was denied by security rules.</p>
            <pre className="mt-2 w-full rounded-md bg-slate-950 p-4">
              <code className="text-white text-xs">{JSON.stringify(error.context, null, 2)}</code>
            </pre>
          </div>
        ),
        duration: 20000
      });
    };

    errorEmitter.on('permission-error', handleError);

    return () => {
      errorEmitter.removeListener('permission-error', handleError);
    };
  }, [toast]);

  return null;
}
