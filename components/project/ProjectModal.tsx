"use client";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import ProjectDetails from "./ProjectDetails";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectModalProps {
  title: string;
  description: string;
  images: string[];
}

export default function ProjectModal(props: ProjectModalProps) {
  const router = useRouter();

  return (
    <Dialog open={true} onOpenChange={() => router.back()}>
      <DialogContent className="max-w-4xl p-6 overflow-hidden">
        <DialogTitle className="sr-only">{props.title}</DialogTitle>
        <button
          onClick={() => router.back()}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
        <ProjectDetails {...props} />
      </DialogContent>
    </Dialog>
  );
}
