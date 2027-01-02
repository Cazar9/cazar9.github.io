# Reverse-mode autodiff in C++17

[Try the interactive version](https://cazar9.github.io/#autodiff-lab) · [Read the code](scalar.cpp)

How does a change in one weight affect a neuron's loss? This small program computes the gradients for a single neuron with a tanh activation and half squared error. It uses only the C++ standard library.

## Run the checks

```sh
g++ -std=c++17 -O2 -Wall -Wextra -pedantic scalar.cpp -o scalar
./scalar
```

The first line matches the starting inputs in the browser, with more digits.

```text
loss 0.110474  dw -0.482633  db -0.402194
```

The process exits unsuccessfully if any comparison fails.

## How it works

1. Each operation appends its result and local derivatives to a tape. Integer indices stay valid when the vector grows.
2. A reverse pass starts at the loss with gradient 1. Each edge contributes the outgoing gradient times its local derivative to its parent.
3. A separate loss function estimates gradients by centered finite differences with a step of 1e-5. The test compares all four inputs at four points, including a saturated neuron, using an absolute tolerance of 1e-7.
4. For the shared input in `a*a + a`, both multiplication edges and the direct path must contribute. At `a = 3`, the derivative is 7. Running backward twice checks that earlier gradients are cleared.

The browser demo computes the same derivatives directly in TypeScript. This standalone scalar example uses a new tape for each forward pass and does not implement tensor operations or a training framework.

Developed with Codex assistance from an earlier scalar autodiff prototype.
