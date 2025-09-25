module Adapter.Html.HtmlHandler
  ( logMessage
  , waitForClick
  )
  where


import Prelude

import Control.Promise (Promise, toAffE)
import Controller.Buttons (Button)
import Data.Argonaut (decodeJson, jsonParser)
import Data.Either (Either(..))
import Data.Foldable (traverse_)
import Effect (Effect)
import Effect.Aff (Aff)
import Effect.Console (log)
import Options.Applicative.Internal.Utils(lines)


foreign import _waitForClick :: Effect (Promise String)
foreign import _printLogMessage :: String -> Effect Unit

waitForClick :: Aff (Either String Button)
waitForClick = do
  jsonString <- toAffE _waitForClick
  case jsonParser jsonString of
    Left parseErr -> pure (Left $ "Parse error: " <> parseErr)
    Right json -> case decodeJson json of
      Left decodeErr -> pure (Left $ "Decode error: " <> show decodeErr)
      Right payload -> pure (Right payload)


logMessage :: String -> Effect Unit
logMessage msg = do 
  log msg
  traverse_ _printLogMessage (lines msg)