import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";

interface SellerData {
  id: number;
  name: string;
  bookedCalls: number;
  qualifiedPercent: number;
  showRate: number;
  noShowPercent: number;
  revenue: number;
}

interface SellerLeaderboardProps {
  data: SellerData[];
}

export function SellerLeaderboard({ data }: SellerLeaderboardProps) {
  return (
    <Card className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Seller Leaderboard (This Week)
        </h3>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow className="border-b border-gray-200">
              <TableHead className="text-gray-700 font-semibold">
                Seller
              </TableHead>
              <TableHead className="text-gray-700 font-semibold text-right">
                Booked Calls
              </TableHead>
              <TableHead className="text-gray-700 font-semibold text-right">
                Qualified %
              </TableHead>
              <TableHead className="text-gray-700 font-semibold text-right">
                Show Rate
              </TableHead>
              <TableHead className="text-gray-700 font-semibold text-right">
                No-Show %
              </TableHead>
              <TableHead className="text-gray-700 font-semibold text-right">
                Revenue
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((seller) => (
              <TableRow
                key={seller.id}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <TableCell className="text-gray-900 font-medium">
                  {seller.name}
                </TableCell>
                <TableCell className="text-right text-gray-700">
                  {seller.bookedCalls}
                </TableCell>
                <TableCell className="text-right text-gray-700">
                  {seller.qualifiedPercent.toFixed(1)}%
                </TableCell>
                <TableCell className="text-right text-gray-700">
                  {seller.showRate.toFixed(1)}%
                </TableCell>
                <TableCell className="text-right text-gray-700">
                  {seller.noShowPercent.toFixed(1)}%
                </TableCell>
                <TableCell className="text-right text-gray-700 font-medium">
                  ${seller.revenue.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
