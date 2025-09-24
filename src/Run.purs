module Run where

import Model.Economy
import Model.Types
import Prelude

import Data.Array as A
import Data.Maybe (fromMaybe)
import Data.Tuple (Tuple(..))
import Effect (Effect)
import Effect.Console (log)
import Utils.Utils (undefined)
import View.PrettyPrint (prettyCity, prettyShip)
import View.PrettyTable 
import Data.List.Lazy

runTest :: Effect Unit
runTest = do
  let portLubeck = Port "Lubeck"

  let myShip :: Ship 
      myShip = 
        { type : Snaika
        , capacity : 100.0
        , crew : 5.0
        , speed : 0.0
        , hullIntegrity : 100.0
        , cargo : [{goods: Beer, quantity: 20.0}, {goods: Grain, quantity: 40.0}]
        , status : InPort portLubeck
        }

  let lubeckMarket = Market 
           [
            { goods : Grain
            , priceAsk : Price 120.0
            , priceBid : Price 100.0
            , stock : 30.0
            },
            { goods : Beer
            , priceAsk : Price 100.0
            , priceBid : Price 90.0
            , stock : 10.0
            }]
  let lubeck :: City
      lubeck = 
          {
            port : portLubeck
          , market : lubeckMarket
          , consumption : [Tuple Beer 2.0]
          , productionSchemas : []
          }

  log "Ship:"
  log $ prettyShip myShip <> "\n"

  log $ prettyCity lubeck <> "\n"
  
  log "simulateEconomyTick [lubeck]:"
  let lubeck1 = fromMaybe undefined $ A.head $ simulateEconomyTick [lubeck]
  log $ prettyCity lubeck1 <> "\n"
  

  log $ tableCities [lubeck, lubeck1]

  log $ tableShip myShip


  log "Done"



-- ============================================================== --

-- Инициализация тестового состояния
port1 :: Port
port1 = Port "Lubeck"

port2 :: Port
port2 = Port "Hamburg"


productionSchemas1 :: Array ProductionSchema
productionSchemas1 = [{ product : Beer, quantity : 3.0, ingridients : [Tuple Grain 4.0] }]

productionSchemas2 :: Array ProductionSchema
productionSchemas2 = [{ product : Grain, quantity : 5.0, ingridients : [] }]

city1 :: City
city1 = 
  { port : port1
  , market : Market 
    [ {goods: Grain, priceAsk: Price 100.0, priceBid : Price 90.0, stock: 50.0}
    , {goods: Beer, priceAsk: Price 120.0, priceBid : Price 100.0, stock: 20.0}
    ]
  , consumption : []
  , productionSchemas : productionSchemas1
  }

city2 :: City
city2 = 
  { port : port2
  , market : Market 
    [ {goods: Grain, priceAsk: Price 90.0, priceBid : Price 80.0, stock: 70.0}
    , {goods: Beer, priceAsk: Price 150.0, priceBid : Price 130.0, stock: 10.0}
    ]
  , consumption : [Tuple Grain 3.0]
  , productionSchemas : productionSchemas2
  }

ship0 :: Ship 
ship0 = 
  { type : Snaika
  , capacity : 100.0
  , crew : 5.0
  , speed : 0.0
  , hullIntegrity : 100.0
  , cargo : [{goods: Beer, quantity: 20.0}, {goods: Grain, quantity: 40.0}]
  , status : InPort port1
  }

simulations :: List City
simulations = take 5 $ iterate simulateCityTick city2



