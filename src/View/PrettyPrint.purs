module View.PrettyPrint 
  ( prettyShip
  , prettyCity
  , prettyCities
  , prettyMoney
  ) where

import Prelude
import Model.Types

import Data.String as S


prettyCargo :: Array CargoItem -> String
prettyCargo [] = "Empty"
prettyCargo items =
  S.joinWith ", " (map (\c -> show c.goods <> ": " <> show c.quantity) items)

prettyShip :: Ship -> String
prettyShip ship =
  "Ship (" <> show ship.type <> ")\n"
  <> "  Location: "
  <> case ship.status of
       AtSea -> "At sea"
       UnderRepair -> "Under repair"
       InPort p -> "In port " <> show p
  <> "\n  Capacity: " <> show ship.capacity
  <> " | Crew: " <> show ship.crew
  <> " | Speed: " <> show ship.speed
  <> "\n  Hull integrity: " <> show ship.hullIntegrity <> "%"
  <> "\n  Cargo: " <> prettyCargo ship.cargo

prettyMoney :: Money -> String
prettyMoney m = "Money: " <> show m <> "$"

prettyCity :: City -> String
prettyCity city =
  "City: " <> show city.port <> "\n"
  <> "  Market:\n"
  <> prettyMarket city.market
  <> "\n  Consumption: " <> show city.consumption

prettyMarket :: Market -> String
prettyMarket (Market items) =
  S.joinWith "\n" (map prettyItem items)
  where
    prettyItem i =
      "    " <> show i.goods
      <> " | Ask: " <> show i.priceAsk
      <> " | Bid: " <> show i.priceBid
      <> " | Stock: " <> show i.stock

prettyCities :: Array City -> String
prettyCities = S.joinWith "\n\n" <<< map prettyCity

