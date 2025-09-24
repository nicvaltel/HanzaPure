module Controller.Html.BrowserPrompt (prompt) where

import Prelude

import Data.Maybe (Maybe(..))
import Data.Nullable (Nullable, toMaybe)
import Effect (Effect)
import Effect.Uncurried (EffectFn1, runEffectFn1)

foreign import _prompt :: EffectFn1 String (Nullable String)

prompt :: String -> Effect (Maybe String)
prompt msg = do
  result <- runEffectFn1 _prompt msg
  pure (toMaybe result)



