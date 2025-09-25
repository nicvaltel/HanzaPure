module Adapter.Html.HtmlHandler
  ( 
    waitForClick
  )
  where


import Prelude

import Control.Promise (Promise, toAffE)
import Controller.Buttons (Button)
import Data.Argonaut (decodeJson, jsonParser)
import Data.Either (Either(..))
import Effect (Effect)
import Effect.Aff (Aff)


foreign import _waitForClick :: Effect (Promise String)

waitForClick :: Aff (Either String Button)
waitForClick = do
  jsonString <- toAffE _waitForClick
  case jsonParser jsonString of
    Left parseErr -> pure (Left $ "Parse error: " <> parseErr)
    Right json -> case decodeJson json of
      Left decodeErr -> pure (Left $ "Decode error: " <> show decodeErr)
      Right payload -> pure (Right payload)
