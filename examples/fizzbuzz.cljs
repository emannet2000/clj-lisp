(ns fizzbuzz)

(defn fizzbuzz [n]
  (doseq [i (range 1 (inc n))]
    (println (cond
               (zero? (mod i 15)) "FizzBuzz"
               (zero? (mod i 3)) "Fizz"
               (zero? (mod i 5)) "Buzz"
               :else i))))

(fizzbuzz 15)
