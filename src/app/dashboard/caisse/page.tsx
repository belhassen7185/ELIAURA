import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function CaissePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Caisse</h2>
        <p className="text-muted-foreground">
          Gérez les transactions de la caisse.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Journal de caisse</CardTitle>
          <CardDescription>
            Cette fonctionnalité est en cours de développement.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Le contenu de la page Caisse apparaîtra ici.</p>
        </CardContent>
      </Card>
    </div>
  );
}
