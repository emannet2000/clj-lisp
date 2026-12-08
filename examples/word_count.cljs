(ns word-count
  (:require [clojure.string :as str]))

(defn count-words [text]
  (reduce (fn [counts word]
            (update counts word (fnil inc 0)))
          {}
          (str/split (str/lower-case text) #"\s+")))

(println (count-words "To be or not to be"))
