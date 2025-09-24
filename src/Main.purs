-- spago bundle-app --main Main --to ./static/scripts/app.js
module Main where


import Prelude

import Effect (Effect)
import Effect.Console (log)
import Game as Game
import Run as Run

main :: Effect Unit
main = do
  -- log "🍝"
  -- Run.runTest
  Game.runGame
