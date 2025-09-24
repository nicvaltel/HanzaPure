module Run where

import Prelude
import Model.Economy
import Model.Types
import Effect (Effect)
import Effect.Console (log)
import Data.Array as A
-- import Data.Tuple.Nested
import Data.Tuple (Tuple(..))

runTest :: Effect Unit
runTest = do
  let portLubeck = Port "Lubeck"

  let myShip :: Ship 
      myShip = 
        { type : Snaika
        , capacity : 100
        , crew : 5
        , speed : 0.0
        , hullIntegrity : 100
        , cargo : []
        , status : InPort portLubeck
        }

  let lubeckMarket = Market 
           [
            { goods : Grain
            , priceAsk : Price 120
            , priceBid : Price 100
            , stock : 30
            },
            { goods : Beer
            , priceAsk : Price 100
            , priceBid : Price 90
            , stock : 10
            }]
  let lubeck :: City
      lubeck = 
          {
            port : portLubeck
          , market : lubeckMarket
          , consumption : [Tuple Beer 2]
          , productionSchemas : []
          }

  log "Ship:"
  log $ show myShip

  log $ show lubeck
  log "simulateEconomyTick [lubeck]:"
  let lubeck1 = A.head $ simulateEconomyTick [lubeck]
  log $ show lubeck1

  
  log "Done"
