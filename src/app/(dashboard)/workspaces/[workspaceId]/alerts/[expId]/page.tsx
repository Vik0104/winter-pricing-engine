"use client"
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { useGetAlerts } from "@/features/events/api/use-get-alerts";
import { statuses, dot } from '@/app/data/columndata/data';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Inbound from "@/components/problems/Inbound";

import HistoryAnalysis from "@/components/problems/HistoryAnalysis";
import InvProject from "@/components/problems/InvProject";
import Map from "@/components/problems/Map";
import Resolution from "@/components/problems/Resolution";
import TopCard from "@/components/problems/TopCard";

// eslint-disable-next-line @next/next/no-async-client-component
export default async function Page({
    params,
}: {
    params: Promise<{ expId: string }>
}) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const workspaceId = useWorkspaceId();
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { data: alerts } = useGetAlerts({ workspaceId });

    const expId = (await params).expId
    const exp = alerts?.documents.filter((alert) => alert.id === expId)[0]


    const status = statuses.find((status) => status.value === exp?.status)
    if (!status) {
        return null
    }

    const dots = dot.find((d) => d.value === exp?.severity)


    if (!dots) {
        return null
    }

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

  
    )

}






