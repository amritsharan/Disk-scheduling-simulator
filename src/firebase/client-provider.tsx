
'use client';

import { useMemo, type ReactNode } from 'react';
import { initializeFirebase, FirebaseProvider } from '@/firebase';

export const FirebaseClientProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const firebaseContextValue = useMemo(() => {
    const { firebaseApp, auth, firestore } = initializeFirebase();
    return { firebaseApp, auth, firestore };
  }, []);

  return <FirebaseProvider value={firebaseContextValue}>{children}</FirebaseProvider>;
};
