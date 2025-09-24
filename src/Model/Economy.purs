module Model.Economy
  ( buyGoods
  , sellGoods
  , updateMarket
  , simulateCityTick
  , simulateEconomyTick
  , prettyShip
  , prettyCity
  , prettyCities
  , prettyMoney
  ) where

import Data.Tuple.Nested
import Model.Types
import Prelude

import Data.Array ((:))
import Data.Array as A
import Data.Either (Either(..))
import Data.Foldable (find, foldl)
import Data.Int (toNumber, ceil)
import Data.Maybe (Maybe(..), fromMaybe)
import Data.String as S
import Data.Tuple (Tuple(..), snd)
import Data.Foldable (sum)


lookupAmount :: Goods -> Array (Tuple Goods Int) -> Int
lookupAmount g xs =
  fromMaybe 0 $ snd <$> find (\(Tuple gg _) -> gg == g) xs

updateMarket :: City -> City
updateMarket city =
  city { market = newMarket }
  where
    newMarket =
      updateMarketByProduction city.productionSchemas
        $ updateMarketByConsumption city.consumption city.market

updateMarketByConsumption :: Array (Tuple Goods Int) -> Market -> Market
updateMarketByConsumption cons (Market items) =
  Market (map updateItemByConsumption items)
  where
    updateItemByConsumption item =
      let consumed = lookupAmount item.goods cons
          newStock = max 0 (item.stock - consumed)
          basePrice = 100
          newPrice = basePrice + (if newStock == 0 then 100 else 0)
                   + (50 - min 50 newStock)
      in item
        { stock = newStock
        , priceAsk = Price newPrice
        , priceBid = Price (ceil ((toNumber newPrice) * 0.9))
        }

updateMarketByProduction :: Array ProductionSchema -> Market -> Market
updateMarketByProduction schemas (Market startItems) =
  Market (foldl produce startItems schemas)
  where
    produce items schema =
      case produceOne schema items of
        Just updated -> updated
        Nothing -> items

    produceOne schema items = do
      foldl step (Just []) items
        <#> A.reverse
      where
        step acc item =
          case acc of
            Nothing -> Nothing
            Just accItems ->
              if item.goods == schema.product
              then Just (item { stock = item.stock + schema.quantity } : accItems)
              else case find (\(Tuple g _) -> g == item.goods) schema.ingridients of
                Just (Tuple _ q)
                  | item.stock >= q ->
                      Just (item { stock = item.stock - q } : accItems)
                  | otherwise -> Nothing
                Nothing -> Just (item : accItems)

simulateCityTick :: City -> City
simulateCityTick = updateMarket

simulateEconomyTick :: Array City -> Array City
simulateEconomyTick = map simulateCityTick

findMarketItem :: Goods -> Market -> Maybe MarketItem
findMarketItem g (Market items) = find (\i -> i.goods == g) items

updateMarketItemInMarket :: MarketItem -> Market -> Market
updateMarketItemInMarket updated (Market items) =
  Market (updated : A.filter (\i -> i.goods /= updated.goods) items)

addToCargo :: Goods -> Int -> Array CargoItem -> Array CargoItem
addToCargo g q arr =
  case A.uncons arr of
    Nothing -> [ { goods: g, quantity: q } ]
    Just { head, tail } ->
      if head.goods == g
        then head { quantity = head.quantity + q } : tail
        else head : addToCargo g q tail

removeFromCargo :: Goods -> Int -> Array CargoItem -> Array CargoItem
removeFromCargo g q =
  A.filter (\ci -> ci.quantity > 0)
    <<< map (\ci -> if ci.goods == g
                    then ci { quantity = ci.quantity - q }
                    else ci)


getBuyCost :: MarketItem -> Quantity -> Int
getBuyCost item q = case item.priceAsk of Price p -> p * q


getSellCost :: MarketItem -> Quantity -> Int
getSellCost item q = case item.priceBid of Price p -> p * q

buyGoods :: Money -> Ship -> City -> Goods -> Int -> Either String (Tuple3 Money Ship City)
buyGoods money ship city g q =
  case findMarketItem g city.market of
    Nothing -> Left "Market item is not found"
    Just item ->
      if item.stock < q then Left "Not enough goods"
      else if q > (ship.capacity - sum (map _.quantity ship.cargo))
      -- else if q > (ship.shipCapacity - undefined)
        then Left "Not enough ship capacity"
      else if money >= getBuyCost item q
        then
          let newItem = item { stock = item.stock - q }
              newMarket = updateMarketItemInMarket newItem city.market
              newCargo = addToCargo g q ship.cargo
          in Right (tuple3 (money - getBuyCost item q) (ship { cargo = newCargo }) (city { market = newMarket }))
        else Left "Not enough money"

sellGoods :: Money -> Ship -> City -> Goods -> Int -> Either String (Tuple3 Money Ship City)
sellGoods money ship city g q =
  case find (\c -> c.goods == g && c.quantity >= q) ship.cargo of
    Nothing -> Left "No such cargo"
    Just _ ->
      case findMarketItem g city.market of
        Nothing -> Left "No such market item"
        Just item ->
          let newItem = item { stock = item.stock + q }
              newMarket = updateMarketItemInMarket newItem city.market
              newCargo = removeFromCargo g q ship.cargo
          in Right (tuple3 (money + getSellCost item q) (ship { cargo = newCargo }) (city { market = newMarket }))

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

