'use client';

import { DataTable } from '@/components/data-table';
import taskData from '@/app/(dashboard)/workspaces/[workspaceId]/incidents/task.json';

import { columns } from '@/app/(dashboard)/workspaces/[workspaceId]/incidents/columns';

export default function IncidentPage() {

  return (
    <div className="max-w-screen-6xl mx-auto w-ful h-screen">
     
      <div className="px-4">
        <DataTable
          filterKey="sku"
          columns={columns}
          data={taskData.map(task => ({
            ...task,
            expId: task.id // Add expId field using existing id
          }))}
          onDelete={() => { }}
        />
      </div>
    </div>
  );
}
