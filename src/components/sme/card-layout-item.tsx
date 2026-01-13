
import Link from "next/link";
import { Badge } from "../ui/badge";

export function InventoryCard({ data }: { data: any }) {
  return (
    <div className="overflow-y-auto h-full space-y-2">
      {data.map((transaction: any) => (
        <Link
          key={transaction.id}
          href={transaction.href}
          className="bg-sky-50 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50"
        >
          <div className="flex items-center">
            <div>
              <h3 className="font-medium text-lg text-blue-900">{transaction.name}</h3>
           
            </div>
          </div>
          <div className="text-right">
            <Badge
              className="text-lg font-medium bg-sky-900 text-white rounded-full "
            >
            {transaction.amount}
            </Badge>
           
          </div>
        </Link>
      ))}
    </div>
  );
}
export function LogisticsCard({ data }: { data: any }) {
  return (
    <div className="overflow-y-auto h-full space-y-2">
      {data.map((transaction: any) => (
        <Link
          key={transaction.id}
          href={transaction.href}
          className="bg-amber-100 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50"
        >
          <div className="flex items-center">
            <div>
              <h3 className="font-medium text-lg text-amber-900">{transaction.name}</h3>
           
            </div>
          </div>
          <div className="text-right">
            <Badge
              className="text-lg font-medium bg-amber-900 text-white rounded-full"
            >
            {transaction.amount}
            </Badge>
           
          </div>
        </Link>
      ))}
    </div>
  );
}
export function CapacityCard({ data }: { data: any }) {
  return (
    <div className="overflow-y-auto h-full space-y-2">
      {data.map((transaction: any) => (
        <Link
          key={transaction.id}
          href={transaction.href}
          className="bg-gray-100 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50"
        >
          <div className="flex items-center">
            <div>
              <h3 className="font-medium text-lg text-gray-900">{transaction.name}</h3>
            </div>
          </div>
          <div className="text-right">
            <Badge
              className="text-lg font-medium bg-gray-900 text-white rounded-full"
            >
              {transaction.amount}
            </Badge>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function OrdersCard({ data }: { data: any }) {
  return (
    <div className="overflow-y-auto h-full space-y-2">
      {data.map((transaction: any) => (
        <Link
          key={transaction.id}
          href={transaction.href}
          className="bg-pink-100 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50"
        >
          <div className="flex items-center">
            <div>
              <h3 className="font-medium text-lg text-pink-900">{transaction.name}</h3>
            </div>
          </div>
          <div className="text-center">
            <Badge
              className="text-lg font-medium border border-pink-900 bg-pink-900 text-white rounded-full"
            >
              {transaction.amount}
            </Badge>
          </div>
        </Link>
      ))}
    </div>
  );
}
