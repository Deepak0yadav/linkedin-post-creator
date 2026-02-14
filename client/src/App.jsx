import { useState, useEffect } from 'react'
import { 
  Sparkles, 
  Copy, 
  Check, 
  RefreshCw, 
  Loader2, 
  AlertCircle,
  Linkedin,
  Zap,
  Target,
  MessageSquare,
  Ruler,
  CheckCircle2
} from 'lucide-react'

const TONES = [
  { value: 'professional', label: 'Professional', description: 'Polished & business-focused' },
  { value: 'authoritative', label: 'Thought Leader', description: 'Expert insights & data-driven' },
  { value: 'friendly', label: 'Conversational', description: 'Warm, relatable & engaging' },
  { value: 'inspirational', label: 'Inspirational', description: 'Motivating & empowering' },
  { value: 'educational', label: 'Educational', description: 'Informative & actionable' },
  { value: 'bold', label: 'Bold & Provocative', description: 'Challenges conventional thinking' },
  { value: 'storytelling', label: 'Storytelling', description: 'Personal narratives & lessons' },
]

const LENGTHS = [
  { value: 'short', label: 'Short', description: '100-130 words' },
  { value: 'medium', label: 'Medium', description: '180-220 words' },
  { value: 'long', label: 'Long', description: '300-380 words' },
]

