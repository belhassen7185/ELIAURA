
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FileDown, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const invoices = [
  {
    id: "INV-001",
    client: "RapidExpress",
    date: "2023-11-15",
    status: "Payée",
    amount: "250.00 DT",
  },
  {
    id: "INV-002",
    client: "Chronopost",
    date: "2023-11-20",
    status: "En attente",
    amount: "150.00 DT",
  },
  {
    id: "INV-003",
    client: "Client Particulier A",
    date: "2023-11-22",
    status: "En retard",
    amount: "350.00 DT",
  },
    {
    id: "INV-004",
    client: "Client Particulier B",
    date: "2023-11-25",
    status: "Payée",
    amount: "450.00 DT",
  },
];


export default function FacturationPage() {
  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Facturation</h2>
          <p className="text-muted-foreground">
            Gérez et suivez toutes vos factures.
          </p>
        </div>
        <div className="flex items-center space-x-2">
            <Link href="/dashboard/facturation/creer">
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Créer une facture
                </Button>
            </Link>
            <Button variant="outline">
                <FileDown className="mr-2 h-4 w-4" />
                Exporter
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des factures</CardTitle>
          <CardDescription>
            Voici la liste des factures récentes.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>N° Facture</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell className="font-medium">{invoice.id}</TableCell>
                  <TableCell>{invoice.client}</TableCell>
                  <TableCell>{invoice.amount}</TableCell>
                  <TableCell>{invoice.date}</TableCell>
                  <TableCell>
                     <Badge variant={invoice.status === 'Payée' ? 'default' : invoice.status === 'En retard' ? 'destructive' : 'secondary'}>
                        {invoice.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
