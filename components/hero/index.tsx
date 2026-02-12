import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BadgeDollarSignIcon, DollarSign, Percent, Users } from "lucide-react";

export default function Hero() {
  return (
    <section className="grid gap-4 grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-center">
            <CardTitle className="text-lg sm:text-xl text-gray-800 select-none">
              Total vendas
            </CardTitle>
            <DollarSign className="h-4 w-4 ml-auto" />
          </div>
          <CardDescription>Total de vendas em 90 dias</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">R$ 12.345,67</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-center">
            <CardTitle className="text-lg sm:text-xl text-gray-800 select-none">
              Novos clientes
            </CardTitle>
            <Users className="h-4 w-4 ml-auto" />
          </div>
          <CardDescription>Total de novos clientes em 30 dias</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">127</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-center">
            <CardTitle className="text-lg sm:text-xl text-gray-800 select-none">
              Pedidos hoje
            </CardTitle>
            <Percent className="h-4 w-4 ml-auto" />
          </div>
          <CardDescription>Total de pedidos hoje</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-gray-900">67</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-center">
            <CardTitle className="text-lg sm:text-xl text-gray-800 select-none">
              Total pedidos
            </CardTitle>
            <BadgeDollarSignIcon className="h-4 w-4 ml-auto" />
          </div>
          <CardDescription>Total de pedidos em 90 dias</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-gray-900">2500</p>
        </CardContent>
      </Card>
    </section>
  );
}
