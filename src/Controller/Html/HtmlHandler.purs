module Adapter.Html.HtmlHandler
  ( Payload
  , waitForClick
  )
  where


import Prelude


import Control.Promise (Promise, toAffE)
import Data.Argonaut (Json, decodeJson, (.:?), (.:), jsonParser)
import Data.Argonaut.Decode.Class (class DecodeJson)
import Data.Either (Either(..))
import Data.Maybe (Maybe)
import Effect (Effect)
import Effect.Aff (Aff)



-- foreign import _waitForClick :: Effect (Promise String)
-- -- wrap into Aff
-- waitForClick ∷ Aff String
-- waitForClick = toAffE _waitForClick 


type ButtonIdx = String


foreign import _waitForClick :: Effect (Promise String)

-- Наша структура для входных данных
data Payload = Payload
  { button :: String
  , goods :: Maybe String
  , quantity :: Maybe String
  }

instance showPayload :: Show Payload where
  show (Payload p) = "Payload {button: " <> p.button <> ", goods: " <> show p.goods <> ", quantity: " <> show p.quantity <> "}"

instance decodePayload :: DecodeJson Payload where
  decodeJson json = do
    obj <- decodeJson json
    button <- obj .: "button"
    goods <- obj .:? "goods"
    quantity <- obj .:? "quantity"
    pure $ Payload { button, goods, quantity }

waitForClick :: Aff (Either String Payload)
waitForClick = do
  jsonString <- toAffE _waitForClick
  case jsonParser jsonString of
    Left parseErr -> pure (Left $ "Parse error: " <> parseErr)
    Right json -> case decodeJson json of
      Left decodeErr -> pure (Left $ "Decode error: " <> show decodeErr)
      Right payload -> pure (Right payload)
