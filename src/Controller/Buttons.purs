module Controller.Buttons where

import Prelude

import Data.Argonaut (Json, JsonDecodeError(..), decodeJson, jsonParser, (.:), (.:?))
import Data.Argonaut.Decode.Class (class DecodeJson)
import Data.Either (Either(..))
import Data.Generic.Rep (class Generic)
import Data.Maybe (Maybe(..))
import Data.Show.Generic (genericShow)
import Model.Types (Goods, Port, Quantity)

data Button = StatusBtn | TickBtn | BuyBtn BuyBtnRecord | SellBtn SellBtnRecord | GotoBtn Port
derive instance genericButton :: Generic Button _
derive instance eqButton :: Eq Button
instance showButton :: Show Button where
  show = genericShow

type BuyBtnRecord = 
  { goods :: Goods
  , quantity :: Quantity
  }

type SellBtnRecord = 
  { goods :: Goods
  , quantity :: Quantity
  }


instance decodePayload :: DecodeJson Button where
  decodeJson json = do
    obj <- decodeJson json
    button <- obj .: "button" 
    case button of
      "statusBtn" -> pure StatusBtn
      "tickBtn" -> pure TickBtn
      "buyBtn" -> do
        mayGoods :: Maybe Goods <- obj .:? "goods"
        mayQuantity :: Maybe Quantity <- obj .:? "quantity"
        case mayGoods, mayQuantity of
          Just goods, Just quantity -> pure $ BuyBtn {goods, quantity}
          _, _ -> Left (UnexpectedValue json)
      "sellBtn" -> do
        mayGoods :: Maybe Goods <- obj .:? "goods"
        mayQuantity :: Maybe Quantity <- obj .:? "quantity"
        case mayGoods, mayQuantity of
          Just goods, Just quantity -> pure $ SellBtn {goods, quantity}
          _, _ -> Left (UnexpectedValue json)
      "gotoBtn" -> do
        mayPort :: Maybe Port <- obj .:? "port"
        case mayPort of
          Just port -> pure $ GotoBtn port
          _ -> Left (UnexpectedValue json)
      _ -> Left (UnexpectedValue json)

    -- button <- obj .: "button"
    -- goods <- obj .:? "goods"
    -- quantity <- obj .:? "quantity"
    -- pure $ Payload { button, goods, quantity }