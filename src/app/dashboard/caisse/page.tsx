
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useStock } from '@/hooks/use-stock';
import { DollarSign, PlusCircle, Receipt, Wallet, Download } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function CaissePage() {
  const { sales, transactions, addTransaction: addTransactionContext } = useStock();
  const { toast } = useToast();

  const [newTransactionDescription, setNewTransactionDescription] = useState('');
  const [newTransactionAmount, setNewTransactionAmount] = useState<number | ''>('');
  const [isExpenseDialogOpen, setIsExpenseDialogOpen] = useState(false);
  const [isDepositDialogOpen, setIsDepositDialogOpen] = useState(false);

  const totalRevenue = sales.reduce((sum, sale) => sum + sale.totalPrice, 0);
  
  const totalDeposits = transactions
    .filter((t) => t.type === 'deposit')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalRevenue + totalDeposits - totalExpenses;

  const resetForm = () => {
    setNewTransactionDescription('');
    setNewTransactionAmount('');
  };

  const handleOpenChange = (setter: React.Dispatch<React.SetStateAction<boolean>>) => (open: boolean) => {
    setter(open);
    if (!open) {
      resetForm();
    }
  };
  
  const handleAddTransaction = (type: 'deposit' | 'expense') => {
    if (newTransactionDescription && typeof newTransactionAmount === 'number' && newTransactionAmount > 0) {
      addTransactionContext(newTransactionDescription, newTransactionAmount, type);
      toast({
        title: type === 'expense' ? "Dépense ajoutée" : "Fonds ajoutés",
        description: `${newTransactionDescription} - ${newTransactionAmount.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT`,
      });
      resetForm();
      if (type === 'expense') {
        setIsExpenseDialogOpen(false);
      } else {
        setIsDepositDialogOpen(false);
      }
    } else {
        toast({
            variant: 'destructive',
            title: 'Erreur',
            description: 'Veuillez remplir correctement la description et le montant.',
        });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Caisse</h2>
        <p className="text-muted-foreground">
          Gérez les flux de trésorerie de votre point de vente.
        </p>
      </div>
      
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenus des Ventes</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalRevenue.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT
            </div>
            <p className="text-xs text-muted-foreground">Total des revenus des ventes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Autres Entrées</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalDeposits.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT
            </div>
            <p className="text-xs text-muted-foreground">Ex: fonds de caisse, factures</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dépenses</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalExpenses.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT
            </div>
             <p className="text-xs text-muted-foreground">Total des dépenses enregistrées</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reste en caisse</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${balance >= 0 ? '' : 'text-destructive'}`}>
              {balance.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT
            </div>
             <p className="text-xs text-muted-foreground">Solde actuel de la caisse</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <CardTitle>Journal des transactions</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
                Suivez toutes les entrées et sorties de caisse.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <AlertDialog open={isDepositDialogOpen} onOpenChange={handleOpenChange(setIsDepositDialogOpen)}>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full sm:w-auto">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter des fonds
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Ajouter des fonds en caisse</AlertDialogTitle>
                  <AlertDialogDescription>
                    Entrez une description et le montant de l'entrée de caisse.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="deposit-description">Description</Label>
                    <Input 
                      id="deposit-description" 
                      placeholder="Ex: Fonds de caisse initial" 
                      value={newTransactionDescription}
                      onChange={(e) => setNewTransactionDescription(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deposit-amount">Montant (DT)</Label>
                    <Input 
                      id="deposit-amount" 
                      type="number"
                      step="0.001"
                      placeholder="Ex: 200.000" 
                      value={newTransactionAmount}
                      onChange={(e) => setNewTransactionAmount(e.target.value === '' ? '' : parseFloat(e.target.value))}
                    />
                  </div>
                </div>
                <AlertDialogFooter>
                  <AlertDialogCancel>Annuler</AlertDialogCancel>
                  <AlertDialogAction onClick={() => handleAddTransaction('deposit')}>Enregistrer</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <AlertDialog open={isExpenseDialogOpen} onOpenChange={handleOpenChange(setIsExpenseDialogOpen)}>
              <AlertDialogTrigger asChild>
                <Button className="w-full sm:w-auto">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter une dépense
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Ajouter une nouvelle dépense</AlertDialogTitle>
                  <AlertDialogDescription>
                    Entrez les détails de la dépense ci-dessous.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="expense-description">Description</Label>
                    <Input 
                      id="expense-description" 
                      placeholder="Ex: Fournitures de nettoyage" 
                      value={newTransactionDescription}
                      onChange={(e) => setNewTransactionDescription(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expense-amount">Montant (DT)</Label>
                    <Input 
                      id="expense-amount" 
                      type="number"
                      step="0.001"
                      placeholder="Ex: 50.000" 
                      value={newTransactionAmount}
                      onChange={(e) => setNewTransactionAmount(e.target.value === '' ? '' : parseFloat(e.target.value))}
                    />
                  </div>
                </div>
                <AlertDialogFooter>
                  <AlertDialogCancel>Annuler</AlertDialogCancel>
                  <AlertDialogAction onClick={() => handleAddTransaction('expense')}>Enregistrer</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="w-full overflow-x-auto">
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.length > 0 ? (
                transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium">{transaction.description}</TableCell>
                    <TableCell className={transaction.type === 'expense' ? 'text-destructive' : ''}>
                        {transaction.type === 'expense' ? '-' : '+'}
                        {transaction.amount.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT
                    </TableCell>
                    <TableCell>{new Date(transaction.date).toLocaleString('fr-FR')}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center h-24">
                    Aucune transaction enregistrée.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
