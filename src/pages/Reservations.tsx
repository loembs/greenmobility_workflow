import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search } from "lucide-react";
import { useState } from "react";

const reservations = [
  { id: "R001", client: "Amadou Diop", vehicle: "Tesla Model 3", start: "2025-11-26", end: "2025-11-28", price: "150,000 FCFA", status: "en cours" },
  { id: "R002", client: "Fatou Sall", vehicle: "Renault Zoe", start: "2025-11-25", end: "2025-11-27", price: "120,000 FCFA", status: "confirmée" },
  { id: "R003", client: "Moussa Kane", vehicle: "Nissan Leaf", start: "2025-11-20", end: "2025-11-22", price: "110,000 FCFA", status: "terminée" },
  { id: "R004", client: "Aïssatou Ndiaye", vehicle: "Peugeot e-208", start: "2025-11-27", end: "2025-11-29", price: "100,000 FCFA", status: "confirmée" },
  { id: "R005", client: "Ibrahima Sarr", vehicle: "Hyundai Kona", start: "2025-11-28", end: "2025-11-30", price: "140,000 FCFA", status: "confirmée" },
  { id: "R006", client: "Khady Diallo", vehicle: "BMW i3", start: "2025-11-18", end: "2025-11-20", price: "95,000 FCFA", status: "terminée" },
];

const Reservations = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusBadge = (status: string) => {
    const variants = {
      "en cours": "default",
      confirmée: "secondary",
      terminée: "outline",
    } as const;

    return (
      <Badge variant={variants[status as keyof typeof variants] || "default"}>
        {status}
      </Badge>
    );
  };

  const filteredReservations = reservations.filter((r) =>
    r.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.vehicle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Gestion des réservations</h1>
        <p className="text-muted-foreground mt-1">Suivez toutes les réservations de véhicules</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des réservations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher une réservation..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Véhicule</TableHead>
                  <TableHead>Date début</TableHead>
                  <TableHead>Date fin</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredReservations.map((reservation) => (
                  <TableRow key={reservation.id}>
                    <TableCell className="font-medium">{reservation.id}</TableCell>
                    <TableCell>{reservation.client}</TableCell>
                    <TableCell>{reservation.vehicle}</TableCell>
                    <TableCell>{reservation.start}</TableCell>
                    <TableCell>{reservation.end}</TableCell>
                    <TableCell>{reservation.price}</TableCell>
                    <TableCell>{getStatusBadge(reservation.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reservations;
