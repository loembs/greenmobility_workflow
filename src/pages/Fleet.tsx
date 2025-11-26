import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Search, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const vehicles = [
  { id: "V001", type: "Tesla Model 3", autonomy: "450 km", status: "disponible", lastUsed: "2025-11-24" },
  { id: "V002", type: "Renault Zoe", autonomy: "395 km", status: "en location", lastUsed: "2025-11-26" },
  { id: "V003", type: "Nissan Leaf", autonomy: "385 km", status: "maintenance", lastUsed: "2025-11-20" },
  { id: "V004", type: "Peugeot e-208", autonomy: "340 km", status: "disponible", lastUsed: "2025-11-25" },
  { id: "V005", type: "Hyundai Kona", autonomy: "484 km", status: "disponible", lastUsed: "2025-11-23" },
  { id: "V006", type: "Volkswagen ID.3", autonomy: "420 km", status: "en location", lastUsed: "2025-11-26" },
  { id: "V007", type: "BMW i3", autonomy: "310 km", status: "disponible", lastUsed: "2025-11-22" },
  { id: "V008", type: "Tesla Model 3", autonomy: "450 km", status: "maintenance", lastUsed: "2025-11-18" },
];

const Fleet = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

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

  const filteredVehicles = vehicles.filter((v) => {
    const matchesStatus = statusFilter === "all" || v.status === statusFilter;
    const matchesSearch = v.type.toLowerCase().includes(searchQuery.toLowerCase()) || v.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestion de la flotte</h1>
          <p className="text-muted-foreground mt-1">Gérez vos véhicules électriques</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Ajouter un véhicule
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des véhicules</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un véhicule..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filtrer par statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="disponible">Disponible</SelectItem>
                <SelectItem value="en location">En location</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Type de véhicule</TableHead>
                  <TableHead>Autonomie</TableHead>
                  <TableHead>État</TableHead>
                  <TableHead>Dernière utilisation</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVehicles.map((vehicle) => (
                  <TableRow key={vehicle.id}>
                    <TableCell className="font-medium">{vehicle.id}</TableCell>
                    <TableCell>{vehicle.type}</TableCell>
                    <TableCell>{vehicle.autonomy}</TableCell>
                    <TableCell>{getStatusBadge(vehicle.status)}</TableCell>
                    <TableCell>{vehicle.lastUsed}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate(`/fleet/${vehicle.id}`)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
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

export default Fleet;