function App() {
  const [formData, setFormData] = useState({
    tone: 'professional',
    audience: '',
    topic: '',
    length: 'medium'
  })
  const [generatedPost, setGeneratedPost] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [usedSettings, setUsedSettings] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleGenerate = async () => {
    if (!formData.topic.trim()) {
      setError('Please enter a topic or industry trend')
      return
    }

    setIsLoading(true)
    setError('')
    setGeneratedPost('')
    setShowSuccess(false)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || data.details?.join(', ') || 'Failed to generate post')
      }

      setGeneratedPost(data.post)
      setUsedSettings({
        tone: TONES.find(t => t.value === formData.tone)?.label || formData.tone,
        audience: formData.audience || 'General professionals',
        length: LENGTHS.find(l => l.value === formData.length)?.label || formData.length
      })
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // Keyboard shortcut: Ctrl+Enter to generate
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !isLoading) {
        handleGenerate()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [formData, isLoading])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPost)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Failed to copy to clipboard')
    }
  }

  const handleRegenerate = () => {
    handleGenerate()
  }

  const wordCount = generatedPost.trim().split(/\s+/).filter(Boolean).length
  const topicCharCount = formData.topic.length
  const maxTopicChars = 500

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface-50 via-white to-brand-50">
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 animate-slide-up">
          <div className="flex items-center gap-2 px-4 py-3 bg-green-500 text-white rounded-xl shadow-lg">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-medium">Post generated successfully!</span>
          </div>
        </div>
      )}

      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-soft" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brand-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-soft" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <header className="text-center mb-10 sm:mb-14 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-100 text-brand-700 rounded-full text-sm font-medium mb-6">
            <Linkedin className="w-4 h-4" aria-hidden="true" />
            <span>AI-Powered Content Creator</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-surface-900 tracking-tight mb-4">
            Create <span className="gradient-text">Engaging</span> LinkedIn Posts
          </h1>
          <p className="text-lg sm:text-xl text-surface-500 max-w-2xl mx-auto">
            Generate scroll-stopping content tailored to your voice, audience, and industry in seconds.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-xl shadow-surface-200/50 border border-surface-100 p-6 sm:p-8 animate-slide-up">
            <h2 className="text-xl font-semibold text-surface-900 mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-brand-500" aria-hidden="true" />
              Post Settings
            </h2>

            <div className="space-y-6">
              {/* Tone Selection */}
              <fieldset>
                <legend className="flex items-center gap-2 text-sm font-medium text-surface-700 mb-3">
                  <MessageSquare className="w-4 h-4 text-surface-400" aria-hidden="true" />
                  Voice & Tone
                </legend>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2" role="radiogroup" aria-label="Select voice and tone">
                  {TONES.map((tone) => (
                    <button
                      key={tone.value}
                      type="button"
                      role="radio"
                      aria-checked={formData.tone === tone.value}
                      onClick={() => setFormData(prev => ({ ...prev, tone: tone.value }))}
                      className={`
                        relative p-3 rounded-xl text-left transition-all duration-200
                        ${formData.tone === tone.value 
                          ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25 scale-[1.02]' 
                          : 'bg-surface-50 text-surface-700 hover:bg-surface-100 hover:scale-[1.01]'}
                      `}
                    >
                      <div className="font-medium text-sm">{tone.label}</div>
                      <div className={`text-xs mt-0.5 ${formData.tone === tone.value ? 'text-brand-100' : 'text-surface-400'}`}>
                        {tone.description}
                      </div>
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Target Audience */}
              <div>
                <label htmlFor="audience" className="flex items-center gap-2 text-sm font-medium text-surface-700 mb-3">
                  <Target className="w-4 h-4 text-surface-400" aria-hidden="true" />
                  Target Audience
                  <span className="text-surface-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  id="audience"
                  name="audience"
                  value={formData.audience}
                  onChange={handleInputChange}
                  placeholder="e.g., startup founders, marketing managers, tech professionals"
                  aria-describedby="audience-hint"
                  className="w-full px-4 py-3 rounded-xl bg-surface-50 border border-surface-200 text-surface-900 placeholder-surface-400 focus:bg-white focus:border-brand-300 focus:ring-4 focus:ring-brand-100 transition-all duration-200"
                />
                <p id="audience-hint" className="sr-only">Describe who you want to reach with this post</p>
              </div>

              {/* Topic */}
              <div>
                <label htmlFor="topic" className="flex items-center gap-2 text-sm font-medium text-surface-700 mb-3">
                  <Sparkles className="w-4 h-4 text-surface-400" aria-hidden="true" />
                  Topic or Industry Trend <span className="text-red-500" aria-label="required">*</span>
                </label>
                <textarea
                  id="topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleInputChange}
                  placeholder="e.g., The rise of AI in content creation, Remote work challenges in 2026, Why most startups fail..."
                  rows={3}
                  maxLength={maxTopicChars}
                  aria-describedby="topic-counter"
                  aria-required="true"
                  className="w-full px-4 py-3 rounded-xl bg-surface-50 border border-surface-200 text-surface-900 placeholder-surface-400 focus:bg-white focus:border-brand-300 focus:ring-4 focus:ring-brand-100 transition-all duration-200 resize-none"
                />
                <div id="topic-counter" className="flex justify-end mt-1">
                  <span className={`text-xs ${topicCharCount > maxTopicChars * 0.9 ? 'text-amber-500' : 'text-surface-400'}`}>
                    {topicCharCount}/{maxTopicChars}
                  </span>
                </div>
              </div>

              {/* Length Selection */}
              <fieldset>
                <legend className="flex items-center gap-2 text-sm font-medium text-surface-700 mb-3">
                  <Ruler className="w-4 h-4 text-surface-400" aria-hidden="true" />
                  Post Length
                  <span className="text-surface-400 font-normal">(optional)</span>
                </legend>
                <div className="flex gap-2" role="radiogroup" aria-label="Select post length">
                  {LENGTHS.map((length) => (
                    <button
                      key={length.value}
                      type="button"
                      role="radio"
                      aria-checked={formData.length === length.value}
                      onClick={() => setFormData(prev => ({ ...prev, length: length.value }))}
                      className={`
                        flex-1 p-3 rounded-xl text-center transition-all duration-200
                        ${formData.length === length.value 
                          ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25' 
                          : 'bg-surface-50 text-surface-700 hover:bg-surface-100'}
                      `}
                    >
                      <div className="font-medium text-sm">{length.label}</div>
                      <div className={`text-xs mt-0.5 ${formData.length === length.value ? 'text-brand-100' : 'text-surface-400'}`}>
                        {length.description}
                      </div>
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-100 rounded-xl text-red-700 animate-fade-in" role="alert">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={isLoading}
                aria-busy={isLoading}
                className="w-full py-4 px-6 bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-semibold rounded-xl shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/40 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:shadow-lg flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                    <span>Generate Post</span>
                  </>
                )}
              </button>
              <p className="text-center text-xs text-surface-400">
                Press <kbd className="px-1.5 py-0.5 bg-surface-100 rounded text-surface-500 font-mono">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 bg-surface-100 rounded text-surface-500 font-mono">Enter</kbd> to generate
              </p>
            </div>
          </div>

          {/* Output Card */}
          <div className="bg-white rounded-2xl shadow-xl shadow-surface-200/50 border border-surface-100 p-6 sm:p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-surface-900 flex items-center gap-2">
                <Linkedin className="w-5 h-5 text-brand-500" aria-hidden="true" />
                Generated Post
              </h2>
              {generatedPost && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-surface-400">{wordCount} words</span>
                </div>
              )}
            </div>

            {/* Settings used indicator */}
            {usedSettings && generatedPost && (
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 text-xs font-medium">
                  {usedSettings.tone}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-surface-100 text-surface-600 text-xs font-medium">
                  {usedSettings.audience}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-surface-100 text-surface-600 text-xs font-medium">
                  {usedSettings.length}
                </span>
              </div>
            )}

            {isLoading ? (
              <div className="space-y-4" aria-label="Loading generated post">
                <div className="h-4 shimmer rounded-lg w-full" />
                <div className="h-4 shimmer rounded-lg w-11/12" />
                <div className="h-4 shimmer rounded-lg w-4/5" />
                <div className="h-4 shimmer rounded-lg w-full" />
                <div className="h-4 shimmer rounded-lg w-3/4" />
                <div className="h-4 shimmer rounded-lg w-5/6" />
                <div className="h-4 shimmer rounded-lg w-full" />
                <div className="h-4 shimmer rounded-lg w-2/3" />
              </div>
            ) : generatedPost ? (
              <div className="animate-fade-in">
                <div className="prose prose-surface max-w-none mb-6">
                  <div className="bg-gradient-to-br from-surface-50 to-white p-5 rounded-xl border border-surface-100 whitespace-pre-wrap text-surface-700 leading-relaxed max-h-[400px] overflow-y-auto">
                    {generatedPost}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleCopy}
                    aria-label={copied ? "Copied to clipboard" : "Copy post to clipboard"}
                    className="flex-1 py-3 px-4 bg-surface-900 hover:bg-surface-800 text-white font-medium rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy to Clipboard</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleRegenerate}
                    disabled={isLoading}
                    aria-label="Generate a new version"
                    className="py-3 px-4 bg-surface-100 hover:bg-surface-200 text-surface-700 font-medium rounded-xl transition-all duration-200 flex items-center gap-2 disabled:opacity-50"
                  >
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Regenerate</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 bg-surface-100 rounded-2xl flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8 text-surface-300" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-medium text-surface-500 mb-2">No post generated yet</h3>
                <p className="text-surface-400 text-sm max-w-xs">
                  Fill in the settings and click "Generate Post" to create your LinkedIn content
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}

export default App
