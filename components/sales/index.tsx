import { Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { AvatarImage, Avatar, AvatarFallback } from "../ui/avatar";

export default function Sales() {
  return (
    <Card className="flex-1">
      <CardHeader>
        <div className="flex items-center justify-center">
          <CardTitle className="text-lg sm:text-xl text-gray-800 select-none">
            Últimos clientes
          </CardTitle>
          <Users className="h-4 w-4 ml-auto" />
        </div>
        <CardDescription>Novos clientes nas últimas 24h</CardDescription>
      </CardHeader>
      <CardContent>
        <article className="flex items-center gap-2 border-b py-2">
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://github.com/kaynanoliveira.png" />
            <AvatarFallback>KO</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-semibold font-medium">Kaynan Oliveira</p>
            <span className="text-sm text-gray-500">kaynan@gmail.com</span>
          </div>
        </article>
        <article className="flex items-center gap-2 border-b py-2">
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://github.com/kaynanoliveira.png" />
            <AvatarFallback>KO</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-semibold font-medium">Kaynan Oliveira</p>
            <span className="text-sm text-gray-500">kaynan@gmail.com</span>
          </div>
        </article>
        <article className="flex items-center gap-2 border-b py-2">
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://github.com/kaynanoliveira.png" />
            <AvatarFallback>KO</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-semibold font-medium">Kaynan Oliveira</p>
            <span className="text-sm text-gray-500">kaynan@gmail.com</span>
          </div>
        </article>
        <article className="flex items-center gap-2 border-b py-2">
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://github.com/kaynanoliveira.png" />
            <AvatarFallback>KO</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-semibold font-medium">Kaynan Oliveira</p>
            <span className="text-sm text-gray-500">kaynan@gmail.com</span>
          </div>
        </article>
      </CardContent>
    </Card>
  );
}
