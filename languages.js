/* PokeCode — language registry + samples */
/* eslint-disable */

const LANGS = [
  { id: 'javascript', name: 'JavaScript', hl: 'javascript', exts: ['js', 'mjs', 'cjs', 'jsx'], slug: 'javascript', color: 'f7df1e',
    dex: { name: 'Pikachu', types: ['Electric'], no: 25 },
    stats: { popularity: 96, speed: 72, learning: 82, ecosystem: 97 } },
  { id: 'typescript', name: 'TypeScript', hl: 'typescript', exts: ['ts', 'tsx'], slug: 'typescript', color: '3178c6',
    dex: { name: 'Porygon2', types: ['Normal'], no: 233 },
    stats: { popularity: 88, speed: 70, learning: 70, ecosystem: 92 } },
  { id: 'python', name: 'Python', hl: 'python', exts: ['py', 'pyw'], slug: 'python', color: '3776ab',
    dex: { name: 'Ekans', types: ['Poison'], no: 23 },
    stats: { popularity: 98, speed: 58, learning: 92, ecosystem: 96 } },
  { id: 'html', name: 'HTML', hl: 'xml', exts: ['html', 'htm', 'vue', 'svelte'], slug: 'html5', color: 'e34f26',
    dex: { name: 'Diglett', types: ['Ground'], no: 50 },
    stats: { popularity: 95, speed: 95, learning: 95, ecosystem: 95 } },
  { id: 'css', name: 'CSS', hl: 'css', exts: ['css', 'scss', 'less'], slug: 'css', color: '663399',
    dex: { name: 'Mr. Mime', types: ['Psychic', 'Fairy'], no: 122 },
    stats: { popularity: 94, speed: 90, learning: 80, ecosystem: 94 } },
  { id: 'react', name: 'React JSX', hl: 'javascript', exts: ['jsx2'], slug: 'react', color: '61dafb',
    dex: { name: 'Ditto', types: ['Normal'], no: 132 },
    stats: { popularity: 90, speed: 72, learning: 74, ecosystem: 95 } },
  { id: 'java', name: 'Java', hl: 'java', exts: ['java'], slug: 'openjdk', color: 'f89820',
    dex: { name: 'Machamp', types: ['Fighting'], no: 68 },
    stats: { popularity: 85, speed: 74, learning: 58, ecosystem: 90 } },
  { id: 'c', name: 'C', hl: 'c', exts: ['c', 'h'], slug: 'c', color: 'a8b9cc',
    dex: { name: 'Onix', types: ['Rock', 'Ground'], no: 95 },
    stats: { popularity: 80, speed: 99, learning: 50, ecosystem: 88 } },
  { id: 'cpp', name: 'C++', hl: 'cpp', exts: ['cpp', 'cc', 'cxx', 'hpp', 'hh'], slug: 'cplusplus', color: '00599c',
    dex: { name: 'Tyranitar', types: ['Rock', 'Dark'], no: 248 },
    stats: { popularity: 78, speed: 98, learning: 45, ecosystem: 86 } },
  { id: 'csharp', name: 'C#', hl: 'csharp', exts: ['cs'], slug: 'csharp', color: '512bd4',
    dex: { name: 'Alakazam', types: ['Psychic'], no: 65 },
    stats: { popularity: 76, speed: 76, learning: 62, ecosystem: 88 } },
  { id: 'go', name: 'Go', hl: 'go', exts: ['go'], slug: 'go', color: '00add8',
    dex: { name: 'Dodrio', types: ['Normal', 'Flying'], no: 85 },
    stats: { popularity: 74, speed: 88, learning: 78, ecosystem: 80 } },
  { id: 'rust', name: 'Rust', hl: 'rust', exts: ['rs'], slug: 'rust', color: 'dea584',
    dex: { name: 'Steelix', types: ['Steel', 'Ground'], no: 208 },
    stats: { popularity: 72, speed: 99, learning: 42, ecosystem: 78 } },
  { id: 'php', name: 'PHP', hl: 'php', exts: ['php', 'phtml'], slug: 'php', color: '777bb4',
    dex: { name: 'Gyarados', types: ['Water', 'Flying'], no: 130 },
    stats: { popularity: 74, speed: 62, learning: 70, ecosystem: 84 } },
  { id: 'ruby', name: 'Ruby', hl: 'ruby', exts: ['rb', 'erb'], slug: 'ruby', color: 'cc342d',
    dex: { name: 'Jigglypuff', types: ['Normal', 'Fairy'], no: 39 },
    stats: { popularity: 55, speed: 58, learning: 80, ecosystem: 70 } },
  { id: 'swift', name: 'Swift', hl: 'swift', exts: ['swift'], slug: 'swift', color: 'f05138',
    dex: { name: 'Pidgeot', types: ['Normal', 'Flying'], no: 18 },
    stats: { popularity: 58, speed: 82, learning: 68, ecosystem: 72 } },
  { id: 'kotlin', name: 'Kotlin', hl: 'kotlin', exts: ['kt', 'kts'], slug: 'kotlin', color: '7f52ff',
    dex: { name: 'Scyther', types: ['Bug', 'Flying'], no: 123 },
    stats: { popularity: 60, speed: 78, learning: 72, ecosystem: 72 } },
  { id: 'dart', name: 'Dart', hl: 'dart', exts: ['dart'], slug: 'dart', color: '0175c2',
    dex: { name: 'Dratini', types: ['Dragon'], no: 147 },
    stats: { popularity: 56, speed: 74, learning: 74, ecosystem: 66 } },
  { id: 'shell', name: 'Shell', hl: 'bash', exts: ['sh', 'bash', 'zsh'], slug: 'gnubash', color: '4eaa25',
    dex: { name: 'Mankey', types: ['Fighting'], no: 56 },
    stats: { popularity: 82, speed: 85, learning: 76, ecosystem: 82 } },
  { id: 'sql', name: 'SQL', hl: 'sql', exts: ['sql'], slug: 'mysql', color: '4479a1',
    dex: { name: 'Abra', types: ['Psychic'], no: 63 },
    stats: { popularity: 84, speed: 80, learning: 78, ecosystem: 90 } },
  { id: 'lua', name: 'Lua', hl: 'lua', exts: ['lua'], slug: 'lua', color: '000080',
    dex: { name: 'Shelder', types: ['Water'], no: 90 },
    stats: { popularity: 42, speed: 82, learning: 80, ecosystem: 60 } },
  { id: 'perl', name: 'Perl', hl: 'perl', exts: ['pl', 'pm'], slug: 'perl', color: '39457e',
    dex: { name: 'Tentacool', types: ['Water', 'Poison'], no: 72 },
    stats: { popularity: 24, speed: 66, learning: 48, ecosystem: 44 } },
  { id: 'r', name: 'R', hl: 'r', exts: ['r', 'rmd'], slug: 'r', color: '276dc3',
    dex: { name: 'Slowbro', types: ['Water', 'Psychic'], no: 80 },
    stats: { popularity: 52, speed: 50, learning: 66, ecosystem: 68 } },
  { id: 'scala', name: 'Scala', hl: 'scala', exts: ['scala', 'sc'], slug: 'scala', color: 'dc322f',
    dex: { name: 'Metagross', types: ['Steel', 'Psychic'], no: 376 },
    stats: { popularity: 34, speed: 76, learning: 40, ecosystem: 54 } },
  { id: 'haskell', name: 'Haskell', hl: 'haskell', exts: ['hs'], slug: 'haskell', color: '5e5086',
    dex: { name: 'Alakazam', types: ['Psychic'], no: 65 },
    stats: { popularity: 20, speed: 72, learning: 30, ecosystem: 40 } },
  { id: 'elixir', name: 'Elixir', hl: 'elixir', exts: ['ex', 'exs'], slug: 'elixir', color: '4b275f',
    dex: { name: 'Gengar', types: ['Ghost', 'Poison'], no: 94 },
    stats: { popularity: 28, speed: 74, learning: 58, ecosystem: 50 } },
  { id: 'clojure', name: 'Clojure', hl: 'clojure', exts: ['clj', 'cljs', 'edn'], slug: 'clojure', color: '5881d8',
    dex: { name: 'Ditto', types: ['Normal'], no: 132 },
    stats: { popularity: 18, speed: 64, learning: 36, ecosystem: 42 } },
  { id: 'julia', name: 'Julia', hl: 'julia', exts: ['jl'], slug: 'julia', color: '9558b2',
    dex: { name: 'Magneton', types: ['Electric', 'Steel'], no: 82 },
    stats: { popularity: 26, speed: 84, learning: 62, ecosystem: 44 } },
  { id: 'solidity', name: 'Solidity', hl: 'javascript', exts: ['sol'], slug: 'solidity', color: '363636',
    dex: { name: 'Kadabra', types: ['Psychic'], no: 64 },
    stats: { popularity: 30, speed: 40, learning: 50, ecosystem: 56 } },
  { id: 'json', name: 'JSON', hl: 'json', exts: ['json', 'jsonc'], slug: 'json', color: 'cbcb41',
    dex: null,
    stats: { popularity: 99, speed: 90, learning: 95, ecosystem: 99 } },
  { id: 'markdown', name: 'Markdown', hl: 'markdown', exts: ['md', 'markdown'], slug: 'markdown', color: 'e2e2e2',
    dex: null,
    stats: { popularity: 92, speed: 98, learning: 96, ecosystem: 92 } },
  { id: 'yaml', name: 'YAML', hl: 'yaml', exts: ['yml', 'yaml'], slug: null, color: 'cb171e',
    dex: null,
    stats: { popularity: 86, speed: 88, learning: 84, ecosystem: 90 } },
  { id: 'dockerfile', name: 'Dockerfile', hl: 'dockerfile', exts: ['dockerfile'], slug: 'docker', color: '2496ed',
    dex: null,
    stats: { popularity: 84, speed: 70, learning: 72, ecosystem: 92 } },
  { id: 'graphql', name: 'GraphQL', hl: 'graphql', exts: ['graphql', 'gql'], slug: 'graphql', color: 'e10098',
    dex: null,
    stats: { popularity: 48, speed: 68, learning: 64, ecosystem: 66 } },
  { id: 'fsharp', name: 'F#', hl: 'fsharp', exts: ['fs', 'fsx'], slug: 'fsharp', color: '378bba',
    dex: null,
    stats: { popularity: 14, speed: 70, learning: 44, ecosystem: 34 } },
  { id: 'erlang', name: 'Erlang', hl: 'erlang', exts: ['erl', 'hrl'], slug: 'erlang', color: 'a90533',
    dex: null,
    stats: { popularity: 16, speed: 68, learning: 34, ecosystem: 36 } },
  { id: 'ocaml', name: 'OCaml', hl: 'ocaml', exts: ['ml', 'mli'], slug: 'ocaml', color: 'ec6813',
    dex: null,
    stats: { popularity: 12, speed: 80, learning: 38, ecosystem: 30 } },
  { id: 'groovy', name: 'Groovy', hl: 'groovy', exts: ['groovy', 'gradle'], slug: 'apachegroovy', color: '4298b8',
    dex: null,
    stats: { popularity: 22, speed: 60, learning: 60, ecosystem: 48 } },
  { id: 'matlab', name: 'MATLAB', hl: 'matlab', exts: ['m'], slug: null, color: 'e16737',
    dex: null,
    stats: { popularity: 40, speed: 52, learning: 58, ecosystem: 60 } },
  { id: 'objectivec', name: 'Objective-C', hl: 'objectivec', exts: ['mm'], slug: null, color: '438eff',
    dex: null,
    stats: { popularity: 18, speed: 84, learning: 44, ecosystem: 52 } },
  { id: 'fortran', name: 'Fortran', hl: 'fortran', exts: ['f90', 'for'], slug: null, color: '734f96',
    dex: null,
    stats: { popularity: 14, speed: 92, learning: 34, ecosystem: 32 } },
  { id: 'cobol', name: 'COBOL', hl: 'cobol', exts: ['cbl', 'cob'], slug: null, color: '005ca5',
    dex: null,
    stats: { popularity: 10, speed: 54, learning: 30, ecosystem: 28 } }
];

