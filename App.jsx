"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { Sparkles, Upload, FileText, X, ChevronDown, Copy, Check, FileSearch, FlaskConical, Lightbulb, FileTextIcon } from "lucide-react"

// Types
type SummaryDepth = "executive" | "key-findings" | "full-methodology"

interface SummaryResults {
  abstractTranslation: string
  coreMethodology: string
  keyConclusions: string
}

// Mock results for demonstration
const mockResults: SummaryResults = {
  abstractTranslation: "This research examines how machine learning algorithms can significantly improve the accuracy of medical diagnoses in clinical settings. The authors developed a novel deep learning architecture that analyzes patient data, medical imaging, and historical records to provide diagnostic recommendations. Results demonstrate a 23% improvement over traditional diagnostic methods, with particularly strong performance in early-stage disease detection where timely intervention is critical.",
  coreMethodology: "The study employed a multi-phase approach combining convolutional neural networks for image analysis with transformer-based models for processing clinical notes. Training data consisted of 50,000 anonymized patient records from three major medical centers. The model underwent rigorous validation using k-fold cross-validation and was tested against a holdout set of 10,000 cases. Statistical significance was established using paired t-tests with Bonferroni correction for multiple comparisons.",
  keyConclusions: "The integrated AI diagnostic system achieved 94.7% accuracy across all tested conditions, representing a substantial improvement over both human-only diagnosis (83.2%) and previous AI systems (89.1%). The research suggests that AI-assisted diagnosis, when combined with physician oversight, offers the most promising path forward for improving patient outcomes while maintaining the essential human element in healthcare decision-making."
}

const depthOptions: { value: SummaryDepth; label: string; description: string }[] = [
  {
    value: "executive",
    label: "Executive Summary",
    description: "High-level overview for quick reading"
  },
  {
    value: "key-findings",
    label: "Key Findings Only",
    description: "Focus on results and conclusions"
  },
  {
    value: "full-methodology",
    label: "Full Methodology Breakdown",
    description: "Comprehensive analysis including methods"
  }
]

// Header Component
function Header() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-foreground">
              Research Insight AI
            </h1>
            <p className="text-xs text-muted-foreground">
              Extract key data from research papers
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-1.5 sm:flex">
          <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
            PDF Analysis
          </span>
          <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">
            AI Powered
          </span>
        </div>
      </div>
    </header>
  )
}

