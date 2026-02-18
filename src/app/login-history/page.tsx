'use client';

import { useUser, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Header } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { useState, useEffect } from 'react';
import type { LoginHistory } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function LoginHistoryItem({ history }: { history: LoginHistory & { id: string } }) {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  const loginDate = (history.timestamp as any)?.toDate ? (history.timestamp as any).toDate() : new Date(history.timestamp);

  return (
    <TableRow>
      <TableCell>{isClient ? format(loginDate, "PPP p") : <Skeleton className="h-4 w-[250px]" />}</TableCell>
      <TableCell className="font-mono text-xs">{history.userAgent}</TableCell>
    </TableRow>
  );
}

export default function LoginHistoryPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.replace('/signin');
    }
  }, [user, isUserLoading, router]);

  const historyQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
        collection(firestore, 'users', user.uid, 'loginHistory'), 
        orderBy('timestamp', 'desc'),
        limit(20)
    );
  }, [user, firestore]);

  const { data: loginHistory, isLoading: historyLoading } = useCollection(historyQuery);

  if (isUserLoading || (!user && !isUserLoading)) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow container mx-auto p-4 md:p-8 flex items-center justify-center">
          <p>Loading...</p>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Simulation Dashboard
            </Link>
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Login History</CardTitle>
            <CardDescription>Here are your most recent login events.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Device / Browser</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {historyLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><Skeleton className="h-4 w-[250px]" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-full" /></TableCell>
                    </TableRow>
                  ))
                ) : (
                  loginHistory?.map((item) => <LoginHistoryItem key={item.id} history={item as LoginHistory & { id: string }} />)
                )}
                {!historyLoading && loginHistory?.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={2} className="text-center py-8">No login history found.</TableCell>
                    </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
