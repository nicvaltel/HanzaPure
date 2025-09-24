module Adapter.Html.HtmlHandler
  ( waitForClick
  )
  where


import Prelude
import Control.Promise (Promise, toAffE)
import Effect (Effect)
import Effect.Aff (Aff)
import Effect.Console (log)
import Data.Foldable (traverse_)

type ButtonIdx = String

foreign import _waitForClick :: Effect (Promise String)


-- wrap into Aff
waitForClick ∷ Aff String
waitForClick = toAffE _waitForClick 


