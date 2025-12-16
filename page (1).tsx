"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Building2, ChevronLeft, Minus, Plus, Check } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function HousekeepingRequest() {
  const router = useRouter()
  const [towelCount, setTowelCount] = useState(2)
  const [replaceSoap, setReplaceSoap] = useState(false)
  const [pillowType, setPillowType] = useState("")
  const [fullRefresh, setFullRefresh] = useState(false)
  const [specialInstructions, setSpecialInstructions] = useState("")

  const handleSubmit = () => {
    // Handle form submission
    console.log("[v0] Housekeeping request:", {
      towelCount,
      replaceSoap,
      pillowType,
      fullRefresh,
      specialInstructions,
    })
    // Navigate back or show confirmation
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/")}
              className="rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <Building2 className="w-7 h-7 text-slate-700 dark:text-slate-300" />
              <span className="text-xl font-semibold text-slate-900 dark:text-slate-100">Grand Hotel</span>
            </div>
          </div>
          <Badge variant="secondary" className="text-sm font-medium px-4 py-1.5">
            Room 101
          </Badge>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 pb-28 max-w-2xl">
        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100 mb-1">
            Housekeeping Requests
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Select the items you need and submit your request
          </p>
        </div>

        {/* Select Items Section */}
        <div className="space-y-4 mb-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Select Items</h2>

          {/* Extra Towels */}
          <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <Label className="text-base font-medium text-slate-900 dark:text-slate-100">Extra Towels</Label>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Select quantity needed</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setTowelCount(Math.max(0, towelCount - 1))}
                    disabled={towelCount === 0}
                    className="h-9 w-9 rounded-full"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="text-lg font-semibold text-slate-900 dark:text-slate-100 w-8 text-center">
                    {towelCount}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setTowelCount(Math.min(10, towelCount + 1))}
                    disabled={towelCount === 10}
                    className="h-9 w-9 rounded-full"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Replace Soap/Shampoo */}
          <Card
            className={`border-slate-200 dark:border-slate-800 cursor-pointer transition-all ${
              replaceSoap
                ? "bg-blue-50 dark:bg-blue-950/20 border-blue-300 dark:border-blue-700"
                : "bg-white dark:bg-slate-900"
            }`}
            onClick={() => setReplaceSoap(!replaceSoap)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <Label className="text-base font-medium text-slate-900 dark:text-slate-100 cursor-pointer">
                    Replace Soap/Shampoo
                  </Label>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Replenish bathroom amenities</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                    replaceSoap ? "bg-blue-600 border-blue-600" : "border-slate-300 dark:border-slate-600"
                  }`}
                >
                  {replaceSoap && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pillow Menu */}
          <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <Label className="text-base font-medium text-slate-900 dark:text-slate-100">Pillow Menu</Label>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Choose your preferred pillow type</p>
                </div>
                <Select value={pillowType} onValueChange={setPillowType}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select pillow type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No extra pillow needed</SelectItem>
                    <SelectItem value="soft">Soft Down Pillow</SelectItem>
                    <SelectItem value="medium">Medium Foam Pillow</SelectItem>
                    <SelectItem value="firm">Firm Memory Foam</SelectItem>
                    <SelectItem value="hypoallergenic">Hypoallergenic Pillow</SelectItem>
                    <SelectItem value="body">Body Pillow</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Full Room Refresh */}
          <Card
            className={`border-slate-200 dark:border-slate-800 cursor-pointer transition-all ${
              fullRefresh
                ? "bg-blue-50 dark:bg-blue-950/20 border-blue-300 dark:border-blue-700"
                : "bg-white dark:bg-slate-900"
            }`}
            onClick={() => setFullRefresh(!fullRefresh)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <Label className="text-base font-medium text-slate-900 dark:text-slate-100 cursor-pointer">
                    Full Room Refresh
                  </Label>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Complete room cleaning service</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                    fullRefresh ? "bg-blue-600 border-blue-600" : "border-slate-300 dark:border-slate-600"
                  }`}
                >
                  {fullRefresh && <Check className="w-4 h-4 text-white" />}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Special Instructions Section */}
        <div className="space-y-3">
          <div>
            <Label htmlFor="special-instructions" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Special Instructions or Notes (Optional)
            </Label>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Our AI agent will translate this for the staff
            </p>
          </div>
          <Textarea
            id="special-instructions"
            placeholder="E.g., Please deliver extra towels by 3 PM, or place items outside the door..."
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            className="min-h-32 resize-none"
          />
        </div>
      </main>

      {/* Fixed Submit Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 p-4">
        <div className="container mx-auto max-w-2xl">
          <Button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold py-6 text-base shadow-lg transition-all hover:shadow-xl"
          >
            Submit Request
          </Button>
        </div>
      </div>
    </div>
  )
}
