import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Wrench, Calendar, MapPin, Battery, Gauge, AlertCircle } from "lucide-react";

const VehicleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data - would come from API
  const vehicle = {
    id: id,
    type: "Tesla Model 3",
    status: "disponible",
    battery: 85,
    autonomy: "450 km",
    maxSpeed: "225 km/h",
    location: "Dakar, Plateau",
    lastMaintenance: "2025-10-15",
    totalKm: "12,500 km",
    maintenanceHistory: [
      { date: "2025-10-15", type: "Révision complète", cost: "250,000 FCFA" },
      { date: "2025-08-20", type: "Changement pneus", cost: "180,000 FCFA" },
      { date: "2025-06-10", type: "Contrôle technique", cost: "50,000 FCFA" },
    ],
    reservations: [
      { client: "Amadou Diop", start: "2025-11-20", end: "2025-11-22" },
      { client: "Fatou Sall", start: "2025-11-15", end: "2025-11-17" },
    ],
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      disponible: "default",
      "en location": "secondary",
      maintenance: "destructive",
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
        <Button variant="ghost" size="sm" onClick={() => navigate("/fleet")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{vehicle.type}</h1>
          <p className="text-muted-foreground mt-1">ID: {vehicle.id}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Wrench className="h-4 w-4 mr-2" />
            Marquer en maintenance
          </Button>
          <Button>
            <Calendar className="h-4 w-4 mr-2" />
            Voir réservations
          </Button>
        </div>
      </div>

      {/* Vehicle Info Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">État</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {getStatusBadge(vehicle.status)}
            <p className="text-xs text-muted-foreground mt-2">Opérationnel</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Batterie</CardTitle>
            <Battery className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{vehicle.battery}%</div>
            <p className="text-xs text-muted-foreground">Autonomie: {vehicle.autonomy}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vitesse max</CardTitle>
            <Gauge className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vehicle.maxSpeed}</div>
            <p className="text-xs text-muted-foreground">Performance optimale</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Localisation</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-medium">{vehicle.location}</div>
            <p className="text-xs text-muted-foreground">Dernière position GPS</p>
          </CardContent>
        </Card>
      </div>

      {/* Maintenance History */}
      <Card>
        <CardHeader>
          <CardTitle>Historique de maintenance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {vehicle.maintenanceHistory.map((maintenance, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
                <div>
                  <p className="font-medium text-sm">{maintenance.type}</p>
                  <p className="text-xs text-muted-foreground">{maintenance.date}</p>
                </div>
                <span className="text-sm font-medium">{maintenance.cost}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Reservations */}
      <Card>
        <CardHeader>
          <CardTitle>Réservations récentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {vehicle.reservations.map((reservation, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b last:border-0">
                <div>
                  <p className="font-medium text-sm">{reservation.client}</p>
                  <p className="text-xs text-muted-foreground">
                    {reservation.start} → {reservation.end}
                  </p>
                </div>
                <Button variant="ghost" size="sm">Détails</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VehicleDetail;
