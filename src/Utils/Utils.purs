module Utils.Utils where

import Prelude


import Effect.Class.Console (error)
import Unsafe.Coerce (unsafeCoerce)


undefined :: forall a. a
undefined = do 
  -- error "undefined"
  unsafeCoerce unit
