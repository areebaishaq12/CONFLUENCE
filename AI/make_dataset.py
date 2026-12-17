import numpy as np
import pandas as pd

np.random.seed(42)
m = 300

days_left = np.random.randint(0, 15, size=m)                      # 0..14
pending_tasks = np.random.randint(1, 6, size=m)                   # 1..5
difficulty = np.random.randint(1, 4, size=m)                      # 1..3
hours_studied_week = np.round(np.random.uniform(0, 10, size=m), 1)

score = (-0.45 * days_left + 0.80 * pending_tasks + 0.90 * difficulty
         - 0.30 * hours_studied_week - 0.4)
study_now = np.random.binomial(1, 1 / (1 + np.exp(-score)))

data = pd.DataFrame({
    "days_left": days_left,
    "pending_tasks": pending_tasks,
    "difficulty": difficulty,
    "hours_studied_week": hours_studied_week,
    "study_now": study_now,
})
data.to_csv("study_priority_data.csv", index=False)
print("Saved study_priority_data.csv", data.shape)
