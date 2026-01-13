"use client"

import { AlertTriangle, ChevronLeft, ChevronRight, FileText, Info } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function Dashboard() {
  return (
    <div className="bg-white p-4">
      <div className="grid grid-cols-12 gap-4">
        {/* Top Row */}
        {/* Alert Banner */}
        <div className="col-span-5">
          <div className="bg-orange-500 text-white p-2 flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2" />
            <span className="font-medium">Problem: Projected below min - Side Pinion at Dallas Plant</span>
          </div>

          <div className="bg-white border border-gray-200 mt-1 p-3">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-sm text-gray-500">Min Safety Stock:</div>
                <div className="font-medium">24</div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Projected On Hand:</div>
                <div className="font-medium">20</div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Date:</div>
                <div className="font-medium">03/26/2019</div>
              </div>
            </div>
          </div>
        </div>

        {/* Item Details */}
        <div className="col-span-4">
          <div className="bg-white border border-gray-200 h-full p-3">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 flex items-center justify-center">
                <img src="/placeholder.svg?height=64&width=64&text=Pinion" alt="Side Pinion" className="h-12 w-12" />
              </div>
              <div className="space-y-1">
                <div className="text-sm text-gray-500">Item: Side Pinion</div>
                <div className="text-sm">
                  <span className="text-gray-500">Item ID:</span> SP9943-1
                </div>
                <div className="text-sm">
                  <span className="text-gray-500">Type:</span> Product
                </div>
                <div className="text-sm">
                  <span className="text-gray-500">Weight:</span> 1.5in
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="col-span-3">
          <div className="bg-white border border-gray-200 h-full p-3">
            <div className="flex items-center justify-between">
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">Projected Demand</div>
                <div className="relative h-16 w-16 mx-auto">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold text-yellow-500">10%</span>
                  </div>
                  <svg className="h-16 w-16" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#f0f0f0" strokeWidth="10" />
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#facc15"
                      strokeWidth="10"
                      strokeDasharray="282.7"
                      strokeDashoffset="254.43"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-500 mb-1">Projected Risk</div>
                <div className="relative h-16 w-16 mx-auto">
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-sm font-bold text-green-600">0.3%</span>
                    <span className="text-xs text-green-600">Very Low</span>
                  </div>
                  <svg className="h-16 w-16" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#f0f0f0" strokeWidth="10" />
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#16a34a"
                      strokeWidth="10"
                      strokeDasharray="282.7"
                      strokeDashoffset="281.8"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                </div>
                <div className="text-[10px] text-gray-500 mt-1">No action needed</div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row */}
        {/* Inventory vs Demand Chart */}
        <div className="col-span-5">
          <div className="bg-white border border-gray-200 p-3">
            <div className="text-sm font-medium mb-2">Projected Inventory VS Projected Demand</div>
            <div className="h-[180px] w-full relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 text-xs text-gray-500 -rotate-90">%</div>
              <div className="absolute left-8 top-0 text-xs text-gray-500">100</div>
              <div className="absolute left-8 top-1/4 text-xs text-gray-500">75</div>
              <div className="absolute left-8 top-1/2 text-xs text-gray-500">50</div>
              <div className="absolute left-8 top-3/4 text-xs text-gray-500">25</div>
              <div className="absolute left-8 bottom-0 text-xs text-gray-500">0</div>

              <div className="absolute left-16 right-4 top-0 bottom-6 border-b border-l border-dashed border-gray-300">
                {/* Horizontal dotted lines */}
                <div className="absolute left-0 right-0 top-1/4 border-t border-dotted border-gray-300"></div>
                <div className="absolute left-0 right-0 top-1/2 border-t border-dotted border-gray-300"></div>
                <div className="absolute left-0 right-0 top-3/4 border-t border-dotted border-gray-300"></div>

                {/* Min safety stock line */}
                <div className="absolute left-0 right-0 top-[70%] border-t border-dashed border-red-400"></div>

                {/* Chart lines */}
                {/* Blue inventory line */}
                <svg className="absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polyline
                    points="0,25 16.6,35 33.3,45 50,65 66.6,80 83.3,40 100,20"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                </svg>

                {/* Yellow demand line */}
                <svg className="absolute inset-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polyline
                    points="0,70 16.6,65 33.3,60 50,25 66.6,35 83.3,40 100,35"
                    fill="none"
                    stroke="#eab308"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              {/* X-axis labels */}
              <div className="absolute left-16 right-4 bottom-0 flex justify-between text-xs text-gray-500">
                <div>03/22</div>
                <div>03/23</div>
                <div>03/24</div>
                <div>03/25</div>
                <div>03/26</div>
                <div>03/27</div>
              </div>

              {/* Legend */}
              <div className="absolute right-4 top-2 flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="h-1 w-6 bg-blue-500"></div>
                  <span>Inventory</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="h-1 w-6 bg-yellow-500"></div>
                  <span>Demand</span>
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="absolute bottom-16 left-16 flex gap-1">
                <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-400 p-0">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              </div>
              <div className="absolute bottom-16 right-4 flex gap-1">
                <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-400 p-0">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Action buttons */}
              <div className="absolute bottom-16 right-1/2 translate-x-1/2 flex gap-2">
                <Button size="sm" className="h-6 bg-blue-500 hover:bg-blue-600 text-xs px-3 py-0">
                  Details
                </Button>
                <Button size="sm" className="h-6 bg-blue-500 hover:bg-blue-600 text-xs px-3 py-0">
                  Actions
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Site Health Map */}
        <div className="col-span-7">
          <div className="bg-white border border-gray-200 p-3">
            <div className="text-sm font-medium mb-2">Site Health</div>
            <div className="h-[180px] w-full relative">
              <img
                src="/placeholder.svg?height=180&width=600&text=US+Map"
                alt="US Map"
                className="h-full w-full object-cover"
              />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-gray-600 rounded-full h-12 w-12 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                  Dallas Site
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        {/* Insights and Resolutions */}
        <div className="col-span-12">
          <div className="bg-white border border-gray-200 p-3">
            <div className="flex items-center gap-2 mb-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              <div className="text-sm font-medium">Insights and Resolutions</div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {/* Left Column */}
              <div>
                {/* Inbound Shipments */}
                <h3 className="text-sm font-medium text-blue-500 mb-2">Inbound Shipments and Orders</h3>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left font-medium py-1 pr-2">Shipment</th>
                      <th className="text-left font-medium py-1 pr-2">Track</th>
                      <th className="text-left font-medium py-1 pr-2">Supplier</th>
                      <th className="text-left font-medium py-1 pr-2">Req Date</th>
                      <th className="text-left font-medium py-1 pr-2">Req Qty</th>
                      <th className="text-left font-medium py-1">Shipped ETA</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-1">
                        <div className="flex items-center gap-1">
                          <div className="h-2 w-2 rounded-full bg-green-500"></div>
                          <span>OR429-0-1</span>
                        </div>
                      </td>
                      <td className="py-1">
                        <FileText className="h-3 w-3" />
                      </td>
                      <td className="py-1">Supplier A</td>
                      <td className="py-1">03/26/19</td>
                      <td className="py-1">400</td>
                      <td className="py-1">03/26/19 9:42AM</td>
                    </tr>
                    <tr>
                      <td className="py-1">
                        <div className="flex items-center gap-1">
                          <div className="h-2 w-2 rounded-full bg-green-500"></div>
                          <span>OR429-0-2</span>
                        </div>
                      </td>
                      <td className="py-1">
                        <FileText className="h-3 w-3" />
                      </td>
                      <td className="py-1">Supplier A</td>
                      <td className="py-1">03/27/19</td>
                      <td className="py-1">300</td>
                      <td className="py-1">03/27/19 1:00PM</td>
                    </tr>
                    <tr>
                      <td className="py-1">
                        <div className="flex items-center gap-1">
                          <div className="h-2 w-2 rounded-full bg-green-500"></div>
                          <span>OR299-1-1</span>
                        </div>
                      </td>
                      <td className="py-1">
                        <FileText className="h-3 w-3" />
                      </td>
                      <td className="py-1">Supplier A</td>
                      <td className="py-1">03/30/19</td>
                      <td className="py-1">400</td>
                      <td className="py-1">03/30/19 2:15PM</td>
                    </tr>
                  </tbody>
                </table>

                {/* Historical Analysis */}
                <h3 className="text-sm font-medium text-blue-500 mt-6 mb-2">Historical Analysis</h3>
                <div className="text-xs text-gray-500 mb-2">Side Pinion - SP9943-1</div>
                <div className="flex gap-8 justify-center">
                  <div className="text-center">
                    <div className="text-xs text-gray-500 mb-1">Demand</div>
                    <div className="h-20 w-12 bg-blue-500 rounded-t-md"></div>
                    <div className="text-xs mt-1">1000</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-500 mb-1">Supply</div>
                    <div className="h-14 w-12 bg-blue-300 rounded-t-md mt-6"></div>
                    <div className="text-xs mt-1">600</div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div>
                {/* Supplier Scorecard */}
                <h3 className="text-sm font-medium text-blue-500 mb-4">Supplier Scorecard</h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center">
                      <span className="text-amber-500 text-sm font-bold">A</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium">Supplier A</div>
                      <div className="text-xs text-gray-500">On-Time</div>
                      <div className="text-xl font-bold text-amber-500">3</div>
                      <div className="text-xs text-gray-500">Avg Lead Time</div>
                      <div className="text-xs">Days</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-500 text-sm font-bold">B</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium">Supplier B</div>
                      <div className="text-xs text-gray-500">On-Time</div>
                      <div className="text-xl font-bold text-blue-500">6</div>
                      <div className="text-xs text-gray-500">Avg Lead Time</div>
                      <div className="text-xs">Days</div>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="border rounded-md p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                      <div className="text-xs font-medium">Recommendation 1</div>
                    </div>
                    <div className="text-xs text-gray-500 mb-1">No Action</div>
                    <div className="text-xs mb-1">No Action Needed</div>
                    <div className="text-xs mb-1">Shipment 3411-3</div>
                    <div className="flex items-center gap-1 mb-1">
                      <div className="text-xs">Cost:</div>
                      <Badge variant="outline" className="h-4 text-[10px] bg-red-100 text-red-600 hover:bg-red-100">
                        $5,100
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="text-xs">Gain:</div>
                      <Badge
                        variant="outline"
                        className="h-4 text-[10px] bg-green-100 text-green-600 hover:bg-green-100"
                      >
                        +$1,200
                      </Badge>
                    </div>
                    <Button variant="outline" size="sm" className="mt-2 h-6 text-xs w-full">
                      <Info className="h-3 w-3 mr-1" /> Info
                    </Button>
                  </div>
                  <div className="border rounded-md p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                      <div className="text-xs font-medium">Recommendation 2</div>
                    </div>
                    <div className="text-xs text-blue-500 mb-1">Expedite Shipment</div>
                    <div className="text-xs mb-1">Site 3422 + 1 Day</div>
                    <div className="flex items-center gap-1 mb-1">
                      <div className="text-xs">Cost:</div>
                      <Badge variant="outline" className="h-4 text-[10px] bg-red-100 text-red-600 hover:bg-red-100">
                        $4,300
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="text-xs">Gain:</div>
                      <Badge
                        variant="outline"
                        className="h-4 text-[10px] bg-green-100 text-green-600 hover:bg-green-100"
                      >
                        +$1,800
                      </Badge>
                    </div>
                    <Button variant="outline" size="sm" className="mt-2 h-6 text-xs w-full">
                      <Info className="h-3 w-3 mr-1" /> Info
                    </Button>
                  </div>
                  <div className="border rounded-md p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                      <div className="text-xs font-medium">Recommendation 3</div>
                    </div>
                    <div className="text-xs text-blue-500 mb-1">Dynamic Routing</div>
                    <Button variant="outline" size="sm" className="mt-2 h-6 text-xs w-full">
                      <Info className="h-3 w-3 mr-1" /> Info
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

