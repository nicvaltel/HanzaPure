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
        , cargo : []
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
  
  log "Done"
