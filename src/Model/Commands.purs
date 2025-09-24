module Model.Commands where
  -- ( buy
  -- , sell
  -- , goto
  -- , tick
  -- ) where

import Data.Tuple.Nested
import Model.Types
import Prelude

import Data.Array (find, (:), filter, head)
import Data.Either (Either(..))
import Data.Maybe (Maybe(..), fromMaybe)
import Data.Tuple (Tuple(..))
import Model.Economy (buyGoods, sellGoods, simulateEconomyTick)



buy :: Goods -> Quantity -> GameState -> Either (Tuple String (Maybe City)) GameState
buy g q gs =
  case gs.ship.status of
    InPort port ->
      case find (\c -> c.port == port) gs.cities of
        Nothing -> Left $ Tuple ("Current port not found: " <> show port) Nothing
        Just city ->
          case buyGoods gs.money gs.ship city g q of
            Left err -> Left (Tuple err (Just city))
            Right (money' /\ ship' /\ city' /\ _) ->
              let newCities = city' : filter (\c -> c.port /= city.port) gs.cities
              in Right {ship: ship', cities: newCities, money: money'}
    _ -> Left (Tuple "Ship is not in port" Nothing)


sell :: Goods -> Quantity -> GameState -> Either (Tuple String Ship) GameState
sell g q gs =
  case gs.ship.status of
    InPort port ->
      case find (\c -> c.port == port) gs.cities of
        Nothing -> Left $ Tuple ("Current port not found: " <> show port) gs.ship
        Just city ->
          case sellGoods gs.money gs.ship city g q of
            Left err -> Left $ Tuple err gs.ship
            Right (money' /\ ship' /\ city' /\ _) ->
              let newCities = city' : filter (\c -> c.port /= city.port) gs.cities
              in Right {ship: ship', cities: newCities, money: money'}
    _ -> Left $ Tuple "Ship is not in port" gs.ship


goto :: Port -> GameState -> Either (Tuple String Ship) GameState
goto newPort gameSt = do
  let ship = gameSt.ship
  case ship.status of
    InPort port | port == newPort -> Left $ Tuple ("Ship is already in " <> show newPort) ship
    _ -> Right gameSt{ship = ship{status = InPort newPort}}


tick :: GameState -> GameState
tick gs = gs{cities = simulateEconomyTick  gs.cities}
