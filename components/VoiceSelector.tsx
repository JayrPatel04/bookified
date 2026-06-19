"use client"

import { cn } from "@/lib/utils"
import { voiceCategories, voiceOptions } from "@/lib/constants"
import type { VoiceSelectorProps } from "@/types"
import React from "react"

const categoryLabels: Record<keyof typeof voiceCategories, string> = {
  male: "Male Voices",
  female: "Female Voices",
}

const VoiceSelector = ({
  value,
  onChange,
  disabled = false,
  className,
}: VoiceSelectorProps) => {
  return (
    <div className={cn("space-y-4", className)}>
      {(Object.keys(voiceCategories) as Array<keyof typeof voiceCategories>).map(
        (category) => (
          <div key={category} className="space-y-3">
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              {categoryLabels[category]}
            </p>
            <div
              className={cn(
                "grid gap-4",
                category === "male"
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "grid-cols-1 sm:grid-cols-2"
              )}
            >
              {voiceCategories[category].map((voiceKey) => {
                const voice = voiceOptions[voiceKey as keyof typeof voiceOptions]
                const isSelected = value === voiceKey

                return (
                  <button
                    key={voiceKey}
                    type="button"
                    disabled={disabled}
                    onClick={() => onChange(voiceKey)}
                    className={cn(
                      "voice-selector-option !flex-none w-full items-start justify-start text-left",
                      isSelected
                        ? "voice-selector-option-selected"
                        : "voice-selector-option-default",
                      disabled && "voice-selector-option-disabled"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 size-4 shrink-0 rounded-full border-2 border-[var(--border-medium)]",
                        isSelected &&
                          "border-[var(--accent-warm)] bg-[var(--accent-warm)] ring-2 ring-white ring-inset"
                      )}
                      aria-hidden
                    />
                    <span className="min-w-0">
                      <span className="block font-bold text-[var(--text-primary)]">
                        {voice.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-[var(--text-secondary)]">
                        {voice.description}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )
      )}
    </div>
  )
}

export default VoiceSelector
