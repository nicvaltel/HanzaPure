module Model.Types where

import Prelude

import Data.Argonaut (JsonDecodeError(..), decodeJson)
import Data.Argonaut.Decode.Class (class DecodeJson)
import Data.Bounded.Generic (genericBottom, genericTop)
import Data.Either (Either(..))
import Data.Enum (class Enum)
import Data.Enum.Generic (genericSucc, genericPred)
import Data.Generic.Rep (class Generic)
import Data.Maybe (Maybe(..))
import Data.Show.Generic (genericShow)
import Data.String (toLower)
import Data.Tuple (Tuple)
import Utils.Utils (parseBoundedObject)


data Port = Lubeck | Hamburg | Bremen | Edinburgh | London | Riga | Oslo
derive instance eqPort :: Eq Port

derive instance ordPort :: Ord Port
derive instance genericPort :: Generic Port _
instance showPort :: Show Port where
  show = genericShow
instance boundedPort :: Bounded Port where
  top = genericTop
  bottom = genericBottom
instance enumPort :: Enum Port where
  succ = genericSucc
  pred = genericPred
instance decodePort :: DecodeJson Port where
  decodeJson json = do
    obj <- decodeJson json
    case parseBoundedObject <$> obj of
      Just (Just port) -> pure port
      _ -> Left ( UnexpectedValue json)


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
instance boundedGoods :: Bounded Goods where
  top = genericTop
  bottom = genericBottom
instance enumGoods :: Enum Goods where
  succ = genericSucc
  pred = genericPred
instance decodeGoods :: DecodeJson Goods where
  decodeJson json = do
    obj <- decodeJson json
    case parseBoundedObject <$> obj of
      Just (Just goods) -> pure goods
      _ -> Left ( UnexpectedValue json)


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
