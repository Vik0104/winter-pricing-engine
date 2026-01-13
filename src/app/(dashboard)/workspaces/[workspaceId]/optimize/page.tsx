import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Inbound from "@/components/problems/Inbound";

import HistoryAnalysis from "@/components/problems/HistoryAnalysis";
import InvProject from "@/components/problems/InvProject";
import Map from "@/components/problems/Map";
import Resolution from "@/components/problems/Resolution";
import TopCard from "@/components/problems/TopCard";

export default function Optimizer() {
  return (
    <div>
      <TopCard />
      <div className="grid grid-cols-2 gap-6 rounded-lg">
        <div className="flex flex-col gap-y-4">
          <InvProject />
          <Map />
        </div>

        <div className="flex flex-col gap-y-4">
          <Card className="text-blue-900">
            <CardContent>
            <Inbound />
            <HistoryAnalysis />
            <Resolution />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
