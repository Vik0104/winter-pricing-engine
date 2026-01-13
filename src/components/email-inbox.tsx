"use client"

import { useState } from "react"
import { Search, Trash2, Archive, Clock, ArrowLeft, ArrowRight, MoreVertical, RefreshCw } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Optimizer from "@/app/(dashboard)/workspaces/[workspaceId]/optimize/page"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle } from "lucide-react"
interface Email {
  id: string
  sender: string
  subject: string
  preview: string
  chartData:any,
  image:any,
  resolution:any,
  content: any,
  timestamp: string
  read: boolean
  tags: string[]
  replyTo?: string
  avatar?: string
}

export default function EmailInbox() {
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null)

  const emails: Email[] = [
    {
      id: "1",
      sender: "William Smith",
      subject: "Meeting Tomorrow",
      preview:
        "Hi, let's have a meeting tomorrow to discuss the project. I've been reviewing the project details and have some ideas I'd...",
        chartData:"chartData",
        image:"image",
        resolution:"resolution",
      content:
        <Optimizer/>,
      timestamp: "over 1 year ago",
      read: false,
      tags: ["meeting", "work", "important"],
      replyTo: "williamsmith@example.com",
      avatar: "WS",
    },
    {
      id: "2",
      sender: "Alice Smith",
      subject: "Re: Project Update",
      preview:
        "Thank you for the project update. It looks great! I've gone through the report, and the progress is impressive. The team...",
        chartData:"chartData",
        image:"image",
        resolution:"resolution",
      content: <Optimizer/>,
      timestamp: "over 1 year ago",
      read: true,
      tags: ["work", "important"],
      replyTo: "alicesmith@example.com",
      avatar: "AS",
    },
    {
      id: "3",
      sender: "Bob Johnson",
      subject: "Weekend Plans",
      preview:
        "Any plans for the weekend? I was thinking of going hiking in the nearby mountains. It's been a while since we had some...",
      timestamp: "almost 2 years ago",
      read: true,
      tags: ["personal"],
      content: <Optimizer/>,
      chartData:"chartData",
      image:"image",
      resolution:"resolution",
    },
    {
      id: "4",
      sender: "Emily Davis",
      subject: "Re: Question about Budget",
      preview:
        "I have a question about the budget for the upcoming project. It seems like there's a discrepancy in the allocation of...",
      timestamp: "almost 2 years ago",
      read: false,
      tags: [],
      content: <Optimizer/>,
      chartData:"chartData",
      image:"image",
      resolution:"resolution",
    },
  ]

  // Set the first email as selected by default
  useState(() => {  
    if (emails.length > 0 && !selectedEmail) {
      setSelectedEmail(emails[0])
    }
  })

  return (
    <div className="flex flex-col h-screen bg-background border">
      {/* Header */}
      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Email list */}
        <div className="w-full md:w-2/5 border-r overflow-y-auto">
       
          <div className="border-b">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold">Inbox</h1>
          <div className="flex space-x-2">
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all" className="data-[state=active]:bg-muted">
                  All mail
                </TabsTrigger>
                <TabsTrigger value="unread" className="data-[state=active]:bg-muted">
                  Unread
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>
         
         
          <div className="divide-y">
            {emails.map((email) => (
               <div
               key={email.id}
               className={` m-2 p-4 rounded-lg cursor-pointer hover:bg-muted ${selectedEmail?.id === email.id ? "bg-muted" : ""}`}
               onClick={() => setSelectedEmail(email)}
             >
               <div className="flex justify-between mb-1">
                 <h3 className="font-semibold">{email.sender}</h3>
                 <span className="text-xs text-muted-foreground">{email.timestamp}</span>
               </div>
               <div className="mb-1">
                 <h4 className="text-sm">{email.subject}</h4>
               </div>
               <p className="text-sm text-muted-foreground line-clamp-2">{email.preview}</p>
               <div className="mt-2 flex gap-2">
                 {email.tags.map((tag) => (
                   <Badge
                     key={tag}
                     variant={tag === "work" ? "outline" : tag === "important" ? "default" : "secondary"}
                     className={`text-xs ${tag === "work" ? "bg-black text-white" : ""}`}
                   >
                     {tag}
                   </Badge>
                 ))}
               </div>
             </div>
              // <Card
              //   key={email.id}
              //   className={`m-2 border rounded-lg  cursor-pointer hover:bg-muted   ${selectedEmail?.id === email.id ? "bg-muted" : ""}`}
              //   onClick={() => setSelectedEmail(email)}
              // >
                
              //     {/* <CardHeader className="bg-red-500 text-white flex items-center justify-between rounded-t-lg">
              //       <div className="flex items-center gap-2">
              //     <AlertTriangle className="h-5 w-5" />
              //     <h2 className="font-medium">Projected Stockout: Crankshaft at Dallas Plant</h2>
              //     </div>
              //     </CardHeader> */}
            
              //     <div className="flex justify-between mb-1">
              //     <h3 className="font-semibold">{email.sender}</h3>
              //     <span className="text-xs text-muted-foreground">{email.timestamp}</span>
              //   </div>
       
          
     
                
              //   <div className="mb-1">
              //     <h4 className="text-sm">{email.subject}</h4>
              //   </div>
               
              //   <div className="grid grid-cols-3 gap-2 my-2">
              //     <div className="flex items-center border bg-white shadow-md p-2 rounded-lg ">{email.chartData}</div>
              //    <div className="flex items-center border bg-white shadow-md p-2 rounded-lg">{email.image}</div>
              //    <div className="flex items-center border bg-white shadow-md p-2 rounded-lg">{email.resolution}</div>
              //   </div>

              //   {/* <p className="text-sm text-muted-foreground line-clamp-2">{email.preview}</p> */}
              //   <div className="mt-2 flex gap-2">
              //     {email.tags.map((tag) => (
              //       <Badge
              //         key={tag}
              //         variant={tag === "work" ? "outline" : tag === "important" ? "default" : "secondary"}
              //         className={`text-xs ${tag === "work" ? "bg-black text-white" : ""}`}
              //       >
              //         {tag}
              //       </Badge>
              //     ))}
              //   </div>
          
              // </Card>
            ))}
          </div>
        </div>

        {/* Email content */}
        <div className="hidden md:block md:w-3/5 overflow-y-auto">
          {selectedEmail && (
            <div className="h-full flex flex-col">
              {/* Email actions */}
              <div className="flex items-center justify-between p-4 border-b">
                <div className="flex space-x-2">
                <h1 className="text-xl font-bold">Inbox</h1>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Archive className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Clock className="h-5 w-5" />
                  </Button>
                </div>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="icon">
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <RefreshCw className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Email header */}
              <div className="p-2">
                {/* Email content */}
               
                  {selectedEmail.content}
              
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}