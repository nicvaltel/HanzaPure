-- spago bundle-app --main Main --to ./static/scripts/app.js
module Main where


import Prelude

import Effect (Effect)
import Effect.Console (log)
import Run as Run

main :: Effect Unit
main = do
  Run.runGame
