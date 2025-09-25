module Run
  ( handleCommand
  , runGame
  )
  where


import Model.Types
import Prelude

import Adapter.Html.HtmlHandler (logMessage)
import Adapter.Html.HtmlHandler as HtmlHandler
import Controller.Buttons (Button(..))
import Data.Either (Either(..))
import Data.Tuple (Tuple(..))
import Effect (Effect)
import Effect.Aff (Aff, launchAff_)
import Effect.Class (liftEffect)
import Effect.Ref as Ref
import Model.Commands as Com
import View.PrettyTable (tableStatus)


handleCommand :: Ref.Ref GameState -> Button -> Effect Unit
handleCommand ref btn = do
  st <- Ref.read ref
  case btn of
    StatusBtn -> do
      logMessage (tableStatus st)
    TickBtn -> do
      let newSt = Com.tick st
      Ref.write newSt ref 
    BuyBtn {goods, quantity} -> do
      case Com.buy goods quantity st of
        Left err -> logMessage ("Error: " <> show err)
        Right newSt -> Ref.write newSt ref 
    SellBtn {goods, quantity} -> do
      case Com.sell goods quantity st of
        Left err -> logMessage ("Error: " <> show err)
        Right newSt -> Ref.write newSt ref 
    GotoBtn port -> do
      case Com.goto port st of
        Left err -> logMessage ("Error: " <> show err)
        Right newSt -> Ref.write newSt ref 
    -- _ -> logMessage "Unknown command"


gameLoop ::  Ref.Ref GameState -> Aff Unit
gameLoop refGs = do
  eitherBtn <- HtmlHandler.waitForClick
  liftEffect $ logMessage $ "PRESSED: " <> show eitherBtn
  case eitherBtn of
    Right btn -> liftEffect $ handleCommand refGs btn
    Left err -> liftEffect $ logMessage $ "Error Button: " <> show err
  let newGs = refGs
  gameLoop newGs

runGame :: Effect Unit
runGame = do
  ref <- Ref.new initState
  logMessage "Welcome to Hanza's Wind Economy Simulator!"
  logMessage "Use `status`, `buy grain 10` and so on.\n"
  launchAff_ $  gameLoop ref



-- ============================================================== --

-- Initial Game State

initState :: GameState
initState =
  { ship: ship0
  , cities: [city1, city2]
  , money: 1000.0
  }
  where
    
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
