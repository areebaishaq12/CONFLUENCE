import modelParams from '../data/modelParams.json'

// This is the trained logistic regression model from the Python notebook.
// modelParams.json holds the numbers the notebook learned:
//   w, b          -> the weights and the bias
//   mu, sigma     -> the mean and the standard deviation used for z-score scaling
//
// features must be in THIS order (the same order as in the notebook):
//   [days_left, pending_tasks, difficulty, hours_studied_week]
//
// It returns a probability between 0 and 1: "should this subject be studied NOW?"

function predictPriority(features) {
  let z = modelParams.b

  for (let j = 0; j < features.length; j++) {
    // Step 1: scale the feature with the SAME mu and sigma as in training
    const scaled = (features[j] - modelParams.mu[j]) / modelParams.sigma[j]
    // Step 2: add weight * scaled value
    z = z + modelParams.w[j] * scaled
  }

  // Step 3: sigmoid turns z into a probability
  return 1 / (1 + Math.exp(-z))
}

export default predictPriority