const EXT_LANG = {};
for (const L of LANGS) for (const e of L.exts) EXT_LANG[e] = L.id;

const ICON_ONLY_EXTRA = [
  { key: 'node', slug: 'nodedotjs', color: '5fa04e' },
  { key: 'vue', slug: 'vuedotjs', color: '4fc08d' },
  { key: 'angular', slug: 'angular', color: '0f0f11' },
  { key: 'svelte', slug: 'svelte', color: 'ff3e00' },
  { key: 'npm', slug: 'npm', color: 'cb3837' },
  { key: 'git', slug: 'git', color: 'f05032' },
  { key: 'docker', slug: 'docker', color: '2496ed' }
];

const SAMPLES = [
  { name: 'pikachu.js', lang: 'javascript', code:
`// PokeCode: setiap bahasa ada partner Pokemon
const PIKACHU = { species: 'Pikachu', type: 'Electric', level: 88 };

function thunderbolt(target, power = 90) {
  const stab = 1.5;
  const damage = Math.round(power * stab * (PIKACHU.level / 50));
  return \`\${target} menerima \${damage} damage!\`;
}

const moves = ['Thunder Shock', 'Thunderbolt', 'Quick Attack', 'Iron Tail'];
moves.forEach((move, i) => console.log(\`  \${i + 1}. \${move}\`));

console.log(thunderbolt('Onix'));
console.log('Pika pika! \u26a1');` },

  { name: 'ekans.py', lang: 'python', code:
`"""PokeCode preview: Python + Ekans."""
from dataclasses import dataclass


@dataclass
class Pokemon:
    name: str
    ptype: str
    level: int = 5

    def cry(self) -> str:
        return f"{self.name.lower()}... {self.name.lower()}!"


def poison_fang(pokemon: Pokemon, power: int = 60) -> int:
    return power + pokemon.level // 2


ekans = Pokemon("Ekans", "Poison", level=32)
print(ekans.cry())
print("Poison Fang:", poison_fang(ekans), "damage")` },

  { name: 'tyranitar.cpp', lang: 'cpp', code:
`// PokeCode preview: C++ + Tyranitar
#include <iostream>
#include <vector>
#include <string>

struct Move {
    std::string name;
    int power;
    std::string type;
};

int main() {
    std::vector<Move> moves = {
        {"Stone Edge", 100, "Rock"},
        {"Crunch", 80, "Dark"},
        {"Earthquake", 100, "Ground"}
    };

    for (const auto& move : moves) {
        std::cout << move.type << " | " << move.name
                  << " (power " << move.power << ")\n";
    }
    return 0;
}` },

  { name: 'steelix.rs', lang: 'rust', code:
`// PokeCode preview: Rust + Steelix
#[derive(Debug)]
struct Pokemon {
    species: String,
    ptype: &'static str,
    level: u32,
}

impl Pokemon {
    fn iron_tail(&self, power: u32) -> u32 {
        power * self.level / 25
    }
}

fn main() {
    let steelix = Pokemon {
        species: "Steelix".to_string(),
        ptype: "Steel",
        level: 64,
    };
    println!("{:?} uses Iron Tail!", steelix);
    println!("Damage: {}", steelix.iron_tail(100));
}` },

  { name: 'gyarados.php', lang: 'php', code:
`<?php
// PokeCode preview: PHP + Gyarados
declare(strict_types=1);

final class Pokemon
{
    public function __construct(
        private string $name,
        private string $type,
        private int $level
    ) {
    }

    public function splash(): string
    {
        return sprintf('%s (Lv.%d) splashed around.', $this->name, $this->level);
    }
}

$magikarp = new Pokemon('Magikarp', 'Water', 20);
echo $magikarp->splash(), PHP_EOL;
echo 'Magikarp evolved into Gyarados!', PHP_EOL;` },

  { name: 'machamp.java', lang: 'java', code:
`// PokeCode preview: Java + Machamp
import java.util.List;

public record Move(String name, int power, String type) {}

public class Gym {
    public static void main(String[] args) {
        List<Move> moves = List.of(
            new Move("Karate Chop", 50, "Fighting"),
            new Move("Cross Chop", 100, "Fighting"),
            new Move("Bulk Up", 0, "Fighting")
        );

        moves.forEach(m ->
            System.out.printf("%-12s power=%d%n", m.name(), m.power()));
    }
}` },

  { name: 'zapdos.sql', lang: 'sql', code:
`-- PokeCode preview: SQL (Pokedex query)
CREATE TABLE pokedex (
    id       INTEGER PRIMARY KEY,
    name     TEXT NOT NULL,
    type1    TEXT NOT NULL,
    type2    TEXT,
    level    INTEGER DEFAULT 5
);

INSERT INTO pokedex (id, name, type1, type2, level) VALUES
    (25, 'Pikachu', 'Electric', NULL, 88),
    (23, 'Ekans',   'Poison',   NULL, 32),
    (6,  'Charizard', 'Fire',   'Flying', 70);

SELECT name, type1, level
  FROM pokedex
 WHERE level > 30
 ORDER BY level DESC;` },

  { name: 'growlithe.sh', lang: 'shell', code:
`#!/usr/bin/env bash
# PokeCode preview: Shell + Growlithe
set -euo pipefail

POKEDEX="\${1:-$HOME/.pokedex}"

if [[ ! -d "$POKEDEX" ]]; then
  echo "Pokedex tidak dijumpai: $POKEDEX" >&2
  exit 1
fi

for entry in "$POKEDEX"/*.json; do
  name=$(basename "$entry" .json)
  printf 'Catching %-12s ... ' "$name"
  echo "gotcha!"
done

echo "Selesai. $(ls "$POKEDEX" | wc -l) Pokemon direkod."` },

  { name: 'alakazam.cs', lang: 'csharp', code:
`// PokeCode preview: C# + Alakazam
using System;
using System.Collections.Generic;

namespace PokeCode;

public record Move(string Name, int Power, string Type);

public static class Pokedex
{
    public static void Main()
    {
        var moves = new List<Move>
        {
            new("Psybeam", 65, "Psychic"),
            new("Psychic", 90, "Psychic"),
            new("Confusion", 50, "Psychic")
        };

        foreach (var move in moves)
            Console.WriteLine($"{move.Type,-8} {move.Name} (power {move.Power})");
    }
}` },

  { name: 'scyther.kt', lang: 'kotlin', code:
`// PokeCode preview: Kotlin + Scyther
data class Move(val name: String, val power: Int, val type: String)

fun quickAttack(target: String, power: Int = 40): String =
    "$target took $power damage"

fun main() {
    val scyther = Move("X-Scissor", 80, "Bug")
    val moves = listOf(scyther, Move("Air Slash", 75, "Flying"))

    moves.forEach { move ->
        println("\${move.type} | \${move.name} (power \${move.power})")
    }
    println(quickAttack("Venonat"))
}` },

  { name: 'pidgeot.swift', lang: 'swift', code:
`// PokeCode preview: Swift + Pidgeot
import Foundation

struct Move {
    let name: String
    let power: Int
    let type: String
}

let pidgeot = (name: "Pidgeot", level: 66)
let moves: [Move] = [
    Move(name: "Wing Attack", power: 60, type: "Flying"),
    Move(name: "Hurricane", power: 110, type: "Flying")
]

for move in moves {
    print("\\(move.type.padding(toLength: 8, withPad: " ", startingAt: 0))\\(move.name)")
}
print("\\(pidgeot.name) is at level \\(pidgeot.level)!")` },

  { name: 'dratini.dart', lang: 'dart', code:
`// PokeCode preview: Dart + Dratini
class Pokemon {
  final String name;
  final String type;
  final int level;

  const Pokemon(this.name, this.type, {this.level = 5});

  String get cry => '$name... $name!';
}

void main() {
  const dratini = Pokemon('Dratini', 'Dragon', level: 30);
  final moves = <String>['Wrap', 'Dragon Rage', 'Slam'];

  print(dratini.cry);
  for (var i = 0; i < moves.length; i++) {
    print('  \${i + 1}. \${moves[i]}');
  }
  print('Dratini will evolve into Dragonair at level 30!');
}` },

  { name: 'dodrio.go', lang: 'go', code:
`// PokeCode preview: Go + Dodrio
package main

import (
	"fmt"
	"strings"
)

type Move struct {
	Name  string
	Power int
	Type  string
}

func main() {
	moves := []Move{
		{"Tri Attack", 80, "Normal"},
		{"Drill Peck", 80, "Flying"},
		{"Agility", 0, "Psychic"},
	}

	for _, m := range moves {
		fmt.Printf("%-8s %-12s power=%d\\n",
			strings.ToUpper(m.Type), m.Name, m.Power)
	}
}` },

  { name: 'index.html', lang: 'html', code:
`<!DOCTYPE html>
<!-- PokeCode preview: HTML + Diglett -->
<html lang="ms">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PokeCode — Preview Kod</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header class="titlebar">
      <h1>PokeCode</h1>
      <p>Preview kod dalam 190+ bahasa pengaturcaraan.</p>
    </header>
    <main id="editor"></main>
    <script src="app.js"></script>
  </body>
</html>` },

  { name: 'styles.css', lang: 'css', code:
`/* PokeCode preview: CSS + Mr. Mime */
:root {
  --red: #e3350d;
  --yellow: #ffcb05;
  --bg: #1e1e1e;
  --panel: #252526;
  --fg: #cccccc;
}

.titlebar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  background: var(--panel);
  color: var(--fg);
  border-bottom: 2px solid var(--red);
}

.titlebar h1::before {
  content: '';
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: conic-gradient(var(--red) 0 50%, #fff 50% 100%);
}` },

  { name: 'porygon.ts', lang: 'typescript', code:
`// PokeCode preview: TypeScript + Porygon2
interface Move {
  readonly name: string;
  readonly power: number;
  readonly type: 'Normal' | 'Electric' | 'Conversion';
}

type Trainer = { readonly badge: string; readonly pokedex: number };

const porygon = (moves: Move[]): string =>
  moves
    .filter((m) => m.power > 0)
    .map((m) => \`\${m.type}:\${m.name}(\${m.power})\`)
    .join(' | ');

const trainer: Trainer = { badge: 'Thunder Badge', pokedex: 151 };

console.log(\`Trainer \${trainer.badge} — \${trainer.pokedex} entries\`);
console.log(porygon([{ name: 'Tackle', power: 40, type: 'Normal' }]));` },

  { name: 'demo.html', lang: 'html', code:
`<!DOCTYPE html>
<html lang="ms">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Demo Live — Kad Pikachu</title>
    <link rel="stylesheet" href="demo.css" />
  </head>
  <body>
    <main class="stage">
      <div class="card">
        <div class="ball"></div>
        <h1>Pikachu</h1>
        <p class="type">Electric &middot; Lv. 88</p>
        <button id="zap">Thunderbolt!</button>
        <p id="power">Klik butang untuk serang</p>
      </div>
    </main>
    <script src="demo.js"></script>
  </body>
</html>` },

  { name: 'demo.css', lang: 'css', code:
`/* Demo Live: kad dengan animasi (preview dalam PokeCode) */
* { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: 'Courier New', monospace;
  background: radial-gradient(circle at 50% 30%, #2a1a12, #12100e 70%);
  color: #f5f5f5;
}

.card {
  width: min(300px, 84vw);
  padding: 28px 24px;
  text-align: center;
  border-radius: 16px;
  background: linear-gradient(160deg, #2b2b2b, #191919);
  border: 2px solid #ffcb05;
  box-shadow: 0 18px 40px rgba(227, 53, 13, 0.35);
  animation: float 3.2s ease-in-out infinite;
}

.ball {
  width: 56px;
  height: 56px;
  margin: 0 auto 14px;
  border-radius: 50%;
  border: 3px solid #111;
  background:
    radial-gradient(circle at 50% 50%, #fff 0 22%, transparent 23%),
    linear-gradient(180deg, #e3350d 0 46%, #111 46% 54%, #f5f5f5 54% 100%);
  animation: spin 2.6s linear infinite;
}

h1 { margin: 0 0 4px; font-size: 22px; }

.type {
  margin: 0 0 16px;
  color: #ffcb05;
  font-size: 12px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

button {
  padding: 10px 22px;
  border: 0;
  border-radius: 10px;
  background: #e3350d;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  animation: pulse 1.8s ease-in-out infinite;
}

button:active { transform: scale(0.94); }

#power { color: #9cdcfe; min-height: 1.4em; }

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(227, 53, 13, 0.55); }
  50% { box-shadow: 0 0 0 12px rgba(227, 53, 13, 0); }
}` },

  { name: 'demo.js', lang: 'javascript', code:
`// Demo Live: JavaScript berjalan dalam Preview PokeCode
const MOVES = ['Thunder Shock', 'Thunderbolt', 'Quick Attack', 'Iron Tail'];
let total = 0;

const btn = document.getElementById('zap');
const out = document.getElementById('power');

btn.addEventListener('click', function () {
  total += 90;
  out.textContent = 'Onix menerima ' + total + ' damage!';
  console.log('Thunderbolt digunakan (' + total + ' jumlah damage)');
  if (total >= 270) {
    console.warn('Onix pengsan! Pemenang: Pikachu');
    total = 0;
  }
});

console.log('Demo PokeCode sedia! Senarai langkah:', MOVES.join(', '));` }
];
