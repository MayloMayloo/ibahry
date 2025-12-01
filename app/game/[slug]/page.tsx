import Link from "next/link"

const GAMES_DATA: Record<string, { name: string; description: string; genre: string; year: string }> = {
  "grand-theft-auto-v": {
    name: "grand theft auto v",
    description:
      "otvorený svet, kde môžeš robiť čo chceš. okradni banku, ujazdi políciu, alebo len chilluj na pláži. los santos čaká.",
    genre: "akčná / open world",
    year: "2013",
  },
  minecraft: {
    name: "minecraft",
    description: "stav, ťažaj, prežívaj. nekonečný svet z kociek kde jedinou limitou je tvoja fantázia.",
    genre: "sandbox / survival",
    year: "2011",
  },
  "red-dead-redemption-2": {
    name: "red dead redemption 2",
    description: "western ako má byť. arthur morgan a jeho gang bojujú o prežitie v divokej amerike.",
    genre: "akčná / open world",
    year: "2018",
  },
  "the-elder-scrolls-v-skyrim": {
    name: "the elder scrolls v: skyrim",
    description: "dragonborn sa vracia. obrovský fantasy svet plný drakov, mágie a nekonečných questov.",
    genre: "rpg / open world",
    year: "2011",
  },
  "cyberpunk-2077": {
    name: "cyberpunk 2077",
    description:
      "night city. budúcnosť kde technológia splynula s telom. staň sa legendou v najnebezpečnejšom meste ameriky.",
    genre: "rpg / open world",
    year: "2020",
  },
  "the-witcher-3-wild-hunt": {
    name: "the witcher 3: wild hunt",
    description: "geralt z rivie hľadá svoju adoptívnu dcéru. jeden z najlepších rpg príbehov všetkých čias.",
    genre: "rpg / open world",
    year: "2015",
  },
  "baldurs-gate-3": {
    name: "baldur's gate 3",
    description: "klasické d&d rpg v modernom šate. tvoje rozhodnutia naozaj menia príbeh.",
    genre: "rpg / ťahové",
    year: "2023",
  },
  "elden-ring": {
    name: "elden ring",
    description: "from software a george r.r. martin. obrovský dark fantasy svet kde každý boss je nezabudnuteľný.",
    genre: "akčné rpg / souls-like",
    year: "2022",
  },
  "hogwarts-legacy": {
    name: "hogwarts legacy",
    description: "tvoj hogwarts príbeh. uč sa kúzla, lietaj na metle, objavuj tajomstvá čarodejníckej školy.",
    genre: "rpg / open world",
    year: "2023",
  },
  "call-of-duty-series-including-modern-warfare-and-black-ops-7": {
    name: "call of duty",
    description: "fps klasika. rýchla akcia, multiplayer chaos, campaign na jeden večer.",
    genre: "fps / multiplayer",
    year: "série",
  },
}

const DEFAULT_GAME = {
  description: "detaily o tejto hre pripravujeme. kontaktuj nás pre viac informácií.",
  genre: "—",
  year: "—",
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const game = GAMES_DATA[slug]
  const displayName = game?.name || slug.replace(/-/g, " ")
  const data = game || DEFAULT_GAME

  return (
    <main className="min-h-screen bg-[#1a1a1a] flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)] opacity-30" />

      <Link
        href="/"
        className="absolute top-6 left-6 font-mono text-xs text-white/30 hover:text-white/60 transition-colors duration-300"
      >
        ← späť
      </Link>

      <div className="z-10 max-w-lg w-full px-6">
        <h1 className="font-mono text-2xl text-white mb-8">{displayName}</h1>

        <div className="space-y-6 font-mono text-sm">
          <div>
            <span className="text-[#D4A017]">popis</span>
            <p className="text-white/60 mt-2 leading-relaxed">{data.description}</p>
          </div>

          <div className="flex gap-12">
            <div>
              <span className="text-[#D4A017]">žáner</span>
              <p className="text-white/60 mt-1">{data.genre}</p>
            </div>
            <div>
              <span className="text-[#D4A017]">rok</span>
              <p className="text-white/60 mt-1">{data.year}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <span className="text-white/40">máš záujem? </span>
            <span className="text-[#D4A017] hover:underline cursor-pointer">kontaktuj fazúľa</span>
          </div>
        </div>
      </div>
    </main>
  )
}
