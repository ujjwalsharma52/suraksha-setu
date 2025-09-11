"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { type Alert } from "@/lib/types"
import { getEfirSummary } from "@/app/actions"
import { Loader2 } from "lucide-react"
import { ScrollArea } from "../ui/scroll-area"

export function RecentAlerts({ alerts }: { alerts: Alert[] }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [summary, setSummary] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [currentAlert, setCurrentAlert] = useState<Alert | null>(null)

  const handleSummarize = async (alert: Alert) => {
    setCurrentAlert(alert)
    setIsDialogOpen(true)
    setIsLoading(true)
    setSummary("") // Clear previous summary

    const summaryResult = await getEfirSummary(alert.details)
    
    setSummary(summaryResult)
    setIsLoading(false)
  }

  const getBadgeVariant = (type: Alert['type']): 'default' | 'destructive' | 'secondary' => {
    switch (type) {
      case 'Panic':
        return 'destructive'
      case 'Anomaly':
        return 'secondary'
      case 'Geo-fence':
        return 'default'
      default:
        return 'default'
    }
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tourist</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {alerts.map((alert) => (
            <TableRow key={alert.id}>
              <TableCell>
                <div className="font-medium">{alert.touristName}</div>
                <div className="hidden text-sm text-muted-foreground md:inline">
                  {alert.timestamp}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={getBadgeVariant(alert.type)}>{alert.type}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={alert.status === 'Active' ? 'destructive' : 'outline'}>{alert.status}</Badge>
              </TableCell>
              <TableCell>{alert.location}</TableCell>
              <TableCell>
                <Button size="sm" variant="outline" onClick={() => handleSummarize(alert)}>
                  Summarize
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent className="sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle>Incident Summary</AlertDialogTitle>
            <AlertDialogDescription>
              AI-generated summary for incident #{currentAlert?.id}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <ScrollArea className="max-h-[400px] rounded-md border p-4">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-2">Generating summary...</p>
              </div>
            ) : (
              <p className="text-sm">{summary}</p>
            )}
          </ScrollArea>
          <AlertDialogFooter>
            <AlertDialogCancel>Close</AlertDialogCancel>
            <AlertDialogAction>Generate e-FIR</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
