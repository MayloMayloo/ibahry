"use client"

import type React from "react"
import { useState, useRef, useEffect, useMemo } from "react"
import Link from "next/link"

const GAMES = [
  "Grand Theft Auto V",
  "Minecraft",
  "Red Dead Redemption 2",
  "The Elder Scrolls V: Skyrim",
  "Cyberpunk 2077",
  "The Witcher 3: Wild Hunt",
  "Baldur's Gate 3",
  "Elden Ring",
  "Hogwarts Legacy",
  "Call of Duty (series, including Modern Warfare and Black Ops 7)",
  "Farming Simulator 22/25",
  "Forza Horizon 5",
  "Helldivers 2",
  "Starfield",
  "Diablo IV",
  "God of War (PC port)",
  "Marvel's Spider-Man Remastered",
  "Monster Hunter Wilds",
  "Assassin's Creed Shadows",
  "Hollow Knight",
  "Stardew Valley",
  "Terraria",
  "Ready or Not",
  "Satisfactory",
  "Cities: Skylines",
  "Civilization VII",
  "Crusader Kings 3",
  "Football Manager 26",
  "EA Sports College Football 26",
  "Hades",
  "Disco Elysium",
  "Alan Wake 2",
  "Resident Evil 4 Remake",
  "Deep Rock Galactic",
  "Doom Eternal",
  "Half-Life: Alyx",
  "The Last of Us Part I",
  "Ghost of Tsushima Director's Cut",
  "Persona 5 Royal",
  "Mass Effect Legendary Edition",
  "It Takes Two",
  "Back 4 Blood",
  "Warhammer 40,000: Space Marine 2",
  "DAVE THE DIVER",
  "Valheim",
  "SnowRunner",
  "Project Zomboid",
  "Factorio",
  "BeamNG.drive",
  "Star Wars Jedi: Survivor",
]

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export default function Home() {
  const [query, setQuery] = useState("")
  const [introStage, setIntroStage] = useState(0) // 0: nothing, 1: line expands, 2: prompt types, 3: ready
  const [promptText, setPromptText] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [showAbout, setShowAbout] = useState(false)
  const [displayedGames, setDisplayedGames] = useState<string[]>([])
  const [isTransitioning, setIsTransitioning] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)

  const fullPrompt = "akú hru si dnes zahráš?"

  const filteredGames = useMemo(() => {
    return query.length > 0 ? GAMES.filter((game) => game.toLowerCase().includes(query.toLowerCase())) : []
  }, [query])

  useEffect(() => {
    if (JSON.stringify(filteredGames) !== JSON.stringify(displayedGames)) {
      setIsTransitioning(true)
      const timer = setTimeout(() => {
        setDisplayedGames(filteredGames)
        setIsTransitioning(false)
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [filteredGames, displayedGames])

  useEffect(() => {
    // Stage 1: Line starts expanding after 300ms
    const timer1 = setTimeout(() => setIntroStage(1), 300)
    // Stage 2: Line finished, start typing after 1200ms
    const timer2 = setTimeout(() => setIntroStage(2), 1200)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  useEffect(() => {
    if (introStage >= 2 && promptText.length < fullPrompt.length) {
      const timer = setTimeout(() => {
        setPromptText(fullPrompt.slice(0, promptText.length + 1))
      }, 45)
      return () => clearTimeout(timer)
    }
    if (promptText === fullPrompt) {
      setIntroStage(3)
      inputRef.current?.focus()
    }
  }, [introStage, promptText, fullPrompt])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowAbout(false)
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [])

  const handleContainerClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest(".modal-content")) return
    if (promptText === fullPrompt) {
      inputRef.current?.focus()
    }
  }

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (resultsRef.current && displayedGames.length > 0) {
      const selectedEl = resultsRef.current.children[selectedIndex] as HTMLElement
      selectedEl?.scrollIntoView({ block: "nearest" })
    }
  }, [selectedIndex, displayedGames.length])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (displayedGames.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelectedIndex((prev) => Math.min(prev + 1, displayedGames.length - 1))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelectedIndex((prev) => Math.max(prev - 1, 0))
      } else if (e.key === "Enter") {
        e.preventDefault()
        window.location.href = `/game/${slugify(displayedGames[selectedIndex])}`
      }
    }
  }

  const isSearching = query.length > 0
  const hasResults = displayedGames.length > 0
  const showNoResults = isSearching && !hasResults && !isTransitioning

  return (
    <main
      className="min-h-screen bg-[#1a1a1a] flex items-center justify-center cursor-text relative overflow-hidden"
      onClick={handleContainerClick}
    >
      <div
        className="absolute left-1/2 top-1/2 h-[1px] bg-white/80"
        style={{
          width: introStage >= 1 ? "120px" : "0px",
          transform: "translate(-50%, -50%)",
          opacity: introStage >= 2 ? 0 : 1,
          transition: introStage >= 1 ? "width 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease-out 0.3s" : "none",
        }}
      />

      <div
        className="absolute bottom-6 right-6 font-mono text-xs text-white/30"
        style={{
          opacity: introStage >= 3 ? 1 : 0,
          transform: introStage >= 3 ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
        }}
      >
        <span
          className="hover:text-white/60 transition-colors duration-300 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation()
            setShowAbout(true)
          }}
        >
          o nás
        </span>
      </div>

      <div
        className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)]"
        style={{
          opacity: introStage >= 2 ? 0.3 : 0,
          transition: "opacity 1s ease-out",
        }}
      />

      <div
        className="flex flex-col items-center z-10"
        style={{
          opacity: introStage >= 2 ? 1 : 0,
          transition: "opacity 0.5s ease-out",
        }}
      >
        <h1
          className="font-mono text-2xl text-white tracking-wide h-8"
          style={{
            transform: isSearching ? "translateY(-60px)" : "translateY(0)",
            opacity: isSearching ? 0.4 : 1,
            transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {promptText}
          {promptText !== fullPrompt && promptText.length > 0 && (
            <span className="inline-block w-3 h-6 bg-white animate-blink ml-0.5 align-middle" />
          )}
        </h1>

        <div
          className={`relative flex flex-col items-center ${promptText === fullPrompt ? "opacity-100" : "opacity-0"}`}
          style={{
            transform: isSearching ? "translateY(-40px)" : "translateY(0)",
            transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease-out",
          }}
        >
          <div className="relative flex items-center justify-center">
            <span className="font-mono text-xl text-white">{query}</span>
            <span className="w-3 h-6 bg-white animate-blink ml-0.5" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="absolute inset-0 opacity-0 cursor-text"
              disabled={promptText !== fullPrompt}
            />
          </div>

          <div
            className="mt-6 w-80 relative"
            style={{
              height: isSearching ? "auto" : "0",
              minHeight: isSearching ? "60px" : "0",
              opacity: isSearching ? 1 : 0,
              transition: "opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), min-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {/* results list */}
            <div
              ref={resultsRef}
              className="max-h-64 overflow-y-auto scrollbar-hide"
              style={{
                opacity: hasResults && !isTransitioning ? 1 : 0,
                transform: hasResults && !isTransitioning ? "translateY(0)" : "translateY(8px)",
                transition: "opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {displayedGames.map((game, index) => (
                <Link
                  href={`/game/${slugify(game)}`}
                  key={game}
                  className={`block font-mono text-sm py-2 px-3 cursor-pointer ${
                    index === selectedIndex ? "text-[#D4A017] bg-white/5" : "text-white/60 hover:text-white/80"
                  }`}
                  style={{
                    transform: index === selectedIndex ? "translateX(4px)" : "translateX(0)",
                    transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  {game.toLowerCase()}
                </Link>
              ))}
            </div>

            {/* no results message */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center font-mono text-sm text-white/40 text-center py-4"
              style={{
                opacity: showNoResults ? 1 : 0,
                transform: showNoResults ? "translateY(0)" : "translateY(-8px)",
                transition: "opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                pointerEvents: showNoResults ? "auto" : "none",
              }}
            >
              nenašiel si hru ktorú hľadáš?{" "}
              <span className="text-[#D4A017] hover:underline cursor-pointer mt-1">kontaktuj fazúľa</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