// File Upload Zone Component
function FileUploadZone({ 
  onFileSelect, 
  selectedFile 
}: { 
  onFileSelect: (file: File | null) => void
  selectedFile: File | null 
}) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type === "application/pdf") {
      onFileSelect(file)
    }
  }, [onFileSelect])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileSelect(file)
    }
  }, [onFileSelect])

  const removeFile = useCallback(() => {
    onFileSelect(null)
  }, [onFileSelect])

  if (selectedFile) {
    return (
      <div className="rounded-lg border border-border bg-secondary/50 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-foreground/5">
              <FileText className="h-5 w-5 text-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{selectedFile.name}</p>
              <p className="text-xs text-muted-foreground">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          <button
            onClick={removeFile}
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
            aria-label="Remove file"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-all ${
        isDragging
          ? "border-foreground bg-foreground/5"
          : "border-border hover:border-foreground/40 hover:bg-secondary/30"
      }`}
    >
      <input
        type="file"
        accept=".pdf"
        onChange={handleFileInput}
        className="absolute inset-0 cursor-pointer opacity-0"
        aria-label="Upload PDF file"
      />
      <div className="flex flex-col items-center gap-4 p-8 text-center">
        <div className={`flex h-14 w-14 items-center justify-center rounded-full transition-colors ${
          isDragging ? "bg-foreground/10" : "bg-secondary"
        }`}>
          <Upload className={`h-6 w-6 transition-colors ${
            isDragging ? "text-foreground" : "text-muted-foreground"
          }`} />
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">
            Drag & drop your PDF here
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            or click to browse files
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          Supports PDF files up to 50MB
        </p>
      </div>
    </div>
  )
}

// Summary Depth Selector Component
function SummaryDepthSelector({ 
  value, 
  onChange 
}: { 
  value: SummaryDepth
  onChange: (value: SummaryDepth) => void 
}) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const selectedOption = depthOptions.find(opt => opt.value === value)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="mb-2 block text-sm font-medium text-foreground">
        Summary Depth
      </label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-left text-sm transition-colors hover:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/20"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="text-foreground">{selectedOption?.label}</span>
        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      
      {isOpen && (
        <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-lg border border-border bg-background shadow-lg">
          {depthOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value)
                setIsOpen(false)
              }}
              className={`flex w-full flex-col px-4 py-3 text-left transition-colors hover:bg-secondary ${
                value === option.value ? "bg-secondary" : ""
              }`}
            >
              <span className="text-sm font-medium text-foreground">{option.label}</span>
              <span className="mt-0.5 text-xs text-muted-foreground">{option.description}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Insight Card Component
function InsightCard({ 
  title, 
  icon, 
  content 
}: { 
  title: string
  icon: React.ReactNode
  content: string 
}) {
  return (
    <div className="rounded-lg border border-border bg-background p-6 transition-shadow hover:shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
          {icon}
        </div>
        <h3 className="text-sm font-semibold tracking-wide text-foreground uppercase">
          {title}
        </h3>
      </div>
      <p className="font-serif text-[15px] leading-relaxed text-foreground/90">
        {content}
      </p>
    </div>
  )
}

// Output Display Component
function OutputDisplay({ 
  results, 
  isAnalyzing 
}: { 
  results: SummaryResults | null
  isAnalyzing: boolean 
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!results) return
    const fullText = `Abstract Translation:\n${results.abstractTranslation}\n\nCore Methodology:\n${results.coreMethodology}\n\nKey Conclusions:\n${results.keyConclusions}`
    await navigator.clipboard.writeText(fullText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (isAnalyzing) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-lg border border-border bg-secondary/30 p-12">
        <div className="mb-6 flex items-center gap-2">
          <div className="h-2 w-2 animate-pulse rounded-full bg-foreground/60" style={{ animationDelay: "0ms" }} />
          <div className="h-2 w-2 animate-pulse rounded-full bg-foreground/60" style={{ animationDelay: "150ms" }} />
          <div className="h-2 w-2 animate-pulse rounded-full bg-foreground/60" style={{ animationDelay: "300ms" }} />
        </div>
        <p className="text-sm text-muted-foreground">Analyzing paper...</p>
        <p className="mt-1 text-xs text-muted-foreground">Extracting key insights</p>
      </div>
    )
  }

  if (!results) {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-lg border border-dashed border-border bg-secondary/20 p-12">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
          <FileSearch className="h-7 w-7 text-muted-foreground" />
        </div>
        <p className="text-center text-sm font-medium text-muted-foreground">
          Upload a paper to generate insights
        </p>
        <p className="mt-1 text-center text-xs text-muted-foreground">
          AI-powered analysis will appear here
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-secondary/20">
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <h2 className="text-sm font-semibold text-foreground">Analysis Results</h2>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy to Clipboard
            </>
          )}
        </button>
      </div>
      <div className="flex flex-col gap-4 p-6">
        <InsightCard
          title="Abstract Translation"
          icon={<FileTextIcon className="h-4 w-4 text-muted-foreground" />}
          content={results.abstractTranslation}
        />
        <InsightCard
          title="Core Methodology"
          icon={<FlaskConical className="h-4 w-4 text-muted-foreground" />}
          content={results.coreMethodology}
        />
        <InsightCard
          title="Key Conclusions"
          icon={<Lightbulb className="h-4 w-4 text-muted-foreground" />}
          content={results.keyConclusions}
        />
      </div>
    </div>
  )
}

// Main Page Component
export default function ResearchSummarizer() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [summaryDepth, setSummaryDepth] = useState<SummaryDepth>("executive")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<SummaryResults | null>(null)

  const handleAnalyze = async () => {
    if (!selectedFile) return
    
    setIsAnalyzing(true)
    setResults(null)
    
    // Simulate analysis time
    await new Promise(resolve => setTimeout(resolve, 2500))
    
    setResults(mockResults)
    setIsAnalyzing(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[400px,1fr] lg:gap-12">
          {/* Left Column - Input Zone */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Input
              </h2>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground text-balance">
                Upload Your Research Paper
              </p>
            </div>

            <FileUploadZone 
              onFileSelect={setSelectedFile}
              selectedFile={selectedFile}
            />

            <SummaryDepthSelector
              value={summaryDepth}
              onChange={setSummaryDepth}
            />

            <button
              onClick={handleAnalyze}
              disabled={!selectedFile || isAnalyzing}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-foreground px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" />
              {isAnalyzing ? "Analyzing..." : "Analyze Paper"}
            </button>

            <p className="text-center text-xs text-muted-foreground">
              Analysis typically takes 10-30 seconds depending on paper length
            </p>
          </div>

          {/* Right Column - Output Display */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Output
              </h2>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground text-balance">
                AI-Generated Insights
              </p>
            </div>

            <OutputDisplay 
              results={results}
              isAnalyzing={isAnalyzing}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
