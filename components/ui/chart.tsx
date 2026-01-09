"use client"

import * as React from "react"
import {
  CartesianGrid,
  Line,
  LineChart,
  Bar,
  BarChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts"
import {
  TooltipProps,
  ContentProps,
} from "recharts/types/component/Tooltip"
import {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent"

import { cn } from "@/lib/utils"

// ChartContext to pass configuration down
const ChartContext = React.createContext<Record<string, any> | undefined>(undefined)

interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  config: Record<string, any>
  children: React.ReactNode
}

const ChartContainer = React.forwardRef<HTMLDivElement, ChartContainerProps>(
  ({ config, className, children, ...props }, ref) => {
    const newConfig = React.useMemo(() => {
      return config
    }, [config])

    return (
      <ChartContext.Provider value={newConfig}>
        <div
          ref={ref}
          data-chart
          className={cn("w-full h-[300px] flex items-center justify-center", className)}
          {...props}
        >
          {children}
        </div>
      </ChartContext.Provider>
    )
  }
)
ChartContainer.displayName = "ChartContainer"

interface ChartTooltipProps extends TooltipProps<ValueType, NameType> {
  content?: React.ReactNode | ((props: ContentProps<ValueType, NameType>) => React.ReactNode)
}

const ChartTooltip = ({ content, ...props }: ChartTooltipProps) => {
  const config = React.useContext(ChartContext)

  return (
    <Tooltip
      cursor={{ strokeDasharray: "3 3" }}
      content={({ active, payload, label }) => {
        if (active && payload && payload.length) {
          return (
            <div className="rounded-md border bg-popover p-2 text-popover-foreground shadow-md">
              <div className="text-sm font-medium">{label}</div>
              {payload.map((entry, index) => {
                const name = config?.[entry.dataKey as string]?.label || entry.name
                const color = config?.[entry.dataKey as string]?.color || entry.color
                return (
                  <div key={`item-${index}`} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                      <span className="text-muted-foreground">{name}:</span>
                    </div>
                    <span className="font-medium">{entry.value}</span>
                  </div>
                )
              })}
            </div>
          )
        }
        return null
      }}
      {...props}
    />
  )
}
ChartTooltip.displayName = "ChartTooltip"

interface ChartTooltipContentProps extends ContentProps<ValueType, NameType> {}

const ChartTooltipContent = React.forwardRef<HTMLDivElement, ChartTooltipContentProps>(
  ({ payload, label, active, config, className, ...props }, ref) => {
    if (!active || !payload || payload.length === 0) return null

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-popover p-2 text-popover-foreground shadow-md",
          className
        )}
        {...props}
      >
        <div className="text-sm font-medium">{label}</div>
        {payload.map((entry, index) => {
          const name = config?.[entry.dataKey as string]?.label || entry.name
          const color = config?.[entry.dataKey as string]?.color || entry.color
          return (
            <div key={`item-${index}`} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-muted-foreground">{name}:</span>
              </div>
              <span className="font-medium">{entry.value}</span>
            </div>
          )
        })}
      </div>
    )
  }
)
ChartTooltipContent.displayName = "ChartTooltipContent"


export { ChartContainer, ChartTooltip, ChartTooltipContent }
