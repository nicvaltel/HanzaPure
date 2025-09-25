module Model.Types where

import Prelude

import Data.Argonaut (JsonDecodeError(..), decodeJson)
import Data.Argonaut.Decode.Class (class DecodeJson)
import Data.Either (Either(..))
import Data.Generic.Rep (class Generic)
import Data.Maybe (Maybe(..))
import Data.Show.Generic (genericShow)
import Data.String (toLower)
import Data.Tuple (Tuple)


data PortName = Lubeck | Hamburg | Bremen | Edinburgh | London | Riga | Oslo
derive instance eqPortName :: Eq PortName
derive instance genericPortName :: Generic PortName _
instance showPortName :: Show PortName where
  show = genericShow
instance decodePortName :: DecodeJson PortName where
  decodeJson json = do
    obj <- decodeJson json
    case toLower <$> obj of
      Just "lubeck" -> pure Lubeck 
      Just "hamburg" -> pure Hamburg 
      Just "bremen" -> pure Bremen 
      Just "edinburgh" -> pure Edinburgh 
      Just "london" -> pure London 
      Just "riga" -> pure Riga 
      Just "oslo" -> pure Oslo
      _ -> Left ( UnexpectedValue json)

newtype Port = Port PortName
derive instance eqPort :: Eq Port
derive instance genericPort :: Generic Port _
instance showPort :: Show Port where
  show = case _ of Port portName -> "(Port " <> show portName <> ")"
instance decodePort :: DecodeJson Port where
  decodeJson json = do
    obj :: Maybe PortName <- decodeJson json
    case obj of
      Just portName -> pure (Port portName)
      _ -> Left (UnexpectedValue json)

-- Типы кораблей
data ShipType = Cog | Snaika | Crayer
derive instance genericShipType :: Generic ShipType _
derive instance eqShipType :: Eq ShipType
instance showShipType :: Show ShipType where
  show = genericShow

-- Состояние корпуса
type HullIntegrity = Number

-- Статусы корабля
data ShipStatus = AtSea | InPort Port | UnderRepair
derive instance genericShipStatus :: Generic ShipStatus _
derive instance eqShipStatus :: Eq ShipStatus
instance showShipStatus :: Show ShipStatus where
  show = genericShow

-- Грузы
data Goods = Grain | Beer | Cloth | Salt | Iron | Fish | Honey | Wine
derive instance genericGoods :: Generic Goods _
derive instance eqGoods :: Eq Goods
derive instance ordGoods :: Ord Goods
instance showGoods :: Show Goods where
  show = genericShow
instance decodeGoods :: DecodeJson Goods where
  decodeJson json = do
    obj <- decodeJson json
    case toLower <$> obj of
      Just "grain" -> pure Grain
      Just "beer" -> pure Beer
      Just "cloth" -> pure Cloth
      Just "salt" -> pure Salt 
      Just "iron" -> pure Iron 
      Just "fish" -> pure Fish 
      Just "honey" -> pure Honey 
      Just "wine" -> pure Wine
      _ -> Left (UnexpectedValue json)

-- Покупка/продажа
-- Фантомные метки (эмулируют Ask/Bid на уровне типов)
data Ask = Ask
data Bid = Bid
-- Ask (предложение) >= Bid (спрос)

-- Цена с фантомным типом (Ask или Bid)
newtype Price a = Price Number

instance eqPrice :: Eq (Price a) where
  eq (Price x) (Price y) = x == y

instance ordPrice :: Ord (Price a) where
  compare (Price x) (Price y) = compare x y

instance showPrice :: Show (Price a) where
  show (Price x) = show x

type Stock = Number
type Money = Number
type Quantity = Number

-- Элемент груза
type CargoItem =
  { goods :: Goods
  , quantity :: Number
  }

-- Элемент рынка
type MarketItem =
  { goods :: Goods
  , priceAsk :: Price Ask
  , priceBid :: Price Bid
  , stock :: Stock
  }

newtype Market = Market (Array MarketItem)
derive instance eqMarket :: Eq Market
derive instance genericMarket :: Generic Market _
instance showMarket :: Show Market where
  show = genericShow

type ProductionSchema =
  { product :: Goods
  , quantity :: Number
  , ingridients :: Array (Tuple Goods Number)
  }

-- Город
type City =
  { port :: Port
  , market :: Market
  , consumption :: Array (Tuple Goods Number)
  , productionSchemas :: Array ProductionSchema
  }

-- Корабль
type Ship =
  { type :: ShipType
  , capacity :: Number
  , crew :: Number
  , speed :: Number
  , hullIntegrity :: HullIntegrity
  , cargo :: Array CargoItem
  , status :: ShipStatus
  }

-- Торговля
data TradeAction
  = Buy Goods Number
  | Sell Goods Number

data TradeResult
  = TradeSuccess City Market
  | TradeError String

-- Глобальное состояние
type GameState =
  { ship :: Ship
  , cities :: Array City
  , money :: Money
  }
