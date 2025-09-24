module View.PrettyTable
  ( tableStatus
  , tableCities
  , tableCity
  , tableShip
  )
  where

import Model.Types
import Prelude

import Data.Array (foldr, foldl, null, (:))
import Data.Array.ST (shift)
import View.PrettyPrint (prettyMoney)



foreign import _table :: Array (Array String) -> String 


tableCargo :: Array CargoItem -> String
tableCargo items =
  if null items
    then "Empty\n"
    else  
      let headers =
            [ "Goods"
            , "Quantity"
            ]
          values = map (\i -> [show i.goods, show i.quantity] ) items
      in _table(headers : values)


tableShip :: Ship -> String
tableShip ship =
  let headers = 
        [ "Type"
        , "Location"
        , "Capacity"
        , "Crew"
        , "Speed"
        , "Hull"
        ]
      values = [[show ship.type, prettyLocation ship.status, show ship.capacity, show ship.crew, show ship.speed, show ship.hullIntegrity]]      
      prettyLocation st = 
        case st of
          AtSea       -> "At sea"
          UnderRepair -> "Under repair"
          InPort (Port p)    -> "In port " <> show p
  in 
  "=== Ship ===\n" <>
  _table(headers : values) <>
  "Cargo:\n" <>
  tableCargo ship.cargo <>
  "\n"


tableMarket :: Market -> String
tableMarket (Market items) =
  let headers =
        [ "Goods"
        , "Ask"
        , "Bid"
        , "Stock"
        ]
      values = map (\i -> [show i.goods, show i.priceAsk, show i.priceBid, show i.stock] ) items
  in _table(headers : values)


tableCity :: City -> String
tableCity city =
   "=== City: " <> (show $ city.port) <> " ===\n" <>
   tableMarket city.market <>
  --  "Production: "  <> T.pack (show $ cityProduction city) <> "\n" <>
   "Consumption: " <> (show $ city.consumption) <> "\n" <>
    "\n"


tableCities :: Array City -> String
tableCities = foldl (\acc city -> acc <> tableCity city ) ""


tableStatus :: GameState -> String
tableStatus gs =
  prettyMoney gs.money <> "\n" <>
  tableShip gs.ship <> "\n" <>
  tableCities gs.cities



-- example of usage
exampleOfUsage ∷ String
exampleOfUsage = _table(
    [
      ["Goods","Quantity"], 
      ["Beer", "100"],
      ["Grain", "50"]
    ]
    )