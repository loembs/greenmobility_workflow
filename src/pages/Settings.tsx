import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Shield, UserCog } from "lucide-react";

const users = [
  { id: "U001", name: "Ousmane Faye", email: "ousmane.faye@greenmobility.sn", role: "admin" },
  { id: "U002", name: "Marie Sarr", email: "marie.sarr@greenmobility.sn", role: "employé" },
  { id: "U003", name: "Cheikh Ndiaye", email: "cheikh.ndiaye@greenmobility.sn", role: "employé" },
];

const Settings = () => {
  const getRoleBadge = (role: string) => {
    return role === "admin" ? (
      <Badge variant="default">Admin</Badge>
    ) : (
      <Badge variant="secondary">Employé</Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Paramètres</h1>
        <p className="text-muted-foreground mt-1">Configuration et gestion des utilisateurs</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserCog className="h-5 w-5" />
            Utilisateurs internes
          </CardTitle>
          <CardDescription>
            Gérez les accès et les rôles des membres de votre équipe
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Nom</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Rôle</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.id}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{getRoleBadge(user.role)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        Modifier
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Rôles et permissions
          </CardTitle>
          <CardDescription>
            Description des différents niveaux d'accès
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-l-4 border-primary pl-4">
              <h4 className="font-semibold">Administrateur</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Accès complet à toutes les fonctionnalités, gestion des utilisateurs, paramètres système
              </p>
            </div>
            <div className="border-l-4 border-muted pl-4">
              <h4 className="font-semibold">Employé</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Gestion de la flotte, réservations et clients. Pas d'accès aux paramètres système
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
