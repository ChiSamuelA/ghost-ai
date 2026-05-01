"use client"

import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

interface ProjectSidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-12 z-50 flex h-[calc(100vh-3rem)] w-64 flex-col border-r border-border bg-background shadow-lg transition-transform duration-200 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-sm font-semibold">Projects</span>
        <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Close sidebar">
          <X />
        </Button>
      </div>

      <Tabs defaultValue="my-projects" className="flex flex-1 flex-col overflow-hidden">
        <div className="px-3 pt-3">
          <TabsList className="w-full">
            <TabsTrigger value="my-projects" className="flex-1">
              My Projects
            </TabsTrigger>
            <TabsTrigger value="shared" className="flex-1">
              Shared
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="my-projects" className="flex-1 overflow-y-auto px-4 py-8">
          <p className="text-center text-sm text-muted-foreground">No projects yet.</p>
        </TabsContent>
        <TabsContent value="shared" className="flex-1 overflow-y-auto px-4 py-8">
          <p className="text-center text-sm text-muted-foreground">Nothing shared yet.</p>
        </TabsContent>
      </Tabs>

      <div className="border-t border-border p-3">
        <Button variant="outline" className="w-full">
          <Plus className="mr-1" />
          New Project
        </Button>
      </div>
    </aside>
  )
}
