import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Phone, Calendar } from "lucide-react";

const ClientDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const client = {
    id: id,
    name: "Amadou Diop",
    phone: "+221 77 123 45 67",
    email: "amadou.diop@email.com",
    registeredDate: "2024-06-15",
    totalReservations: 5,
    totalSpent: "650,000 FCFA",
    reservationHistory: [
      { id: "R001", vehicle: "Tesla Model 3", start: "2025-11-26", end: "2025-11-28", price: "150,000 FCFA", status: "en cours" },
      { id: "R007", vehicle: "Renault Zoe", start: "2025-10-15", end: "2025-10-17", price: "120,000 FCFA", status: "terminée" },
      { id: "R012", vehicle: "Nissan Leaf", start: "2025-09-20", end: "2025-09-22", price: "110,000 FCFA", status: "terminée" },
      { id: "R018", vehicle: "Peugeot e-208", start: "2025-08-10", end: "2025-08-12", price: "100,000 FCFA", status: "terminée" },
      { id: "R023", vehicle: "Hyundai Kona", start: "2025-07-05", end: "2025-07-07", price: "140,000 FCFA", status: "terminée" },
    ],
  };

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

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate("/clients")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{client.name}</h1>
          <p className="text-muted-foreground mt-1">ID: {client.id}</p>
        </div>
        <Button>Nouvelle réservation</Button>
      </div>

      {/* Client Info Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contact</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-3 w-3 text-muted-foreground" />
                <span>{client.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-3 w-3 text-muted-foreground" />
                <span className="truncate">{client.email}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Réservations</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{client.totalReservations}</div>
            <p className="text-xs text-muted-foreground">Depuis {client.registeredDate}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total dépensé</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{client.totalSpent}</div>
            <p className="text-xs text-muted-foreground">Chiffre d'affaires généré</p>
          </CardContent>
        </Card>
      </div>

      {/* Reservation History */}
      <Card>
        <CardHeader>
          <CardTitle>Historique des réservations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {client.reservationHistory.map((reservation) => (
              <div key={reservation.id} className="flex items-center justify-between py-3 border-b last:border-0">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <p className="font-medium text-sm">{reservation.vehicle}</p>
                    {getStatusBadge(reservation.status)}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {reservation.start} → {reservation.end}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sm">{reservation.price}</p>
                  <p className="text-xs text-muted-foreground">{reservation.id}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClientDetail;
