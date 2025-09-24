module Main where

import Prelude

import Effect (Effect)
import Effect.Console (log)
import Run as Run

main :: Effect Unit
main = do
  log "🍝"
  Run.runTest
