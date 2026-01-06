"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Sparkles, ImageIcon } from "lucide-react"
import { useState } from "react"

export function EditorSection() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <section id="editor" className="py-20 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Try The AI Editor</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the power of Nano Banana's natural language image editing. Transform any photo with simple text
              commands.
            </p>
          </div>

          <Card className="p-6 md:p-8 bg-card">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Upload Section */}
              <div>
                <label className="block text-sm font-semibold mb-3">Upload Image</label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary transition-colors bg-muted/30"
                  >
                    {uploadedImage ? (
                      <img
                        src={uploadedImage || "/placeholder.svg"}
                        alt="Uploaded"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <>
                        <Upload className="h-12 w-12 text-muted-foreground mb-4" />
                        <p className="text-sm text-muted-foreground mb-1">Click to upload image</p>
                        <p className="text-xs text-muted-foreground">Max 10MB</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              {/* Prompt Section */}
              <div>
                <label className="block text-sm font-semibold mb-3">AI Prompt</label>
                <Textarea
                  placeholder="Describe how you want to transform the image... e.g., 'Make the background a snowy mountain' or 'Change the character's outfit to a superhero costume'"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="h-64 resize-none"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 font-semibold">
                <Sparkles className="mr-2 h-5 w-5" />
                Generate Now
              </Button>
            </div>

            {/* Output Preview */}
            <div className="mt-8 pt-8 border-t border-border">
              <label className="block text-sm font-semibold mb-3">Output Gallery</label>
              <div className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-border rounded-lg bg-muted/30">
                <ImageIcon className="h-12 w-12 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground">Your AI-generated images will appear here</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
