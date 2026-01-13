"use client";
import { columns } from "@/features/events/components/columns"
import { DataTable } from "@/features/events/components/data-table";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";


import { useGetAlerts } from "@/features/events/api/use-get-alerts";


export default function AlertsPage() {

    const workspaceId = useWorkspaceId();
    const { data: alerts } = useGetAlerts({ workspaceId });

    console.log("Fetched alerts:", alerts);

    // Filter alerts by label 'inventory'
    const filteredAlerts = alerts?.documents.filter(alert => alert.label === 'Inventory') ?? [];
    console.log("Filtered alerts:", filteredAlerts);

    return (
        <div>
            <DataTable 
                columns={columns} 
                data={filteredAlerts.map(alert => ({
                    ...alert,
                    expId: alert.expId || '' // Provide default empty string for expId
                }))} 
            />
        </div>
    )
}
