import json
import joblib

# Run this script in the same folder as model.joblib.
model = joblib.load("model.joblib")
tree = model.tree_

nodes = []
for i in range(tree.node_count):
    values = tree.value[i][0].tolist()
    total = sum(values)
    probability = values[1] / total if total else 0.0
    nodes.append({
        "feature": int(tree.feature[i]),
        "threshold": float(tree.threshold[i]),
        "left": int(tree.children_left[i]),
        "right": int(tree.children_right[i]),
        "probability": float(probability)
    })

with open("model.json", "w", encoding="utf-8") as f:
    json.dump({"features": ["pclass", "sex", "age", "fare"], "nodes": nodes}, f)

print("Created model.json successfully")
