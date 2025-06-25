
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useStock } from '@/hooks/use-stock';
import { DollarSign, PlusCircle, Receipt, Wallet } from 'lucide-react';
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

type Expense = {
  id: string;
  description: string;
  amount: number;
  date: string;
};

export default function CaissePage() {
  const { sales } = useStock();
  const { toast } = useToast();

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [newExpenseDescription, setNewExpenseDescription] = useState('');
  const [newExpenseAmount, setNewExpenseAmount] = useState<number | ''>('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const totalRevenue = sales.reduce((sum, sale) => sum + sale.totalPrice, 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const balance = totalRevenue - totalExpenses;

  const handleAddExpense = () => {
    if (newExpenseDescription && typeof newExpenseAmount === 'number' && newExpenseAmount > 0) {
      const newExpense: Expense = {
        id: `expense_${Date.now()}`,
        description: newExpenseDescription,
        amount: newExpenseAmount,
        date: new Date().toISOString(),
      };
      setExpenses(prev => [newExpense, ...prev]);
      toast({
        title: "Dépense ajoutée",
        description: `${newExpenseDescription} - ${newExpenseAmount.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT`,
      });
      setNewExpenseDescription('');
      setNewExpenseAmount('');
      setIsDialogOpen(false);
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
        <h2 className="text-3xl font-bold tracking-tight">Caisse</h2>
        <p className="text-muted-foreground">
          Gérez les flux de trésorerie de votre point de vente.
        </p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fonds de caisse (Ventes)</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalRevenue.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT
            </div>
            <p className="text-xs text-muted-foreground">Total des revenus des ventes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dépenses</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalExpenses.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT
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
              {balance.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT
            </div>
             <p className="text-xs text-muted-foreground">Solde actuel de la caisse</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Journal des dépenses</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
                Suivez toutes les dépenses effectuées.
            </p>
          </div>
          <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <AlertDialogTrigger asChild>
              <Button>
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
                  <Label htmlFor="description">Description</Label>
                  <Input 
                    id="description" 
                    placeholder="Ex: Fournitures de nettoyage" 
                    value={newExpenseDescription}
                    onChange={(e) => setNewExpenseDescription(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Montant (DT)</Label>
                  <Input 
                    id="amount" 
                    type="number"
                    placeholder="Ex: 50.00" 
                    value={newExpenseAmount}
                    onChange={(e) => setNewExpenseAmount(e.target.value === '' ? '' : parseFloat(e.target.value))}
                  />
                </div>
              </div>
              <AlertDialogFooter>
                <AlertDialogCancel>Annuler</AlertDialogCancel>
                <AlertDialogAction onClick={handleAddExpense}>Enregistrer</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.length > 0 ? (
                expenses.map((expense) => (
                  <TableRow key={expense.id}>
                    <TableCell className="font-medium">{expense.description}</TableCell>
                    <TableCell>{expense.amount.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT</TableCell>
                    <TableCell>{new Date(expense.date).toLocaleString('fr-FR')}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center h-24">
                    Aucune dépense enregistrée.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
