module Game where


import Model.Types
import Prelude

import Adapter.Html.HtmlHandler (logMessage)
import Adapter.Html.HtmlHandler as HtmlHandler
import Controller.Html.BrowserPrompt (prompt)
import Data.Either (Either(..))
import Data.Int (fromString, toNumber)
import Data.Maybe (Maybe(..))
import Data.String (toLower)
import Data.String.Utils (words)
import Data.Tuple (Tuple(..))
import Effect (Effect)
import Effect.Aff (Aff, launchAff_)
import Effect.Class (liftEffect)
import Effect.Console (log)
import Effect.Ref as Ref
import Model.Commands as Com
import View.PrettyTable (tableStatus)


-- | Парсим имя товара в конструктор Goods
parseGoods :: String -> Maybe Goods
parseGoods str =
  case toLower str of
    "grain" -> Just Grain
    "beer"  -> Just Beer
    "cloth" -> Just Cloth
    "salt"  -> Just Salt
    "iron"  -> Just Iron
    "fish"  -> Just Fish
    "honey" -> Just Honey
    "wine"  -> Just Wine
    _       -> Nothing

-- Инициализация тестовых данных



loopConsole :: Ref.Ref GameState -> Effect Unit
loopConsole ref = do
  mCmd <- prompt "> "  -- покажет модальное окно в браузере
  case mCmd of
    Just cmd -> do
      handleCommand ref cmd
      loopConsole ref
    Nothing ->
      log "User cancelled input, exiting..."


gameLoop ::  Ref.Ref GameState -> Aff Unit
gameLoop refGs = do
  s <- HtmlHandler.waitForClick
  liftEffect $ logMessage $ "PRESSED: " <> show s
  -- liftEffect $ HtmlHandler.printGameMessage $ show newGs
  let newGs = refGs
  gameLoop newGs

runGame :: Effect Unit
runGame = do
  ref <- Ref.new initState
  logMessage "Welcome to Hanza's Wind Economy Simulator!"
  logMessage "Use `status`, `buy grain 10` and so on.\n"
  launchAff_ $  gameLoop ref
  -- loopConsole ref

  -- -- вместо бесконечного цикла можно использовать readline из Node или Halogen UI
  -- handleCommand ref "status"
  -- log "\n-------------------------\n"
  -- handleCommand ref "buy grain 5"
  -- handleCommand ref "status"
  -- log "\n-------------------------\n"
  -- log "Done"



handleCommand :: Ref.Ref GameState -> String -> Effect Unit
handleCommand ref input = do
  st <- Ref.read ref
  case words input of
    ["status"] -> do
      logMessage (tableStatus st)

    ["buy", gStr, qtyStr] -> do
      case parseGoods gStr, fromString qtyStr of
        Just g, Just qty ->
          case Com.buy g (toNumber qty) st of
            Left err -> logMessage ("Error: " <> show err)
            Right newSt ->
              Ref.write newSt ref 
        _, _ -> logMessage "Usage: buy <goods> <qty>"

    _ -> logMessage "Unknown command"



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
