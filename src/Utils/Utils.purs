module Utils.Utils where

import Prelude

import Data.Enum (class Enum, enumFromTo)
import Data.Map as Map
import Data.Maybe (Maybe)
import Data.String (toLower)
import Data.Tuple (Tuple(..))
import Unsafe.Coerce (unsafeCoerce)


undefined :: forall a. a
undefined = do 
  -- error "undefined"
  unsafeCoerce unit


inverseMap :: forall a k. Bounded a => Enum a => Ord k => (a -> k) -> (k -> Maybe a)
inverseMap f = \k -> Map.lookup k dict
  where vals = enumFromTo bottom top :: Array a
        dict = Map.fromFoldable $ map (\v -> Tuple (f v) v) vals


parseBoundedObject :: forall a. Show a => Bounded a => Enum a => String -> Maybe a
parseBoundedObject str = inverseMap (toLower <<< show) (toLower str)
